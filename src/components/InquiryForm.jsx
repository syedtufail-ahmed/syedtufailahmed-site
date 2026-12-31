import { useState } from "react";

const EMAIL = "syed@syedtufailahmed.com";

const copy = {
  en: {
    name: "Your name",
    org: "Organisation",
    email: "Work email",
    need: "What do you need?",
    options: [
      "12-Decision AI Readiness Audit",
      "Executive workshop",
      "Independent governance advisory",
      "Keynote or executive briefing",
      "University or academic session",
      "Something else",
    ],
    msg: "Tell me about it",
    msgPh: "The situation, who is involved, the timeframe, and the audience size if it is an event.",
    submit: "Send inquiry",
    note: `This opens your email app with the details filled in. If nothing opens, write to ${EMAIL}.`,
    subject: "Work with me",
    labels: { name: "Name", org: "Organisation", email: "Email", need: "Looking for", msg: "Details" },
  },
  ar: {
    name: "الاسم",
    org: "الجهة",
    email: "البريد الإلكتروني للعمل",
    need: "ما الذي تحتاجه؟",
    options: [
      "تدقيق جاهزية الذكاء الاصطناعي وفق 12 قرارًا",
      "ورشة تنفيذية",
      "استشارات حوكمة مستقلة",
      "محاضرة رئيسية أو إحاطة تنفيذية",
      "جلسة جامعية أو أكاديمية",
      "أمر آخر",
    ],
    msg: "حدثني عن طلبك",
    msgPh: "الوضع الحالي، والأطراف المعنية، والإطار الزمني، وعدد الحضور إن كانت فعالية.",
    submit: "إرسال الطلب",
    note: `سيفتح هذا تطبيق البريد في جهازك والبيانات معبأة. إن لم يفتح شيء، راسلني على ${EMAIL}.`,
    subject: "طلب تعاون",
    labels: { name: "الاسم", org: "الجهة", email: "البريد", need: "المطلوب", msg: "التفاصيل" },
  },
};

export default function InquiryForm({ lang = "en" }) {
  const c = copy[lang];
  const [need, setNeed] = useState(c.options[0]);

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const L = c.labels;
    const body = [
      `${L.name}: ${f.get("name")}`,
      `${L.org}: ${f.get("org") || "-"}`,
      `${L.email}: ${f.get("email")}`,
      `${L.need}: ${need}`,
      "",
      `${L.msg}:`,
      f.get("msg"),
    ].join("\n");
    // Only the offer type is sent to analytics, never the personal details.
    if (window.gtag) window.gtag("event", "inquiry_submit", { offer: need, form_language: lang, transport_type: "beacon" });
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${c.subject}: ${need}`)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="bn-form" onSubmit={onSubmit}>
      <label>
        <span>{c.name}</span>
        <input name="name" type="text" required autoComplete="name" />
      </label>
      <label>
        <span>{c.org}</span>
        <input name="org" type="text" autoComplete="organization" />
      </label>
      <label>
        <span>{c.email}</span>
        <input name="email" type="email" required autoComplete="email" dir="ltr" />
      </label>
      <label>
        <span>{c.need}</span>
        <select value={need} onChange={(e) => setNeed(e.target.value)}>
          {c.options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="bn-form-wide">
        <span>{c.msg}</span>
        <textarea name="msg" rows="5" required placeholder={c.msgPh} />
      </label>
      <div className="bn-form-wide bn-form-foot">
        <button type="submit" className="bn-pill bn-pill--orange">{c.submit}</button>
        <p>{c.note}</p>
      </div>
    </form>
  );
}
