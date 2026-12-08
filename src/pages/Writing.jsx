import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const newsletter = {
  name: "Human in the Loop",
  description:
    "A monthly newsletter exploring how organisations can use AI without surrendering human authority. Decision accountability, governance frameworks, and the future of intelligent systems.",
  subscribers: "2,270",
  frequency: "Monthly",
  url: "https://www.linkedin.com/newsletters/human-in-the-loop-7425167651922165761/",
};

const editions = [
  {
    num: "",
    title: "Who Can Put It Right?",
    subtitle: "Saudi Arabia's AI Year, Tested",
    date: "December 2026",
    description:
      "Saudi Arabia declared 2026 the Year of AI. This edition tests the evidence, from Hajj operations and government AI offices to data protection and HUMAIN, against three conditions: a mandatory decision gate, identity-bound accountability and auditability by design.",
    url: "https://www.linkedin.com/pulse/saudi-arabias-ai-year-tested-syed-tufail-ahmed-tm2if/",
    tags: ["Saudi Arabia", "Year of AI", "Accountability"],
    latest: true,
  },
  {
    num: "",
    title: "Why vendor-driven AI adoption creates accountability gaps in Saudi Arabia's public sector",
    subtitle: "",
    date: "",
    description:
      "Why vendor-driven AI adoption creates accountability gaps for government entities in Saudi Arabia's public sector.",
    url: "https://www.linkedin.com/pulse/why-vendor-driven-ai-adoption-creates-accountability-gaps-ahmed-hjjue/",
    tags: ["Public Sector AI", "Accountability", "Saudi Arabia"],
    latest: false,
  },
  {
    num: "",
    title: "From AI Adoption to Accountability",
    subtitle: "Saudi Arabia's Next Governance Challenge",
    date: "",
    description:
      "Why the next phase of public-sector AI transformation must be built on accountability, not adoption alone.",
    url: "https://www.linkedin.com/pulse/from-ai-adoption-accountability-saudi-arabias-next-governance-ahmed-jjire/",
    tags: ["Public Sector AI", "Governance", "Saudi Arabia"],
    latest: false,
  },
  {
    num: "",
    title: "When AI Can Act, Governance and Security Must Act Together",
    subtitle: "",
    date: "",
    description:
      "Why AI governance and AI security can no longer operate in silos.",
    url: "https://www.linkedin.com/pulse/when-ai-can-act-governance-security-must-together-syed-tufail-ahmed-xxlmf/",
    tags: ["AI Governance", "AI Security", "Human Oversight"],
    latest: false,
  },
  {
    num: "",
    title: "AI Made the Change Plan Smarter. Adoption Still Depends on People.",
    subtitle: "",
    date: "",
    description:
      "AI can accelerate planning, communication and training, but lasting adoption still depends on people.",
    url: "https://www.linkedin.com/pulse/ai-made-change-plan-smarter-adoption-still-depends-people-ahmed-17uef/",
    tags: ["Change Management", "Adoption", "AI Governance"],
    latest: false,
  },
  {
    num: "",
    title: "AI in Your Projects. On Your Terms.",
    subtitle: "",
    date: "",
    description:
      "AI-supported project management that stays transparent, governed and human-led.",
    url: "https://www.linkedin.com/pulse/ai-your-projects-terms-syed-tufail-ahmed-hzcvf/",
    tags: ["Project Management", "Human Authority", "AI Governance"],
    latest: false,
  },
  {
    num: "",
    title: "From Project Manager to AI-Augmented Value Leader",
    subtitle: "",
    date: "",
    description:
      "How the project manager's role is changing as AI takes on more of the routine work.",
    url: "https://www.linkedin.com/pulse/from-project-manager-ai-augmented-value-leader-syed-tufail-ahmed-lm1af/",
    tags: ["Project Management", "AI Leadership", "Value"],
    latest: false,
  },
  {
    num: "",
    title: "Why Can’t We Just Use Project Governance for AI?",
    subtitle: "",
    date: "",
    description:
      "Project governance is built for delivery. AI governance has to cover decisions as well.",
    url: "https://www.linkedin.com/pulse/why-cant-we-just-use-project-governance-ai-syed-tufail-ahmed-xrgle/",
    tags: ["Project Governance", "AI Governance", "Decision Accountability"],
    latest: false,
  },
  {
    num: "",
    title: "The Agentic Enterprise Will Not Be Won by the Most Autonomous Organisations",
    subtitle: "",
    date: "",
    description:
      "Why the agentic enterprise will be won by the most accountable organisations, not the most autonomous.",
    url: "https://www.linkedin.com/pulse/agentic-enterprise-won-most-autonomous-organisations-ahmed-cnx4e/",
    tags: ["Agentic AI", "Accountability", "Enterprise AI"],
    latest: false,
  },
  {
    num: "",
    title: "Saudi Arabia’s AI Sandbox Demonstrates How Responsible Innovation Can Be Operationalized",
    subtitle: "",
    date: "",
    description:
      "Why Saudi Arabia's AI sandbox shows how responsible innovation can be put into practice.",
    url: "https://www.linkedin.com/pulse/saudi-arabias-ai-sandbox-demonstrates-how-responsible-ahmed-totqf/",
    tags: ["Saudi Arabia", "AI Sandbox", "Responsible Innovation"],
    latest: false,
  },
  {
    num: "",
    title: "Business Brought the Tools. Geneva Still Needs the Architecture.",
    subtitle: "",
    date: "",
    description:
      "What the first UN Global Dialogue on AI Governance showed: the tools are advancing, but the architecture to enforce AI principles is still missing.",
    url: "https://www.linkedin.com/pulse/business-brought-tools-geneva-still-needs-syed-tufail-ahmed-ks1kf/",
    tags: ["UN Global Dialogue", "AI Governance", "Architecture"],
    latest: false,
  },
  {
    num: "",
    title: "As the Curtains Come Down on the First UN Global Dialogue on AI Governance: What Is Really at Stake?",
    subtitle: "",
    date: "",
    description:
      "A look at what is really at stake after the first UN Global Dialogue on AI Governance, held in Geneva on 6 and 7 July 2026.",
    url: "https://www.linkedin.com/pulse/curtains-come-down-first-un-global-dialogue-ai-governance-ahmed-8zelf/",
    tags: ["UN Global Dialogue", "AI Governance", "Geneva"],
    latest: false,
  },
  {
    num: "",
    title: "A Beginner’s Guide to Human in the Loop AI Systems",
    subtitle: "",
    date: "",
    description:
      "A plain introduction to human in the loop AI: the difference between AI that answers to humans and AI that does not.",
    url: "https://www.linkedin.com/pulse/beginners-guide-human-loop-ai-systems-syed-tufail-ahmed-et8tf/",
    tags: ["Human-in-the-Loop", "Beginner Guide", "AI Systems"],
    latest: false,
  },
  {
    num: "02",
    title: "The Dashboard Dilemma",
    subtitle: "When Visibility Replaces Accountability",
    date: "April 2026",
    reactions: 12,
    comments: 9,
    description:
      "Having a dashboard full of AI metrics doesn't mean anyone is accountable for what those metrics reveal. This edition examines how organisations mistake visibility for governance, and what real accountability actually requires.",
    url: "https://www.linkedin.com/pulse/dashboard-dilemma-syed-tufail-ahmed-rsuuf",
    tags: ["AI Governance", "Accountability", "Decision Systems"],
    latest: false,
  },
  {
    num: "01",
    title: "Why AI Risk Begins With Decisions, Not Data",
    subtitle: "",
    date: "February 2026",
    reactions: 32,
    comments: 12,
    description:
      "Most AI risk frameworks focus on data quality, model accuracy, and bias. But the real risk surfaces earlier, at the moment a decision is made about what the AI is authorised to decide. This edition reframes AI risk as a governance problem, not a data problem.",
    url: "https://www.linkedin.com/pulse/why-ai-risk-begins-decisions-data-syed-tufail-ahmed-jl1yf",
    tags: ["AI Risk", "Decision Governance", "Human-in-the-Loop"],
    latest: false,
  },
];

