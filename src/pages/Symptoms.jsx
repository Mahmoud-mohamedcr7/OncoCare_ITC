import { useState } from "react";
import { Icon, Card, Tag, Note } from "../components/ui";
import { me, pt, symptomOpts } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Symptoms() {
  const s = useCare();
  const [feel, setFeel] = useState("جيد");
  const [sel, setSel] = useState([]);
  const [sev, setSev] = useState("خفيف");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const toggle = (x) => setSel(sel.includes(x) ? sel.filter((y) => y !== x) : [...sel, x]);
  const save = (e) => { e.preventDefault(); if (text.length > 1000 || !["جيد", "عادي", "قلق", "متعب"].includes(feel) || !["خفيف", "متوسط", "شديد"].includes(sev) || !sel.every(x => symptomOpts.includes(x))) return setError("راجع بيانات الأعراض والملاحظة (1000 حرف بحد أقصى)."); setError(""); s.addNote({ feel, sev, syms: sel.join("، ") || "—", text: text.trim() || "—" }); setSel([]); setText(""); };
  return (
    <div className="row g-3">
      <div className="col-lg-6">
        <Card icon="heart-pulse" title="تسجيل شعور أو عرض" sub="سجّلي ما لاحظته بعد التحقق مع محمد. سيظهر اسمك كمن سجّل الملاحظة.">
          <form onSubmit={save} className="d-grid gap-3">
            <div><label className="fw-semibold small">كيف يصف المريض شعوره؟</label><select className="form-select py-2" value={feel} onChange={(e) => setFeel(e.target.value)}>{["جيد", "عادي", "قلق", "متعب"].map((x) => <option key={x}>{x}</option>)}</select></div>
            <fieldset className="border rounded-3 p-3"><legend className="fw-semibold small float-none w-auto px-2 mb-0">الأعراض الملحوظة (اختياري)</legend>
              <div className="d-flex flex-wrap gap-2">{symptomOpts.map((x) => <label key={x} className="border rounded-2 px-3 py-1 d-flex gap-2 align-items-center"><input type="checkbox" className="form-check-input m-0" checked={sel.includes(x)} onChange={() => toggle(x)} />{x}</label>)}</div>
            </fieldset>
            <div><label className="fw-semibold small">شدة الأعراض كما وصفها المريض</label><select className="form-select py-2" value={sev} onChange={(e) => setSev(e.target.value)}>{["خفيف", "متوسط", "شديد"].map((x) => <option key={x}>{x}</option>)}</select></div>
            <div><label className="fw-semibold small">ملاحظة إضافية</label><textarea className="form-control" rows={4} maxLength={1000} value={text} onChange={(e) => {setText(e.target.value); setError("");}} placeholder="متى بدأ العرض؟ ما الذي لاحظته؟" /></div>
            <Note t="gray" n="person">سيُسجل الفاعل: <b>{me.name}</b> — بالنيابة عن {pt.name}</Note>
            <div className="text-danger small" role="alert">{error}</div>
            <button className="btn btn-red py-2" type="submit"><Icon n="check2" /> حفظ الملاحظة المشتركة</button>
          </form>
        </Card>
      </div>
      <div className="col-lg-6">
        <Card icon="activity" title="أحدث الملاحظات" sub="تُعرض الأحدث أولاً مع اسم من أضافها.">
          <div className="d-grid gap-3" style={{ maxHeight: 640, overflowY: "auto" }}>
            {s.notes.map((n, i) => (
              <div key={i} className="border rounded-3 p-3 bg-light">
                <div className="d-flex justify-content-between mb-2"><Tag t="gray">{n.mine ? "سجلتها المرافقة" : "سجلها المريض"}</Tag><span className="small text-secondary">{n.at}</span></div>
                <strong>الشعور: {n.feel} · الشدة: {n.sev}</strong>
                <div className="text-secondary">{n.syms}</div><div className="text-secondary small">{n.text}</div><div className="small mt-1">المدوّن: {n.by}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
