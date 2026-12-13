import { useState } from "react";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useToast } from "../hooks/useToast";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const STORAGE_KEY = "reminderPrefs";

const defaultPrefs = {
  remDoses: true,
  remAppointments: true,
  remDaily: false,
  remQuiet: true,
};

const reminderMeds = [
  { name: "أوندانسيترون", time: "٨:٠٠ ص" },
  { name: "ميتوكلوبراميد", time: "١٠:٠٠ م" },
  { name: "فيتامين د", time: "٦:٠٠ م" },
  { name: "مسكّن", time: "عند الحاجة" },
];

export default function RemindersPage() {
  useDocumentTitle("التذكيرات | OncoCare");
  const toast = useToast();

  const [prefs, setPrefs] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
      return { ...defaultPrefs, ...saved };
    } catch {
      return defaultPrefs;
    }
  });

  const handleToggle = (key) => (e) => {
    setPrefs((prev) => ({ ...prev, [key]: e.target.checked }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (error) {
      console.error(error);
    }
    toast("تم حفظ تفضيلات التذكير في معاينة هذا النموذج.");
  };

  return (
    <>
      <PageHeader crumbTop="إعدادات التذكيرات" crumbLabel="التذكيرات" title="التذكيرات" />

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-capsule-pill"></i>
          </span>
          <div>
            <h3>تذكيرات الأدوية</h3>
            <p>جدول تذكير للمتابعة، وليس وصفة طبية</p>
          </div>
        </div>

        <div className="perm-row">
          <div>
            <h4>تذكيري بمواعيد الجرعات</h4>
            <small>تذكيرات توضيحية على أوقات الخطة المسجلة.</small>
          </div>
          <div className="form-check form-switch care-switch">
            <input
              className="form-check-input pref-switch"
              type="checkbox"
              role="switch"
              id="remDoses"
              checked={prefs.remDoses}
              aria-label="تذكيري بمواعيد الجرعات"
              onChange={handleToggle("remDoses")}
            />
          </div>
        </div>

        <div>
          {reminderMeds.map((med) => (
            <div key={med.name} className="list-row">
              <span className="tile green">
                <i className="bi bi-clock"></i>
              </span>
              <div>
                <h4>{med.name}</h4>
                <small>{med.time} · لا تغيّر توقيت الجرعة دون الرجوع للطبيب</small>
              </div>
              <span className="badge-soft green">تم التناول</span>
            </div>
          ))}
        </div>
      </div>

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-bell"></i>
          </span>
          <div>
            <h3>تذكيرات أخرى</h3>
          </div>
        </div>

        <div className="perm-row">
          <div>
            <h4>تذكيرات المواعيد</h4>
            <small>قبل الموعد المسجل في جدولك.</small>
          </div>
          <div className="form-check form-switch care-switch">
            <input
              className="form-check-input pref-switch"
              type="checkbox"
              role="switch"
              id="remAppointments"
              checked={prefs.remAppointments}
              aria-label="تذكيرات المواعيد"
              onChange={handleToggle("remAppointments")}
            />
          </div>
        </div>

        <div className="perm-row">
          <div>
            <h4>تذكير بالملاحظة اليومية</h4>
            <small>تذكير اختياري لتسجيل شعورك اليومي.</small>
          </div>
          <div className="form-check form-switch care-switch">
            <input
              className="form-check-input pref-switch"
              type="checkbox"
              role="switch"
              id="remDaily"
              checked={prefs.remDaily}
              aria-label="تذكير بالملاحظة اليومية"
              onChange={handleToggle("remDaily")}
            />
          </div>
        </div>

        <div className="perm-row">
          <div>
            <h4>إيقاف التنبيهات في وقت الراحة</h4>
            <small>إعداد تجريبي لساعات الهدوء.</small>
          </div>
          <div className="form-check form-switch care-switch">
            <input
              className="form-check-input pref-switch"
              type="checkbox"
              role="switch"
              id="remQuiet"
              checked={prefs.remQuiet}
              aria-label="إيقاف التنبيهات في وقت الراحة"
              onChange={handleToggle("remQuiet")}
            />
          </div>
        </div>

        <button className="btn-care mt-3" id="savePrefs" type="button" onClick={handleSave}>
          <i className="bi bi-check2"></i> حفظ تفضيلات التذكير
        </button>
      </div>

      <div className="notice amber">
        <i className="bi bi-exclamation-circle"></i>
        <span>
          التذكيرات لا تُنشئ جرعات ولا تعدّل أوقات أو جرعات وصفها الطبيب. لا تأخذ جرعة مضاعفة عند
          فوات موعدها؛ تواصل مع طبيبك إذا لزم الأمر.
        </span>
      </div>

      <EmergencyNotice />
    </>
  );
}
