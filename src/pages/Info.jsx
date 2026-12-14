import { Icon, Card, Tag, Note, Checks, Btn } from "../components/ui";
import { pt, doc } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Info() {
  const s = useCare();
  return (
    <div className="row g-3">
      <div className="col-12"><Card title="خطط المتابعة المشتركة (تجريبية)">{s.plans.length ? <ul>{s.plans.map((p,i)=><li key={i}>{p}</li>)}</ul> : <p>لا توجد خطط متابعة جديدة.</p>}</Card></div>
      <div className="col-lg-6">
        <Card icon="people" title="اختيار المريض المفوّض" sub="لا تعرض القائمة إلا المرضى الذين منحوا حسابك موافقة صريحة.">
          <label className="fw-semibold small mb-1">المريض المرتبط</label>
          <select className="form-select mb-3 py-2"><option>{pt.name} — موافقة نشطة</option></select>
          <div className="d-flex gap-3 align-items-center border rounded-3 p-3 mb-3" style={{ background: "#f8f9fc" }}>
            <span className="av">{pt.ini}</span>
            <div><div className="eyebrow">المريض</div><strong className="fs-5">{pt.name}</strong><div className="small text-secondary mb-1">ملف المتابعة المشترك مع فريق الرعاية</div><Tag>تفويض نشط</Tag></div>
          </div>
          <Note t="amber" n="exclamation-circle"><b>خصوصية المريض</b> لا يمكن التبديل إلى مريض آخر قبل منحه موافقة صريحة وربطها بحسابك.</Note>
        </Card>
      </div>
      <div className="col-lg-6">
        <Card icon="lock" title="ما يمكنك رؤيته" sub="ملخص الأذونات الظاهرة لهذا الملف">
          <div className="mb-3"><Checks items={["الجدول المشارك للأدوية والمواعيد وحالة التنفيذ.", "السجلات التي أضافها المريض أو الطبيب أو المرافقة.", "الرسائل والتنبيهات اللازمة للتنسيق ضمن هذا الارتباط."]} /></div>
          {[["معلومات علاجية أساسية", "مسموح بالمشاهدة", "green"], ["تغيير اسم الدواء أو الجرعة", "غير مسموح", "gray"], ["مشاركة مع شخص آخر", "غير متاح", "gray"]].map(([k, v, t]) => (
            <div key={k} className="d-flex justify-content-between align-items-center py-2 border-top"><span className="text-secondary">{k}</span><Tag t={t}>{v}</Tag></div>
          ))}
        </Card>
      </div>
      <div className="col-lg-6">
        <Card icon="heart-pulse" title="حالة اليوم" sub="أحدث سجل متاح؛ لا يمثل تقييماً طبياً.">
          <div className="row g-3 mb-3">
            <div className="col-6"><div className="border rounded-3 p-3 h-100 bg-light"><div className="small text-secondary">شعور اليوم</div><strong className="fs-5">{s.notes[0].feel}</strong><div className="small text-secondary">تسجيل عرض لمتابعة الرعاية</div></div></div>
            <div className="col-6"><div className="border rounded-3 p-3 h-100 bg-light"><div className="small text-secondary">حالة الجرعات</div><strong className="fs-5">{s.rows.filter((r) => r.kind === "dose" && r.status === "confirmed").length} مؤكدة</strong><div className="small text-secondary">بانتظار متابعة أو تحتاج انتباهاً</div></div></div>
          </div>
          <button className="btn btn-link fw-bold text-dark p-0" onClick={() => s.go("symptoms")}>تسجيل ملاحظة نيابةً عن محمد <Icon n="arrow-left" /></button>
        </Card>
      </div>
      <div className="col-lg-6">
        <Card icon="heart-pulse" title="أشخاص فريق الرعاية" sub="التواصل مع الطبيب المعالج المسجل">
          <div className="d-flex align-items-center gap-3"><span className="av sm">أد</span><div className="flex-grow-1"><strong>{doc}</strong><div className="small text-secondary">الطبيب المعالج · المواعيد والقرارات العلاجية</div></div><Btn cls="btn-link fw-bold text-dark" onClick={() => s.go("chat")}>مراسلة</Btn></div>
        </Card>
      </div>
    </div>
  );
}
