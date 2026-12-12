import { Link } from "react-router-dom";
import {
  HeartPulse,
  ArrowLeft,
  ArrowUpLeft,
  CheckCircle2,
  Check,
  Users,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import heroImg from "../../assets/images/hero.jpg";

const stats = [
  { icon: Users, title: "٣ أدوار", text: "مريض · مرافق · طبيب", tone: "red" },
  {
    icon: CalendarDays,
    title: "مساحة واحدة",
    text: "لتنظيم المتابعة",
    tone: "amber",
  },
  {
    icon: ShieldCheck,
    title: "مشاركة واعية",
    text: "وفق الموافقة والصلاحيات",
    tone: "blue",
  },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          
          <div className="hero-text">
            <span className="badge">
              مساحة رعاية مترابطة <HeartPulse size={13} />
            </span>

            <h1>
              رحلة الرعاية أوضح،
              <span>حين نكون معاً.</span>
            </h1>

            <p>
              مكان واحد يساعد المريض ومرافقه وفريقه الطبي على تنظيم تفاصيل
              المتابعة اليومية، ومشاركة ما يختارونه بوضوح.
            </p>

            <div className="hero-cta">
              <Link to="/signup" className="btn btn-red">
                ابدأ تجربتك <ArrowLeft size={16} />
              </Link>
              <a href="#how" className="btn btn-line">
                اكتشف كيف تعمل <ArrowUpLeft size={16} />
              </a>
            </div>

            <div className="hero-checks">
              <span>
                <CheckCircle2 size={15} /> خصوصية ووضوح في المشاركة
              </span>
              <span>
                <CheckCircle2 size={15} /> قرارات الرعاية مع طبيبك
              </span>
            </div>
          </div>

          {/* الصورة (شمال) */}
          <div className="hero-photo">
            <img src={heroImg} alt="مريضة ومرافقتها مع الطبيب" />

            <div className="float float-top">
              <span className="float-icon green">
                <Check size={16} />
              </span>
              <span>
                <b>متابعة منتظمة</b>
                <small>خطوة بخطوة</small>
              </span>
            </div>

            <div className="float float-bottom">
              <span className="float-icon blue">
                <Users size={16} />
              </span>
              <span>
                <b>فريقك معك</b>
                <small>بموافقتك وصلاحياتك</small>
              </span>
            </div>
          </div>
        </div>

        {/* شريط الإحصائيات */}
        <div className="hero-stats">
          {stats.map((s) => (
            <div key={s.title}>
              <span className={"stat-icon " + s.tone}>
                <s.icon size={19} />
              </span>
              <span>
                <b>{s.title}</b>
                <small>{s.text}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