const papers = [
  {
    title: "Responsible AI in Healthcare: From Ethical Intent to Clinical-Grade Decision Governance",
    venue: "npj Digital Medicine · Nature Portfolio",
    status: "Under Review",
    statusType: "under_review",
    year: "2026",
    submissionId: "0efabad3-a3a5-40e0-840f-7e541b1c6e59",
    abstract:
      "Argues that responsible AI in healthcare must be reconceived as clinical-grade decision governance architecture, an operational system in which AI outputs are embedded within structured human-led clinical workflows, with explicit accountability assignment, explainability requirements, and immutable audit trails. Proposes a five-pillar governance model and introduces the governance-by-design principle, with specific reference to the Saudi Arabian regulatory context including PDPL, SDAIA ethics principles, and Vision 2030 digital health transformation goals.",
    keywords: ["Clinical AI Governance", "Human-in-the-Loop", "Healthcare AI", "Responsible AI", "PDPL", "Saudi Arabia"],
  },
  {
    title: "Governance by Design: Why AI Accountability Must Be Architected, Not Audited",
    venue: "AI & Society · Springer",
    status: "Under Review",
    statusType: "under_review",
    year: "2026",
    submissionId: "ef5c457b-94be-4428-b3b5-ca924e100015",
    abstract:
      "Argues that AI accountability cannot be achieved through post-hoc auditing alone. Governance must be embedded as an intrinsic architectural property of AI systems, built into workflows, decision loops, and accountability mechanisms before deployment, not layered on afterward. Introduces the governance-by-design principle as a foundational requirement for trustworthy AI in high-stakes environments.",
    keywords: ["AI Governance", "Accountability Architecture", "Governance by Design", "Responsible AI", "AI Policy"],
  },
  {
    title: "A Decision-Centric Human-in-the-Loop Governance Architecture for Operationalizing IEEE 7000-2021",
    venue: "IEEE · Independent Research",
    status: "Draft",
    statusType: "draft",
    year: "2026",
    abstract:
      "Proposes a decision-centric Human-in-the-Loop governance architecture that complements IEEE 7000-2021 by binding ethical accountability to explicit human decision authority at defined control points. Introduces the concepts of decision displacement and authority leakage, where responsibility remains formally human while practical control migrates to automated pipelines.",
    keywords: ["Human-in-the-Loop", "AI Governance", "IEEE 7000-2021", "Decision Authority", "Ethical System Design"],
  },
  {
    title: "Localizing Data Before Scaling Your Product: Strategic, Economic, and Technological Implications of Saudi Arabia's SADAIA Framework",
    venue: "Independent Research · Riyadh, Saudi Arabia",
    status: "Completed",
    statusType: "complete",
    year: "2025",
    abstract:
      "A comprehensive analysis of the strategic, economic, and technological implications of data localization in Saudi Arabia, situating SADAIA's approach within global trends. Incorporates policy analysis, comparative benchmarking with GDPR, India's DPDP Act, and UAE data laws, alongside sector-specific case studies in fintech, healthtech, and e-commerce.",
    keywords: ["SADAIA", "Data Localization", "PDPL", "Vision 2030", "AI Ethics", "Saudi Arabia"],
  },
  {
    title: "Digital Biomarkers and Artificial Intelligence: Toward Personalized Metabolic Therapeutics",
    venue: "IISc · AI in Digital Health & Medical Imaging, Cohort 7",
    status: "Completed",
    statusType: "complete",
    year: "2022",
    abstract:
      "Proposes an AI framework integrating multimodal digital biomarkers, including continuous glucose monitors, smartwatch metrics, body composition, food intake logs, and sleep quality, to model and optimise individual metabolic states. Applies deep learning, reinforcement learning, and explainable AI (XAI) to predict glycemic responses and generate adaptive recommendations for potential diabetes reversal.",
    keywords: ["Digital Biomarkers", "AI Healthcare", "Diabetes", "Reinforcement Learning", "Explainable AI"],
  },
];

