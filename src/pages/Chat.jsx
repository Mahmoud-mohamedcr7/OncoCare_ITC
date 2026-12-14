import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/ui";
import { doc } from "../data/mock.js";
import { useCare } from "../context/CareContext.jsx";
import "./Chat.css";

export default function Chat() {
  const s = useCare();
  const [text, setText] = useState("");
  const end = useRef(null);
  useEffect(()=>{const n=s.msgs.filter(m=>!m.me).length;if(n!==s.careRead)s.setCareRead(n);},[s.msgs.length,s.careRead]);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [s.msgs.length]);
  const send = () => { if (!text.trim()) return; s.send(text.trim(), false); setText(""); };
  return <section className="oc-doctor-chat" aria-label="محادثة الطبيب">
    <header className="oc-chat-head"><span className="oc-chat-avatar"><Icon n="person-fill"/></span><div><strong>{doc}</strong><small>طبيب الأورام · محادثة تجريبية محلية</small></div></header>
    <div className="oc-chat-stream" role="log" aria-live="polite">
      <div className="oc-chat-day">سجل المحادثة التجريبي</div>
      {s.msgs.map((m,i) => <div key={i} className={`oc-chat-line ${m.me ? "mine" : "theirs"}`}>
        {!m.me && <span className="oc-chat-mini"><Icon n="person-fill"/></span>}
        <div className="oc-chat-bubble"><div dir="auto">{m.text}</div><small>{m.t.split(" · ")[0]}{m.me && <span> · محلي</span>}</small></div>
      </div>)}<div ref={end}/>
    </div>
    <form className="oc-chat-compose" onSubmit={e => { e.preventDefault(); send(); }}>
      <textarea aria-label="رسالتك" rows={2} placeholder="اكتب رسالتك..." value={text} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }}/>
      <button type="submit" className="btn btn-red" disabled={!text.trim()} aria-label="إرسال الرسالة"><Icon n="send"/><span>إرسال</span></button>
    </form>
  </section>;
}
