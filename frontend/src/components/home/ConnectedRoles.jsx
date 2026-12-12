import { HeartPulse, Stethoscope, HeartHandshake, ArrowLeft } from "lucide-react";

export default function ConnectedRoles() {
  return (
    <section className="section band-soft">
      <div className="container roles-grid">
        {/* النص (يمين) */}
        <div>
          <span className="kicker">رعاية متصلة</span>
          <h2 className="h2">
            ثلاثة أدوار،<br />وتواصل أوضح.
          </h2>
          <p className="muted about-text">
            ترتكز التجربة على تنسيق المعلومات التي يختار المريض مشاركتها، مع حدود
            واضحة لدور كل شخص.
          </p>
          <a href="#how" className="btn btn-line">
            <ArrowLeft size={15} /> شاهد خطوات الاستخدام
          </a>
        </div>

        {/* المخطط (شمال) */}
        <div className="diagram-box">
          <div className="diagram">
            <svg className="diagram-lines" width="588" height="335" viewBox="0 0 588 335" fill="none" aria-hidden="true">
              <rect x="86" y="35" width="416" height="260" stroke="#cdd2e0" strokeDasharray="4 4" />
              <line x1="294" y1="52" x2="294" y2="94" stroke="#d5d9e6" />
              <line x1="172" y1="251" x2="223" y2="217" stroke="#d5d9e6" />
              <line x1="365" y1="217" x2="416" y2="251" stroke="#d5d9e6" />
            </svg>

            <div className="d-node top">
              <span className="d-icon red"><HeartPulse size={16} /></span> المريض
            </div>

            <div className="d-center">
              <span className="logo-icon"><HeartPulse size={22} /></span>
              <b>رعاية منسّقة</b>
              <small>بموافقة المريض</small>
            </div>

            <div className="d-node bl">
              <span className="d-icon blue"><Stethoscope size={16} /></span> الطبيب
            </div>
            <div className="d-node br">
              <span className="d-icon amber"><HeartHandshake size={16} /></span> المرافق
            </div>

            <p className="d-caption">المريض يحدد ما يشاركه</p>
          </div>
        </div>
      </div>
    </section>
  );
}