import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, HeartPulse, HeartHandshake, Building2 } from "lucide-react";
import AuthShell from "../components/auth/AuthShell";

const validName = v => v.trim().length >= 2 && v.trim().length <= 60 && /^\p{L}[\p{L}\p{M} .’\x27-]*$/u.test(v.trim());
const validBirth = v => /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v)) && new Date(v).toISOString().slice(0,10) === v && v >= "1900-01-01" && new Date(v + "T00:00:00") <= new Date();

const accountTypes = [
  { key: "doctor", icon: HeartPulse, title: "طبيب", text: "متابعة المرضى والمواعيد" },
  { key: "patient", icon: HeartPulse, title: "مريض", text: "تابع خطتك وأعراضك ومواعيدك في مكان واحد" },
  { key: "companion", icon: HeartHandshake, title: "مرافق", text: "ساند شخصاً تحبه بتنسيق آمن وواضح" },
];

// مكوّن الحقل برّه الصفحة عشان الـ input ما يفقدش الفوكس وإنت بتكتب
function Field({ label, name, form, errors, onChange, onBlur, ...props }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label} *</label>
      <input id={name} name={name} value={form[name]} onChange={onChange} onBlur={onBlur} required aria-invalid={Boolean(errors[name])} aria-describedby={`${name}-error`} {...props} />
      <span id={`${name}-error`} className="err" aria-live="polite">{errors[name]}</span>
    </div>
  );
}

