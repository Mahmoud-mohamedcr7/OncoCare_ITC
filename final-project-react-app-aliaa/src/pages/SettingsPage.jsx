import { useState } from "react";
import { Link } from "react-router-dom";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useToast } from "../hooks/useToast";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function SettingsPage() {
  useDocumentTitle("الملف الشخصي والإعدادات | OncoCare");
  const toast = useToast();

  const [contrast, setContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [prefReminders, setPrefReminders] = useState(true);
  const [prefCompanion, setPrefCompanion] = useState(true);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const handleNotifyToggle = (setter) => (e) => {
    const checked = e.target.checked;
    setter(checked);
    toast(checked ? "تم تفعيل الإعداد في النموذج" : "تم إيقاف الإعداد في النموذج");
  };

  return (
    <>
      <PageHeader
        crumbTop="الملف الشخصي والإعدادات"
        crumbLabel="الملف الشخصي والإعدادات"
        title="الملف الشخصي والإعدادات"
      />

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-person"></i>
          </span>
          <div>
            <h3>الملف الشخصي</h3>
            <p>بيانات تعريفية للعرض في النموذج</p>
          </div>
        </div>

        <div className="profile-row">
          <span className="avatar lg">مأ</span>
          <div>
            <h4>محمد أحمد السيد</h4>
            <small>٤٥ عاماً · مريض</small>
            <small>
              رقم الملف <strong>PT-10245</strong>
            </small>
          </div>
          <span className="badge-soft green ms-auto">ملف نشط</span>
        </div>

        <div className="row g-3 mt-1">
          <div className="col-md-4">
            <label className="form-label" htmlFor="pName">
              الاسم
            </label>
            <input
              className="form-control care-input"
              id="pName"
              type="text"
              defaultValue="محمد أحمد السيد"
              disabled
            />
          </div>
          <div className="col-md-4">
            <label className="form-label" htmlFor="pFile">
              رقم الملف
            </label>
            <input
              className="form-control care-input"
              id="pFile"
              type="text"
              defaultValue="PT-10245"
              disabled
            />
          </div>
          <div className="col-md-4">
            <label className="form-label" htmlFor="pAge">
              العمر
            </label>
            <input
              className="form-control care-input"
              id="pAge"
              type="text"
              defaultValue="٤٥ سنة"
              disabled
            />
          </div>
        </div>
        <small className="text-muted d-block mt-3">
          للتعديل على بياناتك الطبية، تواصل مع فريق الرعاية.
        </small>
      </div>

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-heart-pulse"></i>
          </span>
          <div>
            <h3>إمكانية الوصول</h3>
            <p>تفضيلات محلية لهذا العرض</p>
          </div>
        </div>

        <div className="perm-row">
          <div>
            <h4>تباين أوضح</h4>
            <small>زيادة وضوح الحدود والنصوص.</small>
          </div>
          <div className="form-check form-switch care-switch">
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="prefContrast"
              aria-label="تباين أوضح"
              checked={contrast}
              onChange={(e) => setContrast(e.target.checked)}
            />
          </div>
        </div>

        <div className="perm-row">
          <div>
            <h4>نص أكبر</h4>
            <small>تكبير نصوص واجهة المريض.</small>
          </div>
          <div className="form-check form-switch care-switch">
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="prefLarge"
              aria-label="نص أكبر"
              checked={largeText}
              onChange={(e) => setLargeText(e.target.checked)}
            />
          </div>
        </div>
      </div>

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-bell"></i>
          </span>
          <div>
            <h3>التذكيرات والمشاركة</h3>
          </div>
        </div>

        <div className="perm-row">
          <div>
            <h4>تذكيرات المواعيد والجرعات</h4>
            <small>إظهار تذكيرات تجريبية ضمن النموذج.</small>
          </div>
          <div className="form-check form-switch care-switch">
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="prefReminders"
              aria-label="تذكيرات المواعيد والجرعات"
              checked={prefReminders}
              onChange={handleNotifyToggle(setPrefReminders)}
            />
          </div>
        </div>

        <div className="perm-row">
          <div>
            <h4>إشراك المرافق في المتابعة</h4>
            <small>إعداد مشاركة تجريبي، راجع صلاحيات المرافق.</small>
          </div>
          <div className="form-check form-switch care-switch">
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="prefCompanion"
              aria-label="إشراك المرافق في المتابعة"
              checked={prefCompanion}
              onChange={handleNotifyToggle(setPrefCompanion)}
            />
          </div>
        </div>

        <Link className="btn-outline-care mt-3" to="/care-team">
          <i className="bi bi-people"></i> إدارة صلاحيات المرافق
        </Link>
      </div>

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-shield-check"></i>
          </span>
          <div>
            <h3>الخصوصية والأمان</h3>
          </div>
        </div>
        <p className="text-muted">
          هذا النموذج يستخدم بيانات تجريبية محفوظة محلياً في المتصفح. لا تُدخل معلومات طبية حقيقية
          ولا تستخدمه لطلب الرعاية.
        </p>
        <button
          className="btn-outline-care"
          type="button"
          aria-expanded={privacyOpen}
          onClick={() => setPrivacyOpen((prev) => !prev)}
        >
          عرض ملاحظة الخصوصية
        </button>
        <div className={`collapse${privacyOpen ? " show" : ""}`} id="privacyNote">
          <p className="text-muted mt-3 mb-0">
            كل ما تسجّله هنا يبقى في متصفحك فقط، ولا يُرسل إلى أي خادم أو جهة طبية.
          </p>
        </div>
      </div>

      <div
        className={`pref-preview${contrast ? " contrast" : ""}${largeText ? " large" : ""}`}
        id="prefPreview"
      >
        <small>معاينة التفضيلات</small>
        <strong>تجربتك، بإعدادات تناسبك</strong>
        <small>يتم تطبيق هذه التفضيلات محلياً على معاينة الصفحة.</small>
      </div>

      <EmergencyNotice />
    </>
  );
}
