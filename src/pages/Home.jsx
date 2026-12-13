import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import PersonSchema from "../components/PersonSchema";
import BookSchema from "../components/BookSchema";
import UpcomingBookSchema from "../components/UpcomingBookSchema";
import FAQSchema from "../components/FAQSchema";
import WebSiteSchema from "../components/WebSiteSchema";
import { faqs } from "../data/faqs";
import Flag from "../components/bento/Flag.jsx";

const SITE = "https://www.syedtufailahmed.com";
const TITLE = "Syed Tufail Ahmed | AI Governance Strategist, Riyadh";
const DESCRIPTION =
  "AI governance strategist and author of Human in the Loop. Frameworks, keynotes and research on Governance by Design and responsible AI in Saudi Arabia.";

const AMAZON_SA = "https://www.amazon.sa/-/en/Human-Loop-Reclaiming-Authority-Intelligent/dp/B0GGCJFTBQ";
const AMAZON = "https://www.amazon.com/Human-Loop-Reclaiming-Authority-Intelligent/dp/B0GGCJFTBQ";
const BETA = "mailto:syed@syedtufailahmed.com?subject=Beta%20Reader%20Programme&body=Hello%20Syed%2C%20I%27d%20like%20to%20join%20the%20Beta%20Reader%20Programme%20for%20Leading%20Your%20First%20AI%20Project.";

const recognition = [
  { num: "#14", label: "Top 50 Global Thought Leaders on AI Governance 2026", src: "Thinkers360 · 29 Nov 2026" },
  { num: "Top 10", label: "AI Ethics", src: "Thinkers360 · Jan 2026" },
  { num: "#1", label: "AI Safety and Tech Ethics, Saudi Arabia", src: "Favikon · Dec 2026" },
  { num: "Top 25", label: "AI Governance", src: "Thinkers360 · Jan 2026" },
];

const employers = [
  "Echidna",
  "IQVIA",
  "ITC Infotech",
  "Manipal eCommerce (MeCOM)",
  "Ministry of Culture, Saudi Arabia",
  "Mindtree (now LTM)",
  "Mphasis",
  "Ninestars Global",
  "Rozgarkart",
  "Saudi National Bank (formerly NCB)",
  "SOL Gulf",
];

const career = [
  { org: "Ministry of Culture, KSA", role: "Senior Program Manager, embedded through SOL Gulf, where he also heads the PMCoE" },
  { org: "Rozgarkart", role: "Co-Founder and CTO" },
  { org: "IQVIA", role: "Product Release Manager" },
  { org: "ITC Infotech", role: "IT Project Manager" },
  { org: "National Commercial Bank", role: "Project Manager" },
];

const keynotes = [
  { title: "Human in the Loop", meta: "Flagship · 45 to 60 min" },
  { title: "AI Governance as Competitive Advantage", meta: "30 to 45 min" },
  { title: "Vision 2030 and Sovereign AI", meta: "30 to 45 min" },
  { title: "The Ethics of Healthcare AI", meta: "30 to 45 min" },
];

const writing = [
  { type: "Newsletter", title: "Human in the Loop", meta: "Monthly", href: "https://www.linkedin.com/newsletters/human-in-the-loop-7425167651922165761/" },
  { type: "Latest edition", title: "Why vendor-driven AI adoption creates accountability gaps in Saudi Arabia's public sector", meta: "Read the latest issue →", cta: true, href: "https://www.linkedin.com/pulse/why-vendor-driven-ai-adoption-creates-accountability-gaps-ahmed-hjjue/" },
  { type: "Newsletter", title: "From AI Adoption to Accountability", meta: "Human in the Loop", href: "https://www.linkedin.com/pulse/from-ai-adoption-accountability-saudi-arabias-next-governance-ahmed-jjire/" },
  { type: "Newsletter", title: "When AI Can Act, Governance and Security Must Act Together", meta: "Human in the Loop", href: "https://www.linkedin.com/pulse/when-ai-can-act-governance-security-must-together-syed-tufail-ahmed-xxlmf/" },
  { type: "SOLGulf", title: "5 Ways Project Managers Can Lead in Saudi Arabia's Year of AI", meta: "SOLGulf blog · Jul 2026", href: "https://www.solgulf.com/5-ways-project-managers-can-lead-in-saudi-arabias-year-of-ai/" },
  { type: "Under review", title: "Responsible AI in Healthcare", meta: "npj Digital Medicine · 2026", to: "/writing" },
  { type: "Article", title: "Human-in-the-Loop Is Not a Checkbox", meta: "LinkedIn · Feb 2026", href: "https://www.linkedin.com/pulse/human-in-the-loop-checkbox-syed-tufail-ahmed-yqbpf" },
];

