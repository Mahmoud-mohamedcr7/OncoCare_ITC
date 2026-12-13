import { useState, useRef, useEffect } from "react";
import { Icon, Card, Note, Checks } from "../components/ui";
import { useCare } from "../context/CareContext.jsx";
import "./AiReview.css";
const API_URL = import.meta.env.VITE_AI_API_URL || "";
export default function AiReview() {
  const s = useCare();

  const [step, setStep] = useState(1);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([]);
  const [asking, setAsking] = useState(false);
  const [sentFile, setSentFile] = useState("");
  const [reportPosition, setReportPosition] = useState(0);
  const [preview, setPreview] = useState("");
  useEffect(() => { if (!file) { setPreview(""); return; } const url = URL.createObjectURL(file); setPreview(url); return () => URL.revokeObjectURL(url); }, [file]);
  const picker = useRef(null);
  const feed = useRef(null);

  // Educational report states
  const [reviewed, setReviewed] = useState(false);
  const [explaining, setExplaining] = useState(false);
  const [report, setReport] = useState(null);
  const [explainError, setExplainError] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [showRaw, setShowRaw] = useState(false);

  const busy = loading || explaining || asking;

  // Reset previous report information
  const resetReport = () => {
    setResult("");
    setReport(null);
    setReviewed(false);
    setExplainError("");
    setShowDetails(false);
    setShowRaw(false);
  };

  // Select and validate report image
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];

    resetReport();
    setSentFile("");
    setError("");
    setStep(1);

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (!["image/jpeg", "image/png"].includes(selectedFile.type)) {
      setFile(null);
      setError("نوع الملف غير مدعوم. اختار صورة JPG أو PNG.");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 4 * 1024 * 1024) {
      setFile(null);
      setError("حجم الصورة يجب ألا يتجاوز 4 ميجابايت.");
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  // Extract text using the existing OCR endpoint
  const start = async () => {
    if (!file) {
      s.toast("اختار صورة تقرير أولاً.");
      return;
    }

    if (busy) return;

    resetReport();
    setSentFile(file.name);
    setReportPosition(messages.length);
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
      await explainReport(data.extractedText);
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
  const explainReport = async (text = result) => {
    if (typeof text !== "string" || !text.trim()) {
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
            extractedText: text,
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

  useEffect(() => { if (feed.current) feed.current.scrollTop = feed.current.scrollHeight; }, [messages, loading, explaining, asking, result, report, error, sentFile]);
  const newChat = () => { if (busy) return; resetReport(); setMessages([]); setDraft(""); setFile(null); setSentFile(""); setError(""); setStep(1); if (picker.current) picker.current.value = ""; };
  const reviewEnabled = import.meta.env.VITE_ONCOCARE_REVIEW === "1";
  const send = async (e) => {
    e.preventDefault(); if (busy) return;
    if (file && !sentFile) { if (draft.trim()) { setError("أرسل الصورة أولاً دون سؤال، ثم اكتب سؤالك بعد مراجعتها."); return; } await start(); return; }
    const question = draft.trim(); if (!question) return;
    setDraft(""); setError(""); setMessages(m => [...m, {role:"user", text:question}]); setAsking(true);
    const wait = new Promise(resolve => setTimeout(resolve, 5000));
    try {
      const response = await fetch(`${API_URL}/api/chat`, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({message:question,review:reviewEnabled,previous:messages.filter(m=>m.role==="user").at(-1)?.text})});
      const data = await response.json(); if (!response.ok) throw new Error("تعذر الاتصال بالمساعد.");
      const text = ["educational_only", "site_help", "medical_review_draft", "general_ai_education"].includes(data.status) && typeof data.answer === "string" ? data.answer : data.status === "retrieval_unavailable" ? "خدمة الذكاء الاصطناعي غير متاحة مؤقتًا. حاول مرة أخرى لاحقًا." : data.status === "needs_medical_review" ? "الشرح الطبي في انتظار المراجعة الطبية. لا يتم عرض محتوى غير معتمد." : "لا يتوفر شرح تعليمي معتمد لهذا السؤال. يمكنك سؤال الطبيب أو كتابة اسم مصطلح طبي محدد.";
      await wait;
      setMessages(m => [...m, {role:"assistant", text, synthetic:data.status === "medical_review_draft", sources:data.sources, source:data.status === "site_help" ? data.source?.title : data.status === "educational_only" ? data.terms?.[0]?.source?.title : null}]);
    } catch { await wait; setMessages(m => [...m, {role:"assistant", text:"تعذر الاتصال بالمساعد. حاول مرة أخرى."}]); } finally { setAsking(false); }
  };
  return (
    <section className="oc-card ai-chat" dir="rtl">
      <header className="ai-head"><span className="ibox red"><Icon n="robot" /></span><div className="flex-grow-1"><strong>OncoCare AI Assistant</strong><div className="small text-secondary">مساعد لفهم التقارير الطبية</div></div><button className="btn btn-outline-secondary" onClick={newChat} disabled={busy}><Icon n="plus-lg" /> محادثة جديدة</button></header>
      
      <div className="ai-feed" ref={feed} aria-busy={busy}>
        {!sentFile && !messages.length && <div className="ai-welcome"><span className="ibox red mx-auto"><Icon n="stars" /></span><h2>أهلاً بك في OncoCare AI</h2><p className="text-secondary">كيف يمكنني مساعدتك اليوم؟</p><div className="ai-prompts">{[["file-earmark-image","فهم تقرير طبي"],["scan","استخراج نتائج التحاليل"],["chat-dots","شرح مصطلح طبي"],["clipboard","أسئلة للطبيب"]].map(([icon,label],i)=><button key={label} className="ai-prompt" onClick={()=> i<2 ? picker.current?.click() : setDraft(i===2?"ما معنى الهيموجلوبين؟":"ما الأسئلة التي يمكنني طرحها على الطبيب؟")}><Icon n={icon}/><span>{label}</span></button>)}</div></div>}
        {messages.slice(0, sentFile ? reportPosition : 0).map((m,i)=>m.role==="user"?<div key={i} className="ai-user" dir="auto">{m.text}</div>:<div key={i} className="ai-assistant"><span className="ibox red"><Icon n="robot"/></span><div className="ai-content" dir="auto"><div dir="auto" style={{unicodeBidi:"plaintext",textAlign:"start"}}>{m.text}</div>{(m.sources?.length || m.source) ? <details className="small text-secondary mt-2"><summary>المصادر</summary>{m.sources?.map((source,j)=><small key={j} className="d-block text-secondary" dir="auto">{source.title} {/^https:\/\/(www\.cancer\.gov|medlineplus\.gov)\//.test(source.url||"") && <a href={source.url} target="_blank" rel="noreferrer">المصدر</a>}</small>)}{m.source && <small className="d-block text-secondary mt-2" dir="ltr">Source: {m.source}</small>}</details> : null}</div></div>)}
        {sentFile && <><div className="ai-user"><Icon n="file-earmark-image" /> {sentFile}{preview && <img src={preview} alt="صورة التقرير المرفق" style={{display:"block",maxWidth:"100%",maxHeight:240,objectFit:"contain",marginTop:8}} />}</div><div className="ai-assistant"><span className="ibox red"><Icon n="robot"/></span><div className="ai-content">{explaining && <p role="status">جاري تجهيز الملخص…</p>}{loading && <p role="status">جاري قراءة التقرير… قد يستغرق ذلك بعض الوقت.</p>}
          {/* Extracted text */}
          {step === 3 && result && (
            <div className="mt-3">
              <Note t="blue" n="check-circle">
                <b>تم استخراج النص من الصورة.</b>

                <p className="mb-0 mt-2">
                  راجع القيم والوحدات مع التقرير الأصلي؛ الاستخراج قد يخطئ.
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

              {explainError && (
                <div className="mt-3">
                  <Note t="red" n="exclamation-circle">
                    {explainError}
                  </Note>
                </div>
              )}
            </div>
          )}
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

                        {(term.source?.url?.startsWith("https://medlineplus.gov/") || term.source?.url?.startsWith("https://www.cancer.gov/")) && (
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

            </Card>
          </div>
        )}
</div></div></>}
        {messages.slice(sentFile ? reportPosition : 0).map((m,i)=>m.role==="user"?<div key={i} className="ai-user" dir="auto">{m.text}</div>:<div key={i} className="ai-assistant"><span className="ibox red"><Icon n="robot"/></span><div className="ai-content" dir="auto"><div dir="auto" style={{unicodeBidi:"plaintext",textAlign:"start"}}>{m.text}</div>{(m.sources?.length || m.source) ? <details className="small text-secondary mt-2"><summary>المصادر</summary>{m.sources?.map((source,j)=><small key={j} className="d-block text-secondary" dir="auto">{source.title} {/^https:\/\/(www\.cancer\.gov|medlineplus\.gov)\//.test(source.url||"") && <a href={source.url} target="_blank" rel="noreferrer">المصدر</a>}</small>)}{m.source && <small className="d-block text-secondary mt-2" dir="ltr">Source: {m.source}</small>}</details> : null}</div></div>)}
        {asking && <p role="status" className="text-secondary">جاري تجهيز الرد…</p>}
        {error && <Note t="red" n="exclamation-circle">{error}{sentFile && !result && <button className="btn btn-outline-secondary ms-2" disabled={busy} onClick={start}>إعادة المحاولة</button>}</Note>}
      </div>
      <form className="ai-compose" onSubmit={send}>
        {file && !sentFile && <div className="ai-attachment"><Icon n="file-earmark-image"/> {file.name}<button type="button" className="btn btn-sm" onClick={()=>{setFile(null); if(picker.current)picker.current.value="";}} disabled={busy} aria-label="إزالة المرفق"><Icon n="x-lg"/></button></div>}
        <textarea rows={2} maxLength={2000} value={draft} onChange={e=>setDraft(e.target.value)} disabled={busy} placeholder="اكتب سؤالك أو أرفق صورة تقرير…" aria-label="رسالة" />
        <div className="ai-actions"><input ref={picker} type="file" accept=".jpg,.jpeg,.png" hidden onChange={handleFileChange} disabled={busy || Boolean(sentFile)}/><button type="button" className="btn btn-outline-secondary" disabled={busy || Boolean(sentFile)} onClick={()=>picker.current?.click()}><Icon n="paperclip"/> إرفاق صورة</button><small className="text-secondary">JPG / PNG · 4 MB</small><button type="submit" className="btn btn-red ms-auto" disabled={busy || (!draft.trim() && (!file || Boolean(sentFile)))}><Icon n="arrow-up"/> إرسال</button></div>
      </form>
      <div className="ai-footer">نسخة تجريبية — معلومات طبية غير مراجعة، للتثقيف فقط — لا ترفع بيانات مرضى حقيقية. لا تشخيص أو وصفة أو تعديل جرعات. في الطوارئ اتصل بالإسعاف 123.</div>
    </section>
  );
}


