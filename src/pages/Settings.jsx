import { Icon, Card, Note, Switch, KV, Btn } from "../components/ui";
import { me, pt, doc } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Settings() {
  const s = useCare();
  const P = s.prefs, set = s.setPref;
  return (
    <div className="row g-3">
      <div className="col-lg-6">
        <Card icon="person" title="حساب المرافقة" sub="بياناتك لا تغيّر ملف المريض.">
          <div className="d-flex gap-3 align-items-center border rounded-3 p-3 bg-light mb-3"><span className="av">{me.ini}</span><div><div className="eyebrow">مرافقة المريض</div><strong className="fs-5">{me.name}</strong><div className="small text-secondary">الابنة · الحساب الحالي</div></div></div>
          <KV k="المريض المرتبط" v={pt.name} /><KV k="الطبيب المعالج" v={doc} />
          <Btn cls="btn-outline-secondary fw-semibold mt-3" onClick={() => s.toast("مراجعة تجريبية — لا توجد بيانات إضافية.")}>مراجعة بيانات الحساب</Btn>
        </Card>
      </div>
      <div className="col-lg-6 d-grid gap-3 align-content-start">
        <Card icon="bell" title="تفضيلات إشعاراتي" sub="تخص حسابك كمرافقة فقط.">
          <Switch label="بريد إلكتروني" checked={P.email} onChange={(v) => set("email", v)} />
          <Switch label="رسائل نصية" checked={P.sms} onChange={(v) => set("sms", v)} disabled />
          <Switch label="تحديثات الارتباط" checked={P.linkUpd} onChange={(v) => set("linkUpd", v)} />
        </Card>
        <Card icon="lock" title="الخصوصية والتفويض" sub="اطلعي على نطاق المشاركة الحالي.">
          <Switch label="إظهار تنبيهات المريض المشتركة" sub="لا يغير هذا تفضيلات أو قنوات حساب المريض." checked={P.shared} onChange={(v) => set("shared", v)} />
          <div className="my-3"><Note t="gray">يستطيع محمد تعديل مشاركته أو إيقاف الارتباط في أي وقت.</Note></div>
          <button className="btn btn-link fw-bold text-dark p-0" onClick={() => s.go("links")}>إدارة الارتباط <Icon n="arrow-left" /></button>
        </Card>
        <Card icon="gear" title="التفضيلات المحلية" sub="حالة النموذج محفوظة على هذا الجهاز.">
          <Btn cls="btn-outline-secondary fw-semibold" onClick={() => s.toast("تم حفظ تفضيلاتك على هذا الجهاز.")}>حفظ تفضيلاتي</Btn>
          <p className="small text-secondary mt-3 mb-0">لا يحتوي هذا النموذج على حسابات أو قنوات إرسال فعلية.</p>
        </Card>
      </div>
    </div>
  );
}
