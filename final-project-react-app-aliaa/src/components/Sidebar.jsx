import { Link, useLocation } from "react-router-dom";

const navItems = [
  { to: "/", aliases: ["/index.html"], icon: "bi-grid-1x2", label: "نظرة عامة" },
  { to: "/treatment", aliases: ["/treatment.html"], icon: "bi-activity", label: "علاجي" },
  {
    to: "/medications",
    aliases: ["/medications.html", "/reminders", "/reminders.html"],
    icon: "bi-capsule-pill",
    label: "الأدوية",
  },
  { to: "/appointments", aliases: ["/appointments.html"], icon: "bi-calendar3", label: "المواعيد" },
  { to: "/symptoms", aliases: ["/symptoms.html"], icon: "bi-heart-pulse", label: "تتبع الأعراض" },
  { to: "/records", aliases: ["/records.html"], icon: "bi-file-earmark-text", label: "السجلات الطبية" },
  { to: "/assistant", aliases: ["/assistant.html"], icon: "bi-stars", label: "المساعد الذكي" },
  { to: "/emergency", aliases: ["/emergency.html"], icon: "bi-shield-check", label: "الطوارئ" },
  { to: "/care-team", aliases: ["/care-team.html"], icon: "bi-people", label: "فريق الرعاية" },
  { to: "/messages", aliases: ["/messages.html"], icon: "bi-chat-square", label: "الرسائل" },
  { to: "/notifications", aliases: ["/notifications.html"], icon: "bi-bell", label: "الإشعارات" },
  { to: "/index-model", aliases: ["/index-model.html"], icon: "bi-grid", label: "فهرس النموذج" },
];

export default function Sidebar({ onToggleCollapse, onCloseMobile }) {
  const { pathname } = useLocation();

  return (
    <aside className="sidebar">
      <div className="sb-head">
        <span className="sb-logo">
          <i className="bi bi-heart-pulse"></i>
        </span>
        <div className="sb-brand">
          <strong>OncoCare</strong>
          <small>رفيق الرعاية</small>
        </div>
        <button
          className="sb-toggle"
          id="sbToggle"
          type="button"
          aria-label="طي القائمة"
          onClick={onToggleCollapse}
        >
          <i className="bi bi-chevron-right"></i>
        </button>
      </div>

      <div className="sb-user">
        <span className="avatar">مأ</span>
        <div>
          <strong>محمد أحمد</strong>
          <small>مريض · مساحة تجريبية</small>
        </div>
      </div>

      <nav className="sb-nav">
        <div className="sb-title">القائمة الرئيسية</div>
        {navItems.map((item) => {
          const isActive = pathname === item.to || item.aliases.includes(pathname);
          return (
            <Link
              key={item.to}
              className={`sb-link${isActive ? " active" : ""}`}
              to={item.to}
              onClick={onCloseMobile}
            >
              <i className={`bi ${item.icon}`}></i>
              <span className="sb-label">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sb-help">
        <strong>
          <i className="bi bi-heart-fill text-danger"></i> نحن هنا معك
        </strong>
        للاستفسارات العامة{" "}
        <Link to="/care-team" onClick={onCloseMobile}>
          تواصل مع الفريق
        </Link>
      </div>
    </aside>
  );
}
