import { Icon, Card, Tag, Banner, Btn } from "../components/ui";
import { statusMap } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Timeline() {
  const s = useCare();
  return (
    <>
      <Banner eyebrow="متابعة منتظمة" title="الخط الزمني للرعاية المشتركة" sub="يجمع عناصر المتابعة المسجلة فقط؛ تأكيد الجرعة لا يغيّر الخطة."><Btn cls="btn-light border fw-bold" onClick={() => s.go("today")}>مهام اليوم</Btn></Banner>
      <div className="row g-3 mb-3">
        <div className="col-lg-6">
          <Card icon="activity" title="مسار الأدوية والمواعيد" sub="استخدمي الإجراءات المتاحة بجانب كل جرعة.">
            <div className="table-responsive border rounded-3"><table className="table align-middle mb-0 small">
              <thead className="table-light"><tr><th>العنصر</th><th>الجرعة</th><th>الوقت / الموعد</th><th>الحالة</th></tr></thead>
              <tbody>{s.rows.map((r) => <tr key={r.id}><td><strong>{r.name}</strong><div className="text-secondary">{r.note}</div></td><td>{r.dose}</td><td>{r.time}</td><td><Tag t={statusMap[r.status][1]}>{statusMap[r.status][0]}</Tag></td></tr>)}</tbody>
            </table></div>
          </Card>
        </div>
        <div className="col-lg-6">
          <Card icon="heart-pulse" title="أحدث الملاحظات" sub="السجل يوضح من أضافها كل ملاحظة.">
            <div className="d-grid gap-3">
              {s.notes.slice(0, 3).map((n, i) => (
                <div key={i} className="border rounded-3 p-3 bg-light">
                  <div className="d-flex justify-content-between mb-2"><Tag t="blue">{n.by}</Tag><span className="small text-secondary">{n.at}</span></div>
                  <strong>{n.feel}</strong><div className="text-secondary">{n.syms}</div><div className="small text-secondary">{n.text}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
      <Card icon="file-earmark-text" title="الملفات الأحدث" sub="المرفقات التي أضيفت إلى سجل محمد المشترك.">
        {s.files.map((f) => (
          <div key={f.name} className="d-flex gap-3 align-items-center py-3 border-top">
            <span className="ibox"><Icon n="file-earmark-text" /></span>
            <div className="flex-grow-1"><strong>{f.name}</strong><div className="small text-secondary">{f.cat} · {f.date} · {f.by}</div></div>
            <Btn cls="btn-link fw-bold text-dark" onClick={() => s.go("records")}>فتح السجلات</Btn>
          </div>
        ))}
      </Card>
    </>
  );
}
