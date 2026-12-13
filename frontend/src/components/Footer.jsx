import { Link } from "react-router-dom";
import { HeartPulse, Mail, MapPin, Clock, Info } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="logo">
              <span className="logo-icon">
                <HeartPulse size={22} />
              </span>
              <span>
                <b>OncoCare</b>
                <small>رعاية أوضح، خطوة بخطوة</small>
              </span>
            </Link>
            <p className="footer-about">
              نموذج أولي لمساحة تساعد على تنظيم المتابعة والتواصل حول رعاية
              الأورام.
            </p>
          </div>

          <div>
            <h4>استكشف</h4>
            <ul>
              <li>
                <a href="#about">من نحن</a>
              </li>
              <li>
                <a href="#features">المميزات</a>
              </li>
              <li>
                <a href="#how">كيف تعمل المنصة</a>
              </li>
              <li>
                <a href="#team">فريق العمل</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>معلومات مهمة</h4>
            <ul>
              <li>
                <a>الخصوصية</a>
              </li>
              <li>
                <a>شروط الاستخدام</a>
              </li>
              <li>
                <a>إخلاء المسؤولية الطبية</a>
              </li>
              <li>
                <a href="#contact">تواصل معنا</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>تواصل</h4>
            <ul>
              <li className="with-icon">
                <Mail size={15} /> info@oncocare.example
              </li>
              <li className="with-icon">
                <MapPin size={15} /> القاهرة، مصر
              </li>
              <li className="with-icon">
                <Clock size={15} /> الأحد إلى الخميس، ٩ ص – ٥ م
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-copy">
          <span>© ٢٠٢٦ OncoCare </span>
         
        </div>

        <div className="footer-warn">
          <Info size={16} />
          OncoCare ليس بديلاً عن خدمات الطوارئ. في الحالات الطارئة اتصل بالإسعاف
          123.
        </div>
      </div>
    </footer>
  );
}
