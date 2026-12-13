import { Icon } from "./Icon.jsx";

export const Checks = ({ items, icon = "check-circle", tone = "text-success" }) => (
  <ul className="list-unstyled d-grid gap-3 mb-0">
    {items.map((x) => <li key={x} className="d-flex gap-2 align-items-center"><Icon n={icon} c={tone} />{x}</li>)}
  </ul>
);
