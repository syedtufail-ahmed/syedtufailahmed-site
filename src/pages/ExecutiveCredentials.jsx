import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import CredentialsSchema from "../components/CredentialsSchema";

const SITE = "https://www.syedtufailahmed.com";
const TITLE = "Credentials and Rankings | Syed Tufail Ahmed";
const DESCRIPTION =
  "#14 Thinkers360 Top 50 AI Governance 2026, Top 25 AI Governance, Top 10 AI Ethics, and #1 AI Safety and Tech Ethics in Saudi Arabia on Favikon.";

const stats = [
  { num: "Top 25", label: "AI Governance · Thinkers360" },
  { num: "Top 10", label: "AI Ethics · Thinkers360" },
  { num: "Top 10", label: "AI Safety · Thinkers360" },
  { num: "#8", label: "AI Governance and Policy, Saudi Arabia · Favikon" },
  { num: "#1", label: "AI Safety and Tech Ethics, Saudi Arabia · Favikon" },
  { num: "11,500+", label: "LinkedIn followers and connections" },
];

const rankings = [
  { rank: "#14", title: "Top 50 Global Thought Leaders and Influencers on AI Governance 2026", meta: "Annual leaderboard · 29 Nov 2026" },
  { rank: "Top 10", title: "AI Ethics", meta: "Awarded 26 Jan 2026 · Valid to 26 Jan 2027", href: "https://www.thinkers360.com/tl/badge/31895/7496" },
  { rank: "Top 25", title: "AI Governance", meta: "Awarded 26 Jan 2026 · Valid to 26 Jan 2027", href: "https://www.thinkers360.com/tl/badge/31895/7497" },
  { rank: "Top 10", title: "AI Safety", meta: "Awarded 30 Jun 2026 · Valid to 30 Jun 2027", href: "https://www.thinkers360.com/tl/badge/31895/8509" },
  { rank: "Top 100", title: "Agentic AI", meta: "Awarded 30 Jun 2026 · Valid to 30 Jun 2027", href: "https://www.thinkers360.com/tl/badge/31895/8508" },
];

const certs = [
  { title: "Certified Expert, AI Governance", meta: "Thinkers360 · Issued 25 Jun 2026 · Expires 25 Jun 2027" },
  { title: "Certified Expert, AI", meta: "Thinkers360 · Issued 21 Jun 2026 · Expires 21 Jun 2027" },
];

const favikon = [
  { rank: "#8", label: "AI Governance and Policy · Saudi Arabia" },
  { rank: "#1", label: "AI Safety and Tech Ethics · Saudi Arabia · confirmed 3 Dec 2026" },
  { rank: "#142", label: "AI Safety and Tech Ethics · Worldwide" },
  { rank: "#51", label: "AI Governance and Policy · Worldwide · June 2026" },
  { rank: "#2", label: "AI and ML Researchers · LinkedIn · Saudi Arabia · June 2026" },
  { rank: "85.1", label: "Favikon score · Top 200 creators · Saudi Arabia" },
];

const education = [
  { name: "Executive Education, Public Policy with AI", org: "Lee Kuan Yew School of Public Policy, NUS · 2026" },
  { name: "Postgraduate Certificate, AI and Digital Imaging", org: "Indian Institute of Science (IISc)" },
  { name: "Project Management Professional (PMP)", org: "Project Management Institute" },
  { name: "Honorary Project Management Leader (PML)", org: "Project Controls Institute (PCI AI) · Conferred 16 Dec 2026" },
  { name: "PMI Certified Member", org: "Project Management Institute" },
  { name: "PMI Essentials: Seven AI Project Patterns", org: "Project Management Institute" },
  { name: "Six Sigma Green Belt", org: "Quality Management" },
  { name: "ITIL Certified", org: "IT Service Management" },
];

const affiliations = [
  "Saudi Ministry of Culture",
  "SDAIA",
  "Diriyah Art Futures",
  "Thinkers360",
  "SPSA Member",
  "GCRAI Global Ambassador",
  "RAGN Global Ambassador",
  "Vision 2030 Programs",
];

