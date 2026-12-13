import { useState } from "react";
import { HelpCircle, Plus, Minus, ArrowLeft } from "lucide-react";

const faqs = [
  { q: "ما هي منصة OncoCare؟", a: "نموذج أولي لمساحة تساعد على تنظيم المتابعة والتواصل حول رعاية الأورام." },
  { q: "هل المنصة بديل عن الطبيب أو المستشفى؟", a: "لا. المنصة للتنظيم فقط، والقرارات الطبية تتم مع فريقك المختص." },
  { q: "هل يستطيع الذكاء الاصطناعي تشخيص حالتي؟", a: "لا. المحتوى تعليمي ولا يقدّم تشخيصاً ولا يوصي بعلاج." },
  { q: "كيف أبدأ استخدام النموذج؟", a: "أنشئ حساباً تجريبياً، أو ادخل بدور تجريبي من صفحة تسجيل الدخول." },
  { q: "كيف يشارك المرافق المعلومات؟", a: "وفق موافقة المريض وصلاحيات يحددها بنفسه." },
];

export default function Faq() {
  const [open, setOpen] = useState(null);

  return (
    <section className="section faq-section" id="faq">
      <div className="faq-wrap">
        <div className="section-head">
          <div>
            <h2 className="h2">أسئلة تتكرر</h2>
            <p className="muted section-sub">إجابات واضحة حول حدود النموذج وكيفية استكشافه.</p>
          </div>
          <a href="#faq" className="more">جميع الأسئلة <ArrowLeft size={15} /></a>
        </div>

        {faqs.map((f, i) => (
          <div className={"faq-item" + (open === i ? " open" : "")} key={f.q}>
            <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
              <span className="faq-icon"><HelpCircle size={16} /></span>
              <span className="faq-text">{f.q}</span>
              <span className="faq-toggle">{open === i ? <Minus size={13} /> : <Plus size={13} />}</span>
            </button>
            {open === i && <p className="faq-a">{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}