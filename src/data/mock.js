 
export const me = { name: "سارة محمد أحمد", first: "سارة", role: "مرافقة · ابنة المريض", ini: "سم" };
export const pt = { name: "محمد أحمد السيد", short: "محمد", ini: "مأ" };
export const doc = "د. أحمد حسن الشافعي";

export const statusMap = {
  confirmed: ["تم التأكيد", "green"], pending: ["بانتظار التأكيد", "blue"], followup: ["تحتاج متابعة", "amber"],
  cancelled: ["ملغى", "gray"], scheduled: ["مؤكد", "green"], awaiting: ["بانتظار موافقة الطبيب", "blue"],
};

export const initialRows = [
  { id: 1, kind: "dose", name: "أوندانسيترون", note: "حسب الخطة المسجلة", dose: "٨ ملغ", time: "٨:٠٠ ص", status: "confirmed", by: me.name, byTime: "٨:٠٥ ص" },
  { id: 2, kind: "dose", name: "ميتوكلوبراميد", note: "قبل الوجبات وفق وصف الطبيب", dose: "١٠ ملغ", time: "١:٠٠ م", status: "confirmed", by: me.name, byTime: "٣:٢٦ ص" },
  { id: 3, kind: "dose", name: "فيتامين د", note: "مرة يومياً", dose: "١٠٠٠ وحدة", time: "٦:٠٠ م", status: "pending" },
  { id: 4, kind: "dose", name: "مسكن", note: "اتبع التعليمات المسجلة من الطبيب", dose: "حسب وصف الطبيب", time: "عند الحاجة", status: "followup" },
  { id: 5, kind: "appt", name: "جلسة علاج كيماوي", note: "مركز الأورام — القاهرة", dose: "—", time: "١٤ نوفمبر ٢٠٢٦ · ١١:٣٠ ص", status: "scheduled", by: doc },
  { id: 6, kind: "appt", name: "تحاليل دم", note: "مختبر التحاليل", dose: "—", time: "١٣ نوفمبر ٢٠٢٦ · ٩:٠٠ ص", status: "scheduled", by: doc },
  { id: 7, kind: "appt", name: "استشارة متابعة", note: "العيادة — الدور الثاني", dose: "—", time: "١٩ نوفمبر ٢٠٢٦ · ١٢:٠٠ م", status: "awaiting", by: doc },
];

export const initialNotes = [
  { at: "اليوم، ٣:١٨ ص", feel: "قلق", sev: "10/10", syms: "عرض آخر", text: "تسجيل عرض لمتابعة الرعاية.", by: pt.name, mine: false },
  { at: "أمس، ٩:١٥ ص", feel: "جيد", sev: "2/10", syms: "إرهاق", text: "نمت بشكل جيد، وأشعر ببعض الإرهاق هذا الصباح.", by: pt.name, mine: false },
  { at: "١٠ نوفمبر، ٨:٤٠ م", feel: "عادي", sev: "4/10", syms: "غثيان، فقدان شهية", text: "غثيان خفيف بعد الوجبة.", by: pt.name, mine: false },
];

export const categories = ["نتائج التحاليل", "الأشعة", "الوصفات الطبية", "التقارير الطبية", "ملفات مرفوعة"];
export const initialFiles = [
  { name: "تحليل صورة دم كاملة CBC.pdf", cat: "نتائج التحاليل", date: "١٠ نوفمبر ٢٠٢٦", by: doc },
  { name: "تقرير أشعة مقطعية.pdf", cat: "الأشعة", date: "٨ نوفمبر ٢٠٢٦", by: me.name },
  { name: "وصفة طبية — دورة ٣.pdf", cat: "الوصفات الطبية", date: "٦ نوفمبر ٢٠٢٦", by: doc },
  { name: "تقرير باثولوجي.pdf", cat: "التقارير الطبية", date: "٢ نوفمبر ٢٠٢٦", by: pt.name },
];

export const initialMsgs = [
  { me: true, by: me.name, text: "صباح الخير دكتور، أرفقت نتيجة التحليل الأخيرة.", t: "١٠:٢٠ ص · تمت القراءة" },
  { me: false, by: doc, text: "شكراً يا سارة، سأراجعها قبل موعد المتابعة.", t: "١٠:٣٢ ص · تمت القراءة" },
  { me: true, urgent: true, by: me.name, text: "ألاحظ أن محمد يشعر بإرهاق أشد من المعتاد منذ مساء أمس؛ أرجو مراجعة رسالتي والتواصل معنا عند الإمكان.", t: "٨:٤٢ ص · تم الإرسال — جارٍ التسليم" },
];

export const initialAlerts = [
  { id: 1, title: "موعد فحص قادم", text: "تحليل الدم غداً الساعة ٩:٠٠ ص", when: "قبل ١٥ دقيقة", read: false, tone: "blue" },
  { id: 2, title: "تمت إضافة تقرير", text: "تمت إضافة نتيجة تحليل صورة الدم إلى سجلاتك.", when: "قبل ساعة", read: false, tone: "green" },
  { id: 3, title: "تذكير بالجرعة", text: "جرعة ميتوكلوبراميد الساعة ١:٠٠ م.", when: "اليوم، ٨:٠٠ ص", read: true, tone: "amber" },
];

export const initialTasks = [
  { id: 1, title: "مرافقة محمد إلى موعد تحليل الدم", sub: "غداً · ٩:٠٠ ص · مختبر التحاليل", done: false },
  { id: 2, title: "تجهيز قائمة الأسئلة للطبيب", sub: "لموعد المتابعة مع د. أحمد", done: false },
  { id: 3, title: "مراجعة الملفات الطبية الجديدة", sub: "من السجلات المشتركة", done: true },
];

export const initialLog = [
  { act: "تأكيد تناول ميتوكلوبراميد", who: me.name, area: "مرافقة", time: "٣:٢٦ ص" },
  { act: "تسجيل ملاحظة يومية جديدة", who: pt.name, area: "فريق الرعاية", time: "٣:١٨ ص" },
  { act: "تأكيد تناول أوندانسيترون", who: me.name, area: "مرافقة", time: "٨:٠٥ ص" },
  { act: "رفع تقرير الأشعة المقطعية", who: me.name, area: "مرافقة", time: "أمس، ٢:١٢ م" },
];

export const symptomOpts = ["إرهاق", "غثيان", "ألم", "فقدان شهية", "دوخة", "صعوبة نوم", "غير ذلك"];