export default function ExecutiveCredentials() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE}/executive-credentials`} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content="Syed Tufail Ahmed" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={`${SITE}/og/executive-credentials.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:url" content={`${SITE}/executive-credentials`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE}/og/executive-credentials.png`} />
      </Helmet>
      <CredentialsSchema />

      <section className="bn-hero" style={{ paddingBottom: 48 }}>
        <span className="bn-eyebrow">Executive credentials</span>
        <h1>
          Independent recognition. <span>Verified authority.</span>
        </h1>
        <p className="bn-hero-sub">
          Third-party recognition of leadership in AI governance, AI ethics and responsible digital transformation, awarded by the bodies named below.
        </p>
        <div className="bn-hero-cta">
          <a href="/Tufail_Ahmed_Executive_Dossier.pdf" className="bn-pill bn-pill--orange">Download the executive dossier</a>
          <Link to="/speaking" className="bn-pill bn-pill--outline">Invite me to speak</Link>
        </div>
      </section>

      <section className="bn-grid">
        <div className="bn-card bn-card--navy bn-s5" style={{ justifyContent: "space-between", gap: 30 }}>
          <span className="bn-eyebrow bn-eyebrow--light">Latest ranking · 29 Nov 2026</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <p className="bn-rank">#14<span>.</span></p>
            <p style={{ fontFamily: "var(--bn-head)", fontWeight: 600, fontSize: 24, lineHeight: 1.2 }}>
              Top 50 Global Thought Leaders and Influencers on AI Governance 2026
            </p>
            <p style={{ fontSize: 14, color: "#b8c5d3" }}>Thinkers360 annual leaderboard</p>
          </div>
        </div>

        <div className="bn-stats bn-s7">
          {stats.map((s) => (
            <div key={s.label} className="bn-stat">
              <strong>{s.num}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="bn-card bn-card--white bn-s8">
          <span className="bn-eyebrow">Thinkers360</span>
          <h2 className="bn-h2">Global thought leadership rankings</h2>
          <p style={{ fontSize: 15 }}>
            Thinkers360 ranks thought leaders on content quality, reach and domain authority, not follower count or paid promotion.
          </p>
          <ul className="bn-rows" style={{ margin: "6px 0 0", padding: 0 }}>
            {rankings.map((r) => {
              const body = (
                <>
                  <span className="r">{r.rank}</span>
                  <span className="b">
                    <strong>{r.title}</strong>
                    <span>{r.meta}</span>
                  </span>
                </>
              );
              return (
                <li key={r.title} className="bn-row" style={{ listStyle: "none" }}>
                  {r.href ? (
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="bn-rankrow">{body}</a>
                  ) : (
                    <div className="bn-rankrow">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="bn-card bn-card--alt bn-badgecard bn-s4">
          <img
            src="/img/thinkers360-top25-ai-governance.webp"
            alt="Thinkers360 Top 25 Thought Leader in AI Governance badge"
            width="417"
            height="479"
            loading="lazy"
            decoding="async"
          />
          <span>Thinkers360 Top 25 Thought Leader in AI Governance</span>
        </div>

        <div className="bn-card bn-card--navy bn-s6">
          <span className="bn-eyebrow bn-eyebrow--light">Certification</span>
          <h2 className="bn-h2 bn-h2--sm" style={{ color: "#f9f6ed" }}>Certified Expert</h2>
          <p style={{ fontSize: 15, color: "#d5dde6" }}>
            Awarded after an audit of professional experience, academic credentials, published work and peer-recognised awards.
          </p>
          <ul className="bn-rows" style={{ margin: "6px 0 0", padding: 0 }}>
            {certs.map((c) => (
              <li key={c.title} className="bn-row bn-cert" style={{ listStyle: "none" }}>
                <strong>{c.title}</strong>
                <span>{c.meta}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bn-card bn-card--white bn-s6">
          <span className="bn-eyebrow">Favikon · 2026</span>
          <h2 className="bn-h2 bn-h2--sm">Creator influence rankings</h2>
          <p style={{ fontSize: 15 }}>Ranked on content quality, engagement, domain authority and network impact.</p>
          <ul className="bn-rows" style={{ margin: "6px 0 0", padding: 0 }}>
            {favikon.map((f) => (
              <li key={f.label} className="bn-row bn-fav" style={{ listStyle: "none" }}>
                <strong>{f.rank}</strong>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bn-card bn-card--alt bn-also bn-s12" style={{ display: "grid" }}>
          <div>
            <span className="bn-eyebrow">Book</span>
            <strong>25 Best Agentic AI Books</strong>
            <p>
              <Link to="/book" style={{ textDecoration: "underline" }}>Human in the Loop</Link>, recognised by Thinkers360 Experts, 2026.
            </p>
          </div>
          <div>
            <span className="bn-eyebrow">Speaking</span>
            <strong>Keynote and award, ICQAMM 2026</strong>
            <p>Nellore, India, August 2026.</p>
          </div>
          <div>
            <span className="bn-eyebrow">Research</span>
            <strong>Two papers under review</strong>
            <p>npj Digital Medicine (Nature Portfolio) and AI &amp; Society (Springer), 2026.</p>
          </div>
        </div>

        <div className="bn-card bn-card--white bn-s12 bn-pmlcard">
          <img
            src="/img/pci-honorary-pml-certificate.webp"
            alt="Project Controls Institute certificate: Honorary Project Management Leader (PML) conferred to Syed Tufail Ahmed, 16 December 2026"
            width="1406"
            height="724"
            loading="lazy"
            decoding="async"
          />
          <div>
            <span className="bn-eyebrow">Honorary designation · December 2026</span>
            <h2 className="bn-h2 bn-h2--sm">Honorary Project Management Leader (PML)</h2>
            <p style={{ fontSize: 15 }}>
              Conferred by the board of the Project Controls Institute (PCI AI). Award No. PCI-HON-2026-8323.
            </p>
            <a href="https://pciai.org/verify" target="_blank" rel="noopener noreferrer" className="bn-pill bn-pill--outline">
              Verify at pciai.org →
            </a>
          </div>
        </div>

        <div className="bn-card bn-card--white bn-s7">
          <span className="bn-eyebrow">Education and certification</span>
          <ul className="bn-rows" style={{ margin: 0, padding: 0 }}>
            {education.map((e) => (
              <li key={e.name} className="bn-row bn-edu" style={{ listStyle: "none" }}>
                <strong>{e.name}</strong>
                <span>{e.org}</span>
              </li>
            ))}
          </ul>
          <div className="bn-spsa">
            <img
              src="/img/pmp-badge.webp"
              alt="Project Management Professional (PMP) certification badge, Project Management Institute"
              width="160"
              height="160"
              loading="lazy"
              decoding="async"
            />
            <span>Project Management Professional (PMP), Project Management Institute</span>
          </div>
          <div className="bn-spsa">
            <img
              src="/img/wes-verified-badge.webp"
              alt="World Education Services (WES) Verified International Academic Qualifications badge"
              width="360"
              height="360"
              loading="lazy"
              decoding="async"
            />
            <span>Verified International Academic Qualifications, World Education Services (WES)</span>
          </div>
          <div className="bn-spsa">
            <img
              src="/img/securiti-ai-governance-program-badge.webp"
              alt="Securiti AI Security and Governance badge: AI Governance Program and Management"
              width="208"
              height="234"
              loading="lazy"
              decoding="async"
            />
            <span>AI Governance Program and Management, Securiti AI Security and Governance, 2026</span>
          </div>
        </div>

        <div className="bn-card bn-card--alt bn-s5">
          <span className="bn-eyebrow bn-eyebrow--grey">Affiliations</span>
          <div className="bn-chips">
            {affiliations.map((a) => (
              <span key={a}>{a}</span>
            ))}
          </div>
          <div className="bn-spsa">
            <img
              src="/img/spsa-member-badge.webp"
              alt="Member badge of the Sustainability Professionals of Saudi Arabia (SPSA)"
              width="480"
              height="480"
              loading="lazy"
              decoding="async"
            />
            <span>Member, Sustainability Professionals of Saudi Arabia (SPSA)</span>
          </div>
          <p style={{ fontSize: 14, color: "#5b6b7c", marginTop: 8 }}>
            Independent recognitions, not influencer rankings or paid promotions.
          </p>
        </div>
      </section>
    </>
  );
}
