import { Icon } from "../ui";
import { pt } from "../../data/mock.js";

export default function Topbar({ title }) {
  return (
    <header className="topbar d-flex flex-wrap align-items-center gap-3 px-3 px-lg-4 py-3">
      <div className="d-flex align-items-center gap-2 flex-grow-1">
        <span className="text-secondary">مساحة المرافقة</span><Icon n="arrow-left" /><strong>{title}</strong>
      </div>
      <button className="chip"><span>بحث شامل</span><Icon n="search" /></button>
      <button className="chip"><Icon n="chevron-down" /><span>المرافق</span><Icon n="people" /></button>
      <button className="chip"><Icon n="chevron-down" /><span>{pt.name}</span><span className="av sm">{pt.ini}</span></button>
    </header>
  );
}
