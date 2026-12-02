import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const keynotes = [
  {
    num: "01",
    title: "Human in the Loop",
    duration: "Flagship · 45 to 60 min",
    description:
      "The defining challenge of the AI era isn't capability, it's control. This keynote makes the case for human-in-the-loop design as an enterprise imperative: how to scale AI while preserving judgment, accountability, and institutional trust.",
    audience: "C-suite, boards, government leaders, technology conferences",
    outcomes: [
      "A clear framework for where AI should and shouldn't replace human decision-making",
      "Practical governance checkpoints organisations can apply immediately",
      "A memorable mental model audiences will still use six months later",
    ],
  },
  {
    num: "02",
    title: "AI Governance as Competitive Advantage",
    duration: "30 to 45 min",
    description:
      "Most organisations treat AI governance as a compliance burden. The ones winning treat it as a strategic asset. This session reframes accountability frameworks as drivers of speed, trust, and differentiation, not friction.",
    audience: "Enterprise leadership, risk & compliance teams, regulators",
    outcomes: [
      "Why governance-light AI programs fail at scale",
      "How to build accountability into AI without slowing delivery",
      "Case patterns from public-sector and enterprise transformation",
    ],
  },
  {
    num: "03",
    title: "Vision 2030 & Sovereign AI",
    duration: "30 to 45 min",
    description:
      "Saudi Arabia is running one of the most ambitious digital transformation programs in history. This keynote explores what sovereign AI means in practice, how nations build AI capability that reflects their values, culture, and long-term strategic interests.",
    audience: "Government forums, regional technology summits, policy leaders",
    outcomes: [
      "The distinction between adopting AI and owning AI capability",
      "Lessons from large-scale public-sector platform transformation",
      "A practical lens on AI governance in high-context cultural environments",
    ],
  },
  {
    num: "04",
    title: "The Ethics of Healthcare AI",
    duration: "30 to 45 min",
    description:
      "When AI makes clinical recommendations, who is accountable? This session draws on real deployment experience to explore the intersection of human judgment, patient safety, and intelligent systems in high-stakes healthcare environments.",
    audience: "Healthcare leadership, clinical technology teams, medical conferences",
    outcomes: [
      "Where the human-in-the-loop principle is non-negotiable in healthcare",
      "How regulatory alignment and AI deployment can move together",
      "Frameworks for building clinician trust in AI-assisted workflows",
    ],
  },
];

const formats = [
  {
    icon: "◆",
    label: "Keynote",
    detail: "30 to 60 min · Main stage or plenary",
  },
  {
    icon: "◈",
    label: "Panel",
    detail: "Moderated discussion · AI governance, ethics, transformation",
  },
  {
    icon: "◉",
    label: "Workshop",
    detail: "Half-day · Executive teams · Applied frameworks",
  },
  {
    icon: "◎",
    label: "Advisory",
    detail: "Strategic counsel · Boards & government programs",
  },
];

const SITE = "https://www.syedtufailahmed.com";
const TITLE = "Speaking | Syed Tufail Ahmed, AI Governance Keynote Speaker";
const DESCRIPTION =
  "Invite Syed Tufail Ahmed to speak at your conference or event. Keynotes on AI governance, human-in-the-loop systems, Vision 2030 and responsible AI. Keynote speaker and award recipient at ICQAMM 2026 and speaker at Expo 2020 Dubai. Available across the Middle East, South Asia and North America, and virtually worldwide.";
const INQUIRY = "mailto:syed@syedtufailahmed.com?subject=Speaking%20Inquiry";

const facts = [
  { num: "20+", label: "years building and leading AI and enterprise platforms" },
  { num: "KSA", label: "based in Riyadh, working on Vision 2030 programs" },
  { num: "Top 10", label: "AI Ethics, Thinkers360 global ranking" },
  { num: "#14", label: "Thinkers360 Top 50, AI Governance 2026" },
];

const engagements = [
  {
    title: "ICQAMM 2026: Keynote Speaker and Award Recipient",
    meta: "10 to 11 August 2026 · Audisankara Deemed to be University, Nellore, India",
    text: "Delivered the keynote at the International Conference on Quantum, AI and Multidisciplinary Management, hosted by Audisankara Deemed to be University and co-organized with Confab 360 Degree and INTI International University, Malaysia. The keynote, Governance by Design: Why AI Accountability Must Be Architected, Not Audited, was recognised with an award by the conference organisers.",
  },
  {
    title: "UN Global Dialogue on AI Governance: Registered Participant",
    meta: "6 to 7 July 2026 · Palexpo, Geneva, Switzerland",
    text: "Registered participant and Global Council for Responsible AI (GCRAI) Saudi Chapter delegate at the United Nations Global Dialogue on AI Governance, a United Nations General Assembly mandated meeting. Written contribution indexed among 1,500 plus global submissions.",
  },
  {
    title: "Expo 2020 Dubai: Speaker, Impact Startup category",
    meta: "2021 · Dubai, United Arab Emirates",
    text: "Spoke at Expo 2020 Dubai on behalf of Rozgarkart, the AI-powered HR-tech startup I co-founded, in the impact startup category.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "AI governance keynotes, panels, workshops and advisory",
  "serviceType": "Keynote speaking",
  "url": `${SITE}/speaking`,
  "provider": { "@type": "Person", "name": "Syed Tufail Ahmed", "url": SITE },
  "areaServed": ["Middle East", "South Asia", "North America", "Worldwide (virtual)"],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Keynote topics",
    "itemListElement": keynotes.map((k) => ({
      "@type": "Offer",
      "itemOffered": { "@type": "Service", "name": k.title, "description": k.description },
    })),
  },
};

