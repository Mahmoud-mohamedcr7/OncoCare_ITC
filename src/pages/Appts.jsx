import { useState } from "react";
import { Icon, Card, Tag, Note } from "../components/ui";
import { doc, statusMap } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Appts() {
  const s = useCare();
  const [type, setType] = useState("استشارة متابعة");
  const [date, setDate] = useState("2026-11-20");
  const [time, setTime] = useState("10:00");
  const appts = s.rows.filter((r) => r.kind === "appt");
  const submit = (e) => { e.preventDefault(); s.addAppt(type, date, time); };
  return (
    <div className="row g-3">
      <div className="col-lg-6">
        <Card icon="calendar3" title="طلب موعد جديد" sub="الطلب يذهب للطبيب للمراجعة؛ لا يعتبر موعداً مؤكداً.">
          <form onSubmit={submit} className="d-grid gap-3">
            <div><label className="fw-semibold small">نوع الموعد</label><input className="form-control py-2" value={type} onChange={(e) => setType(e.target.value)} required /></div>
            <div><label className="fw-semibold small">التاريخ المطلوب</label><input type="date" className="form-control py-2" value={date} onChange={(e) => setDate(e.target.value)} required /></div>
            <div><label className="fw-semibold small">الوقت المفضل</label><input type="time" className="form-control py-2" value={time} onChange={(e) => setTime(e.target.value)} required /></div>
            <Note t="gray" n="heart-pulse">سيراجع الطلب {doc}، وسيظهر هنا عند الرد.</Note>
            <button className="btn btn-red py-2" type="submit"><Icon n="plus-lg" /> إرسال طلب للطبيب</button>
          </form>
        </Card>
      </div>
      <div className="col-lg-6">
        <Card icon="clock" title="مواعيد محمد" sub="تظهر حالة الموافقة كما سجلها الطبيب.">
          <div className="d-grid gap-3">
            {appts.map((r) => (
              <div key={r.id} className="border rounded-3 p-3 d-flex gap-3 align-items-center">
                <span className="ibox"><Icon n="calendar3" /></span>
                <div className="flex-grow-1"><strong>{r.name}</strong><div className="small text-secondary">{r.by} · {r.note}</div><div className="small mt-1">{r.time}</div></div>
                <Tag t={statusMap[r.status][1]}>{statusMap[r.status][0]}</Tag>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="col-lg-6 offset-lg-0">
        <Card icon="info-circle" title="طلب بانتظار الموافقة" sub="قرار تثبيت الموعد من اختصاص الطبيب.">
          <p>بعد إرسال طلب جديد، ستظهر حالته «بانتظار موافقة الطبيب». لا ترتبي النقل أو الالتزامات على أنه موعد مؤكد حتى يصلك رد الطبيب.</p>
          <button className="btn btn-link fw-bold text-dark p-0" onClick={() => s.go("chat")}>اسألي الطبيب عن الطلب <Icon n="arrow-left" /></button>
        </Card>
      </div>
    </div>
  );
}
