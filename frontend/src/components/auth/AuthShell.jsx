import { Link } from "react-router-dom";
import { HeartPulse, ChevronRight, Activity, ShieldCheck } from "lucide-react";

export default function AuthShell({ children, wide = false }) {
  return (
    <div className="auth-page">
      {/* الهيدر */}
      <div className="container auth-top">
        <Link to="/" className="logo">
          <span className="logo-icon soft"><HeartPulse size={20} /></span>
          <span><b>OncoCare</b><small>رفيق الرعاية</small></span>
        </Link>
        <Link to="/" className="back-link">
          <ChevronRight size={14} /> العودة إلى الرئيسية
        </Link>
      </div>

      {/* الفورم + البانل */}
      <div className={"auth-grid" + (wide ? " wide" : "")}>
        <div className="auth-form-col">
          {children}
          <div className="auth-foot">
            <span>© OncoCare · نموذج تجريبي</span>
            <a>الخصوصية</a>
            <a>إخلاء المسؤولية</a>
          </div>
        </div>

        <aside className="auth-panel">
          <div className="panel-brand">
            <span className="panel-logo"><Activity size={20} /></span>
            <span>Onco<em>Care</em></span>
          </div>

          <div>
            <span className="panel-tag">رعاية مترابطة، بخطوات أوضح</span>
            <h2>معك في كل خطوة من الرحلة.</h2>
            <p>مساحة آمنة تساعدك على تنظيم الرعاية والتواصل مع فريقك، بهدوء وخصوصية.</p>
            <div className="panel-note">
              <span className="panel-note-icon"><ShieldCheck size={18} /></span>
              <span>
                <b>خصوصيتك أولويتنا</b>
                هذا نموذج تجريبي: لا نُرسل بياناتك لأي خدمة.
              </span>
            </div>
          </div>

          <div className="panel-bottom">
            <b>رعاية</b>
            <small>أقرب إليك، وأكثر تنسيقاً</small>
          </div>
        </aside>
      </div>

      <div className="auth-bottom">
        نموذج تجريبي · معلوماتك لا تُرسل إلى خدمة حقيقية <a>إخلاء المسؤولية الطبية</a>
      </div>
    </div>
  );
}