function WritingRow({ w }) {
  const inner = (
    <>
      <span className="t">{w.type}</span>
      <span className="n">{w.title}</span>
      <span className={"m" + (w.cta ? " cta" : "")}>{w.meta}</span>
    </>
  );
  return (
    <li className="bn-row" style={{ listStyle: "none" }}>
      {w.to ? (
        <Link to={w.to} className="bn-wrow">{inner}</Link>
      ) : (
        <a href={w.href} target="_blank" rel="noopener noreferrer" className="bn-wrow">{inner}</a>
      )}
    </li>
  );
}

export default function Home() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE}/`} />
        <link rel="icon" href="/favicon.ico" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Syed Tufail Ahmed" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={`${SITE}/og/home.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Syed Tufail Ahmed, AI governance strategist, author and keynote speaker" />
        <meta property="og:url" content={`${SITE}/`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE}/og/home.png`} />
      </Helmet>
      <PersonSchema />
      <BookSchema />
      <UpcomingBookSchema />
      <WebSiteSchema />
      <FAQSchema />

      {/* HERO */}
      <section className="bn-hero">
        <span className="bn-eyebrow">Staying human in an age of intelligent machines</span>
        <h1>
          AI governance that keeps <span>humans in charge.</span>
        </h1>
        <p className="bn-hero-sub">
          Syed Tufail Ahmed is an AI governance strategist in Riyadh and the author of <em>Human in the Loop: Reclaiming Human Authority in an Age of Intelligent Systems</em>.
        </p>
        <div className="bn-hero-cta">
          <Link to="/speaking" className="bn-pill bn-pill--orange">Invite me to speak</Link>
          <Link to="/book" className="bn-pill bn-pill--outline">Explore my books</Link>
        </div>
      </section>

      <section className="bn-bento">
        <div className="bn-card bn-card--navy bn-intro">
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="bn-eyebrow bn-eyebrow--light">About the strategist</span>
            <h2>Governance first.<br /><span>Humans always.</span></h2>
            <p>
              Head of the Project Management Centre of Excellence at the Ministry of Culture, Global Ambassador for the Global Council for Responsible AI, and author of <em>Human in the Loop</em>.
            </p>
            <div className="bn-actions" style={{ marginTop: 6 }}>
              <Link to="/about" className="bn-pill bn-pill--orange">More about me →</Link>
              <Link to="/speaking" className="bn-pill bn-pill--white">See keynotes →</Link>
            </div>
          </div>
          <div className="bn-bookmini">
            <div className="bn-bookmini-row">
              <img src="/img/leading-your-first-ai-project-cover.webp" alt="Cover of Leading Your First AI Project" width="84" height="126" loading="lazy" decoding="async" />
              <div>
                <span className="bn-eyebrow bn-eyebrow--light" style={{ fontSize: 11 }}>Upcoming book · 2026</span>
                <span className="bn-bookmini-title">Leading Your First AI Project</span>
                <span className="bn-bookmini-sub">12 decisions from pilot to production</span>
              </div>
            </div>
            <a href={BETA} className="bn-pill bn-pill--white" style={{ alignSelf: "flex-start", fontSize: 13.5, padding: "11px 20px" }}>
              Join the Beta Reader Programme →
            </a>
          </div>
        </div>
        <div className="bn-portrait">
          <img
            src="/img/syed-portrait-skyline.webp"
            alt="Portrait of Syed Tufail Ahmed, AI governance strategist and author, in a navy suit with a city skyline behind him"
            width="1000"
            height="1097"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          />
          <div className="bn-portrait-cap"><span>Syed Tufail Ahmed · Riyadh</span></div>
        </div>
      </section>

      {/* PROOF */}
      <section className="bn-proof" aria-label="Independent recognition">
        <span className="bn-eyebrow bn-eyebrow--grey">Independently recognised</span>
        <div className="bn-proof-grid">
          {recognition.map((r) => (
            <Link key={r.label} to="/executive-credentials" className="bn-proof-item">
              <span className="bn-proof-num">{r.num}</span>
              <span>
                <span className="bn-proof-label">{r.label}</span>
                <span className="bn-proof-src">{r.src}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* WHERE I'VE WORKED */}
      <section className="bn-worked" aria-label="Where I have worked">
        <div className="bn-worked-head">
          <span className="bn-eyebrow bn-eyebrow--grey">Where I&apos;ve worked</span>
          <span className="bn-worked-sub bn-countries">
            <span><Flag code="SA" />Saudi Arabia</span>
            <span><Flag code="IN" />India</span>
            <span><Flag code="US" />United States</span>
          </span>
        </div>
        <ul className="bn-worked-list">
          {employers.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </section>

      {/* ABOUT + SPEAKING + BOOKS + WRITING */}
      <section className="bn-section bn-grid" id="about">
        <div className="bn-card bn-card--white bn-s7">
          <span className="bn-eyebrow">About</span>
          <h2 className="bn-h2">About Syed Tufail Ahmed</h2>
          <p className="bn-lead">
            Syed Tufail Ahmed is an AI governance strategist, author and Senior Program Manager based in Riyadh, Saudi Arabia. He heads the Project Management Centre of Excellence at the Ministry of Culture, embedded through SOL Gulf.
          </p>
          <p>
            More than twenty years of building enterprise systems left him with one question that now organizes his work: how do we keep humans genuinely in control as systems grow more capable? He is Global Ambassador for the Global Council for Responsible AI and the Responsible AI Governance Network, representing Saudi Arabia.
          </p>
          <p className="bn-quote">AI should scale human judgment, not substitute it.</p>
        </div>

        <div className="bn-card bn-card--alt bn-s5" style={{ gap: 6 }}>
          <span className="bn-eyebrow bn-eyebrow--grey" style={{ marginBottom: 10 }}>Career</span>
          <ul className="bn-rows" style={{ margin: 0, padding: 0 }}>
            {career.map((c) => (
              <li key={c.org} className="bn-row bn-career" style={{ listStyle: "none" }}>
                <strong>{c.org}</strong>
                <span>{c.role}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bn-card bn-card--navy bn-s8" id="speaking">
          <span className="bn-eyebrow bn-eyebrow--light">Speaking</span>
          <h2 className="bn-h2" style={{ color: "#f9f6ed" }}>
            Keynotes that make leaders <span className="bn-grey">think differently.</span>
          </h2>
          <ul className="bn-rows" style={{ margin: "6px 0 0", padding: 0 }}>
            {keynotes.map((k) => (
              <li key={k.title} className="bn-row bn-keynote" style={{ listStyle: "none" }}>
                <strong>{k.title}</strong>
                <span>{k.meta}</span>
              </li>
            ))}
          </ul>
          <div className="bn-actions" style={{ marginTop: 8 }}>
            <Link to="/speaking" className="bn-pill bn-pill--orange">Invite me to speak →</Link>
            <a href="/Tufail_Ahmed_Executive_Dossier.pdf" className="bn-pill bn-pill--white">Executive dossier →</a>
          </div>
        </div>

        <div className="bn-photo-card bn-s4">
          <img
            src="/img/syed-responsible-ai-keynote.webp"
            alt="Syed Tufail Ahmed speaking at a Responsible AI Leadership event"
            width="608"
            height="913"
            loading="lazy"
            decoding="async"
          />
          <div>
            <span className="bn-eyebrow">Most recent</span>
            <h3>Keynote speaker and award recipient, ICQAMM 2026</h3>
            <p>International Conference on Quantum, AI and Multidisciplinary Management, Nellore, India, August 2026.</p>
          </div>
        </div>

        <div className="bn-card bn-card--white bn-excerpt bn-s12">
          <div>
            <span className="bn-eyebrow">From the field guide · Chapter 10</span>
            <h2>Would you approve an AI pilot that saved 8% against a 10% target?</h2>
          </div>
          <div>
            <p style={{ fontSize: 16, color: "var(--bn-navy)" }}>
              The signed criterion required at least 10% less active handling time. The tested workflow finished in 230 minutes against a 250-minute baseline, a five-minute gap, and the sponsor asks whether that is close enough.
            </p>
            <p className="bn-quote">We can call it close. We can&apos;t call it passed.</p>
            <span style={{ fontSize: 13, color: "#5b6b7c" }}>
              A fictional case from the book, and the kind of decision my keynotes put to the room.
            </span>
          </div>
        </div>

        <div className="bn-card bn-card--white bn-books bn-s12" id="books">
          <div className="bn-book">
            <img src="/book.png" alt="Cover of Human in the Loop by Syed Tufail Ahmed" width="140" height="210" loading="lazy" decoding="async" />
            <div>
              <span className="bn-eyebrow">Published · January 2026</span>
              <h3>Human in the Loop</h3>
              <span className="bn-sub">Reclaiming Human Authority in an Age of Intelligent Systems</span>
              <p>Listed among the 25 Best Agentic AI Books by Thinkers360 Experts.</p>
              <div className="bn-actions">
                <a href={AMAZON} target="_blank" rel="noopener noreferrer" className="bn-pill bn-pill--orange">Buy now on Amazon.com →</a>
                <a href={AMAZON_SA} target="_blank" rel="noopener noreferrer" className="bn-pill bn-pill--orange">Buy now on Amazon.sa →</a>
                <Link to="/writing/human-in-the-loop-ai-governance" className="bn-pill bn-pill--outline">Read now →</Link>
              </div>
            </div>
          </div>
          <div className="bn-book">
            <img src="/img/leading-your-first-ai-project-cover.webp" alt="Cover of Leading Your First AI Project by Syed Tufail Ahmed" width="140" height="210" loading="lazy" decoding="async" />
            <div>
              <span className="bn-eyebrow">Upcoming · First edition 2026</span>
              <h3>Leading Your First AI Project</h3>
              <span className="bn-sub">A Field Guide to 12 Decisions from Pilot to Production</span>
              <p>Twelve decisions in four parts: understand the assignment, plan the project, build and test, launch and hand over.</p>
              <a href={BETA} className="bn-pill bn-pill--navy">Join the Beta Reader Programme →</a>
            </div>
          </div>
        </div>

        <div className="bn-card bn-card--alt bn-writing bn-s12" id="writing">
          <div>
            <span className="bn-eyebrow">Writing</span>
            <h2 className="bn-h2 bn-h2--sm">Research and essays.</h2>
            <p style={{ fontSize: 15 }}>Two papers are under review at Nature Portfolio and Springer. Each is labelled with its actual status.</p>
            <div className="bn-subs">
              <strong>2,270<span>.</span></strong>
              <span style={{ fontSize: 14 }}>readers subscribe to the Human in the Loop newsletter, published monthly.</span>
              <a href="https://www.linkedin.com/newsletters/human-in-the-loop-7425167651922165761/" target="_blank" rel="noopener noreferrer" className="bn-pill bn-pill--orange">Subscribe →</a>
            </div>
          </div>
          <div>
            <ul className="bn-rows" style={{ margin: 0, padding: 0 }}>
              {writing.map((w) => (
                <WritingRow key={w.title} w={w} />
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* GUIDES */}
      <section className="bn-section" aria-labelledby="guides-title">
        <div className="bn-card bn-card--white bn-topic">
          <span className="bn-eyebrow">Guides</span>
          <h2 className="bn-h2 bn-h2--sm" id="guides-title">AI governance in Saudi Arabia, explained.</h2>
          <ul className="bn-topic-links">
            <li><Link to="/responsible-ai-saudi-arabia">Responsible AI in Saudi Arabia: what it means and what to put in place</Link></li>
            <li><Link to="/ai-policy-saudi-arabia">AI policy in Saudi Arabia: where it stands and where it is heading</Link></li>
            <li><Link to="/ai-governance-and-ethics">AI governance and ethics: from principles to architecture</Link></li>
            <li><Link to="/governance-by-design">Governance by Design: accountability that is architected, not audited</Link></li>
            <li><Link to="/human-in-the-loop-ai">Human-in-the-loop AI: authority, not just presence</Link></li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bn-faq" id="faq" aria-labelledby="faq-title">
        <div className="bn-faq-intro">
          <span className="bn-eyebrow">Quick answers</span>
          <h2 className="bn-h2" id="faq-title">Questions people ask.</h2>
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
