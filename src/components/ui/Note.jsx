import { Icon } from "./Icon.jsx";

export const Note = ({ t = "blue", n = "info-circle", children }) => (
  <div className={`note ${t}`} role={t === "red" ? "alert" : undefined}>
    <Icon n={n} c="fs-5" /><div>{children}</div>
  </div>
);
