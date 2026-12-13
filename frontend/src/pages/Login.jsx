import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import AuthShell from "../components/auth/AuthShell";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const er = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = "اكتب بريداً إلكترونياً صحيحاً";
    if (form.password.length < 8) er.password = "كلمة المرور ٨ أحرف على الأقل";
    return er;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length === 0) {
      // TODO: هنا هنربط تسجيل الدخول بـ supabase
      navigate("/");
    }
  };

  const demo = (role) => {
    // TODO: حفظ الدور التجريبي (zustand)
    navigate("/");
  };

  return (
    <AuthShell>
      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <span className="demo-tag">نموذج تجريبي · لا توجد عمليات حقيقية</span>
        <span className="kicker auth-kicker">مرحباً بعودتك</span>
        <h1>سجّل الدخول</h1>
        <p className="muted auth-sub">أدخل بياناتك للعودة إلى مساحة الرعاية الخاصة بك.</p>

        <div className="field">
          <label htmlFor="email">البريد الإلكتروني</label>
          <input id="email" name="email" type="email" placeholder="name@example.com" value={form.email} onChange={onChange} />
          <span className="err">{errors.email}</span>
        </div>

        <div className="field">
          <label htmlFor="password">كلمة المرور</label>
          <div className="pw">
            <input id="password" name="password" type={show ? "text" : "password"} value={form.password} onChange={onChange} />
            <button type="button" onClick={() => setShow(!show)} aria-label="إظهار كلمة المرور">
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          <span className="err">{errors.password}</span>
        </div>

        <div className="auth-row">
          <label className="check">
            <input type="checkbox" defaultChecked /> تذكرني على هذا الجهاز
          </label>
          <a className="more">نسيت كلمة المرور؟</a>
        </div>

        <button type="submit" className="btn btn-red full">تسجيل الدخول</button>

        <div className="divider"><span>أو جرّب العرض التجريبي</span></div>
        <div className="demo-btns">
          <button type="button" className="btn btn-line" onClick={() => demo("patient")}>مريض</button>
          <button type="button" className="btn btn-line" onClick={() => demo("companion")}>مرافق</button>
          <button type="button" className="btn btn-line" onClick={() => demo("doctor")}>طبيب</button>
        </div>

        <p className="switch">
          ليس لديك حساب؟ <Link to="/signup">إنشاء حساب جديد</Link>
        </p>
      </form>
    </AuthShell>
  );
}