import { useCare } from "../../context/CareContext.jsx";

export default function Toast() {
  const { toastMsg } = useCare();
  return toastMsg ? <div className="toastb" role="status">{toastMsg}</div> : null;
}