const articles = [
  {
    title: "5 Ways Project Managers Can Lead in Saudi Arabia's Year of AI",
    date: "July 20, 2026",
    platform: "SOLGulf",
    description:
      "A practical guide for project managers leading AI delivery in the Kingdom: start with data readiness, close the gap between demo and deployment, scope initiatives around measurable outcomes, build the skills AI cannot replace, and stay accountable for what ships.",
    url: "https://www.solgulf.com/5-ways-project-managers-can-lead-in-saudi-arabias-year-of-ai/",
    tags: ["Project Management", "Year of AI", "Saudi Arabia"],
  },
  {
    title: "Human-in-the-Loop Is Not a Checkbox",
    date: "February 5, 2026",
    platform: "LinkedIn",
    description:
      "Treating human-in-the-loop as a compliance tick-box misses the point entirely. This article examines why genuine human oversight requires intentional system design, not a signature field at the end of an automated pipeline.",
    url: "https://www.linkedin.com/pulse/human-in-the-loop-checkbox-syed-tufail-ahmed-yqbpf",
    tags: ["Decision Risks", "Governance Blind Spots", "Human Oversight"],
  },
  {
    title: "Writing on AI Governance & Human-Centered AI",
    date: "2025 to Present",
    platform: "Medium",
    description:
      "Essays and analysis on AI governance, Human-in-the-Loop frameworks, responsible AI deployment, and the future of human authority in intelligent systems, published on Medium.",
    url: "https://medium.com/@syed_86821",
    tags: ["AI Governance", "Human-in-the-Loop", "Responsible AI"],
  },
];

