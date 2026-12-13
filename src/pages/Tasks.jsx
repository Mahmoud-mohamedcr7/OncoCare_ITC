import { useState } from "react";
import { Icon, Card } from "../components/ui";
import { useCare } from "../context/CareContext.jsx";

export default function Tasks() {
  const s = useCare();
  const [t, setT] = useState("");
  const [error, setError] = useState("");
  return (
    <div className="row g-3">
      <div className="col-lg-6">
        <Card icon="list-check" title="قائمة مهامي الشخصية" sub="هذه المهام تخصك كمرافقة ولا تُرسل للطبيب تلقائياً.">
          <label className="fw-semibold small">مهمة جديدة</label>
          <form noValidate className="d-flex gap-2 mb-3" onSubmit={(e) => { e.preventDefault(); if (!t.trim() || t.trim().length > 200) return setError("أدخل مهمة من 1 إلى 200 حرف."); if (t.trim()) { s.addTask(t.trim()); setT(""); setError(""); } }}>
            <input className="form-control py-2" required maxLength={200} value={t} aria-invalid={Boolean(error)} aria-describedby="task-error" style={error ? {borderColor:"#dc3545"} : undefined} onChange={(e) => {setT(e.target.value); setError("");}} placeholder="مثال: تجهيز ملف التحاليل للموعد" />
            <button className="btn btn-red px-4" type="submit"><Icon n="plus-lg" /> إضافة</button>
          </form>
          <div id="task-error" className="text-danger small" aria-live="polite">{error}</div>
          {s.tasks.map((k) => (
            <div key={k.id} className="d-flex gap-3 align-items-center py-3 border-top">
              <input type="checkbox" className="form-check-input m-0 fs-5" checked={k.done} onChange={() => s.toggleTask(k.id)} aria-label={k.title} />
              <div className={`flex-grow-1 ${k.done ? "text-decoration-line-through text-secondary" : ""}`}><strong>{k.title}</strong><div className="small text-secondary">{k.sub}</div></div>
              <button className="btn btn-link btn-sm text-danger" onClick={() => s.delTask(k.id)}>حذف</button>
            </div>
          ))}
        </Card>
      </div>
      <div className="col-lg-6">
        <Card icon="info-circle" title="ما هو خارج مهامي؟" sub="الرعاية المشتركة لا تعني تعديل العلاج.">
          <div className="d-grid gap-3">
            {[["تأكيد ما تناوله المريض أو تسجيل السبب عند فوات جرعة.", 1], ["تجهيز أسئلة وملفات للموعد مع الطبيب.", 1], ["لا تغيّري أسماء الأدوية أو الجرعات أو مواعيدها.", 0], ["لا تعتبري ملخص التقرير الآلي قراراً طبياً.", 0]].map(([x, ok]) => <div key={x} className="d-flex gap-2"><Icon n={ok ? "check-circle" : "x-lg"} c={ok ? "text-success" : "text-danger"} />{x}</div>)}
          </div>
          <button className="btn btn-link fw-bold text-dark p-0 mt-3" onClick={() => s.go("timeline")}>العودة إلى جدول الرعاية <Icon n="arrow-left" /></button>
        </Card>
      </div>
    </div>
  );
}
