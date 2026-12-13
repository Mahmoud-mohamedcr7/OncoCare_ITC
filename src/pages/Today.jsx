import { Icon, Card, Tag, Banner, Emerg, Btn } from "../components/ui";
import { pt, statusMap } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Today() {
  const s = useCare();
  const items = s.rows.filter((r) => r.kind === "dose");
  const done = items.filter((r) => r.status === "confirmed").length;
  return (
    <>
      <Banner eyebrow="الخميس · متابعة يومية" title="رعاية محمد اليوم" sub="قائمة عملية للمرافقة؛ تحققي مع محمد قبل تسجيل أي إجراء نيابةً عنه."><Tag t="blue">{items.length - done} خطوات مفتوحة</Tag></Banner>
      <div className="row g-3 mb-3">
        <div className="col-lg-6">
          <Card icon="list-check" title="مهام الرعاية اليوم" sub="حالات الجرعات والمواعيد المتاحة ضمن الملف">
            {items.map((r) => (
              <div key={r.id} className="d-flex gap-3 align-items-center py-3 border-bottom">
                <span className={`ibox ${r.status === "confirmed" ? "" : "amber"}`}><Icon n={r.status === "confirmed" ? "check2" : "clock"} /></span>
                <div className="flex-grow-1"><strong>{r.name}</strong><div className="small text-secondary">{r.dose} · {r.time}</div></div>
                <Tag t={statusMap[r.status][1]}>{statusMap[r.status][0]}</Tag>
                {r.status !== "confirmed" && <Btn cls="btn-link fw-bold text-dark" onClick={() => s.confirm(r.id)}>تأكيد</Btn>}
              </div>
            ))}
            <div className="d-flex gap-3 align-items-center pt-3"><span className="ibox amber"><Icon n="calendar3" /></span><div className="flex-grow-1"><strong>الاستعداد لتحليل الدم</strong><div className="small text-secondary">١٣ نوفمبر ٢٠٢٦ · راجعي تعليمات المختبر</div></div><Btn cls="btn-link fw-bold text-dark" onClick={() => s.go("appts")}>التفاصيل</Btn></div>
          </Card>
        </div>
        <div className="col-lg-6">
          <Card icon="heart-pulse" title="الشعور وحالة اليوم" sub="آخر معلومات سجلها محمد أو شجلت بالنيابة عنه">
            <div className="border rounded-3 p-3 bg-light mb-3"><div className="small text-secondary">شعور اليوم</div><strong className="fs-4">{s.notes[0].feel}</strong><div className="small text-secondary">{s.notes[0].at}</div></div>
            <div className="d-flex justify-content-between py-2 border-bottom mb-3"><span className="text-secondary">الجرعات المؤكدة</span><strong>{done} من {items.length}</strong></div>
            <Btn cls="btn-outline-secondary w-100 py-2 fw-semibold" onClick={() => s.go("symptoms")}>تسجيل عرض نيابةً عن محمد <Icon n="heart-pulse" /></Btn>
          </Card>
        </div>
      </div>
      <Card icon="check-circle" title="تذكيراتك الشخصية" sub="مهام مساعدة لا تغيّر خطة الطبيب.">
        {s.tasks.slice(0, 3).map((t) => (
          <label key={t.id} className="d-flex gap-3 align-items-center py-3 border-top">
            <input type="checkbox" className="form-check-input m-0 fs-5" checked={t.done} onChange={() => s.toggleTask(t.id)} />
            <span className={t.done ? "text-decoration-line-through text-secondary" : ""}><strong>{t.title}</strong> <span className="small text-secondary">{t.sub}</span></span>
          </label>
        ))}
        <button className="btn btn-link fw-bold text-dark p-0 mt-2" onClick={() => s.go("tasks")}>إدارة جميع مهامي الشخصية <Icon n="arrow-left" /></button>
      </Card>
      <div className="mt-3"><Emerg /></div>
    </>
  );
}
