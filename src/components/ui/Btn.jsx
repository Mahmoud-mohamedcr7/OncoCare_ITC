export const Btn = ({ children, cls = "btn-outline-secondary", ...p }) => <button className={`btn ${cls}`} {...p}>{children}</button>;
