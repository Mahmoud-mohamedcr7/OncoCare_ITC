import { useState } from "react";
import { Icon, Card, Note, Emerg } from "../components/ui";
import { doc } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Chat() {
  const s = useCare();
  const [text, setText] = useState("");
  const [urgent, setUrgent] = useState(false);
  const send = (u) => { if (!text.trim()) return s.toast("اكتبي رسالة أولاً."); s.send(text.trim(), u || urgent); setText(""); setUrgent(false); };
  return (
    <div className="row g-3">
      <div className="col-lg-6">
        <Card icon="chat" title={`محادثة الرعاية مع ${doc}`} sub="اكتبي رسالة موجزة، واحتفظي بالتفاصيل الصحية الضرورية فقط.">
          <div className="note gray mb-3"><Icon n="circle-fill" c="text-secondary" />الطبيب غير متصل الآن · تُسجل الرسالة وتُعرض عند عودته</div>
          <div className="d-flex flex-column gap-3 mb-3">
            {s.msgs.map((m, i) => (
              <div key={i} className={`msg ${m.me ? "align-self-start" : "other align-self-end"}`}>
                <strong className="d-block small">{m.by}{m.urgent && " · أولوية عالية"}</strong>{m.text}<div className="small text-secondary mt-2">{m.t}</div>
              </div>
            ))}
          </div>
          <label className="fw-semibold mb-1">رسالتك إلى فريق الرعاية</label>
          <textarea className="form-control mb-2" rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="مثال: هل يحتاج موعد التحليل إلى تحضير خاص؟" />
          {urgent && <div className="mb-2"><Note t="amber" n="exclamation-circle">ستُرسل الرسالة كتنبيه أولوية عالية.</Note></div>}
          <div className="d-flex gap-2"><button className="btn btn-red" onClick={() => send(false)}><Icon n="send" /> إرسال الرسالة</button><button className="btn btn-dark-red" onClick={() => send(true)}><Icon n="exclamation-circle" /> تنبيه أولوية عالية</button></div>
        </Card>
      </div>
      <div className="col-lg-6 d-grid gap-3 align-content-start">
        <Emerg />
        <Card icon="shield-exclamation" title="التنبيه العاجل" sub="ليس بديلاً عن الاتصال بخدمات الطوارئ.">
          <p>استخدميه لإيصال رسالة أولوية عالية إلى الطبيب، لا لطلب الإسعاف. سيظهر سبب التنبيه ونصك المختصر في سجل التواصل.</p>
          <button className="btn btn-dark-red" onClick={() => { setUrgent(true); setText((t) => t || "أحتاج مراجعة عاجلة لحالة محمد: "); }}><Icon n="exclamation-circle" /> إعداد تنبيه عاجل</button>
        </Card>
        <Card title="تحتاجين رداً سريعاً؟" sub="الطبيب قد لا يرى الرسالة فوراً.">
          <a href="tel:123" className="btn w-100 py-3 fw-bold fs-5 border" style={{ background: "#fdeeed", color: "#a32018", borderColor: "#f3c9c5" }}><Icon n="telephone" /> اتصلي بالإسعاف 123</a>
          <button className="btn btn-link fw-bold text-dark p-0 mt-3" onClick={() => s.go("emergency")}>معلومات الطوارئ <Icon n="arrow-left" /></button>
        </Card>
      </div>
    </div>
  );
}