const onSite = [
  {
    title: "AI Governance in Context: Why Cultural Accountability Models Matter for Global AI Frameworks",
    description:
      "A submission to the UN Global Dialogue on AI Governance. Why global frameworks built on process-based accountability fail in personal-accountability cultures, and the Three-Question Framework that fixes it.",
    date: "April 2026",
    to: "/writing/cultural-accountability-ai-governance",
    tags: ["UN Framework", "Cultural Accountability", "GCC", "AI Governance"],
    featured: true,
  },
  {
    title: "Human-in-the-Loop AI: Reclaiming Human Authority",
    description:
      "Why the future of AI depends not on automation alone, but on preserving human judgment, accountability, and institutional control at scale.",
    date: "2025",
    to: "/writing/human-in-the-loop-ai-governance",
    tags: ["Human-in-the-Loop", "AI Ethics", "Governance"],
    featured: false,
  },
];


const SITE = "https://www.syedtufailahmed.com";
const TITLE = "Writing and Research | Syed Tufail Ahmed, AI Governance";
const DESCRIPTION =
  "The Human in the Loop newsletter, research papers and essays on AI governance, human-in-the-loop systems and healthcare AI by Syed Tufail Ahmed.";

const statusLabel = { under_review: "Under review", draft: "Draft", complete: "Completed", published: "Published" };

const isoMonth = { "December 2026": "2026-12", "April 2026": "2026-04", "February 2026": "2026-02" };

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE}/writing#page`,
  "url": `${SITE}/writing`,
  "name": TITLE,
  "description": DESCRIPTION,
  "author": { "@id": `${SITE}/#person` },
  "mainEntity": {
    "@type": "ItemList",
    "itemListElement": editions.map((e, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "Article",
        "headline": e.title + (e.subtitle ? ": " + e.subtitle : ""),
        "url": e.url,
        "datePublished": isoMonth[e.date],
        "isPartOf": { "@type": "CreativeWorkSeries", "name": newsletter.name, "url": newsletter.url },
        "author": { "@id": `${SITE}/#person` },
      },
    })),
  },
};

