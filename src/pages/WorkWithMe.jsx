import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import InquiryForm from "../components/InquiryForm";

const SITE = "https://www.syedtufailahmed.com";
const TITLE = "Work With Syed Tufail Ahmed | AI Governance Advisory and Speaking";
const DESCRIPTION =
  "Work with an AI governance strategist in Riyadh: AI readiness audits, executive workshops, independent advisory, keynotes and university sessions.";

const offers = [
  {
    n: "01",
    title: "12-Decision AI Readiness Audit",
    p: "A fixed-scope review of one AI initiative over two to three weeks, for leaders who need to know what must be true before a pilot goes live.",
    items: [
      "A risk scorecard covering vendor accountability, human override and compliance alignment",
      "A remediation roadmap, decision by decision",
      "A live readout with your leadership team",
    ],
    link: { to: "/governance-by-design", label: "The framework behind it" },
  },
  {
    n: "02",
    title: "Executive workshop",
    p: "A half-day or full-day session for boards, executive committees and PMOs, built around the 12 decisions in my upcoming field guide, Leading Your First AI Project.",
    items: [
      "Real pilot-to-production trade-offs, worked through with your team",
      "Escalation thresholds and human sign-off agreed in the room",
      "Examples adapted to your sector",
    ],
    link: { to: "/book", label: "About the field guide" },
  },
  {
    n: "03",
    title: "Independent governance advisory",
    p: "Scoped, vendor-neutral advice for leadership teams making decisions about AI. Accepted only where the work is unrelated to my employment.",
    items: [
      "A second opinion on AI vendors, contracts and controls",
      "Clear decision rights: what AI may recommend and what only a person decides",
      "A defined scope and end date agreed before work starts",
    ],
    link: { to: "/human-in-the-loop-ai", label: "How I think about oversight" },
  },
  {
    n: "04",
    title: "Keynote or executive briefing",
    p: "A 30 to 60 minute talk for summits, industry forums and leadership offsites, on human authority, sovereign AI or the ethics of healthcare AI.",
    items: [
      "A framework your audience can use after the event",
      "Practical governance checkpoints to apply immediately",
      "Examples from more than 20 years of enterprise delivery",
    ],
    link: { to: "/speaking", label: "See the keynotes" },
  },
];

const academic = [
  { t: "Faculty", n: "Faculty development and curriculum advice", m: "Bringing AI governance and human-in-the-loop design into computer science, data science and MBA teaching." },
  { t: "Students", n: "Industry-readiness bootcamps", m: "Hands-on sessions on scoping, testing and governing an AI project beyond the lab." },
  { t: "Events", n: "Guest lectures and conference keynotes", m: "For academic conferences, student symposiums and Executive MBA cohorts." },
  { t: "Research", n: "Capstone mentoring", m: "External industry mentor and evaluator for graduate projects." },
];

const steps = [
  { t: "Step 1", n: "Send a short brief", m: "Use the form below: what you need, who is involved, and the timeframe." },
  { t: "Step 2", n: "Conflict-of-interest check", m: "I check the request against my employment and existing commitments. If there is a conflict, I decline and tell you." },
  { t: "Step 3", n: "A scoped proposal", m: "After a short conversation, you receive an outline of the work, the format and the fee." },
];

