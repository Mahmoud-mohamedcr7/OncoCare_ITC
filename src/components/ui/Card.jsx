import { Icon } from "./Icon.jsx";

export const Card = ({ icon, title, sub, children, cls = "" }) => (
  <section className={`card oc-card p-4 h-100 ${cls}`}>
    {title && (
      <div className="d-flex gap-3 align-items-center mb-3">
        <span className="ibox"><Icon n={icon} /></span>
        <div><h2 className="h5 mb-0">{title}</h2>{sub && <p className="text-secondary small mb-0">{sub}</p>}</div>
      </div>
    )}
    {children}
  </section>
);
