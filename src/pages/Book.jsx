import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import BookSchema from "../components/BookSchema";
import UpcomingBookSchema from "../components/UpcomingBookSchema";

const chapters = [
  {
    num: "01",
    title: "The Illusion of Full Automation",
    summary:
      "Why greater automation doesn't mean greater accountability, and how diffused responsibility quietly erodes institutional trust.",
  },
  {
    num: "02",
    title: "What Human-in-the-Loop Really Means",
    summary:
      "A design-first definition: clear ownership, defined escalation paths, explainable behaviour, and context-aware human intervention.",
  },
  {
    num: "03",
    title: "Governance as a Design Problem",
    summary:
      "Governance cannot be retrofitted. It must be architected into AI systems from day one, alongside data models and infrastructure.",
  },
  {
    num: "04",
    title: "AI Sovereignty & National Strategy",
    summary:
      "How nations can build AI capability that reflects their values, culture, and long-term strategic interests, not just adopt technology built elsewhere.",
  },
  {
    num: "05",
    title: "Reclaiming Human Authority",
    summary:
      "The future of AI belongs not to fully autonomous systems, but to thoughtfully governed ones that scale human judgment, not replace it.",
  },
];

const quotes = [
  {
    text: "AI can process a million data points. But only a human can decide what they mean.",
  },
  {
    text: "The most dangerous AI isn't the one that fails. It's the one we stopped questioning.",
  },
  {
    text: "AI should scale human judgment, not substitute it.",
  },
];

const SITE = "https://www.syedtufailahmed.com";
const TITLE = "Human in the Loop, Book by Syed Tufail Ahmed | AI Governance";
const DESCRIPTION =
  "Human in the Loop: Reclaiming Human Authority in an Age of Intelligent Systems, by Syed Tufail Ahmed. A blueprint for leaders building trustworthy, accountable AI. Published by Notion Press, January 2026. Listed among the 25 Best Agentic AI Books by Thinkers360 Experts.";
const AMAZON = "https://www.amazon.com/Human-Loop-Reclaiming-Authority-Intelligent/dp/B0GGCJFTBQ";
const AMAZON_SA = "https://www.amazon.sa/-/en/Human-Loop-Reclaiming-Authority-Intelligent/dp/B0GGCJFTBQ";
const BETA = "mailto:syed@syedtufailahmed.com?subject=Beta%20Reader%20Programme&body=Hello%20Syed%2C%20I%27d%20like%20to%20join%20the%20Beta%20Reader%20Programme%20for%20Leading%20Your%20First%20AI%20Project.";

const facts = [
  { num: "Jan 2026", label: "published by Notion Press" },
  { num: "76", label: "pages in the Notion Press edition" },
  { num: "25 Best", label: "Agentic AI Books, Thinkers360 Experts" },
  { num: "ISBN", label: "979-8902692775" },
];

const audience = [
  { label: "Executive leaders", detail: "Building AI strategy and needing a governance framework that works at scale." },
  { label: "Government and policy", detail: "Designing national AI programs that balance capability with sovereignty and accountability." },
  { label: "Technology leaders", detail: "Deploying AI systems and facing the human and institutional side of the equation." },
  { label: "Board members", detail: "Overseeing organisations where AI decisions carry regulatory, reputational and ethical weight." },
];