export default function Signup() {
  const [params] = useSearchParams();
  const initialRole = accountTypes.some((a) => a.key === params.get("role")) ? params.get("role") : "patient";

  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    birthDate: "", gender: "", role: initialRole,
    password: "", confirm: "", terms: false,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [show, setShow] = useState(false);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    const next = { ...form, [name]: type === "checkbox" ? checked : value };
    setForm(next);
    const er = validate(next);
    setErrors(old => ({ ...old, ...(touched[name] ? { [name]: er[name] } : {}), ...(name === "password" && touched.confirm ? { confirm: er.confirm } : {}) }));
  };

  // قوة كلمة المرور (٠ إلى ٤)
  const score = [
    form.password.length >= 8,
    /\d/.test(form.password),
    /[A-Za-z\u0600-\u06FF]/.test(form.password) && /[^\w\s]/.test(form.password),
    form.password.length >= 12,
  ].filter(Boolean).length;
  const strengthLabel = ["ضعيفة", "ضعيفة", "متوسطة", "جيدة", "قوية"][score];

  const validate = (form) => {
    const er = {};
    if (!validName(form.firstName)) er.firstName = "اكتب اسماً صحيحاً من 2 إلى 60 حرفاً";
    if (!validName(form.lastName)) er.lastName = "اكتب اسماً صحيحاً من 2 إلى 60 حرفاً";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) || form.email.trim().length > 254) er.email = "بريد إلكتروني غير صحيح";
    if (!/^(?:0|\+20|0020)1[0125][0-9]{8}$/.test(form.phone.replace(/[\s()-]/g, "").replace(/[٠-٩]/g, c => String(c.charCodeAt(0)-1632)))) er.phone = "أدخل رقم هاتف مصري صحيح مثل 01012345678";
    if (!validBirth(form.birthDate)) er.birthDate = "أدخل تاريخ ميلاد صحيحاً غير مستقبلي";
    if (!["male", "female"].includes(form.gender)) er.gender = "مطلوب";
    if (!accountTypes.some(a => a.key === form.role)) er.role = "اختر نوع حساب صحيحاً";
    if (form.password.length < 8 || form.password.length > 128 || !/\d/.test(form.password) || !/\p{L}/u.test(form.password)) er.password = "٨ أحرف على الأقل مع حرف ورقم";
    if (!form.confirm || form.confirm !== form.password) er.confirm = "كلمتا المرور غير متطابقتين";
    if (!form.terms) er.terms = "يجب الموافقة للمتابعة";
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
      // TODO: هنا هنربط التسجيل بـ supabase
      window.location.href = form.role === "doctor" ? (import.meta.env.DEV ? "http://localhost:5173/doctor/" : "/doctor/") : (form.role === "patient" ? (import.meta.env.DEV ? "http://localhost:5173/patient/" : "/patient/") : (import.meta.env.DEV ? "http://localhost:5173/" : "/caregiver/"));
    }
  };

  const shared = { form, errors, onChange, onBlur };

  return (
    <AuthShell wide>
      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <span className="demo-tag">نموذج تجريبي · لا توجد عمليات حقيقية</span>
        <span className="kicker auth-kicker">خطوة أولى</span>
        <h1>أنشئ حسابك</h1>
        <p className="muted auth-sub">املأ البيانات الأساسية. الحقول ذات النجمة مطلوبة.</p>

        <div className="field-row">
          <Field label="الاسم الأول" name="firstName" maxLength={60} {...shared} />
          <Field label="اسم العائلة" name="lastName" maxLength={60} {...shared} />
        </div>

        <div className="field-row">
          <Field label="البريد الإلكتروني" name="email" maxLength={254} type="email" placeholder="name@example.com" {...shared} />
          <Field label="رقم الهاتف" name="phone" maxLength={25} type="tel" placeholder="+20 10 1234 5678" {...shared} />
        </div>

        <div className="field-row">
          <Field label="تاريخ الميلاد" name="birthDate" type="date" {...shared} />
          <div className="field">
            <label htmlFor="gender">الجنس *</label>
            <select id="gender" name="gender" value={form.gender} onChange={onChange} onBlur={onBlur} required aria-invalid={Boolean(errors.gender)} aria-describedby="gender-error" >
              <option value="">اختر</option>
              <option value="male">ذكر</option>
              <option value="female">أنثى</option>
            </select>
            <span id="gender-error" className="err" aria-live="polite">{errors.gender}</span>
          </div>
        </div>

        {/* نوع الحساب */}
        <div className="field">
          <label>نوع الحساب *</label>
          <div className="role-pick">
            {accountTypes.map((a) => (
              <button
                type="button"
                key={a.key}
                className={"role-opt" + (form.role === a.key ? " on" : "")}
                onClick={() => setForm({ ...form, role: a.key })}
              >
                <span className="role-opt-icon"><a.icon size={17} /></span>
                <b>{a.title}</b>
                <small>{a.text}</small>
              </button>
            ))}
          </div>
        </div>

        <span className="err">{errors.role}</span>
        {/* كلمة المرور */}
        <div className="field-row">
          <div className="field">
            <label htmlFor="password">كلمة المرور *</label>
            <div className="pw">
              <input id="password" name="password" maxLength={128} type={show ? "text" : "password"} value={form.password} onChange={onChange}  onBlur={onBlur} required aria-invalid={Boolean(errors.password)} aria-describedby="password-error" />
              <button type="button" onClick={() => setShow(!show)} aria-label="إظهار كلمة المرور">
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            <span id="password-error" className="err" aria-live="polite">{errors.password}</span>
          </div>
          <div className="field">
            <label htmlFor="confirm">تأكيد كلمة المرور *</label>
            <div className="pw">
              <input id="confirm" name="confirm" maxLength={128} type={show ? "text" : "password"} value={form.confirm} onChange={onChange}  onBlur={onBlur} required aria-invalid={Boolean(errors.confirm)} aria-describedby="confirm-error" />
              <button type="button" onClick={() => setShow(!show)} aria-label="إظهار كلمة المرور">
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            <span id="confirm-error" className="err" aria-live="polite">{errors.confirm}</span>
          </div>
        </div>

        <small className="muted pw-hint">٨ أحرف على الأقل، مع حرف ورقم.</small>
        <div className="strength">
          <span>{strengthLabel}</span>
          {[0, 1, 2, 3].map((i) => <i key={i} className={i < score ? "on" : ""} />)}
        </div>

        <label className="terms">
          <input type="checkbox" name="terms" checked={form.terms} onChange={onChange}  onBlur={onBlur} required aria-invalid={Boolean(errors.terms)} aria-describedby="terms-error" />
          <span>
            أوافق على <a className="more">شروط الاستخدام</a> و<a className="more">سياسة الخصوصية</a>،
            وأفهم أن هذا نموذج تجريبي.
          </span>
        </label>
        <span id="terms-error" className="err" aria-live="polite">{errors.terms}</span>

        <button type="submit" className="btn btn-red full">
          <ArrowLeft size={16} /> متابعة الإعداد
        </button>

        <p className="switch">
          لديك حساب بالفعل؟ <Link to="/login">تسجيل الدخول</Link>
        </p>
      </form>
    </AuthShell>
  );
}
