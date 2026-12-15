import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import InquiryForm from "../components/InquiryForm";

const SITE = "https://www.syedtufailahmed.com";
const TITLE = "Work With Syed Tufail Ahmed | AI Governance Advisory and Speaking";
const DESCRIPTION =
  "Work with an AI governance strategist in Riyadh: keynotes, AI governance readiness reviews and decision-rights workshops for public-sector and enterprise teams.";

const offers = [
  {
    n: "01",
    title: "Keynote or executive briefing",
    p: "For conferences, boards and leadership offsites. Choose one of four keynotes, or ask for a briefing built around your sector and the decisions your leaders face.",
    items: [
      "A framework your audience can still use six months later",
      "Practical governance checkpoints to apply immediately",
      "Tailored examples from public-sector and enterprise delivery",
    ],
    link: { to: "/speaking", label: "See the keynotes" },
  },
  {
    n: "02",
    title: "AI governance readiness review",
    p: "A scoped review of how your organisation governs AI today, for leaders who need to know who decides what before AI is scaled or audited.",
    items: [
      "An inventory of AI use with a named owner for each system",
      "A map of decision rights: what AI may recommend and what only a person decides",
      "The gaps in your audit evidence, and a prioritised plan to close them",
    ],
    link: { to: "/governance-by-design", label: "The framework behind it" },
  },
  {
    n: "03",
    title: "Decision-rights workshop for project teams",
    p: "A working session for PMO and delivery teams running their first AI project, built around the 12 decisions in my field guide to leading AI projects from pilot to production.",
    items: [
      "Decision rights and escalation paths agreed before the pilot starts",
      "Human checkpoints designed into the workflow, not added later",
      "A shared language between delivery, risk and business owners",
    ],
    link: { to: "/book", label: "About the field guide" },
  },
];

const steps = [
  { t: "Step 1", n: "Send a short brief", m: "Use the form below: what you need, who is involved, and the timeframe." },
  { t: "Step 2", n: "A short conversation", m: "I reply by email, usually with a few questions or a proposed call, to make sure the work fits." },
  { t: "Step 3", n: "A scoped proposal", m: "You receive an outline of the work, the format and the fee. Fees depend on scope, so there is no fixed price list." },
];

const faqs = [
  {
    q: "What kind of organisations do you work with?",
    a: "Public-sector and enterprise teams that use or buy AI, especially in Saudi Arabia and the wider region, and conferences or leadership forums looking for a speaker on AI governance.",
  },
  {
    q: "How do I get a fee?",
    a: "Send the brief through the form. Fees depend on the format, audience and scope, so I confirm them in the proposal after a short conversation.",
  },
  {
    q: "What happens after I send the form?",
    a: "The form opens your email app with your details filled in. Once I receive it, I reply by email with questions or a proposed call.",
  },
  {
    q: "Is this different from booking you as a speaker?",
    a: "Speaking is one option. The readiness review and the workshop are working engagements with your team. The form covers all three.",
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
              Practical AI governance for leaders who <span>answer for the result.</span>
            </h1>
            <p className="bn-about-lead">
              Keynotes, governance reviews and team workshops from an AI governance strategist who delivers AI programmes inside government, so the advice survives contact with real projects.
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
        <span className="bn-eyebrow">Three ways to work together</span>
        <h2 className="bn-h2 bn-h2--sm" style={{ margin: "8px 0 18px" }}>Pick the one that fits.</h2>
        <div className="bn-arcards">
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
    </>
  );
}
