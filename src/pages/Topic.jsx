import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { topics } from "../data/topics";

const SITE = "https://www.syedtufailahmed.com";

export default function Topic({ slug }) {
  const t = topics[slug];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${SITE}${t.path}#article`,
        "headline": t.h1,
        "description": t.description,
        "url": `${SITE}${t.path}`,
        "inLanguage": "en",
        "dateModified": "2026-12-02",
        "datePublished": "2026-12-02",
        "author": { "@id": `${SITE}/#person` },
        "publisher": { "@id": `${SITE}/#person` },
        "mainEntityOfPage": `${SITE}${t.path}`,
        "about": ["AI governance", "Responsible AI", "AI policy", "Saudi Arabia"],
        "image": `${SITE}/og/home.png`,
      },
      {
        "@type": "FAQPage",
        "mainEntity": t.faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE}/` },
          { "@type": "ListItem", "position": 2, "name": t.eyebrow, "item": `${SITE}${t.path}` },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{t.title}</title>
        <meta name="description" content={t.description} />
        <link rel="canonical" href={`${SITE}${t.path}`} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Syed Tufail Ahmed" />
        <meta property="og:title" content={t.title} />
        <meta property="og:description" content={t.description} />
        <meta property="og:url" content={`${SITE}${t.path}`} />
        <meta property="og:image" content={`${SITE}/og/home.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t.title} />
        <meta name="twitter:description" content={t.description} />
        <meta name="twitter:image" content={`${SITE}/og/home.png`} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <section className="bn-section" style={{ paddingTop: 40 }}>
        <div className="bn-card bn-card--navy" style={{ gap: 18 }}>
          <span className="bn-eyebrow bn-eyebrow--light">{t.eyebrow}</span>
          <h1 className="bn-about-h1">{t.h1}</h1>
          <p className="bn-about-lead">{t.lead}</p>
        </div>
      </section>

      {t.intro && (
        <section className="bn-section">
          <div className="bn-card bn-card--white bn-topic">
            <p className="bn-topic-intro">{t.intro}</p>
          </div>
        </section>
      )}

      <section className="bn-section">
        <div className="bn-card bn-card--white bn-topic">
          <span className="bn-eyebrow">The short answer</span>
          <p className="bn-topic-short">{t.short}</p>
        </div>
      </section>

      {t.sections.map((s) => (
        <section className="bn-section" key={s.h}>
          <div className="bn-card bn-card--white bn-topic">
            <h2 className="bn-h2 bn-h2--sm">{s.h}</h2>
            <p>{s.p}</p>
            {s.list && (
              <ul>
                {s.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {s.links && (
              <p className="bn-topic-note">
                Related:{" "}
                {s.links.map((l, i) => (
                  <span key={l.to}>
                    {i > 0 && " · "}
                    <Link to={l.to}>{l.label}</Link>
                  </span>
                ))}
              </p>
            )}
            {s.note && <p className="bn-topic-note">{s.note}</p>}
          </div>
        </section>
      ))}

      <section className="bn-faq" aria-labelledby="topic-faq-title">
        <div className="bn-faq-intro">
          <span className="bn-eyebrow">Quick answers</span>
          <h2 className="bn-h2" id="topic-faq-title">Questions people ask.</h2>
        </div>
        <div className="bn-faq-list">
          {t.faqs.map((f) => (
            <div key={f.q} className="bn-faq-item">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bn-section">
        <div className="bn-card bn-card--white bn-topic">
          <span className="bn-eyebrow">Keep reading</span>
          <ul className="bn-topic-links">
            {t.related.map((r) => (
              <li key={r}>
                <Link to={topics[r].path}>{topics[r].h1.replace(/\.$/, "")}</Link>
              </li>
            ))}
            <li><Link to="/book">Human in the Loop, the book</Link></li>
            <li><Link to="/about">About Syed Tufail Ahmed</Link></li>
          </ul>
          <p className="bn-topic-note">
            By <Link to="/about">Syed Tufail Ahmed</Link>, AI governance strategist and Senior Program Manager at the Saudi Ministry of Culture, Riyadh. To discuss this topic for your organisation or event, email{" "}
            <a href="mailto:syed@syedtufailahmed.com">syed@syedtufailahmed.com</a>.
          </p>
        </div>
      </section>
    </>
  );
}
