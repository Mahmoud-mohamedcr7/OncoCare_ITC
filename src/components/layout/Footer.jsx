import { pt } from "../../data/mock.js";

export default function Footer() {
  return (
    <footer className="bg-white border-top px-3 px-lg-4 py-3 d-flex flex-wrap justify-content-between gap-2 align-items-center">
      <span className="small text-secondary">معلومات الرعاية المشتركة تخص {pt.name} وفق التفويض النشط.</span>
      <span className="demo"><i />نموذج تجريبي · لا تُرسل أي معلومات صحية إلى خدمة فعلية</span>
    </footer>
  );
}
