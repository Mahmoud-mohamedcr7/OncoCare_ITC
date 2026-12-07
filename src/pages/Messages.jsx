import { Icon, Card, Tag, Emerg, Btn } from "../components/ui";
import { useCare } from "../context/CareContext.jsx";

export default function Messages() {
  const s = useCare();
  return (
    <div className="row g-3">
      <div className="col-lg-6">
        <Card icon="chat" title="مراسلات الرعاية" sub="الرسائل المسجلة في الملف المشترك.">
          <div className="d-flex flex-column gap-3 mb-3">
            {s.msgs.map((m, i) => (
              <div key={i} className={`msg ${m.me ? "align-self-start" : "other align-self-end"}`}>
                <strong className="small">{m.by}</strong> {m.urgent && <Tag t="red">أولوية عالية</Tag>}<div>{m.text}</div><div className="small text-secondary mt-2">{m.t}</div>
              </div>
            ))}
          </div>
          <Btn cls="btn-outline-secondary fw-bold py-2" onClick={() => s.go("chat")}>فتح محادثة الطبيب</Btn>
        </Card>
      </div>
      <div className="col-lg-6">
        <Card icon="send" title="ابدئي تواصلاً مناسباً" sub="للرسائل العادية أو الاستفسارات العاجلة.">
          <div className="row g-3 mb-3">
            <div className="col-6"><button className="card oc-card p-3 text-start w-100 h-100" onClick={() => s.go("chat")}><span className="ibox mb-2"><Icon n="chat" /></span><strong>رسالة للطبيب</strong><span className="small text-secondary">للاستفسارات غير الطارئة</span></button></div>
            <div className="col-6"><button className="card oc-card p-3 text-start w-100 h-100" onClick={() => s.go("chat")}><span className="ibox red mb-2"><Icon n="exclamation-circle" /></span><strong>تنبيه أولوية عالية</strong><span className="small text-secondary">لإيصال تحديث مهم؛ ليس للطوارئ</span></button></div>
          </div>
          <Emerg />
        </Card>
      </div>
    </div>
  );
}
