import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import PersonSchema from "../components/PersonSchema";
import Flag, { cityCodes } from "../components/bento/Flag.jsx";

const SITE = "https://www.syedtufailahmed.com";
const TITLE = "About Syed Tufail Ahmed | AI Governance Strategist, Riyadh";
const DESCRIPTION =
  "PMP-certified AI governance strategist and author in Riyadh. Senior Program Manager at the Saudi Ministry of Culture and author of Human in the Loop.";

const facts = [
  { num: "20+", label: "years delivering enterprise and public-sector programs" },
  { num: "#14", label: "Thinkers360 Top 50, AI Governance 2026" },
  { num: "2", label: "global ambassador roles for responsible AI" },
  { num: "11,500+", label: "LinkedIn followers and connections" },
];

const focusAreas = [
  { t: "AI governance and accountability", d: "Risk, decision rights and escalation paths designed into the system." },
  { t: "Human in the loop", d: "Decision-centric oversight that is real, not a signature field." },
  { t: "Responsible AI in healthcare", d: "From ethical intent to clinical-grade decision governance." },
  { t: "AI strategy to execution", d: "Operating models that carry a pilot into production." },
  { t: "Public-sector transformation", d: "Large platforms inside the Vision 2030 ecosystem." },
  { t: "Program and portfolio leadership", d: "Delivery frameworks that make results predictable." },
];

const career = [
  {
    role: "Senior Program Manager",
    org: "Ministry of Culture, Saudi Arabia",
    place: "Riyadh",
    summary:
      "Leading AI-enabled digital transformation inside one of the Kingdom's most significant cultural institutions, across AI and ML, immersive platforms and digital preservation, with accountability and regulatory alignment built in.",
  },
  {
    role: "Head, Project Management Centre of Excellence",
    org: "SOL Gulf",
    place: "Riyadh",
    summary:
      "Built the PMCoE from the ground up for multi-year public-sector programs, standardising governance, reporting and risk, and improving delivery predictability by about 30%.",
  },
  {
    role: "Co-Founder and CTO",
    org: "Rozgarkart",
    place: "Bengaluru",
    summary:
      "Scaled an AI-powered HR-tech platform that connects blue-collar workers with employers, including automated workforce matching and the architecture to support growth. Presented to investors in Dubai and joined a startup delegation to Canada.",
  },
  {
    role: "Product Release Manager",
    org: "IQVIA",
    place: "Bengaluru",
    summary:
      "Ran end-to-end release management for healthcare software, with regulatory compliance and risk frameworks for high-stakes clinical environments.",
  },
  {
    role: "IT Project Manager",
    org: "ITC Infotech",
    place: "Bengaluru and New York",
    summary:
      "Delivered digital transformation programs for global beauty brands, including zero-downtime e-commerce sales events.",
  },
  {
    role: "Project Manager",
    org: "National Commercial Bank (now Saudi National Bank)",
    place: "Jeddah",
    summary:
      "Delivered online trading and digital banking platforms integrated with core financial systems, with risk frameworks for large banking modernisation programs.",
  },
];

const education = [
  { t: "Public Policy with AI, executive programme", s: "Lee Kuan Yew School of Public Policy, NUS · 2026" },
  { t: "AI Security and Governance, academic certification", s: "Securiti · June 2026" },
  { t: "Postgraduate Certificate, AI and Digital Imaging", s: "Indian Institute of Science (IISc) · 2021 to 2022" },
  { t: "Bachelor of Engineering, Instrumentation and Electronics", s: "Bangalore University · 2000" },
];

const credentials = [
  "Project Management Professional (PMP) · 2015",
  "PMI Certified Member",
  "Honorary Project Management Leader (PML), Project Controls Institute, 2026",
  "Six Sigma Green Belt",
  "ITIL Certified",
  "PMI Essentials: Seven AI Project Patterns",
  "Thinkers360 Top 10 AI Ethics",
  "Thinkers360 Top 25 AI Governance",
  "Thinkers360 Top 10 AI Safety",
  "Favikon #8 AI Governance and Policy, Saudi Arabia",
  "Favikon #1 AI Safety and Tech Ethics, Saudi Arabia",
  "ORCID 0009-0009-3435-4361",
];

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "url": `${SITE}/about`,
  "name": TITLE,
  "dateModified": "2026-12-02",
  "mainEntity": {
    "@type": "Person",
    "@id": `${SITE}/#person`,
    "name": "Syed Tufail Ahmed",
    "url": SITE,
    "image": `${SITE}/img/syed-headshot.webp`,
    "jobTitle": "AI Governance Strategist and Senior Program Manager",
    "knowsLanguage": ["English", "Urdu", "Hindi", "Kannada"],
    "knowsAbout": ["AI governance", "Human-in-the-loop AI", "Responsible AI", "Digital transformation", "Program management", "Project Management Professional (PMP)"],
    "sameAs": ["https://www.linkedin.com/in/tufailsa", "https://orcid.org/0009-0009-3435-4361", "https://www.thinkers360.com/tl/tufail"],
  },
};

