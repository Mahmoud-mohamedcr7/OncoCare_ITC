import { Icon } from "../ui";
import { useCare } from "../../context/CareContext.jsx";

export default function PageHeader({ title, sub }) {
  const { go } = useCare();
  return (
    <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
      <div>
        <div className="eyebrow">OncoCare · حساب المرافقة</div>
        <h1 className="mb-1">{title}</h1>
        <p className="text-secondary fs-5 mb-0">{sub}</p>
      </div>
      <button className="btn btn-light border fw-bold px-4 py-2" onClick={() => go("chat")}><Icon n="chat" /> التواصل مع الطبيب</button>
    </div>
  );
}
