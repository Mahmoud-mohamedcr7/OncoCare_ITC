const {normalizeText}=require('./lexicalSearch');
// Navigation only, grounded in the supplied caregiver frontend. No patient records.
const entries=[
['Meds.jsx',['اضيف موعد دواء','اضافة دواء','موعد دواء','تسجيل الجرعة','تأكيد الجرعة','medication schedule','add medication','confirm dose'], 'افتح صفحة الأدوية والمواعيد. يمكنك مراجعة الجدول وتأكيد تناول الجرعة أو تسجيل سبب فواتها. إضافة دواء أو تعديل موعده من اختصاص الطبيب؛ لا يوجد زر لإضافة دواء في هذه الصفحة.', 'Open Medications and Appointments to review the schedule, confirm a taken dose or record a missed dose. Adding or changing medication is the clinician’s responsibility; this page has no add-medication button.'],
['Appts.jsx',['احجز موعد','طلب موعد','اضيف موعد','موعد جديد','book appointment','request appointment'], 'افتح المواعيد، ثم طلب موعد جديد. اختار النوع والتاريخ والوقت واضغط إرسال طلب للطبيب. الطلب ليس موعداً مؤكداً.', 'Open Appointments, enter the type, date and time, then submit the request. It is not a confirmed appointment.'],
['Chat.jsx',['اتواصل مع الدكتور','اتواصل مع الطبيب','اكلم الدكتور','الدردشة مع الطبيب','ارسال رسالة للطبيب','contact doctor','message doctor','chat with doctor'], 'افتح الدردشة مع الطبيب، اكتب الرسالة واضغط إرسال الرسالة. في النموذج الحالي هذه محاكاة محلية وليست خدمة تواصل فعلية. لا تنتظر الرد في الطوارئ.', 'Open Chat with Doctor, write a message and press Send. This prototype is a local simulation, not a live messaging service. Do not wait for a reply in an emergency.'],
['Symptoms.jsx',['اتابع الاعراض','اسجل الاعراض','تتبع الاعراض','تسجيل عرض','track symptoms','log symptoms'], 'افتح تتبع الأعراض، اختار شعور المريض والأعراض وشدتها، وأضف ملاحظة إن لزم، ثم اضغط حفظ الملاحظة المشتركة. التسجيل في النموذج التجريبي.', 'Open Symptoms, select how the patient feels, symptoms and severity, optionally add a note, then save. This is prototype logging.'],
['Records.jsx',['ارفع ملف','اضيف ملف','السجلات الطبية','upload file','medical records'], 'افتح السجلات الطبية، اختار ملفاً أو أدخل اسمه وحدد التصنيف ثم اضغط رفع وإضافة. هذه معاينة محلية تجريبية وليست رفعاً فعلياً.', 'Open Medical Records, select a file or enter its name, choose a category and press Upload and Add. This is a local preview, not an actual upload.'],
['AiReview.jsx',['ارفع صورة','تحليل صورة','رفع تقرير','اشرح التقرير اللي رفعته','upload report','upload image','explain my report'], 'في مراجعة تقرير آلياً اضغط إرفاق صورة JPG أو PNG حتى 5 MB. الملخص يظهر تلقائياً، وراجع القيم مع الأصل. لا ترفع بيانات مرضى حقيقية؛ الشرح الطبي غير المعتمد محجوب.', 'In AI Review, attach a JPG or PNG up to 5 MB, the summary appears automatically; verify values against the original. Do not upload real patient data; unreviewed medical explanations are blocked.']
];
function siteHelp(q){
 const n=normalizeText(q); const ar=/[\u0600-\u06ff]/u.test(q);
 // Allow only navigation phrasing, not arbitrary questions mentioning a page.
 const prefixes=['','ازاي','كيف','كيف يمكنني','ممكن','عاوز','عايز','عاوزه','اريد','how do i','how can i','how to','where can i','can you'];
 const suffixes=['','على الموقع','في الموقع','علي الموقع','في التطبيق','on the website','in the app'];
 for(const [file,aliases,a,e] of entries){if(aliases.some(x=>prefixes.some(p=>suffixes.some(s=>n===normalizeText([p,x,s].filter(Boolean).join(' '))))))return {success:true,status:'site_help',answer:ar?a:e,source:{title:'OncoCare UI / '+file},terms:[]};}
 return null;
}
module.exports={siteHelp,entries};
