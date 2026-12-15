import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const SITE = "https://www.syedtufailahmed.com";
const TITLE = "Media Kit | Syed Tufail Ahmed, AI Governance Strategist";
const DESCRIPTION =
  "Official bios, headshots, speaking topics, rankings and book details for Syed Tufail Ahmed, AI governance strategist, author of Human in the Loop, based in Riyadh.";

const shortBio =
  "Syed Tufail Ahmed is an AI governance strategist, author and senior programme manager based in Riyadh. He heads the Project Management Centre of Excellence at the Saudi Ministry of Culture and is Global Ambassador for Saudi Arabia for the Global Council for Responsible AI (GCRAI) and the Responsible AI Governance Network (RAGN). He is the author of Human in the Loop: Reclaiming Human Authority in an Age of Intelligent Systems.";

const fullBio = [
  "Syed Tufail Ahmed is an AI governance strategist, author and senior programme manager based in Riyadh, Saudi Arabia. He heads the Project Management Centre of Excellence at the Saudi Ministry of Culture, where he delivers AI and digital programmes inside government.",
  "He is Global Ambassador for Saudi Arabia for the Global Council for Responsible AI (GCRAI) and the Responsible AI Governance Network (RAGN). His work centres on Governance by Design, an approach that builds human oversight, decision rights and accountability into AI systems before they are deployed.",
  "He is the author of Human in the Loop: Reclaiming Human Authority in an Age of Intelligent Systems (Notion Press, January 2026), and publishes literary fiction under the pen name A. Mirza. He completed the Public Policy with AI executive education programme at the NUS Lee Kuan Yew School of Public Policy.",
  "With more than 20 years of enterprise experience across digital banking, healthcare analytics and technology, he speaks to boards, government leaders and conferences on AI governance, sovereign AI and the ethics of AI in healthcare.",
];

const facts = [
  ["Name", "Syed Tufail Ahmed (Arabic: سيد طفيل أحمد)"],
  ["Based in", "Riyadh, Saudi Arabia"],
  ["Roles", "Head of the Project Management Centre of Excellence, Saudi Ministry of Culture; Global Ambassador for Saudi Arabia, GCRAI and RAGN"],
  ["Book", "Human in the Loop (Notion Press, January 2026), ISBN 979-8902692775"],
  ["Experience", "20+ years across digital banking, healthcare analytics and technology"],
  ["Languages", "English, Arabic site available"],
  ["Contact", "syed@syedtufailahmed.com"],
  ["ORCID", "0009-0009-3435-4361"],
];

const topics = [
  ["Human in the Loop", "Flagship keynote, 45 to 60 min"],
  ["AI Governance as Competitive Advantage", "30 to 45 min"],
  ["Vision 2030 and Sovereign AI", "30 to 45 min"],
  ["The Ethics of Healthcare AI", "30 to 45 min"],
];

const rankings = [
  "Thinkers360 #14, Top 50 AI Governance Thought Leaders 2026",
  "Thinkers360 Top 25 AI Governance, Top 10 AI Ethics, Top 10 AI Safety, Top 100 Agentic AI",
  "Favikon #1 AI Safety and Tech Ethics in Saudi Arabia",
  "Favikon #8 AI Governance and Policy in Saudi Arabia",
];

const engagements = [
  ["Aug 2026", "ICQAMM"],
  ["Jul 2026", "UN Global Dialogue on AI Governance"],
  ["2021", "Expo 2020 Dubai"],
];

