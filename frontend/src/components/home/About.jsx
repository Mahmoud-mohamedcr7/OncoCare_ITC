import { Heart, Sparkles, ArrowLeft } from "lucide-react";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        {/* النص (يمين) */}
        <div>
          <span className="kicker">لماذا OncoCare؟</span>
          <h2 className="h2">الرعاية رحلة مشتركة، وليست تفاصيل متفرقة.</h2>
          <p className="muted about-text">
            قد تمتلئ رحلة العلاج بالمواعيد والمعلومات والأسئلة. صُمم هذا التصور
            ليجمع جوانب التنظيم في تجربة عربية بسيطة، مع إبقاء العلاقة الإنسانية
            والقرار الطبي في مركزها.
          </p>
          <a href="#features" className="more">
            <ArrowLeft size={15} /> تعرّف على رؤيتنا
          </a>
        </div>

        {/* الكروت (شمال) */}
        <div className="about-cards">
          <div className="about-card pink">
            <span className="about-icon red">
              <Heart size={20} />
            </span>
            <span className="kicker">رسالتنا</span>
            <h3>تنظيم يخفف العبء</h3>
            <p>
              تسهيل متابعة المعلومات اليومية وتنسيقها حتى يركز كل شخص على دوره
              في الرعاية.
            </p>
          </div>

          <div className="about-card lavender">
            <span className="about-icon navy">
              <Sparkles size={20} />
            </span>
            <span className="kicker">رؤيتنا</span>
            <h3>رعاية متصلة وأكثر وضوحاً</h3>
            <p>
              تجربة رقمية تحترم خصوصية المريض، وتدعم التواصل الإنساني بين أطراف
              الرعاية.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
