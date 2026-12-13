const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// ==========================================
// Load actual Hybrid Retrieval source
// ==========================================

const source = fs.readFileSync(
  path.join(
    __dirname,
    "..",
    "knowledge",
    "hybridRetrieval.js"
  ),
  "utf8"
);

// ==========================================
// Fictional test knowledge
// NOT real medical approval
// ==========================================

function createTerm(id, name, arabicName) {
  return {
    id,
    name,
    arabicName,
    summary: "FICTIONAL TEST SUMMARY",
    details: ["FICTIONAL TEST DETAILS"],
    limitations: ["TEST ONLY"],
    questionsForDoctor: ["TEST QUESTION"],
    source: "https://example.invalid/test-only",
    reviewStatus: "approved",
    reviewedBy: "TEST_ONLY_NOT_A_DOCTOR",
    reviewedAt: "2026-01-01",
  };
}

function createKnowledge() {
  return {
    version: "TEST_ONLY",
    patientDisplayAllowed: true,
    reviewStatus: "approved",

    terms: [
      createTerm(
        "hemoglobin",
        "Hemoglobin",
        "الهيموجلوبين"
      ),

      createTerm(
        "white_blood_cells",
        "White Blood Cell Count",
        "عدد كرات الدم البيضاء"
      ),

      createTerm(
        "platelets",
        "Platelet Count",
        "عدد الصفائح الدموية"
      ),
    ],
  };
}

// ==========================================
// Fictional parsed report
// ==========================================

function createReport(ids) {
  return {
    success: true,
    results: ids.map(id => ({ id })),
    unparsedLines: [],
  };
}

// ==========================================
// Isolated test environment
// ==========================================

function createEnvironment(options = {}) {
  const knowledge =
    options.knowledge || createKnowledge();

  const calls = {
    direct: 0,
    semantic: 0,
  };

  const medicalKnowledgeMock = {
    loadKnowledgeBase() {
      return JSON.parse(
        JSON.stringify(knowledge)
      );
    },

    getPatientEducation(text) {
      calls.direct++;

      if (options.directEmpty) {
        return {
          success: true,
          status: "no_approved_terms",
          terms: [],
        };
      }

      const terms = knowledge.terms.filter(
        term =>
          text.includes(term.name) &&
          term.reviewStatus === "approved"
      );

      return {
        success: true,
        status: "educational_only",
        terms,
      };
    },
  };

  const semanticSearchMock = {
    async searchRelevantKnowledge(query) {
      calls.semantic++;

      if (options.semanticError) {
        throw new Error(
          "Simulated EmbeddingGemma failure"
        );
      }

      if (options.changeKnowledge) {
        knowledge.version = "CHANGED_DURING_SEARCH";
      }

      const results = knowledge.terms.map(
        term => ({
          id: term.id,
          name: term.name,
          score: 0.8,
          isRelevant: true,
          patientDisplayAllowed:
            term.reviewStatus === "approved",
        })
      );

      return {
        success: true,
        status: "relevant_candidates",
        results,
      };
    },
  };

  const moduleObject = {
    exports: {},
  };

  const sandbox = {
    module: moduleObject,
    exports: moduleObject.exports,

    require(moduleName) {
      if (moduleName === "./medicalKnowledge") {
        return medicalKnowledgeMock;
      }

      if (moduleName === "./semanticSearch") {
        return semanticSearchMock;
      }

      throw new Error(
        `Unexpected module: ${moduleName}`
      );
    },
  };

  vm.runInNewContext(
    source,
    sandbox,
    {
      filename: "hybridRetrieval.js",
      timeout: 5000,
    }
  );

  return {
    retrieveReportEducation:
      moduleObject.exports.retrieveReportEducation,

    knowledge,
    calls,
  };
}

// ==========================================
// TEST 1: Block unapproved knowledge
// ==========================================

test("Blocks unapproved knowledge", async () => {
  const knowledge = createKnowledge();

  knowledge.reviewStatus =
    "pending_medical_review";

  knowledge.patientDisplayAllowed = false;

  const env = createEnvironment({
    knowledge,
  });

  const result =
    await env.retrieveReportEducation(
      createReport(["hemoglobin"])
    );

  assert.equal(
    result.status,
    "needs_medical_review"
  );

  assert.equal(result.terms.length, 0);
  assert.equal(result.explanation, null);
  assert.equal(env.calls.direct, 0);
  assert.equal(env.calls.semantic, 0);
});

// ==========================================
// TEST 2: Approved direct retrieval
// ==========================================

