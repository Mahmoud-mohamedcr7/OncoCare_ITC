import { useState } from "react";
import { Link } from "react-router-dom";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useToast } from "../hooks/useToast";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function CareTeamPage() {
  useDocumentTitle("فريق الرعاية | OncoCare");
  const toast = useToast();

  const [linked, setLinked] = useState(true);
  const [shareNotes, setShareNotes] = useState(true);
  const [shareRecords, setShareRecords] = useState(true);

  const handleToggleLink = () => {
    const nextLinked = !linked;
    setLinked(nextLinked);
    toast(nextLinked ? "تمت استعادة ارتباط المرافق في النموذج" : "تم إيقاف ارتباط المرافق في النموذج");
  };

  const handleSwitchChange = (setter) => (e) => {
    const checked = e.target.checked;
    setter(checked);
    toast(checked ? "تم تفعيل المشاركة في النموذج" : "تم إيقاف المشاركة في النموذج");
  };

  return (
    <>
      <PageHeader crumbTop="فريق الرعاية" crumbLabel="فريق الرعاية" title="فريق الرعاية" />

      <div className="notice blue">
        <i className="bi bi-info-circle"></i>
        <span>
          <strong>صلاحيات المشاركة</strong> أدر ارتباطات نموذجية فقط. تحقّق من صلاحيات حسابك
          الفعلية عبر القنوات الرسمية قبل مشاركة معلومات صحية.
        </span>
      </div>

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-people"></i>
          </span>
          <div>
            <h3>الأشخاص المرتبطون بملف الرعاية</h3>
            <p>يمكنك إيقاف ارتباط المرافق أو استعادته في النموذج</p>
          </div>
        </div>

        <div className="list-row">
          <span className="avatar xl navy">دأ</span>
          <div>
            <h4>د. أحمد حسن الشافعي</h4>
            <small>الطبيب المعالج · مركز الأورام — القاهرة</small>
            <small>صلاحية متابعة الخطة والمواعيد والرسائل</small>
          </div>
          <span className="badge-soft green">فريق طبي</span>
          <Link className="icon-btn" to="/messages" aria-label="مراسلة الطبيب">
            <i className="bi bi-chat"></i>
          </Link>
        </div>

        <div className="list-row">
          <span className="avatar xl sand">سم</span>
          <div>
            <h4>سارة محمد أحمد</h4>
            <small id="companionState">
              {linked ? "مرافق · مرتبط بملفك" : "مرافق · الارتباط موقوف"}
            </small>
            <small>يمكنها المساعدة في المتابعة اليومية وفق إعدادات المشاركة.</small>
          </div>
          <span className={`badge-soft ${linked ? "blue" : "gray"}`} id="statusBadge">
            {linked ? "نشط" : "موقوف"}
          </span>
          <button
            className={linked ? "btn-care" : "btn-outline-care"}
            id="unlinkBtn"
            type="button"
            onClick={handleToggleLink}
          >
            {linked ? "إيقاف الارتباط" : "استعادة الارتباط"}
          </button>
        </div>
      </div>

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-lock"></i>
          </span>
          <div>
            <h3>ماذا يمكن للمرافق رؤيته؟</h3>
            <p>تفضيلات عرض توضيحية</p>
          </div>
        </div>

        <div className="perm-row">
          <div>
            <h4>الملاحظات اليومية والأعراض</h4>
            <small>مشاركة التحديثات التي تسجلها مع المرافق المرتبط.</small>
          </div>
          <div className="form-check form-switch care-switch">
            <input
              className="form-check-input perm-switch"
              type="checkbox"
              role="switch"
              checked={shareNotes}
              disabled={!linked}
              aria-label="الملاحظات اليومية والأعراض"
              onChange={handleSwitchChange(setShareNotes)}
            />
          </div>
        </div>

        <div className="perm-row">
          <div>
            <h4>السجلات الطبية</h4>
            <small>السماح للمرافق بالاطلاع على الملفات ضمن النموذج.</small>
          </div>
          <div className="form-check form-switch care-switch">
            <input
              className="form-check-input perm-switch"
              type="checkbox"
              role="switch"
              checked={shareRecords}
              disabled={!linked}
              aria-label="السجلات الطبية"
              onChange={handleSwitchChange(setShareRecords)}
            />
          </div>
        </div>

        <small className="text-muted d-block mt-3">
          تغيير هذه المفاتيح تجريبي ولا يغيّر صلاحيات خارج هذا النموذج.
        </small>
      </div>

      <div className="panel mt-3">
        <div className="panel-head">
          <div>
            <h3>المساعدة والتواصل</h3>
          </div>
        </div>
        <Link className="btn-outline-care" to="/messages">
          <i className="bi bi-chat"></i> مراسلة فريق الرعاية
        </Link>
      </div>

      <EmergencyNotice />
    </>
  );
}
