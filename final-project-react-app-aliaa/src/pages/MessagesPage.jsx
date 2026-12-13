import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useToast } from "../hooks/useToast";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const initialMessages = [
  {
    id: 1,
    sender: "سارة محمد أحمد",
    time: "١٠:٢٠ ص",
    body: "صباح الخير دكتور، أرفقت نتيجة التحليل الأخيرة.",
    mine: false,
    priority: false,
    statusText: "تمت القراءة",
  },
  {
    id: 2,
    sender: "د. أحمد حسن الشافعي",
    time: "١٠:٣٢ ص",
    body: "شكراً يا سارة، سأراجعها قبل موعد المتابعة.",
    mine: false,
    priority: false,
    statusText: "تمت القراءة",
  },
  {
    id: 3,
    sender: "سارة محمد أحمد",
    time: "٨:٢٧ ص",
    body: "ألاحظ أن محمد يشعر بإرهاق أشد من المعتاد منذ مساء أمس، أرجو مراجعة رسالتي والتواصل معنا عند الإمكان.",
    mine: false,
    priority: true,
    statusIcon: true,
    statusText: "تم الإرسال — جارٍ التسليم",
  },
  {
    id: 4,
    sender: "محمد أحمد السيد",
    time: "٨:١٠ م",
    body: "قوية",
    mine: true,
    priority: false,
    statusText: "تمت القراءة",
  },
];

export default function MessagesPage() {
  useDocumentTitle("الرسائل | OncoCare");
  const toast = useToast();

  const [messages, setMessages] = useState(initialMessages);
  const [text, setText] = useState("");
  const [isPriority, setIsPriority] = useState(false);
  const threadRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body || body.length > 2000) {
      toast("أدخل رسالة من 1 إلى 2000 حرف");
      textRef.current?.focus();
      return;
    }

    const time = new Date().toLocaleTimeString("ar-EG", { hour: "numeric", minute: "2-digit" });

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "محمد أحمد السيد",
        time,
        body,
        mine: true,
        priority: isPriority,
        statusIcon: isPriority,
        statusText: isPriority ? "أولوية للفريق — جارٍ التسليم" : "تمت القراءة",
      },
    ]);

    setText("");
    setIsPriority(false);
    toast("تم إرسال الرسالة في النموذج التجريبي");
  };

  return (
    <>
      <PageHeader crumbTop="الرسائل" crumbLabel="الرسائل" title="الرسائل" />

      <div className="notice amber">
        <i className="bi bi-exclamation-circle"></i>
        <span>
          <strong>الرسائل ليست للطوارئ</strong> قد يتأخر الرد. إذا كانت الحالة طارئة فاتصل بالإسعاف
          123. لا ترسل تفاصيل عاجلة عبر الرسائل وتوقع استجابة فورية.
        </span>
      </div>

      <div className="care-bar mt-3">
        <span className="avatar navy">دأ</span>
        <div>
          <strong>فريق رعاية د. أحمد حسن الشافعي</strong>
          <small>الرد عبر التطبيق غير فوري</small>
        </div>
        <Link className="panel-link ms-auto" to="/care-team">
          <i className="bi bi-chevron-left"></i> فريق الرعاية
        </Link>
      </div>

      <form className="panel mt-3" id="messageForm" onSubmit={handleSubmit}>
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-chat"></i>
          </span>
          <div>
            <h3>محادثة الرعاية</h3>
            <p>رسائلك المسجلة في النموذج التجريبي</p>
          </div>
        </div>

        <div className="thread" id="thread" ref={threadRef}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`msg${msg.mine ? " mine" : ""}${msg.priority ? " priority" : ""}`}
            >
              <div className="msg-top">
                <strong>{msg.sender}</strong>
                <span className="msg-time">{msg.time}</span>
              </div>
              <p>{msg.body}</p>
              <small className="msg-status">
                {msg.statusIcon && (
                  <>
                    <i className="bi bi-shield-check"></i>{" "}
                  </>
                )}
                {msg.statusText}
              </small>
            </div>
          ))}
        </div>

        <label className="form-label mt-3" htmlFor="msgText">
          رسالتك
        </label>
        <textarea maxLength={2000}
          ref={textRef}
          className="form-control care-input"
          id="msgText"
          rows="3"
          placeholder="اكتب سؤالك أو التحديث الذي تود مشاركته..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        <div className="form-check mt-2">
          <input
            className="form-check-input"
            type="checkbox"
            id="msgPriority"
            checked={isPriority}
            onChange={(e) => setIsPriority(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="msgPriority">
            أضف علامة أولوية للفريق (لا تعني استجابة فورية)
          </label>
        </div>

        <div className="send-row">
          <small className="text-muted">لا تشارك معلومات طارئة عبر الرسائل.</small>
          <button className="btn-care" type="submit">
            <i className="bi bi-send"></i> إرسال الرسالة
          </button>
        </div>
      </form>

      <EmergencyNotice />
    </>
  );
}
