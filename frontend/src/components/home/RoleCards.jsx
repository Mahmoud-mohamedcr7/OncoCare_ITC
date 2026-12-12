import { Link } from "react-router-dom";
import { HeartPulse, HeartHandshake, Stethoscope, ArrowLeft } from "lucide-react";

const roles = [
  { key: "patient", icon: HeartPulse, tone: "red", title: "المريض", text: "تابع مواعيدك وأدويتك وسجلاتك في مساحة منظمة." },
  { key: "companion", icon: HeartHandshake, tone: "amber", title: "المرافق", text: "نسّق الرعاية اليومية وابقَ على اطلاع بموافقة المريض." },
  { key: "doctor", icon: Stethoscope, tone: "blue", title: "الطبيب", text: "راجع معلومات يشاركها المريض وتواصل مع فريق الرعاية." },
];

export default function RoleCards() {
  return (
    <section className="section role-section">
      <div className="container">
        <div className="center-head">
          <span className="kicker">ابدأ من دورك</span>
          <h2 className="h2">تجربة تناسب مسؤوليتك.</h2>
          <p className="muted section-sub">
            اختر دوراً لاستكشاف الواجهة. سيتم تذكر الاختيار داخل هذا النموذج فقط.
          </p>
        </div>

        <div className="role-grid">
          {roles.map((r) => (
            <div className="role-card" key={r.key}>
              <span className={"tool-icon " + r.tone}><r.icon size={22} /></span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <Link to={"/login?role=" + r.key} className="more">
                <ArrowLeft size={15} /> الدخول كتجربة {r.title}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}