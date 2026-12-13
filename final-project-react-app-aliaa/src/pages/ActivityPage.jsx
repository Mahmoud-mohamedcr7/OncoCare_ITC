import { Link } from "react-router-dom";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const activities = [
  { title: "تسجيل ملاحظة يومية جديدة", who: "محمد أحمد السيد", time: "٨:١٢ م", role: "patient" },
  { title: "تسجيل ملاحظة يومية جديدة", who: "محمد أحمد السيد", time: "٨:١١ م", role: "patient" },
  { title: "إرسال رسالة إلى فريق الرعاية", who: "محمد أحمد السيد", time: "٨:١١ م", role: "patient" },
  { title: "إرسال رسالة إلى فريق الرعاية", who: "محمد أحمد السيد", time: "٨:١٠ م", role: "patient" },
  { title: "إرسال طلب موعد جديد", who: "محمد أحمد السيد", time: "٨:٠٩ م", role: "patient" },
  { title: "تأكيد تناول مسكّن", who: "محمد أحمد السيد", time: "٧:٥٤ م", role: "patient" },
  { title: "تأكيد تناول فيتامين د", who: "محمد أحمد السيد", time: "٧:٥٤ م", role: "patient" },
  { title: "تأكيد تناول ميتوكلوبراميد", who: "محمد أحمد السيد", time: "٧:٥٤ م", role: "patient" },
  { title: "تأكيد تناول أوندانسيترون", who: "سارة محمد أحمد", time: "٨:٠٥ ص", role: "team" },
  { title: "رفع تقرير الأشعة المقطعية", who: "سارة محمد أحمد", time: "أمس، ٢:١٢ م", role: "team" },
];

const roles = {
  patient: { label: "المريض", color: "gray" },
  team: { label: "المرافق / الفريق", color: "blue" },
};

export default function ActivityPage() {
  useDocumentTitle("سجل نشاط المرافق | OncoCare");

  return (
    <>
      <PageHeader
        crumbTop="سجل نشاط المرافق"
        crumbLabel="سجل نشاط المرافق"
        title="سجل نشاط المرافق"
      />

      <div className="notice blue">
        <i className="bi bi-info-circle"></i>
        <span>
          <strong>شفافية سجل الرعاية</strong> يعرض هذا السجل الأنشطة المسجلة في النموذج، بما فيها
          الإجراء والشخص الذي سجّله.
        </span>
      </div>

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-activity"></i>
          </span>
          <div>
            <h3>نشاط المرافق والفريق</h3>
            <p>
              <span id="activityCount">{activities.length}</span> نشاطاً · الأحدث أولاً
            </p>
          </div>
        </div>

        <div id="activityList">
          {activities.map((item, idx) => (
            <div key={idx} className="list-row">
              <span className="tile navy">
                <i className="bi bi-activity"></i>
              </span>
              <div>
                <h4>{item.title}</h4>
                <small>
                  {item.who} · {item.time}
                </small>
              </div>
              <span className={`badge-soft ${roles[item.role].color}`}>
                {roles[item.role].label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="panel mt-3">
        <div className="panel-head">
          <div>
            <h3>أنشطة مسجلة للتوضيح</h3>
            <p>التفاصيل التي قد تظهر بعد التفاعل</p>
          </div>
        </div>

        <ul className="info-list">
          <li>
            <i className="bi bi-check-circle"></i> تسجيل تناول دواء أو ملاحظة يومية.
          </li>
          <li>
            <i className="bi bi-file-earmark-arrow-up"></i> إضافة ملف أو إرسال رسالة لفريق الرعاية.
          </li>
          <li>
            <i className="bi bi-calendar3"></i> طلب موعد أو تحديث حالته.
          </li>
        </ul>

        <Link className="btn-outline-care" to="/settings">
          <i className="bi bi-lock"></i> إعدادات الخصوصية
        </Link>
      </div>

      <EmergencyNotice />
    </>
  );
}