export default function About() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE}/about`} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content="Syed Tufail Ahmed" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE}/about`} />
        <meta property="og:image" content={`${SITE}/og/home.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Syed Tufail Ahmed, AI governance strategist, author and keynote speaker" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE}/og/home.png`} />
        <script type="application/ld+json">{JSON.stringify(profileSchema)}</script>
      </Helmet>
      <PersonSchema />

      {/* HERO */}
      <section className="bn-section bn-grid" style={{ paddingTop: 40 }}>
        <div className="bn-card bn-card--navy bn-s7" style={{ justifyContent: "space-between", gap: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="bn-eyebrow bn-eyebrow--light">About</span>
            <h1 className="bn-about-h1">
              Technical precision. <span>Human values in charge.</span>
            </h1>
            <p className="bn-about-lead">
              I work where more than twenty years of building enterprise systems meets one conviction: technology must answer to people, not the other way around. I help organisations and nations use AI without losing what makes decisions human.
            </p>
          </div>
          <div className="bn-actions">
            <Link to="/speaking" className="bn-pill bn-pill--orange">Invite me to speak</Link>
            <a href="/Tufail_Ahmed_Executive_Dossier.pdf" className="bn-pill bn-pill--white">Executive dossier →</a>
          </div>
        </div>
        <div className="bn-portrait bn-s5" style={{ minHeight: 480 }}>
          <img
            src="/img/syed-headshot.webp"
            alt="Syed Tufail Ahmed, AI governance strategist and author, in Riyadh"
            width="1024"
            height="944"
            loading="eager"
            decoding="async"
            style={{ objectPosition: "50% 20%" }}
          />
          <div className="bn-portrait-cap"><span>Riyadh, Saudi Arabia</span></div>
        </div>
      </section>

      {/* FACTS */}
      <section className="bn-proof" aria-label="At a glance">
        <div className="bn-proof-grid">
          {facts.map((f) => (
            <div key={f.label} className="bn-proof-item">
              <span className="bn-proof-num">{f.num}</span>
              <span className="bn-proof-label">{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* WHO I AM */}
      <section className="bn-section bn-grid">
        <div className="bn-card bn-card--white bn-s7">
          <span className="bn-eyebrow">Who I am</span>
          <h2 className="bn-h2">AI that scales human judgment, not one that replaces it.</h2>
          <p className="bn-lead">
            I am an AI governance strategist based in Riyadh. By day I am Senior Program Manager at the Ministry of Culture and Head of the Project Management Centre of Excellence at SOL Gulf, leading multi-year programs inside the Vision 2030 ecosystem.
          </p>
          <p>
            My focus is how organisations move from AI experimentation to production-scale deployment that people can trust. I serve as Global Ambassador for the Global Council for Responsible AI and the Responsible AI Governance Network, representing Saudi Arabia, and I am ranked #1 in AI Safety and Tech Ethics and #8 in AI Governance and Policy in the Kingdom by Favikon.
          </p>
          <p>
            I wrote{" "}
            <Link to="/book" style={{ textDecoration: "underline" }}><em>Human in the Loop</em></Link>, listed among the 25 Best Agentic AI Books by Thinkers360 Experts. In August 2026 I delivered the keynote at{" "}
            <Link to="/speaking" style={{ textDecoration: "underline" }}>ICQAMM 2026</Link> in Nellore, India, and completed the Public Policy with AI programme at the Lee Kuan Yew School of Public Policy, NUS.
          </p>
          <p className="bn-quote">The most dangerous AI isn&apos;t the one that fails. It&apos;s the one we stopped questioning.</p>
        </div>
        <div className="bn-photo-card bn-s5">
          <img
            src="/img/un-geneva-dialogue.webp"
            alt="Syed Tufail Ahmed at the United Nations Global Dialogue on AI Governance, Geneva 2026"
            width="1309"
            height="1201"
            loading="lazy"
            decoding="async"
            style={{ height: "auto", objectFit: "contain" }}
          />
          <div>
            <span className="bn-eyebrow">United Nations · Geneva 2026</span>
            <h3>Registered participant, Global Dialogue on AI Governance</h3>
            <p>July 6 to 7, 2026. Nominated by the Global Council for Responsible AI, with a written contribution indexed among 1,500+ global submissions.</p>
          </div>
        </div>
      </section>

      {/* FOCUS */}
      <section className="bn-section">
        <div className="bn-card bn-card--alt" style={{ gap: 26 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="bn-eyebrow bn-eyebrow--grey">What I work on</span>
            <h2 className="bn-h2 bn-h2--sm">Six areas, one throughline: accountable decisions.</h2>
          </div>
          <div className="bn-focus">
            {focusAreas.map((f) => (
              <div key={f.t} className="bn-focus-item">
                <strong>{f.t}</strong>
                <span>{f.d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER */}
      <section className="bn-section">
        <div className="bn-card bn-card--white">
          <span className="bn-eyebrow">Career</span>
          <h2 className="bn-h2 bn-h2--sm">Banking, healthcare and government, across three countries.</h2>
          <ul className="bn-rows" style={{ margin: "8px 0 0", padding: 0 }}>
            {career.map((c) => (
              <li key={c.org + c.role} className="bn-row bn-job" style={{ listStyle: "none" }}>
                <div className="bn-job-when">
                  <strong className="bn-place">
                    {c.place.split(" and ").map((city) => (
                      <span key={city}>
                        <Flag code={cityCodes[city]} />
                        {city}
                      </span>
                    ))}
                  </strong>
                  {c.note && <span>{c.note}</span>}
                </div>
                <div className="bn-job-what">
                  <strong>{c.role}</strong>
                  <span className="bn-job-org">{c.org}</span>
                  {c.summary && <p>{c.summary}</p>}
                </div>
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 14.5, color: "#5b6b7c", marginTop: 6 }}>
            Earlier roles and the full career history are in my{" "}
            <a href="/Tufail_Ahmed_Executive_Dossier.pdf" style={{ textDecoration: "underline" }}>executive dossier</a>.
          </p>
          <p style={{ fontSize: 14.5, color: "#5b6b7c", marginTop: 6 }}>
            Related guides:{" "}
            <Link to="/responsible-ai-saudi-arabia" style={{ textDecoration: "underline" }}>responsible AI in Saudi Arabia</Link>,{" "}
            <Link to="/ai-policy-saudi-arabia" style={{ textDecoration: "underline" }}>AI policy in Saudi Arabia</Link> and{" "}
            <Link to="/ai-governance-and-ethics" style={{ textDecoration: "underline" }}>AI governance and ethics</Link>.
          </p>
        </div>
      </section>

      {/* PHILOSOPHY + EDUCATION */}
      <section className="bn-section bn-grid">
        <div className="bn-card bn-card--navy bn-s7">
          <span className="bn-eyebrow bn-eyebrow--light">Philosophy</span>
          <h2 className="bn-h2" style={{ color: "#f9f6ed" }}>
            Human-centred AI is not a constraint. <span className="bn-grey">It is the design.</span>
          </h2>
          <p style={{ color: "#d5dde6" }}>
            Every system I lead or advise on rests on one principle: intelligent systems should augment human decision-making, not replace it. Organisations that build accountability checkpoints, escalation paths and clear decision rights into the system itself consistently do better than those that automate blindly.
          </p>
          <div className="bn-actions" style={{ marginTop: 6 }}>
            <Link to="/writing/human-in-the-loop-ai-governance" className="bn-pill bn-pill--orange">Read the essay →</Link>
            <Link to="/book" className="bn-pill bn-pill--outline-light">Explore the book</Link>
          </div>
        </div>
        <div className="bn-card bn-card--alt bn-s5" style={{ gap: 6 }}>
          <span className="bn-eyebrow bn-eyebrow--grey" style={{ marginBottom: 10 }}>Education and certifications</span>
          <ul className="bn-rows" style={{ margin: 0, padding: 0 }}>
            {education.map((e) => (
              <li key={e.t} className="bn-row bn-edu" style={{ listStyle: "none" }}>
                <strong>{e.t}</strong>
                <span>{e.s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="bn-section">
        <div className="bn-card bn-card--white">
          <span className="bn-eyebrow">Credentials</span>
          <div className="bn-chips">
            {credentials.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <Link to="/executive-credentials" className="bn-pill bn-pill--navy" style={{ alignSelf: "flex-start", marginTop: 8 }}>
            See all credentials and rankings →
          </Link>
        </div>
      </section>

      <p className="bn-disclaimer">
        This website represents Syed Tufail Ahmed, based in Riyadh, Saudi Arabia, working on AI governance, digital transformation and public-sector platforms. It is not associated with other people of the same name in unrelated roles or organisations.
      </p>
    </>
  );
}
