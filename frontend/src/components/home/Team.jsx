import { ArrowLeft } from "lucide-react";

const team = [
  { initials: "دل", name: "د. ليلى منصور", role: "مراجعة المحتوى الصحي", tone: "red" },
  { initials: "دع", name: "د. عمر فؤاد", role: "استشارات تجربة سريرية", tone: "blue" },
  { initials: "سم", name: "سارة محمود", role: "تصميم تجربة المستخدم", tone: "amber" },
  { initials: "مع", name: "مروان عادل", role: "هندسة المنتج", tone: "green" },
];

export default function Team() {
  return (
    <section className="section team" id="team">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="kicker">وجوه وراء الفكرة</span>
            <h2 className="h2">فريق متعدد التخصصات</h2>
            <p className="muted section-sub">بطاقات تعريف توضيحية ضمن النموذج التجريبي.</p>
          </div>
          <a href="#team" className="more">تعرّف على الفريق <ArrowLeft size={15} /></a>
        </div>

        <div className="team-grid">
          {team.map((m) => (
            <div className="team-card" key={m.name}>
              <span className={"team-avatar " + m.tone}>{m.initials}</span>
              <span>
                <b>{m.name}</b>
                <small>{m.role}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}