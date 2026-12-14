import { Icon, Card, Tag, Note, Switch, Btn } from "../components/ui";
import { useCare } from "../context/CareContext.jsx";

export default function Alerts() {
  const s = useCare();
  const unread = s.alerts.filter((a) => !a.read).length;
  const P = s.prefs, set = s.setPref;
  return (
    <div className="row g-3">
      <div className="col-12"><div className="alert alert-info">رسائل الطبيب غير المقروءة: {Math.max(0,s.msgs.filter(m=>!m.me).length-s.careRead)} <button className="btn btn-link" onClick={()=>s.go("chat")}>عرض المحادثة</button></div></div>
      <div className="col-lg-6">
        <Card icon="bell" title={`تنبيهات ملف محمد (${unread} غير مقروء)`} sub="تعرض هذه التنبيهات معلومات شاركها المريض في الملف.">
          {s.alerts.map((a) => (
            <div key={a.id} className="d-flex gap-3 align-items-start border rounded-3 p-3 mb-2 bg-light">
              <span className={`ibox ${a.tone === "blue" ? "blue" : a.tone === "amber" ? "amber" : ""}`}><Icon n="bell" /></span>
              <div className="flex-grow-1"><strong>{a.title}</strong><div className="small text-secondary">{a.text}</div><div className="small text-secondary">{a.when}</div></div>
              {a.read ? <Tag t="gray">مقروء</Tag> : <Btn cls="btn-link btn-sm fw-bold text-dark" onClick={() => s.readAlert(a.id)}>تحديد كمقروء</Btn>}
            </div>
          ))}
        </Card>
      </div>
      <div className="col-lg-6 d-grid gap-3 align-content-start">
        <Card icon="person" title="تنبيهات حسابي كمرافقة" sub="تفضيلاتك الشخصية لا تغيّر قنوات المريض.">
          <Switch label="البريد الإلكتروني لي" sub="رسائل تخص ارتباطك أو نشاطك كمرافقة." checked={P.email} onChange={(v) => set("email", v)} />
          <Switch label="الرسائل النصية لي" sub="تذكيراتك الشخصية عند توفرها في النموذج." checked={P.sms} onChange={(v) => set("sms", v)} disabled />
        </Card>
        <Card icon="eye" title="مشاركة تنبيهات المريض" sub="احترمي تفضيلات محمد؛ تعديل مشاركة المريض من ملفه.">
          <Switch label="عرض التنبيهات التي شاركها المريض" sub="إيقافها يخفيها عن لوحة المرافقة ولا يغيّر إعداد المريض." checked={P.shared} onChange={(v) => set("shared", v)} />
          <div className="my-3"><Note t="gray" n="lock">قنوات الإشعار التي تخص حساب المريض وحده لا يمكن تعديلها من حسابك.</Note></div>
          <Switch label="إشعار عند تحديث الملف المشترك" sub="تنبيه داخل هذه اللوحة عند إضافة سجل جديد." checked={P.fileUpd} onChange={(v) => set("fileUpd", v)} />
        </Card>
      </div>
    </div>
  );
}
