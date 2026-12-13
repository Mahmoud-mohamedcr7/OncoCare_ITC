import { Icon, Card, Note, Emerg, Btn } from "../components/ui";
import { pt, doc } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Emergency() {
  const s = useCare();
  return (
    <>
      <div className="mb-3"><Emerg /></div>
      <section className="card oc-card p-4 mb-3 flex-row flex-wrap justify-content-between align-items-center gap-3" style={{ background: "#fdf3f2", borderColor: "#f3c9c5" }}>
        <div className="d-flex gap-3 align-items-center"><span className="ibox red"><Icon n="shield-exclamation" /></span><div><div className="eyebrow">للحالات التي تحتاج مساعدة فورية</div><h2 className="h3 mb-1">لا تنتظري رداً على الرسائل</h2><p className="small text-secondary mb-0">اتصلي بخدمات الطوارئ المحلية مباشرة، ثم أخبري الطبيب المعالج عند استقرار الوضع.</p></div></div>
        <a href="tel:123" className="btn btn-dark-red py-2 px-4"><Icon n="telephone" /> اتصال بالإسعاف 123</a>
      </section>
      <div className="row g-3 mb-3">
        <div className="col-lg-4"><Card icon="telephone" title="اتصال فوري" sub="الإسعاف في مصر"><a href="tel:123" className="btn btn-dark-red w-100 py-3 fw-bold mb-3">اتصال 123</a><p className="small text-secondary mb-0">تأكدي من موقع المريض واتبعي تعليمات موظف الطوارئ.</p></Card></div>
        <div className="col-lg-4"><Card icon="heart-pulse" title="الطبيب المعالج" sub={doc}><p className="text-secondary">رسالة الطبيب ليست مراقبة على مدار الساعة ولا تستبدل الطوارئ.</p><Btn cls="btn-outline-secondary fw-bold" onClick={() => s.go("chat")}>إرسال رسالة للطبيب</Btn></Card></div>
        <div className="col-lg-4"><Card icon="file-earmark-text" title="معلومات مفيدة للتجهيز" sub="أبقيها معك عند الاتصال"><ul className="small mb-0 d-grid gap-2"><li>اسم المريض: {pt.name}</li><li>الأدوية المسجلة ومواعيدها</li><li>آخر أعراض أو تغيرات لاحظتها</li><li>موقع المريض ورقم للاتصال بك</li></ul></Card></div>
      </div>
      <Note t="red" n="exclamation-circle"><b>تنبيه مهم</b> لا تنتظري معالجة التطبيق أو تحليل التقرير الآلي عند وجود طارئ. اتصلي بالإسعاف 123 أو رقم الطوارئ المحلي فوراً.</Note>
    </>
  );
}
