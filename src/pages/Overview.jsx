import { Icon, Card, Tag, Note, Checks, Emerg } from "../components/ui";
import DoseTable from "../components/DoseTable.jsx";
import { me, pt } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Overview() {
  const s = useCare();
  const doses = s.rows.filter((r) => r.kind === "dose");
  const need = doses.filter((r) => r.status !== "confirmed").length;
  const unread = s.alerts.filter((a) => !a.read).length;
  const stats = [
    ["heart-pulse", "", "آخر شعور مسجّل", s.notes[0].feel, s.notes[0].at],
    ["capsule-pill", "amber", "الجرعات القادمة", `${need} تحتاج متابعة`, `${doses.length - need} مؤكدة في القائمة`],
    ["calendar3", "blue", "أقرب موعد", "١٤ نوفمبر ٢٠٢٦", "١١:٣٠ ص · مع فريق الرعاية"],
    ["bell", "red", "تنبيهات غير مقروءة", unread, "خاصة بسجل المريض المشترك"],
  ];
  const quick = [["قائمة رعاية اليوم", "check-circle", "today"], ["تأكيد جرعة أو الإبلاغ عنها", "capsule-pill", "meds"], ["طلب موعد من الطبيب", "calendar3", "appts"], ["تسجيل شعور أو عرض نيابةً عنه", "heart-pulse", "symptoms"]];
  return (
    <>
      <section className="card hero-card mb-3 flex-row flex-wrap justify-content-between align-items-center gap-3">
        <div>
          <div className="eyebrow">لوحة المرافقة</div>
          <h2 className="h3">مرحباً {me.first}، أنتِ جزء مهم من الرعاية.</h2>
          <p className="hero-sub mb-0">تابعي ما أذن {pt.short} بمشاركته، وسجّلي ما تلاحظينه دون إجراء تغييرات علاجية.</p>
        </div>
        <div className="hero-pt d-flex align-items-center gap-3">
          <span className="av">{pt.ini}</span>
          <div><strong>{pt.name}</strong><div className="small text-secondary">المريض المرتبط بحسابك</div></div>
          <Tag t={s.link === "active" ? "green" : "amber"}>{s.link === "active" ? "نشط" : "متوقف"}</Tag>
        </div>
      </section>
      <div className="row g-3 mb-3">
        {stats.map(([ic, tone, k, v, sub]) => (
          <div key={k} className="col-6 col-xl-3">
            <div className="card oc-card p-3 flex-row gap-3 align-items-center h-100">
              <span className={`ibox ${tone}`}><Icon n={ic} /></span>
              <div><div className="small text-secondary">{k}</div><strong className="d-block">{v}</strong><div className="small text-secondary">{sub}</div></div>
            </div>
          </div>
        ))}
      </div>
      <div className="row g-3 mb-3">
        <div className="col-lg-6">
          <Card icon="eye" title="ما يمكنك رؤيته" sub="تظهر لك المعلومات التي شاركها المريض ضمن التفويض الحالي.">
            <Checks items={["الجرعات المسجلة وحالة تأكيدها، دون تغيير اسم الدواء أو جرعته.", "المواعيد والملفات الطبية التي تمت مشاركتها مع فريق الرعاية.", "الملاحظات التي تسجلينها نيابةً عن المريض، مع ظهور اسمك كمحررة."]} />
            <div className="mt-3"><Note><span><b>حدود التفويض</b> لا يظهر لك أي ملف غير مشارك، ويمكن للمريض إيقاف الارتباط أو سحب الموافقة في أي وقت.</span></Note></div>
          </Card>
        </div>
        <div className="col-lg-6">
          <Card icon="list-check" title="متابعة سريعة" sub="إجراءات المرافقة المتاحة الآن">
            {quick.map(([t, ic, to]) => (
              <button key={t} onClick={() => s.go(to)} className="btn w-100 d-flex gap-3 align-items-center text-start border-0 border-top rounded-0 py-3 fw-semibold">
                <Icon n={ic} c="fs-5" /><span className="flex-grow-1">{t}</span><Icon n="arrow-left" />
              </button>
            ))}
          </Card>
        </div>
      </div>
      <Card icon="capsule-pill" title="الجرعات والمواعيد المسجلة" sub="يمكنك تسجيل التأكيد أو سبب الجرعة الفائتة؛ التعديل من اختصاص الطبيب."><DoseTable s={s} /></Card>
      <div className="mt-3"><Emerg /></div>
    </>
  );
}
