# OncoCare — مساحة المرافق (React + Bootstrap 5)

```bash
npm install
npm run dev
```

## هيكل المشروع

```
src/
├─ main.jsx                  نقطة البداية + استيراد Bootstrap
├─ App.jsx                   الـ Layout (Sidebar + Topbar + الصفحة + Footer)
├─ styles.css                تخصيصات فوق Bootstrap
├─ context/CareContext.jsx   الحالة المشتركة + دوال الإجراءات (useCare)
├─ data/
│  ├─ nav.js                 عناصر القايمة الجانبية وعناوين الصفحات
│  └─ mock.js                بيانات تجريبية (استبدلها بالـ API)
├─ components/
│  ├─ layout/                Sidebar, Topbar, PageHeader, Footer, Toast
│  ├─ ui/                    Card, Tag, Note, Checks, Banner, Switch, KV, Btn, Icon, Emerg
│  └─ DoseTable.jsx          جدول الجرعات (مستخدم في أكتر من صفحة)
└─ pages/                    صفحة لكل ملف (Overview, Meds, Chat ...) + index.js
```

لإضافة صفحة جديدة: اعمل ملف في `pages/`، سجّله في `pages/index.js`، وأضف سطر في `data/nav.js`.
