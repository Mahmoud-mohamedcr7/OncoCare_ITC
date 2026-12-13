import { useState } from "react";
import { Icon, Card, Note, Btn } from "../components/ui";
import { categories } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Records() {
  const s = useCare();
  const [name, setName] = useState("");
  const [cat, setCat] = useState(categories[0]);
  const [q, setQ] = useState("");
  const [f, setF] = useState("الكل");
  const [picked, setPicked] = useState("");
  const [error, setError] = useState("");
  const list = s.files.filter((x) => (f === "الكل" || x.cat === f) && x.name.includes(q));
  const up = () => { const n = name.trim() || picked; if (n.length > 180 || !categories.includes(cat)) return setError("راجع اسم الملف والتصنيف."); if (!n) return setError("اختاري ملفاً أو اكتبي اسمه أولاً."); setError(""); s.addFile(n, cat); setName(""); setPicked(""); };
  return (
    <div className="row g-3">
      <div className="col-lg-5">
        <Card icon="upload" title="إضافة ملف إلى السجلات" sub="سيصبح الملف مشتركاً حسب أذونات ملف محمد بعد انتهاء الرفع التجريبي.">
          <label className="dz mb-3"><input type="file" accept=".pdf,.png,.jpg,.jpeg,.txt" hidden onChange={(e) => { setError(""); const f = e.target.files[0]; if (!f) return setPicked(""); if (!/\.(pdf|png|jpe?g|txt)$/i.test(f.name) || f.size < 1 || f.size > 5 * 1024 * 1024) { e.target.value = ""; setPicked(""); return setError("اختر ملف PDF أو صورة أو نص بحجم أكبر من صفر وحتى 5 MB."); } setPicked(f.name); }} /><span className="ibox mx-auto mb-2"><Icon n="file-earmark-plus" /></span><strong className="d-block">{picked || "اختاري ملفاً من جهازك"}</strong><span className="small text-secondary">PDF أو صورة أو نص — تجربة رفع محلية فقط</span></label>
          <label className="fw-semibold small">أو أدخلي اسم الملف للمعاينة</label><input className="form-control py-2 mb-3" maxLength={180} value={name} aria-invalid={Boolean(error)} aria-describedby="record-error" style={error ? {borderColor:"#dc3545"} : undefined} onChange={(e) => {setName(e.target.value); setError("");}} placeholder="مثال: نتيجة تحليل الدم.pdf" />
          <label className="fw-semibold small">التصنيف</label><select className="form-select py-2 mb-3" value={cat} onChange={(e) => setCat(e.target.value)}>{categories.map((c) => <option key={c}>{c}</option>)}</select>
          <div id="record-error" className="text-danger small mb-2" role="alert">{error}</div>
          <button className="btn btn-red w-100 py-2 mb-3" onClick={up}><Icon n="upload" /> رفع وإضافة إلى الملف المشترك</button>
          <Note><span><b>مشاركة واعية</b> تأكدي من أن الملف يخص محمد قبل رفعه. لا تضيفي بيانات شخص آخر.</span></Note>
        </Card>
      </div>
      <div className="col-lg-7">
        <Card icon="file-earmark-text" title="ملفات المريض المشتركة" sub={`${list.length} ملفاً · ابحثي أو صفّي حسب النوع`}>
          <div className="row g-2 mb-3"><div className="col"><input className="form-control py-2" placeholder="بحث باسم الملف" value={q} onChange={(e) => setQ(e.target.value)} /></div><div className="col-4"><select className="form-select py-2" value={f} onChange={(e) => setF(e.target.value)}>{["الكل", ...categories].map((c) => <option key={c}>{c}</option>)}</select></div></div>
          {list.map((x) => (
            <div key={x.name} className="d-flex gap-3 align-items-center py-3 border-top">
              <span className="ibox"><Icon n="file-earmark-text" /></span>
              <div className="flex-grow-1"><strong>{x.name}</strong><div className="small text-secondary">{x.cat} · {x.date} · رفعه {x.by}</div></div>
              <Btn cls="btn-link fw-bold text-dark" onClick={() => s.toast("معاينة تجريبية — لا يوجد ملف فعلي.")}>معاينة</Btn>
            </div>
          ))}
          {!list.length && <p className="text-secondary">لا توجد ملفات مطابقة.</p>}
        </Card>
      </div>
    </div>
  );
}
