import { useDemoData, seeds } from "../shared/store.js";
import { useEffect, useState } from "react";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useToast } from "../hooks/useToast";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const initialAppointments = [
  {
    id: 1,
    title: "تحاليل دم",
    when: "١٣ نوفمبر ٢٠٢٦ · ٩:٠٠ ص",
    details: "د. أحمد حسن الشافعي · مختبر التحاليل",
    status: "مؤكد",
    badgeColor: "green",
  },
  {
    id: 2,
    title: "جلسة علاج كيماوي",
    when: "١٤ نوفمبر ٢٠٢٦ · ١١:٣٠ ص",
    details: "د. أحمد حسن الشافعي · مركز الأورام — القاهرة",
    status: "مؤكد",
    badgeColor: "green",
  },
  {
    id: 3,
    title: "استشارة متابعة",
    when: "١٩ نوفمبر ٢٠٢٦ · ١٢:٠٠ م",
    details: "د. أحمد حسن الشافعي · العيادة — الدور الثاني",
    status: "بانتظار موافقة الطبيب",
    badgeColor: "amber",
  },
];

export default function AppointmentsPage() {
  useDocumentTitle("المواعيد | OncoCare");
  const toast = useToast();

  const [rows, setRows] = useDemoData("rows", seeds.rows);
  const appointments = rows.filter(r=>r.kind==="appt").map(r=>({id:r.id,title:r.name,when:r.time,details:`${r.by||""} · ${r.note||""}`,status:r.status==="scheduled"?"مؤكد":r.status==="cancelled"?"ملغى":"بانتظار موافقة الطبيب",badgeColor:r.status==="scheduled"?"green":r.status==="cancelled"?"red":"amber"}));
  const [showModal, setShowModal] = useState(false);
  const [visitType, setVisitType] = useState("استشارة متابعة");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [minDate] = useState(() => {
    const now = new Date();
    return [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");
  });

  useEffect(() => {
    document.body.classList.toggle("modal-open", showModal);
    const handleEsc = (e) => {
      if (e.key === "Escape") setShowModal(false);
    };
    if (showModal) {
      document.addEventListener("keydown", handleEsc);
    }
    return () => {
      document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", handleEsc);
    };
  }, [showModal]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const when = new Date(`${date}T${time}`);
    if (!date || !time || !Number.isFinite(when.getTime()) || when <= new Date() || !["استشارة متابعة", "تحاليل دم", "جلسة علاج", "مراجعة نتائج", "موعد مع فريق الرعاية"].includes(visitType)) return toast("اختر موعداً مستقبلياً ونوع زيارة صحيحاً");
    const dateText = when.toLocaleDateString("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const timeText = when.toLocaleTimeString("ar-EG", { hour: "numeric", minute: "2-digit" });

    setRows((prev) => [
      ...prev,
      {
        id: Date.now(),
        kind: "appt", name: visitType,
        time: `${dateText} · ${timeText}`,
        by: "د. أحمد حسن الشافعي", note: "طلب المريض", dose: "—",
        status: "awaiting",
      },
    ]);

    setShowModal(false);
    setVisitType("استشارة متابعة");
    setDate("");
    setTime("");
    toast("تم إرسال طلب الموعد، وسيظهر مؤكداً بعد مراجعة الفريق");
  };

  return (
    <>
      <PageHeader crumbTop="المواعيد" crumbLabel="المواعيد" title="المواعيد" />

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-calendar3"></i>
          </span>
          <div>
            <h3>مواعيدي</h3>
            <p>المواعيد المسجلة وطلباتك المرسلة</p>
          </div>
        </div>

        <div id="appointmentsList">
          {appointments.map((item) => (
            <div key={item.id} className="list-row">
              <span className="tile green">
                <i className="bi bi-calendar3"></i>
              </span>
              <div>
                <h4>{item.title}</h4>
                <small>{item.when}</small>
                <small>{item.details}</small>
              </div>
              <span className={`badge-soft ${item.badgeColor}`}>{item.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="panel mt-3">
        <div className="request-box">
          <div>
            <h3 className="request-title">طلب موعد جديد</h3>
            <p className="text-muted mb-1">
              سيصل طلبك للفريق الطبي للمراجعة، والموعد غير مؤكد حتى تتم الموافقة.
            </p>
            <small className="text-muted">
              طلباتك الجديدة تظهر بحالة «بانتظار موافقة الطبيب» حتى يراجعها الفريق.
            </small>
          </div>
          <button className="btn-care" type="button" onClick={() => setShowModal(true)}>
            <i className="bi bi-plus-lg"></i> إرسال طلب موعد
          </button>
        </div>
      </div>

      <EmergencyNotice />

      {showModal && (
        <>
          <div
            className="modal fade show d-block"
            id="appointmentModal"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowModal(false);
            }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content modal-care">
                <form id="appointmentForm" onSubmit={handleSubmit}>
                  <div className="modal-top">
                    <div>
                      <div className="modal-eyebrow">طلب موعد</div>
                      <h2 className="modal-title-care">اختر الموعد المناسب</h2>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label="إغلاق"
                      onClick={() => setShowModal(false)}
                    >
                      <i className="bi bi-x-lg"></i>
                    </button>
                  </div>

                  <label className="form-label" htmlFor="apptType">
                    نوع الموعد
                  </label>
                  <select
                    className="form-select care-input"
                    id="apptType"
                    name="visitType"
                    required
                    value={visitType}
                    onChange={(e) => setVisitType(e.target.value)}
                  >
                    <option>استشارة متابعة</option>
                    <option>تحاليل دم</option>
                    <option>جلسة علاج</option>
                    <option>مراجعة نتائج</option>
                    <option>موعد مع فريق الرعاية</option>
                  </select>

                  <label className="form-label mt-3" htmlFor="apptDate">
                    التاريخ المقترح
                  </label>
                  <input
                    className="form-control care-input"
                    type="date"
                    id="apptDate"
                    name="date"
                    min={minDate}
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />

                  <label className="form-label mt-3" htmlFor="apptTime">
                    الوقت المقترح
                  </label>
                  <input
                    className="form-control care-input"
                    type="time"
                    id="apptTime"
                    name="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  />

                  <div className="notice blue">
                    <i className="bi bi-info-circle"></i>
                    <span>هذا طلب وليس تأكيداً للموعد. سيظهر هنا بعد مراجعة الفريق.</span>
                  </div>

                  <div className="modal-actions">
                    <button
                      type="button"
                      className="btn-link-care"
                      onClick={() => setShowModal(false)}
                    >
                      إلغاء
                    </button>
                    <button type="submit" className="btn-care">
                      <i className="bi bi-send"></i> إرسال الطلب
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
}
