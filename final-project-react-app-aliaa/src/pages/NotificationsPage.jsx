import { useState } from "react";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useToast } from "../hooks/useToast";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const initialNotifications = [
  {
    id: 1,
    title: "موعد فحص قادم",
    message: "تحليل الدم غداً الساعة ٩:٠٠ ص",
    time: "قبل ١٥ دقيقة",
    tileColor: "green",
    unread: true,
  },
  {
    id: 2,
    title: "تمت إضافة تقرير",
    message: "تمت إضافة نتيجة تحليل صورة الدم إلى سجلاتك",
    time: "قبل ساعة",
    tileColor: "green",
    unread: true,
  },
  {
    id: 3,
    title: "تذكير بالجرعة",
    message: "جرعة ميتوكلوبراميد الساعة ١٠:٠٠ م",
    time: "اليوم ٨:٠٠ ص",
    tileColor: "amber",
    unread: false,
  },
];

export default function NotificationsPage() {
  useDocumentTitle("الإشعارات | OncoCare");
  const toast = useToast();
  const [notifs, setNotifs] = useState(initialNotifications);

  const unreadCount = notifs.filter((item) => item.unread).length;

  const markAllRead = () => {
    setNotifs((prev) => prev.map((item) => ({ ...item, unread: false })));
    toast("تم وضع الإشعارات الحالية كمقروءة");
  };

  const markRead = (id) => {
    setNotifs((prev) => prev.map((item) => (item.id === id ? { ...item, unread: false } : item)));
  };

  const deleteNotif = (id) => {
    setNotifs((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <PageHeader crumbTop="الإشعارات" crumbLabel="الإشعارات" title="الإشعارات" />

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-bell"></i>
          </span>
          <div>
            <h3>إشعارات الرعاية</h3>
            <p>
              <span id="unreadCount">{unreadCount}</span> غير مقروءة
            </p>
          </div>
          <button
            className="btn-outline-care ms-auto"
            id="readAll"
            type="button"
            disabled={unreadCount === 0}
            onClick={markAllRead}
          >
            <i className="bi bi-check2-all"></i> تحديد الكل كمقروء
          </button>
        </div>

        <div id="notifList">
          {notifs.map((item) => (
            <div key={item.id} className={`list-row notif${item.unread ? " is-unread" : ""}`}>
              <span className={`tile ${item.tileColor}`}>
                <i className="bi bi-bell"></i>
              </span>
              <div>
                <h4>
                  {item.title}
                  {item.unread && <span className="unread-dot"></span>}
                </h4>
                <small>{item.message}</small>
                <small>{item.time}</small>
              </div>
              <div className="notif-actions">
                {item.unread && (
                  <button className="link-btn" type="button" onClick={() => markRead(item.id)}>
                    <i className="bi bi-check2"></i> مقروء
                  </button>
                )}
                <button
                  className="trash-btn"
                  type="button"
                  aria-label="حذف الإشعار"
                  onClick={() => deleteNotif(item.id)}
                >
                  <i className="bi bi-trash3"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        <p
          className={`text-muted text-center my-4${notifs.length > 0 ? " d-none" : ""}`}
          id="emptyNotifs"
        >
          لا توجد إشعارات.
        </p>
      </div>

      <EmergencyNotice />
    </>
  );
}