function Tags({ tags }) {
  return (
    <div className="bn-tags">
      {tags.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}

export default function Writing() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE}/writing`} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Syed Tufail Ahmed" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE}/writing`} />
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
            <span className="bn-eyebrow bn-eyebrow--light">Writing and research</span>
            <h1 className="bn-about-h1">
              Ideas worth thinking about. <span>Questions worth publishing.</span>
            </h1>
            <p className="bn-about-lead">
              A monthly newsletter, research papers and essays on AI governance, decision accountability, and what it means to stay human in an age of intelligent systems.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="bn-actions">
              <a href={newsletter.url} target="_blank" rel="noopener noreferrer" className="bn-pill bn-pill--orange">Subscribe to the newsletter →</a>
              <a href="#papers" className="bn-pill bn-pill--white">Research papers ↓</a>
            </div>
            <p className="bn-hero-stat"><strong>{newsletter.subscribers}</strong> subscribers · {newsletter.frequency} · Free on LinkedIn</p>
          </div>
        </div>
        <div className="bn-portrait bn-s5" style={{ minHeight: 480 }}>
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

      <section className="bn-section" id="newsletter">
        <div className="bn-card bn-card--white">
          <span className="bn-eyebrow">Newsletter</span>
          <h2 className="bn-h2 bn-h2--sm">{newsletter.name}</h2>
          <p style={{ maxWidth: "70ch" }}>{newsletter.description}</p>
          <ul className="bn-rows" style={{ margin: "8px 0 0", padding: 0 }}>
            {editions.map((e) => (
              <li key={e.url} className="bn-row bn-edition">
                <div className="bn-job-when">
                  <strong>{e.num ? `Edition ${e.num}` : "Newsletter edition"}</strong>
                  {e.date && <span>{e.date}</span>}
                  {e.latest && <em className="bn-badge">Latest</em>}
                </div>
                <div className="bn-job-what">
                  <strong>
                    <a href={e.url} target="_blank" rel="noopener noreferrer">{e.title}</a>
                  </strong>
                  {e.subtitle && <span className="bn-job-org">{e.subtitle}</span>}
                  <p>{e.description}</p>
                  <Tags tags={e.tags} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bn-section" id="essays">
        <div className="bn-card bn-card--alt">
          <span className="bn-eyebrow">Essays and articles</span>
          <h2 className="bn-h2 bn-h2--sm">On this site and elsewhere.</h2>
          <ul className="bn-rows" style={{ margin: "8px 0 0", padding: 0 }}>
            {onSite.map((a) => (
              <li key={a.to} className="bn-row bn-edition">
                <div className="bn-job-when">
                  <strong>{a.date}</strong>
                  <span>On this site</span>
                </div>
                <div className="bn-job-what">
                  <strong><Link to={a.to}>{a.title}</Link></strong>
                  <p>{a.description}</p>
                  <Tags tags={a.tags} />
                </div>
              </li>
            ))}
            {articles.map((a) => (
              <li key={a.url} className="bn-row bn-edition">
                <div className="bn-job-when">
                  <strong>{a.date}</strong>
                  <span>{a.platform}</span>
                </div>
                <div className="bn-job-what">
                  <strong><a href={a.url} target="_blank" rel="noopener noreferrer">{a.title}</a></strong>
                  <p>{a.description}</p>
                  <Tags tags={a.tags} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bn-section" id="papers">
        <div className="bn-card bn-card--white">
          <span className="bn-eyebrow">Research</span>
          <h2 className="bn-h2 bn-h2--sm">Academic and independent papers.</h2>
          <p style={{ fontSize: 15, color: "#5b6b7c" }}>Each paper is labelled with its actual status.</p>
          <ul className="bn-rows" style={{ margin: "8px 0 0", padding: 0 }}>
            {papers.map((p) => (
              <li key={p.title} className="bn-row bn-edition">
                <div className="bn-job-when">
                  <strong>{p.year}</strong>
                  <em className={"bn-status bn-status--" + p.statusType}>{statusLabel[p.statusType]}</em>
                </div>
                <div className="bn-job-what">
                  <strong>{p.title}</strong>
                  <span className="bn-job-org">{p.venue}</span>
                  {p.submissionId && <span className="bn-mono">Submission ID: {p.submissionId}</span>}
                  <p>{p.abstract}</p>
                  <Tags tags={p.keywords} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bn-section">
        <div className="bn-card bn-card--navy" style={{ gap: 16 }}>
          <span className="bn-eyebrow bn-eyebrow--light">Stay in the loop</span>
          <h2 className="bn-h2 bn-h2--sm" style={{ color: "#f9f6ed" }}>A new edition every month. No noise.</h2>
          <p style={{ color: "#d3dbe4", maxWidth: "62ch" }}>
            Join {newsletter.subscribers} subscribers reading <em>Human in the Loop</em>, the newsletter on AI governance, decision accountability and staying human as intelligent systems scale.
          </p>
          <div className="bn-actions">
            <a href={newsletter.url} target="_blank" rel="noopener noreferrer" className="bn-pill bn-pill--orange">Subscribe on LinkedIn →</a>
          </div>
        </div>
      </section>
    </>
  );
}
