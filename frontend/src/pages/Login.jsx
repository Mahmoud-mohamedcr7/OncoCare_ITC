import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import AuthShell from "../components/auth/AuthShell";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [show, setShow] = useState(false);

  const onChange = (e) => {
    const {name, value} = e.target;
    const next = {...form, [name]: value};
    setForm(next);
    setErrors(old => ({...old, submit: undefined, ...(touched[name] ? {[name]: validate(next)[name]} : {})}));
  };

  const validate = (form) => {
    const er = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) || form.email.trim().length > 254) er.email = "اكتب بريداً إلكترونياً صحيحاً";
    if (form.password.length < 8 || form.password.length > 128) er.password = "كلمة المرور ٨ أحرف على الأقل";
    return er;
  };

  const onBlur = (e) => {
    const name = e.target.name;
    setTouched(old => ({...old, [name]: true}));
    setErrors(old => ({...old, [name]: validate(form)[name]}));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate(form);
    setTouched(Object.fromEntries(Object.keys(form).map(k => [k, true])));
    setErrors(er);
    if (Object.keys(er).length === 0) {
      // TODO: هنا هنربط تسجيل الدخول بـ supabase
      setErrors({ submit: "لا توجد مصادقة حقيقية بعد. اختر دوراً من أزرار العرض التجريبي." });
    }
  };

  const demo = (role) => {
    if (role === "doctor") window.location.href = import.meta.env.DEV ? "http://localhost:5173/doctor/" : "/doctor/";
    else if (role === "patient" || role === "companion") window.location.href = (role === "patient" ? (import.meta.env.DEV ? "http://localhost:5173/patient/" : "/patient/") : (import.meta.env.DEV ? "http://localhost:5173/" : "/caregiver/"));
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
          <input id="email" name="email" maxLength={254} type="email" placeholder="name@example.com" value={form.email} onChange={onChange}  onBlur={onBlur} required aria-invalid={Boolean(errors.email)} aria-describedby="email-error" />
          <span id="email-error" className="err" aria-live="polite">{errors.email}</span>
        </div>

        <div className="field">
          <label htmlFor="password">كلمة المرور</label>
          <div className="pw">
            <input id="password" name="password" maxLength={128} type={show ? "text" : "password"} value={form.password} onChange={onChange}  onBlur={onBlur} required aria-invalid={Boolean(errors.password)} aria-describedby="password-error" />
            <button type="button" onClick={() => setShow(!show)} aria-label="إظهار كلمة المرور">
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          <span id="password-error" className="err" aria-live="polite">{errors.password}</span>
        </div>

        <div className="auth-row">
          <label className="check">
            <input type="checkbox" defaultChecked /> تذكرني على هذا الجهاز
          </label>
          <a className="more">نسيت كلمة المرور؟</a>
        </div>

        <span className="err" role="alert">{errors.submit}</span>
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
