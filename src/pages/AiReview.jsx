import { useState } from "react";
import { Icon, Card, Note, Checks, Btn } from "../components/ui";
import { useCare } from "../context/CareContext.jsx";

const API_URL = "http://localhost:5000";

export default function AiReview() {
  const s = useCare();

  const [step, setStep] = useState(1);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [demo, setDemo] = useState("");

  // Educational report states
  const [reviewed, setReviewed] = useState(false);
  const [explaining, setExplaining] = useState(false);
  const [report, setReport] = useState(null);
  const [explainError, setExplainError] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [showRaw, setShowRaw] = useState(true);

  const busy = loading || explaining;

  const demos = {
    read: "تعذرت قراءة الملف: الصورة غير واضحة. أعيدي التصوير بإضاءة أفضل.",
    type: "نوع الملف غير مدعوم. استخدمي صورة JPG أو PNG.",
    down: "الخدمة غير متوفرة الآن. حاولي لاحقاً أو اسألي الطبيب مباشرة.",
  };

  const steps = ["١ · رفع", "٢ · قراءة", "٣ · نتيجة"];

  // Reset previous report information
  const resetReport = () => {
    setResult("");
    setReport(null);
    setReviewed(false);
    setExplainError("");
    setShowDetails(false);
    setShowRaw(true);
  };

  // Select and validate report image
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];

    resetReport();
    setError("");
    setStep(1);

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (!["image/jpeg", "image/png"].includes(selectedFile.type)) {
      setFile(null);
      setError("نوع الملف غير مدعوم. اختاري صورة JPG أو PNG.");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setFile(null);
      setError("حجم الصورة يجب ألا يتجاوز 5 ميجابايت.");
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  // Extract text using the existing OCR endpoint
  const start = async () => {
    if (!file) {
      s.toast("اختاري صورة تقرير أولاً.");
      return;
    }

    if (busy) return;

    resetReport();
    setLoading(true);
    setError("");
    setStep(2);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch(
        `${API_URL}/api/analyze-report`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(
          data.error || "تعذرت قراءة التقرير."
        );
      }

      if (
        typeof data.extractedText !== "string" ||
        !data.extractedText.trim()
      ) {
        throw new Error(
          "لم يتم استخراج أي نص من الصورة."
        );
      }

      setResult(data.extractedText);
      setStep(3);
    } catch (err) {
      setError(
        err.message || "حدث خطأ أثناء قراءة التقرير."
      );
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  // Request structured educational report
  const explainReport = async () => {
    if (busy || !result.trim() || !reviewed) {
      return;
    }

    setExplaining(true);
    setExplainError("");
    setReport(null);
    setShowDetails(false);

    try {
      const response = await fetch(
        `${API_URL}/api/explain-report`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            extractedText: result,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(
          data.error || "تعذر تجهيز ملخص التقرير."
        );
      }

      if (
        typeof data.summary !== "string" ||
        !Array.isArray(data.results)
      ) {
        throw new Error(
          "استجابة التقرير غير مكتملة."
        );
      }

      setReport(data);
      setShowRaw(false);
    } catch (err) {
      setExplainError(
        err.message || "تعذر الاتصال بخدمة شرح التقرير."
      );
    } finally {
      setExplaining(false);
    }
  };

  // Only display approved educational content
  const approvedDetails =
    report?.status === "educational_only" &&
    Array.isArray(report?.details)
      ? report.details
      : [];

  const approvedQuestions =
    report?.status === "educational_only" &&
    Array.isArray(report?.questionsForDoctor)
      ? report.questionsForDoctor
      : [];

  return (
    <div className="row g-3">
      <div className="col-lg-6">
        <Card
          icon="stars"
          title="مسار مراجعة التقرير"
          sub="رفع ← قراءة النص ← ملخص قابل للمراجعة"
        >
          {/* Progress steps */}
          <div className="row g-2 mb-3">
            {steps.map((t, i) => (
              <div key={t} className="col-4">
                <div
                  className={`step ${
                    step >= i + 1 ? "on" : ""
                  }`}
                >
                  {t}
                </div>
              </div>
            ))}
          </div>

          {/* Demo-only notice */}
          <div className="mb-3">
            <Note t="amber" n="exclamation-circle">
              نسخة تجريبية للتطوير فقط.
              استخدمي تقارير وهمية ولا ترفعي
              بيانات مرضى حقيقية.
            </Note>
          </div>

          {/* Upload report */}
          <label className="dz mb-3">
            <input
              type="file"
              accept=".jpg,.jpeg,.png"
              hidden
              onChange={handleFileChange}
              disabled={busy}
            />

            <span className="ibox mx-auto mb-2">
              <Icon n="upload" />
            </span>

            <strong className="d-block">
              اختاري صورة تقرير للمراجعة التعليمية
            </strong>

            <span className="small text-secondary">
              JPG أو PNG فقط — بحد أقصى 5 ميجابايت
            </span>
          </label>

          {file && (
            <div className="note gray mb-3">
              <Icon n="file-earmark-image" /> {file.name}
            </div>
          )}

          {/* Start OCR */}
          <button
            className="btn btn-red w-100 py-2"
            onClick={start}
            disabled={!file || busy}
          >
            <Icon n="stars" />{" "}
            {loading
              ? "جاري قراءة التقرير..."
              : "بدء قراءة التقرير"}
          </button>

          {loading && (
            <div className="mt-3 text-center">
              <div
                className="spinner-border spinner-border-sm text-danger"
                role="status"
              />
              <p className="small text-secondary mt-2 mb-0">
                قد تستغرق قراءة الصورة بعض الوقت.
                يرجى الانتظار.
              </p>
            </div>
          )}

          {/* OCR error */}
          {error && (
            <div className="mt-3">
              <Note t="red" n="exclamation-circle">
                {error}
              </Note>
            </div>
          )}

          {/* Extracted text */}
          {step === 3 && result && (
            <div className="mt-3">
              <Note t="blue" n="check-circle">
                <b>تم استخراج النص من الصورة.</b>

                <p className="mb-0 mt-2">
                  راجعي النص والأرقام والوحدات
                  مع التقرير الأصلي قبل طلب الملخص.
                </p>
              </Note>

              <button
                className="btn btn-outline-secondary w-100 mt-3"
                onClick={() => setShowRaw(!showRaw)}
                disabled={explaining}
              >
                <Icon n="file-earmark-text" />{" "}
                {showRaw
                  ? "إخفاء النص المستخرج"
                  : "عرض النص المستخرج"}
              </button>

              {showRaw && (
                <div
                  className="note gray mt-3"
                  dir="auto"
                  style={{
                    whiteSpace: "pre-wrap",
                    overflowWrap: "anywhere",
                  }}
                >
                  {result}
                </div>
              )}

              {/* User review confirmation */}
              <div className="form-check mt-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="review-report"
                  checked={reviewed}
                  disabled={busy}
                  onChange={(e) => {
                    setReviewed(e.target.checked);
                    setReport(null);
                    setExplainError("");
                    setShowDetails(false);
                  }}
                />

                <label
                  className="form-check-label"
                  htmlFor="review-report"
                >
                  راجعت النص والأرقام والوحدات
                  مع صورة التقرير الأصلية.
                </label>
              </div>

              <p className="small text-secondary mt-2">
                تأكيد المراجعة لا يعني اعتماد
                النتائج طبياً.
              </p>

              {/* Request report summary */}
              <button
                className="btn btn-red w-100 py-2 mt-2"
                onClick={explainReport}
                disabled={!reviewed || busy}
              >
                <Icon n="stars" />{" "}
                {explaining
                  ? "جاري تجهيز الملخص..."
                  : "عرض ملخص التقرير"}
              </button>

              {explainError && (
                <div className="mt-3">
                  <Note t="red" n="exclamation-circle">
                    {explainError}
                  </Note>
                </div>
              )}
            </div>
          )}
        </Card>

        {/* Structured report result */}
        {report && (
          <div className="mt-3">
            <Card
              icon="file-earmark-text"
              title="ملخص التقرير"
              sub="عرض منظم للمعلومات المستخرجة"
            >
              <Note t="blue" n="info-circle">
                {report.summary}
              </Note>

              {/* Extracted measurements */}
              <h6 className="mt-3 mb-3">
                القياسات المستخرجة
              </h6>

              {report.results.length === 0 && (
                <Note t="amber" n="exclamation-circle">
                  لم يتم التعرف على قياسات
                  مدعومة بشكل واضح.
                </Note>
              )}

              {report.results.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="border rounded-3 p-3 mb-2"
                >
                  <div className="d-flex justify-content-between align-items-center gap-3">
                    <div>
                      <strong className="d-block">
                        {item.arabicName}
                      </strong>

                      <span className="small text-secondary">
                        {item.name}
                      </span>
                    </div>

                    <div className="text-end" dir="ltr">
                      <strong className="fs-4">
                        {item.value}
                      </strong>

                      <div className="small text-secondary">
                        {item.unit}
                      </div>
                    </div>
                  </div>

                  <div className="small text-secondary mt-2">
                    قيمة مستخرجة غير مؤكدة طبياً.
                  </div>

                  <div
                    className="small text-secondary mt-1"
                    dir="auto"
                    style={{
                      overflowWrap: "anywhere",
                    }}
                  >
                    {item.originalLine}
                  </div>
                </div>
              ))}

              {/* Expandable details */}
              <button
                className="btn btn-outline-secondary w-100 mt-3"
                onClick={() => setShowDetails(!showDetails)}
              >
                <Icon
                  n={
                    showDetails
                      ? "chevron-up"
                      : "chevron-down"
                  }
                />{" "}
                {showDetails
                  ? "إخفاء التفاصيل"
                  : "عرض التفاصيل"}
              </button>

              {showDetails && (
                <div className="mt-3">
                  {approvedDetails.length === 0 ? (
                    <Note t="amber" n="exclamation-circle">
                      <b>
                        الشرح التعليمي في انتظار المراجعة الطبية.
                      </b>

                      <p className="mb-0 mt-2">
                        لا يتم عرض شرح طبي غير معتمد.
                        يمكنك مراجعة القياسات المستخرجة
                        مع الطبيب.
                      </p>
                    </Note>
                  ) : (
                    approvedDetails.map((term) => (
                      <div
                        key={term.id}
                        className="border rounded-3 p-3 mb-3"
                      >
                        <h6>{term.arabicName}</h6>

                        <p className="mb-2">
                          {term.summary}
                        </p>

                        <p className="mb-2">
                          {term.details}
                        </p>

                        <Note t="gray" n="info-circle">
                          {term.limitations}
                        </Note>

                        {term.source?.url?.startsWith(
                          "https://medlineplus.gov/"
                        ) && (
                          <a
                            className="small d-inline-block mt-2"
                            href={term.source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            المصدر الطبي: {term.source.title}
                          </a>
                        )}
                      </div>
                    ))
                  )}

                  {/* Approved questions only */}
                  {approvedQuestions.length > 0 && (
                    <div className="mt-3">
                      <h6>أسئلة مقترحة للطبيب</h6>

                      <Checks items={approvedQuestions} />
                    </div>
                  )}
                </div>
              )}

              {/* Unparsed report lines */}
              {Array.isArray(report.unparsedLines) &&
                report.unparsedLines.length > 0 && (
                  <div className="mt-3">
                    <h6>نصوص إضافية تحتاج مراجعة</h6>

                    <p className="small text-secondary">
                      هذه السطور لم يتم تحويلها
                      إلى قياسات منظمة.
                    </p>

                    <div
                      className="note gray"
                      dir="auto"
                      style={{
                        whiteSpace: "pre-wrap",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {report.unparsedLines.join("\n")}
                    </div>
                  </div>
                )}

              {/* Safety warnings */}
              {Array.isArray(report.warnings) &&
                report.warnings.length > 0 && (
                  <div className="mt-3">
                    <h6>تنبيهات مهمة</h6>

                    <Note t="amber" n="exclamation-circle">
                      <ul className="mb-0 ps-3">
                        {report.warnings.map(
                          (warning, index) => (
                            <li key={index} className="mb-1">
                              {warning}
                            </li>
                          )
                        )}
                      </ul>
                    </Note>
                  </div>
                )}

              <div className="mt-3">
                <Note t="red" n="exclamation-circle">
                  {report.disclaimer ||
                    "مساعد OncoCare ليس بديلاً عن الطبيب المعالج."}
                </Note>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Existing sidebar */}
      <div className="col-lg-6 d-grid gap-3 align-content-start">
        <Note t="amber" n="exclamation-circle">
          <b>تحقق آلي — ليس تشخيصاً</b>{" "}
          هذا المساعد يستخرج النصوص من صور التقارير
          وينظم المعلومات المستخرجة،
          ولا يقدم تشخيصاً أو وصفة أو توصية علاجية،
          ولا يغيّر الجرعات. اعتمدي على الطبيب والفريق
          السريري في تفسير النتائج.
        </Note>

        <Card
          icon="question-circle"
          title="قبل استخدام النص المستخرج"
          sub="تحققي من المصدر والتاريخ واقرئي التقرير الأصلي."
        >
          <Checks
            items={[
              "تأكدي من وضوح صورة التقرير واكتمالها.",
              "راجعي كل رقم ووحدة قياس مقابل الملف الأصلي.",
              "استخدمي بيانات تجريبية فقط في مرحلة التطوير.",
              "ناقشي تفسير النتائج مع الطبيب المعالج.",
            ]}
          />
        </Card>

        <Card
          title="تعذر قراءة الملف؟"
          sub="قد تكون الصورة غير واضحة أو صيغة الملف غير مناسبة."
        >
          <div className="d-flex flex-wrap gap-2">
            {[
              ["read", "عرض حالة تعذر القراءة"],
              ["type", "عرض حالة نوع غير مدعوم"],
              ["down", "عرض حالة عدم توفر الخدمة"],
            ].map(([k, t]) => (
              <Btn
                key={k}
                cls="btn-outline-secondary"
                onClick={() => setDemo(demos[k])}
              >
                {t}
              </Btn>
            ))}
          </div>

          {demo && (
            <div className="mt-3">
              <Note t="gray" n="info-circle">
                {demo}
              </Note>
            </div>
          )}
        </Card>
      </div>

      {/* Existing emergency notice */}
      <div className="col-12">
        <Note t="red" n="exclamation-circle">
          تحقق آلي — ليس تشخيصاً · لا وصفة علاجية ·
          لا تعديل للجرعات. OncoCare ليس خدمة طوارئ؛
          في الطوارئ اتصلي بالإسعاف المصري على{" "}
          <u>123</u> فوراً.
        </Note>
      </div>
    </div>
  );
}