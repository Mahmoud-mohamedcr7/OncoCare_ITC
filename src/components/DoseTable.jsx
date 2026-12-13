import { Icon, Tag, Btn } from "./ui";
import { useCare } from "../context/CareContext.jsx";
import { statusMap } from "../data/mock.js";

export default function DoseTable() {
  const s = useCare();
  const heads = ["العنصر", "الجرعة", "الوقت / الموعد", "حالة التناول / الطلب", "المؤكِّد / الطبيب", "الإجراء"];
  return (
    <div className="table-responsive border rounded-3">
      <table className="table align-middle mb-0" style={{ minWidth: 860 }}>
        <thead className="table-light"><tr>{heads.map((h) => <th key={h} className="text-secondary fw-semibold small">{h}</th>)}</tr></thead>
        <tbody>
          {s.rows.map((r) => {
            const [l, t] = statusMap[r.status];
            return (
              <tr key={r.id}>
                <td><strong>{r.name}</strong><div className="small text-secondary">{r.note}</div></td>
                <td>{r.dose}</td><td>{r.time}</td>
                <td><Tag t={t}>{r.missed ? "فائتة — أُبلغ عنها" : l}</Tag></td>
                <td>{r.by || "—"}{r.byTime && <div className="small text-secondary">{r.byTime}</div>}</td>
                <td>
                  {r.kind === "dose" && r.status === "confirmed" && <span className="small text-secondary">لا يمكن تعديل الدواء أو الجرعة</span>}
                  {r.kind === "dose" && r.status !== "confirmed" && (
                    <div className="d-flex flex-wrap gap-3 align-items-center">
                      <Btn cls="btn-outline-secondary btn-sm" onClick={() => s.confirm(r.id)}><Icon n="check2" /> تأكيد من قبلي</Btn>
                      {!r.missed && <button className="btn btn-link btn-sm text-danger p-0" onClick={() => s.miss(r.id)}>الإبلاغ عن فائتة</button>}
                    </div>
                  )}
                  {r.status === "scheduled" && <button className="btn btn-link btn-sm text-dark fw-bold p-0" onClick={() => s.go("appts")}>عرض الموعد</button>}
                  {r.status === "awaiting" && <span className="small text-secondary">بانتظار قرار الطبيب</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
