import { useDemoData, seeds } from "../shared/store.js";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const medications = [
  {
    name: "أوندانسيترون",
    dose: "· ٨ ملغ",
    schedule: "موعدها ٨:٠٠ ص · حسب الخطة المسجلة",
    recordedBy: "سجّلها سارة محمد أحمد · ٨:٠٥ ص",
  },
  {
    name: "ميتوكلوبراميد",
    dose: "· ١٠ ملغ",
    schedule: "موعدها ١٠:٠٠ م · قبل الوجبات وفق وصف الطبيب",
    recordedBy: "سجّلها محمد أحمد السيد · ٧:٥٤ م",
  },
  {
    name: "فيتامين د",
    dose: "· ١٠٠٠ وحدة",
    schedule: "موعدها ٦:٠٠ م · مرة يومياً",
    recordedBy: "سجّلها محمد أحمد السيد · ٧:٥٤ م",
  },
  {
    name: "مسكّن",
    dose: "· حسب وصف الطبيب",
    schedule: "موعدها عند الحاجة · اتبع التعليمات المسجلة من الطبيب",
    recordedBy: "سجّلها محمد أحمد السيد · ٧:٥٤ م",
  },
];

export default function MedicationsPage() {
  useDocumentTitle("الأدوية | OncoCare");
  const [rows] = useDemoData("rows", seeds.rows);
  const medications = rows.filter(r=>r.kind==="dose").map(r=>({name:r.name,dose:r.dose,schedule:`${r.time} · ${r.note}`,recordedBy:r.by||"—",status:r.status}));

  return (
    <>
      <PageHeader crumbTop="الأدوية" crumbLabel="الأدوية" title="الأدوية" />

      <div className="notice amber">
        <i className="bi bi-exclamation-circle"></i>
        <span>
          <strong>الأدوية تحت إشراف الطبيب</strong> هذه القائمة للمتابعة فقط. لا يمكن تعديل الأدوية
          أو جرعاتها من هنا، ولا تأخذ جرعة مضاعفة لتعويض جرعة فائتة؛ تواصل مع طبيبك إذا لزم الأمر.
        </span>
      </div>

      <section className="row g-3 mt-1">
        <div className="col-md-4">
          <div className="stat">
            <div>
              <small>تم تسجيلها اليوم</small>
              <strong>{medications.filter(m=>m.status==="confirmed").length}</strong>
              <small>حسب سجل اليوم</small>
            </div>
            <span className="tile green">
              <i className="bi bi-check-circle"></i>
            </span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat">
            <div>
              <small>تحتاج متابعة</small>
              <strong>{medications.filter(m=>m.status!=="confirmed").length}</strong>
              <small>راجع التوقيت والتعليمات</small>
            </div>
            <span className="tile amber">
              <i className="bi bi-clock"></i>
            </span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat">
            <div>
              <small>إجمالي عناصر الجدول</small>
              <strong>{medications.length}</strong>
              <small>أدوية مسجلة للخطة</small>
            </div>
            <span className="tile navy">
              <i className="bi bi-capsule-pill"></i>
            </span>
          </div>
        </div>
      </section>

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-capsule-pill"></i>
          </span>
          <div>
            <h3>جدول الجرعات</h3>
            <p>سجّل ما حدث فقط، أو أبلغ عن جرعة فائتة</p>
          </div>
        </div>

        {medications.map((med) => (
          <div key={med.name} className="list-row">
            <span className="tile green">
              <i className="bi bi-capsule-pill"></i>
            </span>
            <div>
              <h4>
                {med.name} <span className="dose">{med.dose}</span>
              </h4>
              <small>{med.schedule}</small>
              <small>{med.recordedBy}</small>
            </div>
            <span className={`badge-soft ${med.status==="confirmed"?"green":"amber"}`}>{med.status==="confirmed"?"تم التأكيد":"تحتاج متابعة"}</span>
          </div>
        ))}

        <div className="notice amber">
          <i className="bi bi-shield-check"></i>
          <span>
            <strong>جرعة فائتة؟</strong> لا تأخذ جرعة مضاعفة، وتواصل مع طبيبك إذا لزم الأمر.
          </span>
        </div>
      </div>

      <div className="panel mt-3">
        <div className="panel-head">
          <div>
            <h3>تعليمات المتابعة</h3>
          </div>
        </div>
        <p className="text-muted">
          إذا كانت الجرعة أو تعليماتها غير واضحة، اسأل فريق الرعاية قبل اتخاذ أي إجراء. تسجيل
          الجرعة لا يغيّر الخطة العلاجية ولا يستبدل الوصفة.
        </p>
        
      </div>

      <EmergencyNotice />
    </>
  );
}
