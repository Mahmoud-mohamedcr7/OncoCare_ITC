import { useState } from "react";
import { Card, Tag } from "../components/ui";
import { me, pt } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Log() {
  const s = useCare();
  const [q, setQ] = useState("");
  const [who, setWho] = useState("الكل");
  const list = s.log.filter((l) => (who === "الكل" || l.who === who) && l.act.includes(q));
  return (
    <Card icon="activity" title="سجل النشاط المشترك" sub="تظهر الإجراءات والفاعل والوقت؛ البحث والتصفية للقراءة فقط.">
      <div className="row g-2 mb-3"><div className="col"><input className="form-control py-2" placeholder="ابحثي في وصف النشاط أو الاسم" value={q} onChange={(e) => setQ(e.target.value)} /></div><div className="col-4 col-md-3"><select className="form-select py-2" value={who} onChange={(e) => setWho(e.target.value)}>{["الكل", me.name, pt.name].map((x) => <option key={x}>{x}</option>)}</select></div></div>
      <div className="table-responsive border rounded-3"><table className="table align-middle mb-0">
        <thead className="table-light"><tr><th>النشاط</th><th>الفاعل</th><th>الوقت</th><th>المجال</th></tr></thead>
        <tbody>{list.map((l, i) => <tr key={i}><td>{l.act}</td><td>{l.who}</td><td>{l.time}</td><td><Tag t="gray">{l.area}</Tag></td></tr>)}</tbody>
      </table></div>
    </Card>
  );
}
