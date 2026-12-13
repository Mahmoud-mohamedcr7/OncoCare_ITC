import { ArrowLeft } from "lucide-react";

export default function ContactBand() {
  return (
    <section className="contact-band" id="contact">
      <div className="container contact-inner">
        <div>
          <span className="contact-kicker">نحن هنا للاستماع</span>
          <h2>لديك سؤال أو ملاحظة؟</h2>
          <p>أرسل استفساراً عاماً عن النموذج — من دون معلومات صحية.</p>
        </div>
        <a href="mailto:info@oncocare.example" className="btn btn-red">
          تواصل معنا <ArrowLeft size={16} />
        </a>
      </div>
    </section>
  );
}