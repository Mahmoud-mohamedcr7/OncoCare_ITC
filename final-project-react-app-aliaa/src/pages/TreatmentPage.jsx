import { useDemoData, seeds } from "../shared/store.js";
import { useState } from "react";
import { Link } from "react-router-dom";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const tabs = [
  { id: "tabOverview", label: "نظرة عامة" },
  { id: "tabSessions", label: "الجلسات والفحوصات" },
  { id: "tabEffects", label: "الآثار الجانبية" },
  { id: "tabDocs", label: "المستندات" },
  { id: "tabTimeline", label: "الجدول الزمني" },
];

const effectCards = ["الإرهاق", "الغثيان", "الشهية", "النوم"];

export default function TreatmentPage() {
  useDocumentTitle("علاجي | OncoCare");
  const [plans] = useDemoData("plans", []);
  const [activeTab, setActiveTab] = useState("tabOverview");

  return (
    <>
      <PageHeader crumbTop="علاجي" crumbLabel="خطتي العلاجية" title="خطتي العلاجية" />

      <div className="notice blue">
        <i className="bi bi-info-circle"></i>
        <span>
          <strong>معلومات الخطة</strong> هذه تفاصيل مسجلة للمتابعة فقط. تعليمات طبيبك هي المرجع
          المعتمد لأي قرار علاجي.
        </span>
      </div>

      <div className="panel mt-3"><h3>خطط المتابعة المشتركة (تجريبية)</h3>{plans.length?<ul>{plans.map((p,i)=><li key={i}>{p}</li>)}</ul>:<p>لا توجد خطط متابعة جديدة.</p>}</div>
      <div className="panel accent mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-activity"></i>
          </span>
          <div>
            <h3>خطة العلاج الحالية</h3>
            <p>آخر تحديث ٦ نوفمبر ٢٠٢٦ · تحت إشراف د. أحمد حسن الشافعي</p>
          </div>
        </div>

        <span className="badge-soft blue">الخطة قيد المتابعة</span>
        <div className="cycle-sub mt-3">المرحلة الحالية</div>
        <h4 className="cycle-title">الدورة ٣ من ٦</h4>
        <div className="cycle-sub">جلسة علاج كيماوي — مركز الأورام — القاهرة</div>

        <div className="steps">
          <div className="step done">
            <span>
              <i className="bi bi-check2"></i>
            </span>
            مكتملة
          </div>
          <div className="step done">
            <span>
              <i className="bi bi-check2"></i>
            </span>
            مكتملة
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
      </div>

      <ul className="nav care-tabs mt-4" role="tablist">
        {tabs.map((tab) => (
          <li key={tab.id} className="nav-item">
            <button
              className={`nav-link${activeTab === tab.id ? " active" : ""}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      <div className="tab-content pt-3">
        <div
          className={`tab-pane fade${activeTab === "tabOverview" ? " show active" : ""}`}
          id="tabOverview"
          role="tabpanel"
        >
          <div className="row g-3">
            <div className="col-lg-6">
              <div className="panel">
                <div className="panel-head">
                  <span className="tile navy">
                    <i className="bi bi-hourglass-split"></i>
                  </span>
                  <div>
                    <h3>الجلسة الحالية</h3>
                  </div>
                </div>
                <div className="field-grid">
                  <div className="field">
                    <small>رقم الدورة</small>
                    <strong>الثالثة من ست</strong>
                  </div>
                  <div className="field">
                    <small>الحالة</small>
                    <strong>مجدولة</strong>
                  </div>
                  <div className="field">
                    <small>موعد الجلسة</small>
                    <strong>١٤ نوفمبر ٢٠٢٦ · ١١:٣٠ ص</strong>
                  </div>
                  <div className="field">
                    <small>المكان</small>
                    <strong>مركز الأورام — القاهرة</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="panel">
                <div className="panel-head">
                  <span className="tile navy">
                    <i className="bi bi-heart-pulse"></i>
                  </span>
                  <div>
                    <h3>الفحوصات المرتبطة</h3>
                  </div>
                </div>
                <div className="list-row">
                  <span className="tile green">
                    <i className="bi bi-file-earmark-text"></i>
                  </span>
                  <div>
                    <h4>تحليل صورة دم كاملة</h4>
                    <small>١٠ نوفمبر ٢٠٢٦ · قبل الجلسة</small>
                  </div>
                  <span className="badge-soft amber">مطلوب</span>
                </div>
                <div className="list-row">
                  <span className="tile green">
                    <i className="bi bi-file-earmark-text"></i>
                  </span>
                  <div>
                    <h4>مراجعة الأعراض والعلامات الحيوية</h4>
                    <small>في موعد المتابعة</small>
                  </div>
                  <span className="badge-soft blue">مجدول</span>
                </div>
              </div>
            </div>
          </div>

          <div className="panel mt-3">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-info-circle"></i>
              </span>
              <div>
                <h3>تعليمات الطبيب المسجلة</h3>
              </div>
            </div>
            <ul className="check-list">
              <li>يرجى إحضار نتائج الفحوصات إلى الموعد القادم</li>
              <li>أبلغ الفريق عن الأعراض الجديدة أو التي تزداد سوءاً</li>
              <li>استمر في اتباع تعليمات الأدوية دون تغيير الجرعات بنفسك</li>
            </ul>
            <div className="hint mb-0">
              <i className="bi bi-lock"></i> للقراءة فقط · يرجى التواصل مع طبيبك إذا كانت لديك أسئلة
            </div>
          </div>
        </div>

        <div
          className={`tab-pane fade${activeTab === "tabSessions" ? " show active" : ""}`}
          id="tabSessions"
          role="tabpanel"
        >
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3>الجلسات والفحوصات</h3>
                <p>حالة المواعيد الطبية المسجلة ضمن خطتك</p>
              </div>
            </div>

            <div className="list-row">
              <span className="tile blue">
                <i className="bi bi-clipboard2-pulse"></i>
              </span>
              <div>
                <h4>جلسة العلاج — الدورة الثالثة</h4>
                <small>١٤ نوفمبر ٢٠٢٦ · ١١:٣٠ ص</small>
              </div>
              <span className="badge-soft blue">مجدولة</span>
            </div>

            <div className="list-row">
              <span className="tile green">
                <i className="bi bi-file-earmark-text"></i>
              </span>
              <div>
                <h4>تحاليل الدم قبل الجلسة</h4>
                <small>١٣ نوفمبر ٢٠٢٦ · ٩:٠٠ ص</small>
              </div>
              <span className="badge-soft amber">بانتظار إتمامها</span>
            </div>

            <div className="list-row">
              <span className="tile green">
                <i className="bi bi-check2-circle"></i>
              </span>
              <div>
                <h4>مراجعة خطة الدورة السابقة</h4>
                <small>٦ نوفمبر ٢٠٢٦</small>
              </div>
              <span className="badge-soft green">مكتمل</span>
            </div>

            <Link className="btn-outline-care mt-2" to="/appointments">
              <i className="bi bi-calendar3"></i> عرض المواعيد
            </Link>
          </div>
        </div>

        <div
          className={`tab-pane fade${activeTab === "tabEffects" ? " show active" : ""}`}
          id="tabEffects"
          role="tabpanel"
        >
          <div className="panel">
            <div className="panel-head">
              <span className="tile navy">
                <i className="bi bi-heart-pulse"></i>
              </span>
              <div>
                <h3>متابعة الأعراض والراحة</h3>
                <p>شارك ما تشعر به مع فريق الرعاية، دون تشخيص ذاتي</p>
              </div>
            </div>

            <div className="row g-3">
              {effectCards.map((label) => (
                <div key={label} className="col-md-6">
                  <div className="effect-card">
                    <h4>{label}</h4>
                    <small>سجّل ملاحظتك لمتابعة التغيّر</small>
                    <Link className="panel-link" to="/symptoms">
                      <i className="bi bi-chevron-left"></i> إضافة تحديث
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="notice amber">
              <i className="bi bi-exclamation-circle"></i>
              <span>
                إذا كان العرض شديداً أو يتفاقم، تواصل مع فريقك الطبي بدلاً من الاعتماد على السجل
                وحده.
              </span>
            </div>
          </div>
        </div>

        <div
          className={`tab-pane fade${activeTab === "tabDocs" ? " show active" : ""}`}
          id="tabDocs"
          role="tabpanel"
        >
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3>مستندات الخطة</h3>
                <p>ملفات الطبيب المرتبطة بعلاجك</p>
              </div>
            </div>

            <div className="list-row">
              <span className="tile green">
                <i className="bi bi-file-earmark-text"></i>
              </span>
              <div>
                <h4>وصفة طبية — دورة ٣.pdf</h4>
                <small>أُضيفت ٦ نوفمبر ٢٠٢٦ · د. أحمد حسن الشافعي</small>
              </div>
              <span className="badge-soft green">متاح</span>
            </div>

            <div className="list-row">
              <span className="tile green">
                <i className="bi bi-file-earmark-text"></i>
              </span>
              <div>
                <h4>طلب تحاليل ما قبل الجلسة.pdf</h4>
                <small>متابعة قبل ١٣ نوفمبر</small>
              </div>
              <span className="badge-soft amber">مطلوب</span>
            </div>

            <Link className="btn-outline-care mt-2" to="/records">
              <i className="bi bi-file-earmark-arrow-up"></i> فتح السجلات الطبية
            </Link>
          </div>
        </div>

        <div
          className={`tab-pane fade${activeTab === "tabTimeline" ? " show active" : ""}`}
          id="tabTimeline"
          role="tabpanel"
        >
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3>المراحل المسجلة</h3>
                <p>عرض مراحل الخطة دون نسب أو توقعات للنتيجة</p>
              </div>
            </div>

            <div className="list-row">
              <span className="tile step-done">
                <i className="bi bi-check2"></i>
              </span>
              <div>
                <h4>الدورة ١ من ٦</h4>
                <small>٢٢ سبتمبر ٢٠٢٦</small>
              </div>
              <span className="badge-soft green">مكتملة</span>
            </div>

            <div className="list-row">
              <span className="tile step-done">
                <i className="bi bi-check2"></i>
              </span>
              <div>
                <h4>الدورة ٢ من ٦</h4>
                <small>١٥ أكتوبر ٢٠٢٦</small>
              </div>
              <span className="badge-soft green">مكتملة</span>
            </div>

            <div className="list-row">
              <span className="tile step-now">3</span>
              <div>
                <h4>الدورة ٣ من ٦</h4>
                <small>١٤ نوفمبر ٢٠٢٦ · الموعد القادم</small>
              </div>
              <span className="badge-soft blue">الحالية</span>
            </div>

            {[4, 5, 6].map((num) => (
              <div key={num} className="list-row">
                <span className="tile gray">{num}</span>
                <div>
                  <h4>الدورة {num === 4 ? "٤" : num === 5 ? "٥" : "٦"} من ٦</h4>
                  <small>التاريخ يحدده الفريق الطبي</small>
                </div>
                <span className="badge-soft gray">قادمة</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <EmergencyNotice />
    </>
  );
}
