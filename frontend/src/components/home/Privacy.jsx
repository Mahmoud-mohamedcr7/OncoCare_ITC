import { Lock, ShieldCheck, ArrowLeft } from "lucide-react";

export default function Privacy() {
  return (
    <section className="section privacy-section">
      <div className="container">
        <div className="privacy-card">
          <span className="privacy-icon">
            <Lock size={22} />
          </span>

          <div className="privacy-body">
            <span className="kicker">خصوصيتك أولاً</span>
            <h2>أنت من يحدد ما تشاركه.</h2>
            <p>
              الموافقة الواضحة وحدود الوصول جزء أساسي من تصورنا. هذه نسخة
              تجريبية: لا تدخل فيها معلومات طبية حقيقية ولا تعتمد عليها لحفظ
              ملفاتك.
            </p>
            <div className="privacy-links">
              <a className="more">
                اقرأ ملخص الخصوصية <ArrowLeft size={14} />
              </a>
              <a className="more">
                راجع شروط الاستخدام <ArrowLeft size={14} />
              </a>
              <a className="privacy-plain">كيف تعمل الموافقة؟</a>
            </div>
          </div>

          <ShieldCheck
            className="privacy-watermark"
            size={90}
            strokeWidth={1.2}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
