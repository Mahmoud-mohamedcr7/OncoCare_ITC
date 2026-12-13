import { useEffect, useRef, useState } from "react";
import { Icon } from "../ui";
import { me, pt } from "../../data/mock.js";
import { nav } from "../../data/nav.js";
import { useCare } from "../../context/CareContext.jsx";
import "./Topbar.css";

export default function Topbar({ title }) {
  const { go, link } = useCare();
  const [open, setOpen] = useState(null);
  const [query, setQuery] = useState("");
  const root = useRef(null);
  const search = useRef(null);
  const normalize = (v) => v.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim();
  const results = nav.filter(n => normalize(n.slice(1).join(" ")).includes(normalize(query)));
  const visit = (id) => { go(id); setOpen(null); setQuery(""); };
  const toggle = (id) => setOpen(v => v === id ? null : id);
  useEffect(() => {
    const outside = e => { if (!root.current?.contains(e.target)) setOpen(null); };
    const keys = e => { if (e.key === "Escape") setOpen(null); if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen("search"); } };
    document.addEventListener("pointerdown", outside); document.addEventListener("keydown", keys);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", keys); };
  }, []);
  useEffect(() => { if (open === "search") search.current?.focus(); }, [open]);
  return (
    <header ref={root} className="topbar d-flex flex-wrap align-items-center gap-3 px-3 px-lg-4 py-3">
      <div className="d-flex align-items-center gap-2 flex-grow-1"><span className="text-secondary">مساحة المرافقة</span><Icon n="arrow-left"/><strong>{title}</strong></div>
      <div className="oc-top-control">
        <button type="button" className="chip" aria-expanded={open === "search"} onClick={() => toggle("search")}><span>بحث شامل</span><Icon n="search"/></button>
        {open === "search" && <div className="oc-top-menu oc-search-menu"><form onSubmit={e => { e.preventDefault(); if (results.length) visit(results[0][0]); }}><input ref={search} className="form-control" type="search" aria-label="بحث في الصفحات" placeholder="ابحث عن صفحة أو خدمة..." value={query} onChange={e => setQuery(e.target.value)}/></form><div className="oc-search-results">{results.map(n => <button type="button" key={n[0]} onClick={() => visit(n[0])}><Icon n={n[2]}/>{n[1]}</button>)}{!results.length && <p className="small text-secondary p-2 mb-0">لا توجد نتائج مطابقة.</p>}</div></div>}
      </div>
      <div className="oc-top-control"><button type="button" className="chip" aria-expanded={open === "role"} onClick={() => toggle("role")}><Icon n="chevron-down"/><span>المرافق</span><Icon n="people"/></button>
        {open === "role" && <div className="oc-top-menu"><div className="oc-menu-info"><strong>{pt.name}</strong><small>المريض المرتبط · {{active:"نشط",paused:"متوقف مؤقتاً",cancelled:"ملغى"}[link]}</small></div><button onClick={() => visit("info")}><Icon n="person"/> معلومات المريض</button><button onClick={() => visit("links")}><Icon n="people"/> إدارة الارتباط</button></div>}
      </div>
      <div className="oc-top-control"><button type="button" className="chip" aria-expanded={open === "profile"} onClick={() => toggle("profile")}><Icon n="chevron-down"/><span>{me.name}</span><span className="av sm">{me.ini}</span></button>
        {open === "profile" && <div className="oc-top-menu"><div className="oc-menu-info"><strong>{me.name}</strong><small>{me.role} · حساب تجريبي</small></div><button onClick={() => visit("settings")}><Icon n="person"/> المعلومات الشخصية</button><button className="text-danger" onClick={() => window.location.replace(import.meta.env.DEV ? "http://localhost:5174/" : "/")}><Icon n="box-arrow-left"/> تسجيل الخروج</button></div>}
      </div>
    </header>
  );
}
