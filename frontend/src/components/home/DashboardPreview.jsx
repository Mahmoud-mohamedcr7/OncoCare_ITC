import { Link } from "react-router-dom";
import { CalendarDays, ChevronLeft, Pill, Activity, Check, ShieldCheck, ArrowLeft } from "lucide-react";

export default function DashboardPreview() {
  return (
    <section className="section">
      <div className="container preview-grid">
        {/* النص (يمين) */}
        <div>
          <span className="kicker">نظرة على المساحة</span>
          <h2 className="h2">
            ملخص يومك،<br />بلا ازدحام.
          </h2>
          <p className="muted about-text">
            تصور مبسط للوحة تجمع ما أُضيف إلى النموذج: موعد قادم، تذكير، وملاحظة متابعة.
            البيانات المعروضة أمثلة توضيحية وليست سجلات أشخاص حقيقيين.
          </p>
          <Link to="/signup" className="preview-link">
            استكشف المعاينة <ArrowLeft size={15} />
          </Link>
        </div>

        {/* اللوحة (شمال) */}
        <div className="preview-card">
          <div className="pv-head">
            <div>
              <small className="muted">مساحة المريض</small>
              <b>صباح الخير، محمد</b>
            </div>
            <span className="pv-avatar">م</span>
          </div>

          <div className="pv-appointment">
            <span className="pv-cal"><CalendarDays size={18} /></span>
            <span className="pv-appt-text">
              <small>الموعد القادم</small>
              <b>متابعة علاجية</b>
              <small>الخميس · ١١:٣٠ صباحاً · نموذج</small>
            </span>
            <ChevronLeft size={16} className="pv-arrow" />
          </div>

          <div className="pv-two">
            {/* تذكير اليوم */}
            <div className="pv-box">
              <div className="pv-title"><Pill size={15} /> تذكير اليوم</div>
              <div className="pv-item">
                <span className="pv-dot pending" />
                <span><b>جرعة مسجلة</b><small>١٠:٠٠ ظهراً</small></span>
              </div>
              <div className="pv-item">
                <span className="pv-dot done"><Check size={10} strokeWidth={3} /></span>
                <span><b>تم التأكيد</b><small>٨:٠٠ صباحاً</small></span>
              </div>
            </div>

            {/* متابعة الحالة */}
            <div className="pv-box">
              <div className="pv-title"><Activity size={15} /> متابعة الحالة</div>
              <div className="pv-note">
                <b>كيف تشعر اليوم؟</b>
                <small>أضف ملاحظة لمشاركتها</small>
                <a className="more">تسجيل ملاحظة <ArrowLeft size={14} /></a>
              </div>
            </div>
          </div>

          <p className="pv-foot">
            <ShieldCheck size={14} /> معاينة افتراضية — لا تمثل بيانات فعلية
          </p>
        </div>
      </div>
    </section>
  );
}