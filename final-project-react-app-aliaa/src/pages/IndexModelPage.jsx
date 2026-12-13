import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const groups = [
  {
    id: "care",
    title: "الرعاية والعلاج",
    icon: "bi-file-earmark-text",
    pages: [
      { name: "نظرة عامة", path: "index.html", to: "/" },
      { name: "علاجي", path: "treatment.html", to: "/treatment" },
      { name: "الأدوية", path: "medications.html", to: "/medications" },
      { name: "المواعيد", path: "appointments.html", to: "/appointments" },
    ],
  },
  {
    id: "daily",
    title: "المتابعة اليومية",
    icon: "bi-activity",
    pages: [
      { name: "تتبع الأعراض", path: "symptoms.html", to: "/symptoms" },
      { name: "إعدادات التذكيرات", path: "reminders.html", to: "/reminders" },
      { name: "سجل نشاط المرافق", path: "activity.html", to: "/activity" },
    ],
  },
  {
    id: "talk",
    title: "السجلات والتواصل",
    icon: "bi-chat-square",
    pages: [
      { name: "السجلات الطبية", path: "records.html", to: "/records" },
      { name: "المساعد الذكي", path: "assistant.html", to: "/assistant" },
      { name: "الرسائل", path: "messages.html", to: "/messages" },
      { name: "فريق الرعاية", path: "care-team.html", to: "/care-team" },
      { name: "الإشعارات", path: "notifications.html", to: "/notifications" },
    ],
  },
  {
    id: "account",
    title: "الحساب والطوارئ",
    icon: "bi-shield-check",
    pages: [
      { name: "الملف الشخصي والإعدادات", path: "settings.html", to: "/settings" },
      { name: "معلومات الطوارئ", path: "emergency.html", to: "/emergency" },
      { name: "فهرس النموذج", path: "index-model.html", to: "/index-model" },
    ],
  },
];

const total = groups.reduce((sum, group) => sum + group.pages.length, 0);

export default function IndexModelPage() {
  useDocumentTitle("فهرس النموذج | OncoCare");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [openGroups, setOpenGroups] = useState({
    care: true,
    daily: true,
    talk: true,
    account: true,
  });
  const searchRef = useRef(null);

  const query = search.trim().toLowerCase();

  const filteredGroups = groups
    .filter((group) => filter === "all" || group.id === filter)
    .map((group) => ({
      ...group,
      pages: group.pages.filter((page) =>
        (page.name + page.path).toLowerCase().includes(query)
      ),
    }))
    .filter((group) => group.pages.length > 0);

  const shownCount = filteredGroups.reduce((sum, group) => sum + group.pages.length, 0);

  const toggleGroup = (id) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <div className="crumb-top">لوحة التحكم</div>

      <div className="eyebrow">دليل التنقل</div>
      <div className="title-row">
        <h1 className="page-title">فهرس النموذج التجريبي</h1>
        <span className="count-badge" id="totalBadge">
          {total} مسار
        </span>
      </div>
      <p className="page-sub" id="indexSub">
        استكشاف المسارات الفعلية في النموذج، مرتبة حسب منطقة الاستخدام. {total} مساراً مسجّلاً.
      </p>

      <div className="panel">
        <div className="route-toolbar">
          <div className="route-search">
            <i className="bi bi-search"></i>
            <input
              ref={searchRef}
              className="form-control care-input"
              type="text"
              id="routeSearch"
              placeholder="ابحث باسم الصفحة أو المسار..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              className="route-clear"
              id="routeClear"
              type="button"
              aria-label="مسح البحث"
              hidden={!search}
              onClick={() => {
                setSearch("");
                searchRef.current?.focus();
              }}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          <div className="route-filter">
            <label className="form-label" htmlFor="routeFilter">
              تصفية حسب المجموعة
            </label>
            <select
              className="form-select care-input"
              id="routeFilter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">الكل</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.title}
                </option>
              ))}
            </select>
          </div>

          <span className="route-count">
            عرض <span id="shownCount">{shownCount}</span> من <span id="allCount">{total}</span>
          </span>
        </div>
      </div>

      <div className="row g-3 mt-1" id="routeGroups">
        {filteredGroups.map((group) => {
          const isOpen = openGroups[group.id];
          return (
            <div key={group.id} className="col-lg-6">
              <div className="panel group-card">
                <button
                  className="group-head"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleGroup(group.id)}
                >
                  <span className="tile navy">
                    <i className={`bi ${group.icon}`}></i>
                  </span>
                  <span className="group-title">
                    <strong>{group.title}</strong>
                    <small>{group.pages.length} صفحة</small>
                  </span>
                  <i className="bi bi-chevron-up chev"></i>
                </button>
                <div className={`collapse${isOpen ? " show" : ""}`} id={`grp-${group.id}`}>
                  {group.pages.map((page) => (
                    <Link key={page.path} className="route-row" to={page.to}>
                      <span>
                        <strong>{page.name}</strong>
                        <code className="route-path">{page.path}</code>
                      </span>
                      <i className="bi bi-chevron-left"></i>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className={`text-muted text-center my-4${shownCount > 0 ? " d-none" : ""}`} id="noRoutes">
        لا توجد نتائج مطابقة.
      </p>

      <div className="hint mt-3">
        <i className="bi bi-info-circle"></i> كل رابط يفتح الصفحة المقابلة في الموقع.
      </div>
    </>
  );
}