export default function Speaking() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE}/speaking`} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Syed Tufail Ahmed" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE}/speaking`} />
        <meta property="og:image" content={`${SITE}/og/home.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE}/og/home.png`} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      {/* HERO */}
      <section className="bn-section bn-grid" style={{ paddingTop: 40 }}>
        <div className="bn-card bn-card--navy bn-s7" style={{ justifyContent: "space-between", gap: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="bn-eyebrow bn-eyebrow--light">Speaking</span>
            <h1 className="bn-about-h1">
              Keynotes that make leaders <span>think differently.</span>
            </h1>
            <p className="bn-about-lead">
              I don&apos;t come to tell your audience that AI is exciting. I come to ask the questions that don&apos;t fit in a product demo, and leave them with frameworks they will still use six months later.
            </p>
          </div>
          <div className="bn-actions">
            <a href={INQUIRY} className="bn-pill bn-pill--orange">Send a speaking inquiry →</a>
            <a href="/Tufail_Ahmed_Executive_Dossier.pdf" className="bn-pill bn-pill--white">Executive dossier →</a>
          </div>
        </div>
        <div className="bn-portrait bn-s5" style={{ minHeight: 480 }}>
          <img
            src="/img/syed-responsible-ai-keynote.webp"
            alt="Syed Tufail Ahmed speaking on stage at a Responsible AI Leadership event"
            width="608"
            height="913"
            loading="eager"
            decoding="async"
            style={{ objectPosition: "50% 38%" }}
          />
        </div>
      </section>

      {/* FORMATS */}
      <section className="bn-proof" aria-label="Speaking formats">
        <span className="bn-eyebrow bn-eyebrow--grey">Formats</span>
        <div className="bn-proof-grid">
          {formats.map((f) => (
            <div key={f.label} className="bn-proof-item" style={{ flexDirection: "column", gap: 4 }}>
              <span className="bn-proof-num" style={{ fontSize: 22 }}>{f.label}</span>
              <span className="bn-proof-label">{f.detail}</span>
            </div>
          ))}
        </div>
      </section>

      {/* KEYNOTES */}
      <section className="bn-section">
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 22 }}>
          <span className="bn-eyebrow">Keynote topics</span>
          <h2 className="bn-h2">Four signature talks. <span className="bn-grey">One conviction.</span></h2>
        </div>
        <div className="bn-talks">
          {keynotes.map((k) => (
            <article key={k.num} className="bn-card bn-card--white bn-talk" id={`talk-${k.num}`}>
              <div className="bn-talk-head">
                <span className="bn-talk-num">{k.num}</span>
                <span className="bn-talk-dur">{k.duration}</span>
              </div>
              <h3>{k.title}</h3>
              <p>{k.description}</p>
              <div className="bn-talk-best">
                <span className="bn-eyebrow bn-eyebrow--grey">Best for</span>
                <span>{k.audience}</span>
              </div>
              <div>
                <span className="bn-eyebrow bn-eyebrow--grey">Audience takeaways</span>
                <ul className="bn-talk-list">
                  {k.outcomes.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
              <a href={`${INQUIRY}&body=${encodeURIComponent("Hello Syed, I'd like to discuss the keynote: " + k.title + ".")}`} className="bn-pill bn-pill--outline" style={{ alignSelf: "flex-start", marginTop: "auto" }}>
                Book this talk →
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="bn-section bn-grid">
        <div className="bn-card bn-card--alt bn-s5">
          <span className="bn-eyebrow bn-eyebrow--grey">Background</span>
          <h2 className="bn-h2 bn-h2--sm">Why this perspective is different.</h2>
          <p>
            I speak from direct operational experience, not theory. My background spans software engineering, enterprise platform delivery, healthcare AI and large-scale public-sector transformation, so I can meet your audience wherever they are: technical teams, executive leadership, policy makers or mixed rooms.
          </p>
          <Link to="/about" className="bn-pill bn-pill--navy" style={{ alignSelf: "flex-start", marginTop: 6 }}>More about me →</Link>
        </div>
        <div className="bn-s7 bn-facts4">
          {facts.map((f) => (
            <div key={f.label} className="bn-stat">
              <strong>{f.num}</strong>
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ENGAGEMENTS */}
      <section className="bn-section">
        <div className="bn-card bn-card--navy">
          <span className="bn-eyebrow bn-eyebrow--light">Recent engagements</span>
          <h2 className="bn-h2 bn-h2--sm" style={{ color: "#f9f6ed" }}>Where I have spoken.</h2>
          <ul className="bn-rows" style={{ margin: "8px 0 0", padding: 0 }}>
            {engagements.map((e) => (
              <li key={e.title} className="bn-row bn-eng" style={{ listStyle: "none" }}>
                <strong>{e.title}</strong>
                <span className="bn-eng-meta">{e.meta}</span>
                <p>{e.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BOOKING */}
      <section className="bn-section">
        <div className="bn-card bn-card--white bn-book-cta">
          <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: "1 1 420px" }}>
            <span className="bn-eyebrow">Book a talk</span>
            <h2 className="bn-h2">Ready to bring this to your event?</h2>
            <p className="bn-lead">
              I speak at conferences, corporate leadership events, government forums and executive workshops. Available in person across the Middle East, South Asia and North America. Virtual keynotes available globally.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: "0 1 320px", justifyContent: "center" }}>
            <a href={INQUIRY} className="bn-pill bn-pill--orange" style={{ justifyContent: "center", padding: "16px 26px", fontSize: 16 }}>Send a speaking inquiry →</a>
            <span style={{ fontSize: 13.5, color: "#5b6b7c" }}>
              Include your event name, date, location and audience. I respond within 48 hours.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
