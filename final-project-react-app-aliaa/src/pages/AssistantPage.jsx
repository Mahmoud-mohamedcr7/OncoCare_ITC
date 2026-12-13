import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useToast } from "../hooks/useToast";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const topics = [
  "ما الأسئلة التي أجهزها لموعد فحص الدم؟",
  "ما معنى اختصار CBC بشكل عام؟",
  "كيف أدوّن الأعراض قبل موعد الطبيب؟",
];

const replies = {
  "ما الأسئلة التي أجهزها لموعد فحص الدم؟":
    "أسئلة عامة قد تفيدك: هل أحتاج إلى الصيام قبل التحليل؟ هل آخذ أدويتي كالمعتاد؟ متى تظهر النتيجة وكيف أستلمها؟ اسأل فريق الرعاية للتأكد.",
  "ما معنى اختصار CBC بشكل عام؟":
    "CBC اختصار لـ Complete Blood Count أي تعداد الدم الكامل، وهو فحص يقيس أنواع خلايا الدم. تفسير نتيجتك يكون مع طبيبك.",
  "كيف أدوّن الأعراض قبل موعد الطبيب؟":
    "دوّن اسم العرض ومتى بدأ وشدته من ١ إلى ١٠ وما الذي يزيده أو يخففه. يمكنك استخدام صفحة تتبع الأعراض ومشاركتها مع فريقك.",
};

const fallback =
  "أستطيع مساعدتك بمعلومات عامة وأسئلة تحضّرها لموعدك. لا أستطيع تفسير أعراضك أو نتائجك أو اقتراح علاج. اكتب سؤالك لفريق الرعاية الطبية ليجيب عن حالتك الشخصية.";

export default function AssistantPage() {
  useDocumentTitle("المساعد الذكي | OncoCare");
  const toast = useToast();

  const [messages, setMessages] = useState([
    {
      id: 1,
      who: "bot",
      text: "مرحباً، يمكنني مساعدتك في فهم مصطلحات عامة أو إعداد أسئلة لموعدك. ما الموضوع الذي تود معرفة المزيد عنه؟",
    },
  ]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [savedSummary, setSavedSummary] = useState(false);
  const chatBoxRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const ask = (question) => {
    setMessages((prev) => [...prev, { id: Date.now(), who: "user", text: question }]);
    setTyping(true);

    timerRef.current = setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, who: "bot", text: replies[question] || fallback },
      ]);
    }, 700);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    ask(text);
    setInput("");
  };

  const handleSaveSummary = () => {
    setSavedSummary(true);
    toast("تم حفظ الأسئلة المقترحة في النموذج التجريبي");
  };

  return (
    <>
      <PageHeader crumbTop="المساعد الذكي" crumbLabel="المساعد الذكي" title="المساعد الذكي" />

      <div className="notice amber">
        <i className="bi bi-exclamation-circle"></i>
        <span>
          <strong>معلومات تعليمية فقط</strong> هذا المساعد التجريبي لا يشخّص الحالات ولا يفسر نتائج
          التحاليل ولا يوصي بتغيير العلاج أو جرعاته. للحالات العاجلة اتصل بالإسعاف 123.
        </span>
      </div>

      <div className="row g-3 mt-1">
        <div className="col-lg-8">
          <div className="panel">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-stars"></i>
              </span>
              <div>
                <h3>محادثة تعليمية</h3>
                <p>مساعد افتراضي تجريبي · ليس طبيباً</p>
              </div>
            </div>

            <div className="bot-id">
              <span className="tile green">
                <i className="bi bi-stars"></i>
              </span>
              <div>
                <strong>رفيق OncoCare</strong>
                <small>يجيب بمعلومات عامة، ولا يرى ملفك الطبي.</small>
              </div>
              <span className="pill ms-auto">تجريبي</span>
            </div>

            <div className="chat-box" id="chatBox" ref={chatBoxRef}>
              {messages.map((msg) => (
                <div key={msg.id} className={`bubble ${msg.who}`}>
                  {msg.text}
                </div>
              ))}
              {typing && (
                <div className="bubble bot typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              )}
            </div>

            <form className="chat-form" id="chatForm" onSubmit={handleSubmit}>
              <input
                className="form-control care-input"
                id="chatInput"
                type="text"
                placeholder="مثال: ما معنى تعداد الدم الكامل؟"
                autoComplete="off"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button className="btn-care" type="submit">
                <i className="bi bi-send"></i> إرسال
              </button>
            </form>
            <small className="text-muted">لا تحفظ المحادثة ولا تُرسل إلى جهة طبية حقيقية.</small>
          </div>
        </div>

        <div className="col-lg-4 side-stack">
          <div className="panel mb-3">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-info-circle"></i>
              </span>
              <div>
                <h3>مواضيع آمنة للبدء</h3>
              </div>
            </div>
            {topics.map((topic) => (
              <button
                key={topic}
                className="topic-btn"
                type="button"
                onClick={() => ask(topic)}
              >
                {topic} <i className="bi bi-arrow-left"></i>
              </button>
            ))}
          </div>

          <div className="panel mb-3">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-file-earmark-text"></i>
              </span>
              <div>
                <h3>ملخص تعليمي محفوظ</h3>
                <p>لا يتضمن تقييماً لحالتك</p>
              </div>
            </div>
            <div id="summaryText" className={`${savedSummary ? "" : "text-muted "}mb-3`}>
              {savedSummary ? (
                <ul className="summary-list">
                  {topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              ) : (
                "لا يوجد ملخص محفوظ. احفظ قائمة أسئلة عامة لتأخذها إلى موعدك."
              )}
            </div>
            <button
              className="btn-outline-care"
              id="saveSummary"
              type="button"
              onClick={handleSaveSummary}
            >
              <i className="bi bi-check2"></i> حفظ أسئلة مقترحة
            </button>
          </div>

          <div className="panel">
            <div className="panel-head">
              <div>
                <h3>سؤال عن حالتك؟</h3>
              </div>
            </div>
            <p className="text-muted">فريق الرعاية الذي يعرف ملفك هو الأنسب للإجابة عن الأسئلة الشخصية.</p>
            <Link className="btn-outline-care" to="/messages">
              <i className="bi bi-chat"></i> تواصل مع الطبيب
            </Link>
          </div>
        </div>
      </div>

      <EmergencyNotice />
    </>
  );
}
