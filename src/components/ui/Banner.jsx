export const Banner = ({ eyebrow, title, sub, children }) => (
  <section className="card oc-card accent p-4 mb-3 flex-row flex-wrap justify-content-between align-items-center gap-3">
    <div><div className="eyebrow">{eyebrow}</div><h2 className="h3 mb-1">{title}</h2><p className="text-secondary small mb-0">{sub}</p></div>
    {children}
  </section>
);