const photos = [
  { src: "/img/syed-headshot.webp", label: "Headshot", alt: "Headshot of Syed Tufail Ahmed", w: "1024 x 944" },
  { src: "/img/syed-portrait-dark.webp", label: "Portrait, dark", alt: "Dark portrait of Syed Tufail Ahmed", w: "900 x 1125" },
  { src: "/img/syed-portrait-skyline.webp", label: "Portrait, skyline", alt: "Portrait of Syed Tufail Ahmed with the Riyadh skyline", w: "1000 x 1097" },
  { src: "/img/syed-portrait-skyline-bw.webp", label: "Portrait, black and white", alt: "Black and white portrait of Syed Tufail Ahmed", w: "800 x 878" },
  { src: "/img/syed-responsible-ai-keynote.webp", label: "On stage", alt: "Syed Tufail Ahmed speaking on stage", w: "608 x 913" },
  { src: "/img/human-in-the-loop-cover.webp", label: "Book cover", alt: "Cover of Human in the Loop", w: "book cover" },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE}/media-kit#page`,
      "url": `${SITE}/media-kit`,
      "name": TITLE,
      "description": DESCRIPTION,
      "inLanguage": "en",
      "isPartOf": { "@id": `${SITE}/#website` },
      "mainEntity": { "@id": `${SITE}/#person` },
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE}/` },
        { "@type": "ListItem", "position": 2, "name": "Media kit", "item": `${SITE}/media-kit` },
      ],
    },
  ],
};

function CopyButton({ text, label }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
      if (window.gtag) window.gtag("event", "media_kit_copy", { item: label });
    } catch (e) {
      /* clipboard unavailable: user can still select the text */
    }
  }
  return (
    <button type="button" className="bn-copybtn bn-noprint" onClick={copy}>
      {done ? "Copied" : `Copy ${label}`}
    </button>
  );
}

export default function MediaKit() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE}/media-kit`} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Syed Tufail Ahmed" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE}/media-kit`} />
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
            <span className="bn-eyebrow bn-eyebrow--light">Media kit</span>
            <h1 className="bn-about-h1">
              Everything an organiser needs, <span>in one place.</span>
            </h1>
            <p className="bn-about-lead">
              Approved bios, photos, topics and facts for programmes, press and introductions. Copy what you need, or print the page as a PDF.
            </p>
          </div>
          <div className="bn-actions bn-noprint">
            <button type="button" className="bn-pill bn-pill--orange" style={{ cursor: "pointer", border: 0 }} onClick={() => window.print()}>
              Print or save as PDF
            </button>
            <Link to="/work-with-me" className="bn-pill bn-pill--white">Work with me</Link>
          </div>
        </div>
        <div className="bn-portrait bn-s5" style={{ minHeight: 440 }}>
          <img src="/img/syed-portrait-skyline.webp" alt="Syed Tufail Ahmed with the Riyadh skyline" width="1000" height="1097" loading="eager" decoding="async" style={{ objectPosition: "50% 20%" }} />
        </div>
      </section>

      <section className="bn-section bn-grid">
        <div className="bn-card bn-card--white bn-s5" style={{ gap: 14 }}>
          <span className="bn-eyebrow">Short bio</span>
          <p id="short-bio">{shortBio}</p>
          <CopyButton text={shortBio} label="short bio" />
        </div>
        <div className="bn-card bn-card--white bn-s7" style={{ gap: 14 }}>
          <span className="bn-eyebrow">Full bio</span>
          {fullBio.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <CopyButton text={fullBio.join("\n\n")} label="full bio" />
        </div>
      </section>

      <section className="bn-section bn-grid">
        <div className="bn-card bn-card--alt bn-s7">
          <span className="bn-eyebrow">Quick facts</span>
          <dl className="bn-kit-facts">
            {facts.map(([k, v]) => (
              <div key={k} style={{ display: "contents" }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="bn-card bn-card--white bn-s5">
          <span className="bn-eyebrow">Speaking topics</span>
          <div>
            {topics.map(([t, d]) => (
              <div key={t} className="bn-row" style={{ padding: "12px 0" }}>
                <strong>{t}</strong>
                <div style={{ fontSize: 13, color: "#5b6b7c" }}>{d}</div>
              </div>
            ))}
          </div>
          <Link to="/speaking" className="bn-pill bn-pill--outline bn-noprint" style={{ alignSelf: "flex-start" }}>Full descriptions →</Link>
        </div>
      </section>

      <section className="bn-section bn-grid">
        <div className="bn-card bn-card--white bn-s7">
          <span className="bn-eyebrow">Rankings</span>
          <ul style={{ margin: "10px 0 0", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
            {rankings.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="bn-card bn-card--white bn-s5">
          <span className="bn-eyebrow">Selected engagements</span>
          <div>
            {engagements.map(([d, n]) => (
              <div key={n} className="bn-row">
                <div className="bn-wrow">
                  <span className="t">{d}</span>
                  <span className="n" style={{ fontSize: 17 }}>{n}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bn-section">
        <div className="bn-card bn-card--alt">
          <span className="bn-eyebrow">Photos</span>
          <h2 className="bn-h2 bn-h2--sm">Free to use with credit to Syed Tufail Ahmed.</h2>
          <div className="bn-kit-photos">
            {photos.map((p) => (
              <figure key={p.src} className="bn-kit-photo" style={{ margin: 0 }}>
                <img src={p.src} alt={p.alt} loading="eager" decoding="async" />
                <figcaption>
                  {p.label} <span style={{ color: "#5b6b7c" }}>({p.w})</span>
                  <br />
                  <a className="bn-noprint" href={p.src} download>Download</a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bn-section">
        <div className="bn-card bn-card--navy">
          <span className="bn-eyebrow bn-eyebrow--light">Need something else?</span>
          <p className="bn-about-lead">For interviews, a custom bio length, or a higher resolution image, write to syed@syedtufailahmed.com.</p>
          <div className="bn-actions bn-noprint">
            <a href="mailto:syed@syedtufailahmed.com?subject=Media%20request" className="bn-pill bn-pill--orange">Email a media request</a>
            <a href="/Tufail_Ahmed_Executive_Dossier.pdf" className="bn-pill bn-pill--white">Executive dossier →</a>
          </div>
        </div>
      </section>
    </>
  );
}
