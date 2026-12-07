import { useState } from "react";
import { Icon, Card, Note, Checks, Btn } from "../components/ui";
import { useCare } from "../context/CareContext.jsx";

export default function AiReview() {
  const s = useCare();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [demo, setDemo] = useState("");
  const demos = { read: "تعذرت قراءة الملف: الصورة غير واضحة. أعيدي التصوير بإضاءة أفضل.", type: "نوع الملف غير مدعوم. استخدمي PDF أو صورة واضحة.", down: "الخدمة غير متوفرة الآن. حاولي لاحقاً أو اسألي الطبيب مباشرة." };
  const steps = ["١ · رفع", "٢ · تحقق", "٣ · نتيجة"];
  const start = () => { if (!name.trim()) return s.toast("اختاري تقريراً أو اكتبي اسم ملف أولاً."); setStep(2); setTimeout(() => setStep(3), 900); };
  return (
    <div className="row g-3">
      <div className="col-lg-6">
        <Card icon="stars" title="مسار مراجعة التقرير" sub="رفع ← تحقق ← تحليل تعليمي تجريبي ← نتيجة قابلة للمراجعة">
          <div className="row g-2 mb-3">{steps.map((t, i) => <div key={t} className="col-4"><div className={`step ${step >= i + 1 ? "on" : ""}`}>{t}</div></div>)}</div>
          <label className="dz mb-3"><input type="file" hidden onChange={(e) => setName(e.target.files[0]?.name || "")} /><span className="ibox mx-auto mb-2"><Icon n="upload" /></span><strong className="d-block">اختاري تقريراً للمراجعة التعليمية</strong><span className="small text-secondary">لا تُرسل الملفات إلى نموذج خارجي؛ نتيجة العرض تجريبية</span></label>
          <label className="fw-semibold small">أو اكتبي اسم ملف موجود بالسجلات</label><input className="form-control py-2 mb-3" value={name} onChange={(e) => setName(e.target.value)} placeholder="تقرير التحاليل.pdf" />
          <button className="btn btn-red w-100 py-2" onClick={start}><Icon n="stars" /> بدء المراجعة التجريبية</button>
          {step === 3 && <div className="mt-3"><Note t="blue" n="check-circle"><b>نتيجة تعليمية تجريبية:</b> «{name}» يحتوي على أرقام تحاليل. راجعي كل نقطة مع الطبيب؛ لا تعتبري هذا الملخص قراراً طبياً.</Note></div>}
        </Card>
      </div>
      <div className="col-lg-6 d-grid gap-3 align-content-start">
        <Note t="amber" n="exclamation-circle"><b>تحقق آلي — ليس تشخيصاً</b> لا يقدم النظام تشخيصاً أو وصفة أو توصية علاجية، ولا يغيّر الجرعات. اعتمدي على الطبيب والفريق السريري في تفسير النتائج.</Note>
        <Card icon="question-circle" title="قبل استخدام الملخص" sub="تحققي من المصدر والتاريخ واقرئي التقرير الأصلي."><Checks items={["تأكدي من أن التقرير يخص محمد.", "راجعي كل نقطة مقابل الملف الأصلي.", "أرسلي الأسئلة إلى الطبيب بدلاً من استنتاج معنى طبي."]} /></Card>
        <Card title="تعذر قراءة الملف؟" sub="قد تكون الصورة غير واضحة أو صيغة الملف غير مناسبة.">
          <div className="d-flex flex-wrap gap-2">{[["read", "عرض حالة تعذر القراءة"], ["type", "عرض حالة نوع غير مدعوم"], ["down", "عرض حالة عدم توفر الخدمة"]].map(([k, t]) => <Btn key={k} cls="btn-outline-secondary" onClick={() => setDemo(demos[k])}>{t}</Btn>)}</div>
          {demo && <div className="mt-3"><Note t="gray" n="info-circle">{demo}</Note></div>}
        </Card>
      </div>
      <div className="col-12"><Note t="red" n="exclamation-circle">تحقق آلي – ليس تشخيصاً · لا وصفة علاجية · لا تعديل للجرعات. OncoCare ليس خدمة طوارئ؛ في الطوارئ اتصلي بالإسعاف المصري على <u>123</u> فوراً.</Note></div>
    </div>
  );
}
