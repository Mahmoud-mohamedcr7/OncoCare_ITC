import { Link } from "react-router-dom";

export default function PageHeader({ crumbTop, crumbLabel, title }) {
  return (
    <>
      <div className="crumb-top">{crumbTop}</div>

      <nav className="crumb">
        <Link to="/">
          <i className="bi bi-house-door"></i> مساحة المريض
        </Link>
        <i className="bi bi-chevron-left"></i>
        <span>{crumbLabel}</span>
      </nav>

      <div className="eyebrow">ONCOCARE · رعاية المريض</div>
      <h1 className="page-title">{title}</h1>
      <p className="page-sub">معلوماتك الصحية اليومية، في مكان واحد وبخطوات واضحة.</p>

      <Link className="btn-outline-care" to="/">
        <i className="bi bi-arrow-right"></i> العودة للنظرة العامة
      </Link>
    </>
  );
}
