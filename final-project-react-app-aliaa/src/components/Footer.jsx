import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <Link to="/care-team">اطلب المساعدة الطبية</Link>
      <span>نموذج تجريبي للاطلاع فقط · المعلومات الطبية يراجعها الطبيب المعالج</span>
      <span>OncoCare · رفيق رعاية مرضى السرطان</span>
    </footer>
  );
}
