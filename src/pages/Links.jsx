import { Icon, Card, Tag, Note, Checks, KV, Btn } from "../components/ui";
import { me, pt } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";

export default function Links() {
  const s = useCare();
  const L = { active: ["نشط", "green"], paused: ["متوقف مؤقتاً", "amber"], cancelled: ["مُلغى", "red"] }[s.link];
  return (
    <div className="row g-3">
      <div className="col-lg-6">
        <Card icon="people" title="ارتباطك الحالي" sub="هذا التفويض يحدد السجلات المتاحة لك كمرافقة.">
          <div className="d-flex gap-3 align-items-center border rounded-3 p-3 bg-light mb-3"><span className="av">{pt.ini}</span><div className="flex-grow-1"><div className="eyebrow">المريض</div><strong className="fs-5">{pt.name}</strong><div className="small text-secondary">المرافقة المفوضة: {me.name}</div></div><Tag t={L[1]}>{L[0]}</Tag></div>
          <KV k="حالة الارتباط" v={L[0]} /><KV k="ما تشاركينه" v="تحديثات وملاحظات المرافقة" /><KV k="تغيير الدواء والجرعة" v="غير مسموح" />
        </Card>
      </div>
      <div className="col-lg-6">
        <Card icon="lock" title="إدارة الوصول" sub="أوقفي ظهور الملف مؤقتاً أو أزيلي الارتباط نهائياً.">
          <div className="mb-3"><Note><span><b>يمكن للمريض سحب الموافقة</b> تغيير الارتباط يؤثر على وصولك للبيانات المشتركة، لا يؤثر على سجلات المريض الأصلية.</span></Note></div>
          <div className="d-grid gap-2">
            <Btn cls="btn-outline-secondary py-2 fw-semibold" onClick={() => s.setLink("paused")}><Icon n="pause" /> إيقاف مؤقتاً</Btn>
            <button className="btn btn-red py-2" onClick={() => s.setLink("active")}>إعادة التفعيل</button>
            <button className="btn btn-dark-red py-2" onClick={() => s.setLink("cancelled")}><Icon n="x-lg" /> إلغاء الارتباط</button>
          </div>
        </Card>
      </div>
      <div className="col-lg-6">
        <Card icon="eye" title="نطاق المشاركة" sub="إرشادات مهمة عند استخدام حساب المرافقة.">
          <Checks items={["استخدمي المعلومات للمتابعة مع محمد وفريقه فقط.", "لا تشاركي صور الشاشة أو الملفات خارج فريق الرعاية.", "الموافقة قابلة للسحب من المريض في أي وقت."]} />
          <button className="btn btn-link fw-bold text-dark p-0 mt-3" onClick={() => s.go("settings")}>إعدادات الخصوصية <Icon n="arrow-left" /></button>
        </Card>
      </div>
    </div>
  );
}
