import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, HeartPulse, HeartHandshake, Stethoscope } from "lucide-react";
import AuthShell from "../components/auth/AuthShell";

const accountTypes = [
  { key: "patient", icon: HeartPulse, title: "مريض", text: "تابع خطتك وأعراضك ومواعيدك في مكان واحد" },
  { key: "companion", icon: HeartHandshake, title: "مرافق", text: "ساند شخصاً تحبه بتنسيق آمن وواضح" },
  { key: "doctor", icon: Stethoscope, title: "طبيب", text: "تابع مرضاك وتواصل معهم ضمن فريق الرعاية" },
];

// مكوّن الحقل برّه الصفحة عشان الـ input ما يفقدش الفوكس وإنت بتكتب
function Field({ label, name, form, errors, onChange, ...props }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label} *</label>
      <input id={name} name={name} value={form[name]} onChange={onChange} {...props} />
      <span className="err">{errors[name]}</span>
    </div>
  );
}

export default function Signup() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialRole = accountTypes.some((a) => a.key === params.get("role")) ? params.get("role") : "patient";

  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    birthDate: "", gender: "", role: initialRole,
    password: "", confirm: "", terms: false,
  });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  // قوة كلمة المرور (٠ إلى ٤)
  const score = [
    form.password.length >= 8,
    /\d/.test(form.password),
    /[A-Za-z\u0600-\u06FF]/.test(form.password) && /[^\w\s]/.test(form.password),
    form.password.length >= 12,
  ].filter(Boolean).length;
  const strengthLabel = ["ضعيفة", "ضعيفة", "متوسطة", "جيدة", "قوية"][score];

  const validate = () => {
    const er = {};
    if (!form.firstName.trim()) er.firstName = "مطلوب";
    if (!form.lastName.trim()) er.lastName = "مطلوب";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = "بريد إلكتروني غير صحيح";
    if (form.phone.trim().length < 8) er.phone = "رقم هاتف غير صحيح";
    if (!form.birthDate) er.birthDate = "مطلوب";
    if (!form.gender) er.gender = "مطلوب";
    if (form.password.length < 8 || !/\d/.test(form.password)) er.password = "٨ أحرف على الأقل مع رقم";
    if (!form.confirm || form.confirm !== form.password) er.confirm = "كلمتا المرور غير متطابقتين";
    if (!form.terms) er.terms = "يجب الموافقة للمتابعة";
    return er;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length === 0) {
      // TODO: هنا هنربط التسجيل بـ supabase
      navigate("/");
    }
  };

  const shared = { form, errors, onChange };

  return (
    <AuthShell wide>
      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <span className="demo-tag">نموذج تجريبي · لا توجد عمليات حقيقية</span>
        <span className="kicker auth-kicker">خطوة أولى</span>
        <h1>أنشئ حسابك</h1>
        <p className="muted auth-sub">املأ البيانات الأساسية. الحقول ذات النجمة مطلوبة.</p>

        <div className="field-row">
          <Field label="الاسم الأول" name="firstName" {...shared} />
          <Field label="اسم العائلة" name="lastName" {...shared} />
        </div>

        <div className="field-row">
          <Field label="البريد الإلكتروني" name="email" type="email" placeholder="name@example.com" {...shared} />
          <Field label="رقم الهاتف" name="phone" type="tel" placeholder="+20 10 1234 5678" {...shared} />
        </div>

        <div className="field-row">
          <Field label="تاريخ الميلاد" name="birthDate" type="date" {...shared} />
          <div className="field">
            <label htmlFor="gender">الجنس *</label>
            <select id="gender" name="gender" value={form.gender} onChange={onChange}>
              <option value="">اختر</option>
              <option value="male">ذكر</option>
              <option value="female">أنثى</option>
            </select>
            <span className="err">{errors.gender}</span>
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

        {/* كلمة المرور */}
        <div className="field-row">
          <div className="field">
            <label htmlFor="password">كلمة المرور *</label>
            <div className="pw">
              <input id="password" name="password" type={show ? "text" : "password"} value={form.password} onChange={onChange} />
              <button type="button" onClick={() => setShow(!show)} aria-label="إظهار كلمة المرور">
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            <span className="err">{errors.password}</span>
          </div>
          <div className="field">
            <label htmlFor="confirm">تأكيد كلمة المرور *</label>
            <div className="pw">
              <input id="confirm" name="confirm" type={show ? "text" : "password"} value={form.confirm} onChange={onChange} />
              <button type="button" onClick={() => setShow(!show)} aria-label="إظهار كلمة المرور">
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            <span className="err">{errors.confirm}</span>
          </div>
        </div>

        <small className="muted pw-hint">٨ أحرف على الأقل، مع رقم.</small>
        <div className="strength">
          <span>{strengthLabel}</span>
          {[0, 1, 2, 3].map((i) => <i key={i} className={i < score ? "on" : ""} />)}
        </div>

        <label className="terms">
          <input type="checkbox" name="terms" checked={form.terms} onChange={onChange} />
          <span>
            أوافق على <a className="more">شروط الاستخدام</a> و<a className="more">سياسة الخصوصية</a>،
            وأفهم أن هذا نموذج تجريبي.
          </span>
        </label>
        <span className="err">{errors.terms}</span>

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