test("Retrieves approved test content", async () => {
  const env = createEnvironment();

  const result =
    await env.retrieveReportEducation(
      createReport(["hemoglobin"])
    );

  assert.equal(
    result.status,
    "educational_only"
  );

  assert.equal(
    result.retrievalMode,
    "direct"
  );

  assert.equal(result.terms.length, 1);

  assert.equal(
    result.terms[0].id,
    "hemoglobin"
  );

  assert.equal(env.calls.semantic, 0);
});

// ==========================================
// TEST 3: Prevent unrelated measurements
// ==========================================

test("Prevents unrelated measurements", async () => {
  const env = createEnvironment({
    directEmpty: true,
  });

  const result =
    await env.retrieveReportEducation(
      createReport(["platelets"])
    );

  assert.equal(result.terms.length, 1);

  assert.equal(
    result.terms[0].id,
    "platelets"
  );

  assert.equal(
    result.terms.some(
      term => term.id === "hemoglobin"
    ),
    false
  );

  assert.equal(
    result.terms.some(
      term => term.id === "white_blood_cells"
    ),
    false
  );
});

// ==========================================
// TEST 4: Block unapproved terms
// ==========================================

test("Blocks individual unapproved terms", async () => {
  const knowledge = createKnowledge();

  knowledge.terms[0].reviewStatus =
    "pending_medical_review";

  knowledge.terms[0].reviewedBy = null;
  knowledge.terms[0].reviewedAt = null;

  const env = createEnvironment({
    knowledge,
  });

  const result =
    await env.retrieveReportEducation(
      createReport([
        "hemoglobin",
        "platelets",
      ])
    );

  assert.equal(result.terms.length, 1);

  assert.equal(
    result.terms[0].id,
    "platelets"
  );
});

// ==========================================
// TEST 5: Empty report
// ==========================================

test("Handles empty reports safely", async () => {
  const env = createEnvironment();

  const result =
    await env.retrieveReportEducation(
      createReport([])
    );

  assert.equal(
    result.status,
    "no_relevant_knowledge"
  );

  assert.equal(result.terms.length, 0);
  assert.equal(result.explanation, null);
  assert.equal(env.calls.semantic, 0);
});

// ==========================================
// TEST 6: Semantic retrieval fallback
// ==========================================

test("Uses semantic retrieval when needed", async () => {
  const env = createEnvironment({
    directEmpty: true,
  });

  const result =
    await env.retrieveReportEducation(
      createReport(["hemoglobin"])
    );

  assert.equal(
    result.status,
    "educational_only"
  );

  assert.equal(
    result.retrievalMode,
    "hybrid"
  );

  assert.equal(result.terms.length, 1);

  assert.equal(
    result.terms[0].id,
    "hemoglobin"
  );

  assert.equal(env.calls.semantic, 1);
});

// ==========================================
// TEST 7: EmbeddingGemma failure
// ==========================================

test("Handles semantic search failure safely", async () => {
  const env = createEnvironment({
    directEmpty: true,
    semanticError: true,
  });

  const result =
    await env.retrieveReportEducation(
      createReport(["hemoglobin"])
    );

  assert.equal(
    result.retrievalMode,
    "direct_fallback"
  );

  assert.equal(
    result.status,
    "no_approved_terms"
  );

  assert.equal(result.terms.length, 0);
  assert.equal(result.explanation, null);
  assert.equal(env.calls.semantic, 1);
});

// ==========================================
// TEST 8: Knowledge changes during search
// ==========================================

test("Blocks changed knowledge during retrieval", async () => {
  const env = createEnvironment({
    directEmpty: true,
    changeKnowledge: true,
  });

  const result =
    await env.retrieveReportEducation(
      createReport(["hemoglobin"])
    );

  assert.equal(
    result.status,
    "knowledge_changed"
  );

  assert.equal(result.terms.length, 0);
  assert.equal(result.explanation, null);
  assert.equal(env.calls.semantic, 1);
});
// ==========================================
// TEST 9: Preserve direct results on partial failure
// ==========================================

test("Preserves direct results during partial failure", async () => {
  const knowledge = createKnowledge();

  const originalName = knowledge.terms[2].name;

  let nameReads = 0;

  Object.defineProperty(knowledge.terms[2], "name", {
    enumerable: true,
    configurable: true,
    get() {
      nameReads++;

      // Simulate a direct lookup mismatch only.
      return nameReads === 2
        ? "UNMATCHED_TEST_TERM"
        : originalName;
    },
  });

  const env = createEnvironment({
    knowledge,
    semanticError: true,
  });

  const result = await env.retrieveReportEducation(
    createReport(["hemoglobin", "platelets"])
  );

  assert.equal(result.status, "educational_only");
  assert.equal(result.retrievalMode, "direct_fallback");
  assert.equal(result.terms.length, 1);
  assert.equal(result.terms[0].id, "hemoglobin");
  assert.equal(env.calls.semantic, 1);
});
