const { retrieveQuestion } = require("./knowledge/questionRetrieval");
const express = require("express");
const path = require("node:path");
const fs = require("node:fs");
const cors = require("cors");
const multer = require("multer");

// Local medical knowledge modules
const {
  retrieveReportEducation,
} = require("./knowledge/hybridRetrieval");

const {
  parseReport,
} = require("./knowledge/reportParser");

const cloud = require("./knowledge/cloudProvider");
const app = express();
const PORT = Number(process.env.PORT || 5000);

const MODEL = "qwen3-vl:2b-instruct";
const OLLAMA_URL = "http://127.0.0.1:11434/api/generate";

// Middleware
app.use(cors({ origin: "http://localhost:5173" }));
// Public demo rate limiting (per server instance).
const usage = new Map();

app.use('/api', (req, res, next) => {
  if (!process.env.VERCEL) return next();

  if (req.path === '/health') return next();

  if (req.path === '/demo/rag') {
    return res.status(403).json({error:'Private demo disabled'});
  }

  const now = Date.now();
  const ip = String(req.headers['x-vercel-forwarded-for'] || req.socket.remoteAddress || 'unknown');

  for (const [key, entry] of usage) {
    if (now >= entry.reset) usage.delete(key);
  }

  const entry = usage.get(ip) || {count:0, reset:now+3600000};

  if (entry.count >= 30 || (!usage.has(ip) && usage.size >= 10000)) {
    return res.status(429).json({error:'Request limit reached. Try again later.'});
  }

  entry.count++;
  usage.set(ip, entry);
  next();
});

app.use(express.json({ limit: "1mb" }));

// Image upload configuration
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 4 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png"];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG and PNG images are allowed"));
    }
  },
});

// Communicate with local Ollama
async function callOllama(prompt, images = []) {
  if (cloud.enabled()) return cloud.generate(prompt, images);
  const response = await fetch(OLLAMA_URL, {
    method: "POST",
    signal: AbortSignal.timeout(180000),
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      prompt,
      images,
      stream: false,
    }),
  });

  const rawText = await response.text();

  if (!response.ok) {
    throw new Error(`Ollama HTTP ${response.status}`);
  }

  let data;

  try {
    data = JSON.parse(rawText);
  } catch {
    throw new Error("Invalid JSON response from Ollama");
  }

  if (typeof data.response !== "string") {
    throw new Error("Invalid response from Ollama");
  }

  if (data.done_reason === "length" || data.done === false) {
    throw new Error("Incomplete AI response");
  }

  return data.response.trim();
}

// Home route
app.get("/api/health", (req, res) => res.json({status:"ok"}));

// Test AI connection
app.get("/api/test-ai", async (req, res) => {
  try {
    const answer = await callOllama(
      "Reply with a short greeting in Arabic only."
    );

    res.json({ answer });
  } catch (error) {
    console.error("TEST AI ERROR:", error.message);

    res.status(500).json({
      error: "Failed to communicate with AI provider",
    });
  }
});

app.post("/api/demo/rag", require("./demo/browserDemo").createDemoHandler({enabled:process.env.ONCOCARE_DEMO === "1"}));

// Experimental AI chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body || {};

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please enter a message",
      });
    }

    if (message.length > 2000) {
      return res.status(400).json({
        error: "Message is too long",
      });
    }

    if ((req.body.previous != null && (typeof req.body.previous !== "string" || req.body.previous.length > 2000)) || (req.body.review !== undefined && typeof req.body.review !== "boolean")) return res.status(400).json({error:"Invalid chat context"});
    const result = await require("./knowledge/assistant").answerQuestion(message,{publicEducation:Boolean(process.env.VERCEL) && cloud.enabled(),review:!process.env.VERCEL && process.env.ONCOCARE_REVIEW === "1" && req.body.review === true,previous:req.body.previous});
    return res.json({...result, message: result.status === "needs_medical_review" ? "Medical AI chat is in development and is not available for patient use." : "Educational definitions only; consult your clinician for personal questions."});
  } catch (error) {
    console.error("CHAT ERROR:", error.message);

    res.status(500).json({
      error: "Failed to process the question",
    });
  }
});

// Extract text from medical report image
app.post(
  "/api/analyze-report",
  upload.single("image"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          error: "Please upload a report image",
        });
      }

      console.log(
        `[analyze-report] type=${req.file.mimetype}, size=${req.file.size}`
      );

      const bytes = req.file.buffer;
      const png = bytes.length >= 24 && bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])) && bytes.toString("ascii",12,16) === "IHDR";
      const jpeg = bytes.length >= 4 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 && bytes[bytes.length-2] === 255 && bytes[bytes.length-1] === 217;
      if (!(req.file.mimetype === "image/png" ? png : jpeg)) return res.status(400).json({error:"Invalid image signature"});
      const imageBase64 = bytes.toString("base64");

      const prompt = `
You are an OCR assistant extracting text from a medical report image.

Rules:
- Extract only clearly visible text.
- Preserve the original language.
- Preserve all numbers, units, and negation.
- Write [unclear] for unreadable text.
- Do not invent missing information.
- Do not interpret any medical results.
- Do not provide diagnoses or treatment recommendations.
`;

      const extractedText = await callOllama(
        prompt,
        [imageBase64]
      );

      res.json({
        success: true,
        extractedText,
        warning:
          "AI-extracted text may contain errors. Verify all values against the original image.",
      });
    } catch (error) {
      console.error("ANALYZE REPORT ERROR:", error.message);

      res.status(500).json({
        error: "Failed to extract report text",
      });
    }
  }
);

