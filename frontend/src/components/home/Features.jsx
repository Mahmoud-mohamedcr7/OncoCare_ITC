import {
  ArrowLeft,
  ClipboardList,
  Pill,
  Activity,
  CalendarDays,
  FileText,
  Users,
  MessageCircle,
  Bell,
  BookOpen,
  Lock,
} from "lucide-react";

const features = [
  {
    icon: ClipboardList,
    title: "خطة علاج واضحة",
    text: "ملخص للمواعيد والخطوات المسجلة، مع إبقاء القرار الطبي لمقدم الرعاية.",
    tone: "red",
  },
  {
    icon: Pill,
    title: "تنظيم الأدوية",
    text: "قائمة بالأدوية وتعليماتها المسجلة وتذكيرات لمساعدتك على التنظيم.",
    tone: "amber",
  },
  {
    icon: Activity,
    title: "متابعة الأعراض",
    text: "دوّن ما تشعر به لمراجعته ومشاركته مع فريقك عند الحاجة.",
    tone: "blue",
  },
  {
    icon: CalendarDays,
    title: "المواعيد",
    text: "اعرض المواعيد وطلبات المتابعة في مكان واحد.",
    tone: "red",
  },
  {
    icon: FileText,
    title: "السجلات الطبية",
    text: "رتّب الملفات التي تختار مشاركتها مع الأشخاص المصرح لهم.",
    tone: "amber",
  },
  {
    icon: Users,
    title: "تنسيق الرعاية",
    text: "مساحة مشتركة للمريض والمرافق والطبيب وفق الصلاحيات.",
    tone: "blue",
  },
  {
    icon: MessageCircle,
    title: "رسائل الفريق",
    text: "تواصل منظم حول المتابعة، دون أن يكون بديلاً عن الطوارئ.",
    tone: "red",
  },
  {
    icon: Bell,
    title: "تذكيرات مرنة",
    text: "تذكيرات تساعد على تذكر المهام وفق ما تضيفه إلى النموذج.",
    tone: "amber",
  },
  {
    icon: BookOpen,
    title: "معلومات تعليمية",
    text: "محتوى مساعد لا يشخّص الحالات ولا يوصي بعلاج شخصي.",
    tone: "blue",
  },
  {
    icon: Lock,
    title: "إعدادات الخصوصية",
    text: "راجع ما تشاركه ومن يمكنه الاطلاع عليه قبل استخدام أي خدمة.",
    tone: "red",
  },
];

export default function Features() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="h2">أدوات تدعم تفاصيل الرعاية</h2>
            <p className="muted section-sub">
              عشر مساحات متكاملة للتنظيم؛ لا تحل محل المشورة الطبية أو خدمات
              الطوارئ.
            </p>
          </div>
          <a href="#features" className="more">
            <ArrowLeft size={15} /> كل المميزات
          </a>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={f.title}>
              <span className={"tool-icon " + f.tone}>
                <f.icon size={19} />
                <i className="tool-num">{String(i + 1).padStart(2, "0")}</i>
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
