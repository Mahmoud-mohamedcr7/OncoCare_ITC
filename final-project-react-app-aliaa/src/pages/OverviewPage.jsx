import { useState } from "react";
import { Link } from "react-router-dom";
import EmergencyNotice from "../components/EmergencyNotice";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function OverviewPage() {
  useDocumentTitle("نظرة عامة | OncoCare");

  const [heroDateText] = useState(
    () =>
      new Date().toLocaleDateString("ar-EG", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }) + " · نتابع تفاصيل رعايتك خطوة بخطوة."
  );

  return (
    <>
      <div className="crumb-top">لوحة التحكم</div>

      <nav className="crumb">
        <Link to="/">
          <i className="bi bi-house-door"></i> مساحة المريض
        </Link>
        <i className="bi bi-chevron-left"></i>
        <span>نظرة عامة</span>
      </nav>

      <div className="eyebrow">ONCOCARE · رعاية المريض</div>
      <h1 className="page-title">نظرة عامة</h1>
      <p className="page-sub">متابعة متكاملة لخطة الرعاية والمواعيد والأدوية.</p>

      <section className="hero">
        <div>
          <div className="hero-tag">
            <i className="bi bi-heart-pulse"></i> مساحة رعايتك الصحية
          </div>
          <h2>صباح الخير، محمد</h2>
          <p id="heroDate">{heroDateText}</p>
          <span className="chip">
            <i className="bi bi-person"></i> رقم الملف <strong>PT-10245</strong> · ٤٥ عاماً
          </span>
        </div>

        <div className="hero-profile">
          <span className="avatar lg">مأ</span>
          <div>
            <strong>محمد أحمد السيد</strong>
            <small className="d-block">مريض · ملف رعاية نشط</small>
          </div>
        </div>
      </section>

      <div className="notice amber">
        <i className="bi bi-exclamation-circle"></i>
        <span>
          <strong>تنبيه صحي مهم</strong> أبلغ فريق الرعاية إذا طرأ تغيّر ملحوظ على شعورك. لا تغيّر
          العلاج أو الجرعات دون الرجوع إلى طبيبك.
        </span>
      </div>

      <section className="row g-3 mt-1">
        <div className="col-6 col-lg-3">
          <div className="stat">
            <div>
              <small>موعدي القادم</small>
              <strong>١٣ نوفمبر</strong>
              <small>٩:٠٠ ص · تحاليل دم</small>
            </div>
            <span className="tile blue">
              <i className="bi bi-calendar3"></i>
            </span>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="stat">
            <div>
              <small>جرعات اليوم المتبقية</small>
              <strong>0</strong>
              <small>تم تسجيل جرعات اليوم</small>
            </div>
            <span className="tile green">
              <i className="bi bi-link-45deg"></i>
            </span>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="stat">
            <div>
              <small>مهام تحتاج متابعة</small>
              <strong>2</strong>
              <small>مواعيد وجرعات معلّقة</small>
            </div>
            <span className="tile amber">
              <i className="bi bi-check2-all"></i>
            </span>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="stat">
            <div>
              <small>إشعارات غير مقروءة</small>
              <strong>2</strong>
              <small>تحديثات من فريق الرعاية</small>
            </div>
            <span className="tile navy">
              <i className="bi bi-bell"></i>
            </span>
          </div>
        </div>
      </section>

      <section className="row g-3 mt-1">
        <div className="col-lg-6">
          <div className="panel">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-clock"></i>
              </span>
              <div>
                <h3>الجرعة التالية</h3>
                <p>مواعيد الأدوية حسب الخطة المسجلة</p>
              </div>
              <Link className="panel-link" to="/medications">
                <i className="bi bi-chevron-left"></i> جدول الأدوية
              </Link>
            </div>

            <div className="ok-line">
              <i className="bi bi-check-circle"></i> لا توجد جرعات معلّقة في جدول اليوم
            </div>
            <div className="hint">
              <i className="bi bi-info-circle"></i> تذكير: الوقت للمتابعة فقط، ولا يغني عن وصفة
              الطبيب.
            </div>

            <div className="confirm-box">
              <i className="bi bi-check-circle"></i>
              <div>
                آخر جرعة مؤكدة: أوندانسيترون
                <small>تم الإرسال بواسطة المرافق سارة محمد أحمد (٨:٠٠ ص)</small>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="panel">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-activity"></i>
              </span>
              <div>
                <h3>علاجك الحالي</h3>
                <p>متابعة المراحل العلاجية دون تقدير للنتائج</p>
              </div>
              <span className="badge-soft blue">قيد المتابعة</span>
            </div>

            <h4 className="cycle-title">الدورة الثالثة من أصل ٦</h4>
            <div className="cycle-sub">المرحلة الحالية: حسب الخطة المعتمدة</div>

            <div className="steps">
              <div className="step done">
                <span>
                  <i className="bi bi-check2"></i>
                </span>
                دورة 1
              </div>
              <div className="step done">
                <span>
                  <i className="bi bi-check2"></i>
                </span>
                دورة 2
              </div>
              <div className="step now">
                <span>3</span>الحالية
              </div>
              <div className="step">
                <span>4</span>قادمة
              </div>
              <div className="step">
                <span>5</span>قادمة
              </div>
              <div className="step">
                <span>6</span>قادمة
              </div>
            </div>

            <Link className="panel-link" to="/treatment">
              <i className="bi bi-chevron-left"></i> عرض تفاصيل الخطة
            </Link>
          </div>
        </div>
      </section>

      <section className="row g-3 mt-1">
        <div className="col-lg-6">
          <div className="panel">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-calendar3"></i>
              </span>
              <div>
                <h3>المواعيد القريبة</h3>
              </div>
              <Link className="panel-link" to="/appointments">
                <i className="bi bi-chevron-left"></i> كل المواعيد
              </Link>
            </div>

            <div className="list-row">
              <span className="tile green">
                <i className="bi bi-calendar3"></i>
              </span>
              <div>
                <h4>تحاليل دم</h4>
                <small>١٣ نوفمبر ٢٠٢٦ · ٩:٠٠ ص</small>
                <small>د. أحمد حسن الشافعي · مختبر التحاليل</small>
              </div>
              <span className="badge-soft green">مؤكد</span>
            </div>

            <div className="list-row">
              <span className="tile green">
                <i className="bi bi-calendar3"></i>
              </span>
              <div>
                <h4>جلسة علاج كيماوي</h4>
                <small>١٤ نوفمبر ٢٠٢٦ · ١١:٣٠ ص</small>
                <small>د. أحمد حسن الشافعي · مركز الأورام — القاهرة</small>
              </div>
              <span className="badge-soft green">مؤكد</span>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="panel">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-people"></i>
              </span>
              <div>
                <h3>فريق رعايتك</h3>
                <p>متاحون لمتابعة خطتك</p>
              </div>
              <Link className="panel-link" to="/care-team">
                <i className="bi bi-chevron-left"></i> إدارة الفريق
              </Link>
            </div>

            <div className="list-row">
              <span className="avatar navy">دأ</span>
              <div>
                <h4>د. أحمد حسن الشافعي</h4>
                <small>طبيب الأورام · مركز الأورام — القاهرة</small>
              </div>
              <span className="badge-soft green">متصل</span>
            </div>

            <div className="list-row">
              <span className="avatar sand">سم</span>
              <div>
                <h4>سارة محمد أحمد</h4>
                <small>مرافقك · صلاحيات مشاركة محددة</small>
              </div>
              <span className="badge-soft blue">مرافقة</span>
            </div>

            <Link className="btn-outline-care mt-2" to="/messages">
              <i className="bi bi-chat"></i> تواصل مع فريقك
            </Link>
          </div>
        </div>
      </section>

      <section className="row g-3 mt-1">
        <div className="col-12">
          <div className="panel">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-file-earmark-text"></i>
              </span>
              <div>
                <h3>آخر ملاحظة في سجل الرعاية</h3>
                <p>تعرّف على من أضاف التحديث</p>
              </div>
              <Link className="panel-link" to="/symptoms">
                <i className="bi bi-chevron-left"></i> الملاحظات اليومية
              </Link>
            </div>

            <p className="mb-2">نمت بشكل جيد، وأشعر ببعض الإرهاق هذا الصباح.</p>

            <div className="note-meta">
              <span className="avatar navy">مأ</span>
              <strong>محمد أحمد السيد</strong>
              <span className="pill">سجّلها المريض</span>
              <span>أمس، ٩:١٥ ص</span>
            </div>
          </div>
        </div>

        <div className="col-12">
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3>اختصارات الرعاية</h3>
                <p>أدوات عملية لمتابعتك اليومية</p>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-6 col-lg-3">
                <Link className="shortcut" to="/symptoms">
                  <span className="tile green">
                    <i className="bi bi-journal-text"></i>
                  </span>
                  سجّل ملاحظتك اليومية
                  <i className="bi bi-arrow-left"></i>
                </Link>
              </div>
              <div className="col-6 col-lg-3">
                <Link className="shortcut" to="/symptoms">
                  <span className="tile green">
                    <i className="bi bi-heart-pulse"></i>
                  </span>
                  أضف عرضاً جديداً
                  <i className="bi bi-arrow-left"></i>
                </Link>
              </div>
              <div className="col-6 col-lg-3">
                <Link className="shortcut" to="/records">
                  <span className="tile green">
                    <i className="bi bi-file-earmark-plus"></i>
                  </span>
                  راجع سجلاتك الطبية
                  <i className="bi bi-arrow-left"></i>
                </Link>
              </div>
              <div className="col-6 col-lg-3">
                <Link className="shortcut" to="/reminders">
                  <span className="tile green">
                    <i className="bi bi-bell"></i>
                  </span>
                  نظّم تذكيراتك
                  <i className="bi bi-arrow-left"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="strip">
        <Link to="/activity">سجل النشاط</Link>
        <span>
          <i className="bi bi-chevron-down"></i> ١٠ أنشطة مسجلة · تشمل تحديثات ومحادثات المرافقين
        </span>
        <span className="strip-end">
          <i className="bi bi-bell"></i> آخر تحديث: موعد قادم لتحليل الدم غداً الساعة ٩:٠٠ ص
        </span>
        <Link to="/notifications">عرض الإشعارات</Link>
      </div>

      <EmergencyNotice />
    </>
  );
}
