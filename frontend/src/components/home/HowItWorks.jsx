import { ArrowLeft, User, Lock, CalendarDays, Activity, MessageCircle, Stethoscope } from "lucide-react";

const steps = [
  { icon: User, title: "أنشئ ملفاً تجريبياً", text: "اختر دورك وأكمل المعلومات غير الحساسة لاستكشاف الواجهة." },
  { icon: Lock, title: "حدّد تفضيلاتك", text: "استعرض إعدادات المشاركة والتذكير، ولا تضف بيانات صحية حقيقية." },
  { icon: CalendarDays, title: "نظّم المتابعة", text: "شاهد كيف يمكن ترتيب المواعيد والأدوية المسجلة في لوحة واحدة." },
  { icon: Activity, title: "دوّن ما تريد متابعته", text: "جرّب نموذج تدوين الأعراض مع تذكّر أنه ليس ملفاً طبياً فعلياً." },
  { icon: MessageCircle, title: "تواصل ضمن فريق الرعاية", text: "استكشف طريقة عرض الرسائل والمعلومات المشتركة وفق الصلاحيات." },
  { icon: Stethoscope, title: "راجع المعلومات مع طبيبك", text: "أي قرار صحي أو تغيير علاج يجب أن يتم بالتواصل المباشر مع مختصك." },
];

export default function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="h2">كيف تبدأ؟</h2>
            <p className="muted section-sub">ست خطوات تعرّفك على طريقة استخدام المساحة المقترحة.</p>
          </div>
          <a href="#how" className="more"><ArrowLeft size={15} /> التفاصيل</a>
        </div>

        <div className="steps-grid">
          {steps.map((s, i) => (
            <div className="feature-card" key={s.title}>
              <span className="tool-icon blue">
                <s.icon size={19} />
                <i className="tool-num">{i + 1}</i>
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}