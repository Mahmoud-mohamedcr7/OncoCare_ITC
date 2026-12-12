import { useState } from "react";
import { Link } from "react-router-dom";
import { HeartPulse, Menu, X } from "lucide-react";

const links = [
  { label: "الرئيسية", href: "#top" },
  { label: "من نحن", href: "#about" },
  { label: "المميزات", href: "#features" },
  { label: "كيف تعمل المنصة", href: "#how" },
  { label: "فريق العمل", href: "#team" },
  { label: "تواصل معنا", href: "#contact" },
  { label: "الأسئلة الشائعة", href: "#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav" id="top">
      <div className="container nav-inner">
        {/* اللوجو */}
        <Link to="/" className="logo">
          <span className="logo-icon">
            <HeartPulse size={22} />
          </span>
          <span>
            <b>OncoCare</b>
            <small>رعاية أوضح، خطوة بخطوة</small>
          </span>
        </Link>

        {/* الروابط */}
        <nav className={"nav-links" + (open ? " open" : "")}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* الأزرار */}
        <div className="nav-actions">
          <Link to="/login" className="nav-login">
            تسجيل الدخول
          </Link>
          <Link to="/signup" className="btn btn-red">
            إنشاء حساب
          </Link>
          <button
            className="burger"
            aria-label="القائمة"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
