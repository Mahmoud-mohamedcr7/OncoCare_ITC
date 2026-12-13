import { Card, Note } from "../components/ui";
import DoseTable from "../components/DoseTable.jsx";
import { useCare } from "../context/CareContext.jsx";

export default function Meds() {
  const s = useCare();
  return (
    <>
      <div className="mb-3"><Note t="amber" n="exclamation-circle"><b>حدود دور المرافقة</b> يمكنك تأكيد ما تم تناوله أو الإبلاغ عن جرعة فائتة مع سببها. لا تغيّري الأدوية أو الجرعات؛ التعديل من اختصاص الطبيب.</Note></div>
      <div className="mb-3"><Card icon="calendar3" title="الأدوية والمواعيد في جدول واحد" sub="أعمدة مشتركة لسهولة المتابعة؛ حالة الموعد لا تعني حالة تناول دواء."><DoseTable s={s} /></Card></div>
      <Card title="طريقة تسجيل الجرعة" sub="سيظهر اسم من أكد الجرعة والوقت في سجل النشاط.">
        <div className="row g-3">{["راجعي اسم الدواء ووقت الجرعة والتعليمات المسجلة.", "استخدمي «تأكيد من قبلي» عند ملاحظتك تناولها.", "إذا لم تُتناول، سجّلي السبب. لا تضاعفي الجرعة التالية؛ استشيري الطبيب عند الحاجة."].map((t, i) => <div key={i} className="col-md-4"><div className="border rounded-3 p-3 bg-light h-100 small">{i + 1}. {t}</div></div>)}</div>
      </Card>
    </>
  );
}
