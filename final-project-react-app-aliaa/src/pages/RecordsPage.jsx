import { useDemoData, seeds } from "../shared/store.js";
import { useEffect, useRef, useState } from "react";
import EmergencyNotice from "../components/EmergencyNotice";
import PageHeader from "../components/PageHeader";
import { useToast } from "../hooks/useToast";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const initialFiles = [
  {
    id: 1,
    name: "تحليل صورة دم كاملة CBC.pdf",
    category: "نتائج التحاليل",
    meta: "١٠ نوفمبر ٢٠٢٦ · أُضيف بواسطة د. أحمد حسن الشافعي",
  },
  {
    id: 2,
    name: "تقرير أشعة مقطعية.pdf",
    category: "الأشعة",
    meta: "٨ نوفمبر ٢٠٢٦ · أُضيف بواسطة سارة محمد أحمد",
  },
  {
    id: 3,
    name: "وصفة طبية — دورة ٣.pdf",
    category: "الوصفات الطبية",
    meta: "٦ نوفمبر ٢٠٢٦ · أُضيف بواسطة د. أحمد حسن الشافعي",
  },
  {
    id: 4,
    name: "تقرير باثولوجي.pdf",
    category: "التقارير الطبية",
    meta: "٢ نوفمبر ٢٠٢٦ · أُضيف بواسطة محمد أحمد السيد",
  },
];

export default function RecordsPage() {
  useDocumentTitle("السجلات الطبية | OncoCare");
  const toast = useToast();

  const [sharedFiles, setFiles] = useDemoData("files", seeds.files);
  const [reviewed] = useDemoData("reviewed", []);
  const files = sharedFiles.map(f=>({...f,category:f.cat,meta:`${f.date} · ${f.by}${(reviewed.includes(f.id)||reviewed.includes(f.name))?" · تمت المراجعة التجريبية":""}`}));
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");
  const [previewFile, setPreviewFile] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle("modal-open", Boolean(previewFile));
    const handleEsc = (e) => {
      if (e.key === "Escape") setPreviewFile(null);
    };
    if (previewFile) {
      document.addEventListener("keydown", handleEsc);
    }
    return () => {
      document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", handleEsc);
    };
  }, [previewFile]);

  const query = search.trim().toLowerCase();
  const visibleFiles = files.filter((file) => {
    const text = (file.name + file.category).toLowerCase();
    return text.includes(query) && (category === "الكل" || file.category === category);
  });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/\.(pdf|png|jpe?g|txt)$/i.test(file.name) || file.size < 1 || file.size > 5 * 1024 * 1024) { e.target.value = ""; return toast("اختر PDF أو صورة أو نصاً بحجم لا يتجاوز 5 MB"); }

    const today = new Date().toLocaleDateString("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    setFiles((prev) => [
      {
        id: Date.now(),
        name: file.name,
        cat: "ملفات مرفوعة",
        date: today, by: "محمد أحمد السيد",
      },
      ...prev,
    ]);

    e.target.value = "";
    toast("تمت إضافة الملف في النموذج التجريبي ولم يُرسل لأي جهة طبية");
  };

  const handleDelete = (id) => {
    if (!window.confirm("حذف السجل التجريبي من الواجهات المشتركة؟")) return;
    setFiles((prev) => prev.filter((item) => item.id !== id));
    toast("تم حذف الملف من النموذج التجريبي");
  };

  return (
    <>
      <PageHeader crumbTop="السجلات الطبية" crumbLabel="السجلات الطبية" title="السجلات الطبية" />

      <div className="notice blue">
        <i className="bi bi-info-circle"></i>
        <span>
          <strong>ملفات تجريبية</strong> رفع الملفات هنا محاكاة للعرض؛ لا تُرسل إلى جهة طبية فعلية.
          شارك السجلات المهمة مع طبيبك مباشرة.
        </span>
      </div>

      <div className="panel mt-3">
        <div className="panel-head">
          <span className="tile navy">
            <i className="bi bi-file-earmark-text"></i>
          </span>
          <div>
            <h3>سجلاتك الطبية</h3>
            <p>
              <span id="filesCount">{files.length}</span> ملفات ضمن ملف الرعاية
            </p>
          </div>
          <button
            className="btn-care ms-auto"
            id="uploadBtn"
            type="button"
            onClick={() => fileInputRef.current?.click()}
          >
            <i className="bi bi-upload"></i> رفع ملف
          </button>
          <input ref={fileInputRef} type="file" accept=".pdf,.png,.jpg,.jpeg,.txt" id="fileInput" hidden onChange={handleFileChange} />
        </div>

        <div className="row g-3 align-items-end mb-2">
          <div className="col-md-9">
            <div className="search-field">
              <input
                className="form-control care-input"
                type="search"
                id="fileSearch"
                placeholder="ابحث باسم الملف أو التصنيف"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <i className="bi bi-search"></i>
            </div>
          </div>
          <div className="col-md-3">
            <label className="form-label" htmlFor="fileCategory">
              التصنيف
            </label>
            <select
              className="form-select care-input"
              id="fileCategory"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>الكل</option>
              <option>نتائج التحاليل</option>
              <option>الأشعة</option>
              <option>الوصفات الطبية</option>
              <option>التقارير الطبية</option>
              <option>ملفات مرفوعة</option>
            </select>
          </div>
        </div>

        <div id="filesList">
          {visibleFiles.map((file) => (
            <div key={file.id} className="list-row file-row" data-category={file.category}>
              <span className="tile green">
                <i className="bi bi-file-earmark-text"></i>
              </span>
              <div>
                <h4>{file.name}</h4>
                <small>
                  {file.category} · {file.meta}
                </small>
              </div>
              <div className="file-actions">
                <button
                  className="btn-outline-care small"
                  type="button"
                  onClick={() => setPreviewFile(file)}
                >
                  <i className="bi bi-download"></i> معاينة
                </button>
                <button
                  className="icon-btn"
                  type="button"
                  aria-label="حذف"
                  onClick={() => handleDelete(file.id)}
                >
                  <i className="bi bi-trash3"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        <p
          className={`text-muted text-center my-4${visibleFiles.length > 0 ? " d-none" : ""}`}
          id="emptyFiles"
        >
          لا توجد ملفات مطابقة.
        </p>
      </div>

      <EmergencyNotice />

      {previewFile && (
        <>
          <div
            className="modal fade show d-block"
            id="previewModal"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setPreviewFile(null);
            }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content modal-care">
                <div className="modal-top">
                  <div>
                    <div className="modal-eyebrow">معاينة سجل</div>
                    <h2 className="modal-title-care" id="previewName">
                      {previewFile.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="إغلاق"
                    onClick={() => setPreviewFile(null)}
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                </div>

                <div className="preview-box">
                  <i className="bi bi-file-earmark-text"></i>
                  <h4 id="previewCategory">{previewFile.category}</h4>
                  <p id="previewMeta">{previewFile.meta}</p>
                  <p>
                    هذه معاينة وصفية ضمن النموذج التجريبي، لا يحتوي النموذج على نسخة فعلية من محتوى
                    الملف.
                  </p>
                </div>

                <div className="mt-3">
                  <button
                    type="button"
                    className="btn-outline-care"
                    onClick={() => setPreviewFile(null)}
                  >
                    إغلاق المعاينة
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
}
