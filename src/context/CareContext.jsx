import { useDemoData } from "../doctor/store.js";
import { createContext, useContext, useState } from "react";
import { me, initialRows, initialNotes, initialFiles, initialMsgs, initialAlerts, initialTasks, initialLog } from "../data/mock.js";

const CareContext = createContext(null);
export const useCare = () => useContext(CareContext);

const now = () => new Date().toLocaleTimeString("ar-EG", { hour: "numeric", minute: "2-digit" });
const fmtD = (d) => new Date(d + "T00:00:00").toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });
const fmtT = (t) => new Date(`1970-01-01T${t}`).toLocaleTimeString("ar-EG", { hour: "numeric", minute: "2-digit" });

 
export function CareProvider({ children }) {
  const [page, setPage] = useState("overview");
  const [rows, setRows] = useDemoData("rows", initialRows);
  const [notes, setNotes] = useDemoData("notes", initialNotes);
  const [files, setFiles] = useDemoData("files", initialFiles);
  const [msgs, setMsgs] = useDemoData("msgs", initialMsgs);
  const [careRead,setCareRead] = useDemoData("careRead", 0);
  const [plans] = useDemoData("plans", []);
  const [alerts, setAlerts] = useState(initialAlerts);
  const [tasks, setTasks] = useState(initialTasks);
  const [log, setLog] = useState(initialLog);
  const [link, setLinkState] = useState("active");
  const [prefs, setPrefs] = useState({ email: true, sms: false, linkUpd: true, shared: true, fileUpd: true });
  const [msg, setMsg] = useState("");

  const toast = (m) => { setMsg(m); setTimeout(() => setMsg(""), 3000); };
  const addLog = (act, area = "مرافقة", who = me.name) => setLog((l) => [{ act, who, area, time: now() }, ...l]);

  const s = {
    page, rows, notes, files, msgs, plans, careRead, setCareRead, alerts, tasks, log, link, prefs, toastMsg: msg, toast,
    go: (p) => { setPage(p); window.scrollTo(0, 0); },
    setLink: (v) => { setLinkState(v); addLog(v === "active" ? "إعادة تفعيل الارتباط" : v === "paused" ? "إيقاف الارتباط مؤقتاً" : "إلغاء الارتباط"); },
    setPref: (k, v) => setPrefs({ ...prefs, [k]: v }),
    confirm: (id) => { const r = rows.find((x) => x.id === id); setRows(old => old.map((x) => (x.id === id ? { ...x, status: "confirmed", missed: false, by: me.name, byTime: now() } : x))); addLog(`تأكيد تناول ${r.name}`); },
    miss: (id) => { const r = rows.find((x) => x.id === id); setRows(old => old.map((x) => (x.id === id ? { ...x, status: "followup", missed: true } : x))); addLog(`الإبلاغ عن جرعة فائتة: ${r.name}`); },
    addAppt: (type, d, t) => { setRows(old => [...old, { id: Date.now(), kind: "appt", name: type, note: "بانتظار رد الطبيب", dose: "—", time: `${fmtD(d)} · ${fmtT(t)}`, status: "awaiting", by: "د. أحمد حسن الشافعي" }]); addLog(`طلب موعد: ${type}`); toast("تم إرسال الطلب إلى الطبيب."); },
    addNote: (n) => { setNotes(old => [{ ...n, at: `اليوم، ${now()}`, by: me.name, mine: true }, ...old]); addLog("تسجيل ملاحظة نيابةً عن المريض"); toast("تم حفظ الملاحظة المشتركة."); },
    addFile: (name, cat) => { setFiles(old => [{ id: Date.now(), name, cat, date: "اليوم", by: me.name }, ...old]); addLog(`رفع ملف: ${name}`); toast("تمت إضافة الملف (تجريبي)."); },
    send: (text, urgent) => { setMsgs(old => [...old, { me: true, urgent, by: me.name, text, t: `${now()} · تم الإرسال` }]); addLog(urgent ? "إرسال تنبيه أولوية عالية" : "إرسال رسالة للطبيب"); },
    readAlert: (id) => setAlerts(alerts.map((a) => (a.id === id ? { ...a, read: true } : a))),
    toggleTask: (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))),
    addTask: (title) => setTasks([...tasks, { id: Date.now(), title, sub: "مهمة شخصية", done: false }]),
    delTask: (id) => setTasks(tasks.filter((t) => t.id !== id)),
  };

  return <CareContext.Provider value={s}>{children}</CareContext.Provider>;
}
