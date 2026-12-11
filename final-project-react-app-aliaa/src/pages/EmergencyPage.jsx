import { useState } from "react";
import { Link } from "react-router-dom";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useToast } from "../hooks/useToast";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function EmergencyPage() {
  useDocumentTitle("الطوارئ | OncoCare");
  const toast = useToast();
  const [alertSent, setAlertSent] = useState(false);

  const handleAlert = () => {
    setAlertSent(true);
    toast("تم تسجيل التنبيه ذي الأولوية العالية للطبيب في النموذج التجريبي");
  };

  return (
    <>
      <PageHeader crumbTop="الطوارئ" crumbLabel="معلومات الطوارئ" title="معلومات الطوارئ" />

      <EmergencyNotice />

      <div className="notice red">
        <i className="bi bi-exclamation-circle"></i>
        <span>
          <strong>في حالة الطوارئ الطبية</strong> اتصل فوراً بالإسعاف على 123 أو اذهب إلى أقرب قسم
          طوارئ؛ لا تنتظر رد التطبيق أو فريق الرعاية.
        </span>
      </div>

      <div className="sos">
        <div className="sos-info">
          <small>الإسعاف في مصر</small>
          <strong>123</strong>
          <small>اتصال هاتفي مباشر</small>
        </div>
        <a className="sos-btn" href="tel:123">
          <i className="bi bi-telephone"></i> اتصل بالإسعاف 123
        </a>
      </div>

      <div className="row g-3 mt-1">
        <div className="col-lg-6">
          <div className="panel">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-shield-check"></i>
              </span>
              <div>
                <h3>معلومات صحية مهمة</h3>
                <p>تحقق منها وشاركها مع مقدم الرعاية عند الحاجة</p>
              </div>
            </div>

            <div className="field-grid">
              <div className="field">
                <small>فصيلة الدم</small>
                <strong>+O</strong>
              </div>
              <div className="field">
                <small>حساسية دوائية مسجلة</small>
                <strong className="allergy">البنسلين (Penicillin)</strong>
              </div>
              <div className="field">
                <small>رقم الملف</small>
                <strong>PT-10245</strong>
              </div>
              <div className="field">
                <small>الاسم</small>
                <strong>محمد أحمد السيد</strong>
              </div>
            </div>

            <small className="text-muted d-block mt-3">
              معلومات النموذج تجريبية؛ تحقّق منها مع فريقك، ولا تعتمد عليها وحدها في الطوارئ.
            </small>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="panel">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-chat"></i>
              </span>
              <div>
                <h3>التواصل مع فريق الرعاية</h3>
                <p>ليس بديلاً عن الإسعاف أو الرعاية العاجلة</p>
              </div>
            </div>

            <p className="text-muted">
              إذا لم تكن الحالة طارئة لكنك تحتاج إلى توجيه من الفريق، أرسل رسالة من خلال التطبيق.
            </p>

            <Link className="btn-outline-care" to="/messages">
              <i className="bi bi-chat"></i> فتح الرسائل
            </Link>

            <div className="alert-row">
              <small className="text-muted">تنبيه للفريق عبر النموذج</small>
              <button
                className="btn-care"
                id="alertBtn"
                type="button"
                disabled={alertSent}
                onClick={handleAlert}
              >
                {alertSent ? (
                  <>
                    <i className="bi bi-check2"></i> تم تسجيل التنبيه
                  </>
                ) : (
                  <>
                    <i className="bi bi-send"></i> إرسال تنبيه للفريق
                  </>
                )}
              </button>
            </div>

            <small className={`text-muted mt-2${alertSent ? " d-block" : " d-none"}`} id="alertNote">
              سُجّل التنبيه في صندوق الرسائل التجريبي. للحالات الطارئة اتصل بالإسعاف 123.
            </small>
          </div>
        </div>
      </div>

      <EmergencyNotice />
    </>
  );
}