const faqs = [
  {
    q: "How are fees set?",
    a: "By scope, format, audience and location, so there is no fixed price list. Send a brief and I confirm the fee in the proposal.",
  },
  {
    q: "Do you accept every request?",
    a: "No. Consulting and advisory work must fall outside my employment, and every request goes through a conflict-of-interest check before I accept it.",
  },
  {
    q: "Do you represent your employer in this work?",
    a: "No. I take on this work in a personal capacity, as an independent author and strategist. It is not endorsed by my employer.",
  },
  {
    q: "Does the audit certify us against ISO/IEC 42001?",
    a: "No. It reviews how well your initiative aligns with the standard and where the gaps are. Certification comes from an accredited certification body.",
  },
  {
    q: "What happens after I send the form?",
    a: "The form opens your email app with your details filled in. Once I receive it and complete the conflict check, I reply by email.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE}/work-with-me#page`,
      "url": `${SITE}/work-with-me`,
      "name": TITLE,
      "description": DESCRIPTION,
      "inLanguage": "en",
      "isPartOf": { "@id": `${SITE}/#website` },
      "about": { "@id": `${SITE}/#person` },
    },
    ...offers.map((o) => ({
      "@type": "Service",
      "name": o.title,
      "description": o.p,
      "provider": { "@id": `${SITE}/#person` },
      "areaServed": ["Saudi Arabia", "Middle East", "Worldwide (virtual)"],
      "url": `${SITE}/work-with-me`,
    })),
    {
      "@type": "FAQPage",
      "mainEntity": faqs.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE}/` },
        { "@type": "ListItem", "position": 2, "name": "Work with me", "item": `${SITE}/work-with-me` },
      ],
    },
  ],
};

export default function WorkWithMe() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE}/work-with-me`} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Syed Tufail Ahmed" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE}/work-with-me`} />
        <meta property="og:image" content={`${SITE}/og/home.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE}/og/home.png`} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <section className="bn-section bn-grid" style={{ paddingTop: 40 }}>
        <div className="bn-card bn-card--navy bn-s7" style={{ justifyContent: "space-between", gap: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="bn-eyebrow bn-eyebrow--light">Work with me</span>
            <h1 className="bn-about-h1">
              Governance first. <span>Humans always.</span>
            </h1>
            <p className="bn-about-lead">
              Many AI pilots stall before production, or go live with nobody clearly accountable. I help leadership teams decide who owns the decision, who can override the system, and what must be true before launch.
            </p>
          </div>
          <div className="bn-actions">
            <a href="#inquiry" className="bn-pill bn-pill--orange">Send an inquiry</a>
            <Link to="/media-kit" className="bn-pill bn-pill--white">Media kit</Link>
          </div>
        </div>
        <div className="bn-portrait bn-s5" style={{ minHeight: 440 }}>
          <img
            src="/img/syed-portrait-dark.webp"
            alt="Portrait of Syed Tufail Ahmed, AI governance strategist and author"
            width="900"
            height="1125"
            loading="eager"
            decoding="async"
            style={{ objectPosition: "50% 15%" }}
          />
          <div className="bn-portrait-cap"><span>Syed Tufail Ahmed · Riyadh</span></div>
        </div>
      </section>

      <section className="bn-section">
        <span className="bn-eyebrow">Four ways to work together</span>
        <h2 className="bn-h2 bn-h2--sm" style={{ margin: "8px 0 18px" }}>Pick the one that fits.</h2>
        <div className="bn-talks">
          {offers.map((o) => (
            <div key={o.n} className="bn-card bn-card--white bn-offer">
              <span className="bn-offer-n">{o.n}</span>
              <h3>{o.title}</h3>
              <p>{o.p}</p>
              <span className="bn-offer-for"><strong>You receive</strong></span>
              <ul>
                {o.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <Link to={o.link.to} className="bn-pill bn-pill--outline" style={{ alignSelf: "flex-start", marginTop: 4 }}>{o.link.label} →</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bn-section">
        <div className="bn-card bn-card--navy">
          <span className="bn-eyebrow bn-eyebrow--light">Universities</span>
          <h2 className="bn-h2 bn-h2--sm" style={{ color: "#f9f6ed" }}>Bringing industry practice into the classroom.</h2>
          <p className="bn-about-lead" style={{ maxWidth: 720 }}>For universities, business schools and engineering institutes in Saudi Arabia and India.</p>
          <div>
            {academic.map((a) => (
              <div key={a.t} className="bn-row">
                <div className="bn-wrow">
                  <span className="t" style={{ color: "#fb923c" }}>{a.t}</span>
                  <span className="n" style={{ color: "#f9f6ed" }}>{a.n}</span>
                  <span className="m" style={{ flex: "1 1 300px", color: "#d5dde6" }}>{a.m}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bn-section">
        <div className="bn-card bn-card--white">
          <span className="bn-eyebrow">How it works</span>
          <h2 className="bn-h2 bn-h2--sm">From first message to a scoped proposal.</h2>
          <div>
            {steps.map((s) => (
              <div key={s.t} className="bn-row">
                <div className="bn-wrow">
                  <span className="t">{s.t}</span>
                  <span className="n">{s.n}</span>
                  <span className="m" style={{ flex: "1 1 300px" }}>{s.m}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bn-section" id="inquiry">
        <div className="bn-card bn-card--alt">
          <span className="bn-eyebrow">Inquiry</span>
          <h2 className="bn-h2 bn-h2--sm">Tell me what you need.</h2>
          <InquiryForm lang="en" />
        </div>
      </section>

      <section className="bn-faq" aria-labelledby="wwm-faq-title">
        <div className="bn-faq-intro">
          <span className="bn-eyebrow">Quick answers</span>
          <h2 className="bn-h2" id="wwm-faq-title">Questions people ask.</h2>
        </div>
        <div className="bn-faq-list">
          {faqs.map((f) => (
            <div key={f.q} className="bn-faq-item">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="bn-disclaimer">
        Independence notice: all advisory, workshop, academic and speaking work is undertaken in a personal capacity, outside my employment, and is subject to a conflict-of-interest check before acceptance.
      </p>
    </>
  );
}
