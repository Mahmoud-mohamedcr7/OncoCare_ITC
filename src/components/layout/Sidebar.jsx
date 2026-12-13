import { Icon } from "../ui";
import { useCare } from "../../context/CareContext.jsx";
import { nav } from "../../data/nav.js";
import { me, pt } from "../../data/mock.js";

const groups = [
  ["الرعاية", ["overview", "info", "timeline", "today", "meds", "appts"]],
  ["المتابعة", ["symptoms", "records", "ai"]],
  ["التواصل", ["chat", "emergency", "alerts", "messages"]],
  ["الحساب", ["links", "tasks", "log", "settings"]],
];
const byId = Object.fromEntries(nav.map((n) => [n[0], n]));

export default function Sidebar() {
  const { page, go, alerts, link } = useCare();
  const unread = alerts.filter((a) => !a.read).length;
  const linkLabel = { active: "نشط", paused: "متوقف مؤقتاً", cancelled: "مُلغى" }[link];
  return (
    <aside className="side">
      <div className="d-flex align-items-center gap-3 pb-3 border-bottom">
        <span className="logo"><Icon n="heart-pulse" /></span>
        <div><strong className="fs-5 d-block lh-1">OncoCare</strong><span className="small text-secondary">مساحة المرافقة</span></div>
      </div>
      <div className="d-flex align-items-center gap-3 hide-m">
        <span className="av sm" style={{ background: "#e9eef7", color: "#17203a" }}>{me.ini}</span>
        <div><strong className="d-block lh-sm">{me.name}</strong><span className="small text-secondary">{me.role}</span></div>
      </div>
      <div className="border rounded-3 p-2 bg-light hide-m">
        <div className="small fw-semibold mb-1">المريض المفوّض</div>
        <div className="bg-white border rounded-2 px-2 py-1 small"><Icon n="lock" /> {pt.name}</div>
      </div>
      <nav aria-label="التنقل الرئيسي" className="flex-grow-1">
        {groups.map(([label, ids]) => (
          <div key={label} className="nav-group">
            <div className="nav-label">{label}</div>
            {ids.map((id) => (
              <button key={id} className={`navb ${page === id ? "on" : ""}`} aria-current={page === id ? "page" : undefined} onClick={() => go(id)}>
                <Icon n={byId[id][2]} /><span>{byId[id][1]}</span>
                {id === "alerts" && unread > 0 && <b className="badge-n">{unread}</b>}
              </button>
            ))}
          </div>
        ))}
      </nav>
      <div className={`link-pill hide-m ${link}`}><b>الارتباط: {linkLabel}</b><span className="text-secondary">الوصول وفق موافقة المريض</span></div>
    </aside>
  );
}
