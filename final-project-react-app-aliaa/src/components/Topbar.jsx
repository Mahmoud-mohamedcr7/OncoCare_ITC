import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useToast } from "../hooks/useToast";

const roles = [
  { id: "patient", initials: "مأ", avatarClass: "", name: "محمد أحمد السيد", shortName: "محمد أحمد", role: "مريض" },
  { id: "companion", initials: "سم", avatarClass: "sand", name: "سارة محمد أحمد", shortName: "سارة محمد", role: "مرافق" },
  { id: "doctor", initials: "دأ", avatarClass: "navy", name: "د. أحمد حسن الشافعي", shortName: "د. أحمد حسن", role: "طبيب" },
];

export default function Topbar({ onOpenMobileMenu }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState("patient");
  const [searchValue, setSearchValue] = useState("");
  const searchRef = useRef(null);
  const notifRef = useRef(null);
  const userRef = useRef(null);
  const toast = useToast();

  const [topDateText] = useState(() =>
    new Date().toLocaleDateString("ar-EG", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === "Escape") {
        setNotifOpen(false);
        setUserOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target)) {
        setUserOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const currentRole = roles.find((r) => r.id === selectedRole) || roles[0];

  return (
    <header className="topbar">
      <button
        className="icon-btn menu-toggle"
        id="menuToggle"
        type="button"
        aria-label="القائمة"
        onClick={onOpenMobileMenu}
      >
        <i className="bi bi-list"></i>
      </button>

      <div className="search-box">
        <i className="bi bi-search"></i>
        <input
          ref={searchRef}
          type="search"
          id="searchInput"
          placeholder="ابحث في الرعاية..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <kbd>K ⌘</kbd>
      </div>

      <div className="top-meta">
        <span className="top-date">
          <span id="topDate">{topDateText}</span>
          <span className="dot"></span>العربية
        </span>

        <div className="dropdown" ref={notifRef}>
          <button
            className={`icon-btn${notifOpen ? " show" : ""}`}
            type="button"
            aria-label="الإشعارات"
            aria-expanded={notifOpen}
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setUserOpen(false);
            }}
          >
            <i className="bi bi-bell"></i>
            <span className="bell-badge">3</span>
          </button>
          <div
            className={`dropdown-menu dropdown-menu-end menu-card${notifOpen ? " show" : ""}`}
            data-bs-popper={notifOpen ? "static" : undefined}
            style={notifOpen ? { top: "100%", marginTop: "0.125rem" } : undefined}
          >
            <div className="menu-title d-flex justify-content-between">
              آخر الإشعارات
              <Link className="panel-link" to="/notifications" onClick={() => setNotifOpen(false)}>
                عرض الكل
              </Link>
            </div>
            <Link className="menu-item" to="/notifications" onClick={() => setNotifOpen(false)}>
              <span className="unread"></span>
              <span>
                تمت إضافة تقرير
                <small>تمت إضافة نتيجة تحليل صورة الدم إلى سجلاتك · قبل ساعة</small>
              </span>
            </Link>
            <Link className="menu-item" to="/notifications" onClick={() => setNotifOpen(false)}>
              <span className="unread"></span>
              <span>
                تذكير بالجرعة
                <small>جرعة ميتوكلوبراميد الساعة ١٠ ص</small>
              </span>
            </Link>
          </div>
        </div>

        <div className="dropdown" ref={userRef}>
          <button
            className={`user-btn${userOpen ? " show" : ""}`}
            type="button"
            aria-expanded={userOpen}
            onClick={() => {
              setUserOpen((prev) => !prev);
              setNotifOpen(false);
            }}
          >
            <i className="bi bi-chevron-down"></i>
            <span className="user-text">
              <strong>{currentRole.shortName}</strong>
              <small>{currentRole.role}</small>
            </span>
            <span className={`avatar${currentRole.avatarClass ? ` ${currentRole.avatarClass}` : ""}`}>
              {currentRole.initials}
            </span>
          </button>
          <div
            className={`dropdown-menu dropdown-menu-end menu-card${userOpen ? " show" : ""}`}
            data-bs-popper={userOpen ? "static" : undefined}
            style={userOpen ? { top: "100%", marginTop: "0.125rem" } : undefined}
          >
            <div className="menu-title">
              التبديل بين الأدوار
              <small>استعراض مسارات النموذج</small>
            </div>
            {roles.map((r) => (
              <button
                key={r.id}
                type="button"
                className="menu-item"
                onClick={() => {
                  setSelectedRole(r.id);
                  setUserOpen(false);
                  toast(`تم التبديل إلى عرض ${r.role}: ${r.name}`);
                }}
              >
                <span className={`avatar${r.avatarClass ? ` ${r.avatarClass}` : ""}`}>{r.initials}</span>
                <span>
                  {r.name}
                  <small>{r.role}</small>
                </span>
                {selectedRole === r.id && <i className="bi bi-check2 ms-auto"></i>}
              </button>
            ))}
            <hr className="my-2" />
            <Link className="menu-item" to="/settings" onClick={() => setUserOpen(false)}>
              <i className="bi bi-gear"></i>الملف الشخصي والإعدادات
            </Link>
            <button
              type="button"
              className="menu-item text-danger"
              onClick={() => {
                setUserOpen(false);
                window.location.replace(import.meta.env.DEV ? "http://localhost:5174/" : "/");
              }}
            >
              <i className="bi bi-box-arrow-left"></i>
              <span>
                تسجيل الخروج
                <small>العودة إلى الصفحة الرئيسية</small>
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