// Structured educational report explanation
app.post("/api/explain-report", async (req, res) => {
  try {
    const { extractedText } = req.body || {};

    if (
      typeof extractedText !== "string" ||
      !extractedText.trim()
    ) {
      return res.status(400).json({
        error: "Report text is required",
      });
    }

    if (extractedText.length > 10000) {
      return res.status(400).json({
        error: "Report text is too long",
      });
    }

    // Parse values without generating medical information.
    const parsedReport = parseReport(extractedText);

    if (!parsedReport.success) {
      return res.status(400).json({
        error: "Failed to parse report text",
      });
    }

// Retrieve approved educational content.
// Only recognized report measurements are eligible.
const education = await retrieveReportEducation(
  parsedReport
);

    const results = parsedReport.results;

    const uniqueNames = [
      ...new Set(
        results.map((result) => result.arabicName)
      ),
    ];

    // Descriptive summary only.
    // No medical interpretation or diagnosis.
    let summary;

    if (results.length > 0) {
      summary =
        `تم التعرف على ${results.length} قياسات في النص المستخرج، ` +
        `مرتبطة بالمصطلحات التالية: ${uniqueNames.join("، ")}. ` +
        "القيم والوحدات تحتاج إلى مراجعة مع صورة التقرير الأصلية.";
    } else {
      summary =
        "لم يتمكن النظام من استخراج قياسات مدعومة بشكل واضح. " +
        "يرجى مراجعة النص المستخرج مع التقرير الأصلي.";
    }

    const warnings = [
      "النص والأرقام المستخرجة بالذكاء الاصطناعي قد تحتوي على أخطاء.",
      "يجب مراجعة جميع القيم والوحدات مع التقرير الأصلي.",
      "النظام لا يحدد إذا كانت النتائج طبيعية أو غير طبيعية.",
      "النظام لا يقدم تشخيصًا أو توصيات علاجية.",
    ];

    if (parsedReport.unparsedLines.length > 0) {
      warnings.push(
        "توجد سطور لم يتمكن النظام من تحليلها بشكل منظم. راجعها مع التقرير الأصلي."
      );
    }

    // Only approved educational content may be returned.
    const approvedEducation =
      education.status === "educational_only";

    const details = approvedEducation
      ? education.terms
      : [];

    if (!approvedEducation) {
      warnings.push(
        "الشرح التعليمي الطبي غير متاح حاليًا لحين اعتماده من مختص."
      );
    }

    // Questions from approved educational content only.
    const questionsForDoctor = approvedEducation
      ? [
          ...new Set(
            details.flatMap(
              (term) => term.questionsForDoctor || []
            )
          ),
        ]
      : [];

    console.log(
      `[explain-report] measurements=${results.length}, ` +
      `unparsed=${parsedReport.unparsedLines.length}, ` +
      `status=${education.status}`
    );

    return res.json({
  success: true,
  status: education.status,
  retrievalMode: education.retrievalMode,

  summary,

      results,

      details,

      questionsForDoctor,

      unparsedLines: parsedReport.unparsedLines,

      verificationRequired: true,

      medicalInterpretation: null,

      explanation: approvedEducation
        ? details
        : null,

      warnings,

      warning: approvedEducation
        ? "المعلومات تعليمية فقط وليست تفسيرًا طبيًا شخصيًا."
        : "الشرح الطبي يحتاج إلى مراجعة مختص قبل عرضه للمرضى.",

      disclaimer:
        "مساعد OncoCare ليس بديلًا عن الطبيب المعالج.",
    });
  } catch (error) {
    console.error("EXPLAIN REPORT ERROR");

    res.status(500).json({
      error: "Failed to process report explanation",
    });
  }
});

// Serve independent role dashboards on one origin.
app.use("/api", (req, res) => res.status(404).json({error:"API route not found"}));
const homeDist = path.resolve(__dirname, "../frontend/dist");
const patientDist = path.resolve(__dirname, "../final-project-react-app-aliaa/dist");
const caregiverDist = path.resolve(__dirname, "../dist");
app.get(/^\/patient$/, (req, res) => res.redirect("/patient/"));
app.get(/^\/caregiver$/, (req, res) => res.redirect("/caregiver/"));
app.use("/patient/", express.static(patientDist));
app.use("/caregiver/", express.static(caregiverDist));
const patientRoutes = ["", "index.html", "treatment", "medications", "appointments", "symptoms", "records", "assistant", "emergency", "care-team", "notifications", "index-model", "activity", "reminders", "settings", "messages"];
app.get(patientRoutes.flatMap(r => r && !r.endsWith(".html") ? ["/patient/"+r, "/patient/"+r+".html"] : ["/patient/"+r]), (req,res) => {
  const index = path.join(patientDist,"index.html");
  return fs.existsSync(index) ? res.sendFile(index) : res.status(503).send("Run npm run build:all first.");
});
app.get("/caregiver/", (req,res) => res.status(503).send("Run npm run build:all first."));
app.use(["/patient", "/caregiver"], (req,res) => res.status(404).send("Not found"));
app.use(express.static(homeDist));
app.get(["/", "/login", "/signup"], (req, res) => {
  const index = path.join(homeDist, "index.html");
  if (fs.existsSync(index)) return res.sendFile(index);
  return res.status(503).send("Run npm run build:all first.");
});

// Error handling
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      error: err.message,
    });
  }

  res.status(400).json({
    error: err.message || "Invalid request",
  });
});

// Start server
if (require.main === module) app.listen(PORT, "127.0.0.1", () => {
  console.log(
    `OncoCare AI Backend running at http://localhost:${PORT}`
  );
});

module.exports = app;
