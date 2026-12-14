import { useDemoData, seeds } from "../shared/store.js";
import { useState } from "react";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useToast } from "../hooks/useToast";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const initialHistory = [
  {
    id: 1,
    name: "ألم",
    meta: "اليوم ٨:١١ م · سجّله محمد أحمد السيد",
    detail: "النوم: متقطع · الشهية: معتادة",
    badge: "الشدة ٢/١٠",
    percent: 20,
  },
  {
    id: 2,
    name: "إرهاق",
    meta: "أمس ٩:١٥ ص · سجّله محمد أحمد السيد",
    detail: "نمت بشكل جيد، وأشعر ببعض الإرهاق هذا الصباح.",
    badge: "الشدة ٢/١٠",
    percent: 20,
  },
  {
    id: 3,
    name: "غثيان، فقدان شهية",
    meta: "١٠ نوفمبر · ٨:٤٠ م · سجّله محمد أحمد السيد",
    detail: "غثيان خفيف بعد الوجبة",
    badge: "الشدة ٤/١٠",
    percent: 40,
  },
];

export default function SymptomsPage() {
  useDocumentTitle("تتبع الأعراض | OncoCare");
  const toast = useToast();

  const [symName, setSymName] = useState("إرهاق");
  const [symFeeling, setSymFeeling] = useState("عادي");
  const [symRange, setSymRange] = useState(3);
  const [symNote, setSymNote] = useState("");
  const [notes, setNotes] = useDemoData("notes", seeds.notes);
  const history = notes.map((n,i)=>({id:n.id??i,name:n.syms,meta:`${n.at} · ${n.by}`,detail:n.text,badge:`الشدة ${n.sev}`,percent:({خفيف:30,متوسط:60,شديد:90}[n.sev] ?? (Number.parseInt(n.sev)||0)*10)}));

  const fill = ((symRange - 1) / 9) * 100;

  const handleSubmit = (e) => {
    e.preventDefault();
    const level = Number(symRange);
    if (!Number.isInteger(level) || level < 1 || level > 10 || symNote.length > 1000 || !["إرهاق", "غثيان", "ألم", "فقدان شهية", "صداع", "دوخة", "صعوبة النوم"].includes(symName) || !["جيد", "عادي", "متعب", "قلق"].includes(symFeeling)) return toast("راجع بيانات الأعراض");
    const trimmedNote = symNote.trim();
    const time = new Date().toLocaleTimeString("ar-EG", { hour: "numeric", minute: "2-digit" });

    setNotes((prev) => [
      {
        id: Date.now(),
        syms: symName,
        at: `اليوم ${time}`, by: "محمد أحمد السيد", mine: false, feel: symFeeling,
        text: trimmedNote || `الحالة العامة: ${symFeeling}`,
        sev: `${level}/10`,
      },
      ...prev,
    ]);

    setSymName("إرهاق");
    setSymFeeling("عادي");
    setSymRange(3);
    setSymNote("");
    toast("تم حفظ الملاحظة في النموذج التجريبي، وستظهر لفريق الرعاية وفق الصلاحيات.");
  };

  return (
    <>
      <PageHeader crumbTop="تتبع الأعراض" crumbLabel="متابعة الأعراض" title="متابعة الأعراض" />

      <div className="notice blue">
        <i className="bi bi-info-circle"></i>
        <span>
          <strong>تسجيل ومشاركة فقط</strong> ساعد السجل فريقك على فهم ما تشعر به، لا يقدّم تشخيصاً
          ولا يحدد سبب الأعراض.
        </span>
      </div>

      <form className="panel mt-3" id="symptomForm" onSubmit={handleSubmit}>
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-heart-pulse"></i>
          </span>
          <div>
            <h3>أضف تحديثاً عن شعورك</h3>
            <p>سجّل العرض وشدته كما تشعر بها الآن</p>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label" htmlFor="symName">
              العرض
            </label>
            <select
              className="form-select care-input"
              id="symName"
              value={symName}
              onChange={(e) => setSymName(e.target.value)}
            >
              <option>إرهاق</option>
              <option>غثيان</option>
              <option>ألم</option>
              <option>فقدان شهية</option>
              <option>صداع</option>
              <option>دوخة</option>
              <option>صعوبة النوم</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="symFeeling">
              كيف تشعر عموماً؟
            </label>
            <select
              className="form-select care-input"
              id="symFeeling"
              value={symFeeling}
              onChange={(e) => setSymFeeling(e.target.value)}
            >
              <option>جيد</option>
              <option>عادي</option>
              <option>متعب</option>
              <option>قلق</option>
            </select>
          </div>
        </div>

        <label className="form-label mt-3" htmlFor="symRange">
          شدة العرض: <span id="symValue">{symRange}</span> من ١٠
        </label>
        <input
          className="care-range"
          type="range"
          id="symRange"
          min="1"
          max="10"
          value={symRange}
          style={{ "--fill": `${fill}%` }}
          onChange={(e) => setSymRange(Number(e.target.value))}
        />
        <div className="range-labels">
          <span>خفيف</span>
          <span>شديد</span>
        </div>

        <label className="form-label mt-3" htmlFor="symNote">
          ملاحظة للفريق (اختياري)
        </label>
        <textarea maxLength={1000}
          className="form-control care-input"
          id="symNote"
          rows="3"
          placeholder="متى بدأ العرض؟ وما الذي تود أن يعرفه فريقك؟"
          value={symNote}
          onChange={(e) => setSymNote(e.target.value)}
        ></textarea>

        <button className="btn-care mt-3" type="submit">
          <i className="bi bi-plus-lg"></i> حفظ التحديث
        </button>
      </form>

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-clock-history"></i>
          </span>
          <div>
            <h3>سجل المتابعة</h3>
            <p>آخر ما سجلته من أعراض</p>
          </div>
        </div>

        <div id="symptomHistory">
          {history.map((item) => (
            <div key={item.id} className="history-item">
              <div className="history-top">
                <div>
                  <h4>{item.name}</h4>
                  <small>{item.meta}</small>
                  <small>{item.detail}</small>
                </div>
                <span className="badge-soft blue">{item.badge}</span>
              </div>
              <div className="level">
                <span>مستوى الشدة المسجل</span>
                <span>{item.percent}%</span>
              </div>
              <div className="level-bar">
                <span style={{ width: `${item.percent}%` }}></span>
              </div>
            </div>
          ))}
        </div>

        <div className="hint mt-2 mb-0">
          <i className="bi bi-info-circle"></i> عرض وصفي لما سجلته فقط، وليس تحليلاً سريرياً أو
          تشخيصاً.
        </div>
      </div>

      <EmergencyNotice />
    </>
  );
}