export default function Book() {
  return (
    <>
      <BookSchema />
      <UpcomingBookSchema />
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE}/book`} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="book" />
        <meta property="og:site_name" content="Syed Tufail Ahmed" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE}/book`} />
        <meta property="og:image" content={`${SITE}/book.png`} />
        <meta property="og:image:width" content="421" />
        <meta property="og:image:height" content="645" />
        <meta property="og:image:alt" content="Cover of Human in the Loop by Syed Tufail Ahmed" />
        <meta property="book:author" content={SITE} />
        <meta property="book:isbn" content="979-8902692775" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE}/book.png`} />
      </Helmet>

      {/* HERO */}
      <section className="bn-section bn-grid" style={{ paddingTop: 40 }}>
        <div className="bn-card bn-card--navy bn-s7" style={{ justifyContent: "space-between", gap: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="bn-eyebrow bn-eyebrow--light">Authored book</span>
            <h1 className="bn-about-h1">Human in the Loop</h1>
            <p style={{ fontFamily: "var(--bn-head)", fontWeight: 600, fontSize: 22, lineHeight: 1.3, color: "#f9f6ed" }}>
              Reclaiming Human Authority in an Age of Intelligent Systems
            </p>
            <p className="bn-about-lead" style={{ fontSize: 17 }}>
              This is not a book about slowing down AI. It is a blueprint for the leaders, organisations and nations who believe technology should amplify human potential, not replace it. It makes the operational and philosophical case for keeping humans meaningfully in control of consequential decisions.
            </p>
          </div>
          <div className="bn-actions">
            <a href={AMAZON} target="_blank" rel="noopener noreferrer" className="bn-pill bn-pill--orange">Amazon.com →</a>
            <a href={AMAZON_SA} target="_blank" rel="noopener noreferrer" className="bn-pill bn-pill--orange">Amazon.sa (Saudi Arabia) →</a>
            <Link to="/writing/human-in-the-loop" className="bn-pill bn-pill--white">Read an excerpt →</Link>
          </div>
        </div>
        <div className="bn-card bn-card--alt bn-s5 bn-coverstage">
          <img
            src="/img/human-in-the-loop-cover.webp"
            alt="Cover of Human in the Loop: Reclaiming Human Authority in an Age of Intelligent Systems by Syed Tufail Ahmed"
            width="421"
            height="645"
            loading="eager"
            decoding="async"
          />
        </div>
      </section>

      {/* FACTS */}
      <section className="bn-proof" aria-label="Book details">
        <div className="bn-proof-grid">
          {facts.map((f) => (
            <div key={f.label} className="bn-proof-item" style={{ flexDirection: "column", gap: 4 }}>
              <span className="bn-proof-num" style={{ fontSize: 26 }}>{f.num}</span>
              <span className="bn-proof-label">{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* QUOTES */}
      <section className="bn-section">
        <div className="bn-quotes">
          {quotes.map((q) => (
            <figure key={q.text} className="bn-card bn-card--white bn-quotecard">
              <blockquote className="bn-quote">{q.text}</blockquote>
            </figure>
          ))}
        </div>
      </section>

      {/* ARGUMENT */}
      <section className="bn-section bn-grid">
        <div className="bn-card bn-card--alt bn-s12 bn-argue">
          <div>
            <span className="bn-eyebrow bn-eyebrow--grey">What the book argues</span>
            <h2 className="bn-h2">AI that operates without human oversight isn&apos;t advanced. <span className="bn-grey">It&apos;s ungoverned.</span></h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <p>
              As AI embeds itself into decisions about finance, healthcare, security and governance, accountability becomes urgent. When an AI system makes a consequential decision, or assists in one, who is responsible for the outcome?
            </p>
            <p>
              <em>Human in the Loop</em> argues that the answer cannot be &ldquo;the algorithm.&rdquo; It shows how organisations can scale AI capability while keeping human judgment structurally embedded in the systems that matter most, as a design principle that makes AI more trustworthy, more adaptable and more effective.
            </p>
            <p>
              It is written for leaders who are past the hype and already deploying AI, and now face the harder questions: how to govern it responsibly, preserve accountability at scale, and build AI that institutions, people and citizens can trust.
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTERS */}
      <section className="bn-section">
        <div className="bn-card bn-card--white">
          <span className="bn-eyebrow">Inside the book</span>
          <h2 className="bn-h2 bn-h2--sm">Core arguments, chapter by chapter.</h2>
          <ul className="bn-rows" style={{ margin: "8px 0 0", padding: 0 }}>
            {chapters.map((c) => (
              <li key={c.num} className="bn-row bn-chap" style={{ listStyle: "none" }}>
                <span className="bn-chap-num">{c.num}</span>
                <div>
                  <strong>{c.title}</strong>
                  <p>{c.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AUDIENCE */}
      <section className="bn-section">
        <div className="bn-card bn-card--alt" style={{ gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="bn-eyebrow bn-eyebrow--grey">Who it&apos;s for</span>
            <h2 className="bn-h2 bn-h2--sm">Written for decision-makers, not data scientists.</h2>
          </div>
          <div className="bn-focus bn-focus--4">
            {audience.map((a) => (
              <div key={a.label} className="bn-focus-item">
                <strong>{a.label}</strong>
                <span>{a.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEXT BOOK */}
      <section className="bn-section">
        <div className="bn-card bn-card--navy bn-next">
          <img
            src="/img/leading-your-first-ai-project-cover.webp"
            alt="Cover of Leading Your First AI Project by Syed Tufail Ahmed"
            width="150"
            height="225"
            loading="lazy"
            decoding="async"
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: "1 1 320px" }}>
            <span className="bn-eyebrow bn-eyebrow--light">Upcoming · first edition 2026</span>
            <h2 className="bn-h2 bn-h2--sm" style={{ color: "#f9f6ed" }}>Leading Your First AI Project</h2>
            <p style={{ color: "#d5dde6" }}>
              A field guide to 12 decisions from pilot to production, in four parts: understand the assignment, plan the project, build and test, launch and hand over.
            </p>
            <div className="bn-actions">
              <a href={BETA} className="bn-pill bn-pill--orange">Join the Beta Reader Programme →</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
