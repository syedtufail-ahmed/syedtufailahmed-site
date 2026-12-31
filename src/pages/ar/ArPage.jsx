import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import InquiryForm from "../../components/InquiryForm";
import { arPages, arTopicTitles, AR_NAME, EMAIL } from "../../data/ar";

const SITE = "https://www.syedtufailahmed.com";

const pillClass = {
  orange: "bn-pill bn-pill--orange",
  "orange-solid": "bn-pill bn-pill--orange-solid",
  white: "bn-pill bn-pill--white",
  navy: "bn-pill bn-pill--navy",
  outline: "bn-pill bn-pill--outline",
};

function Action({ a }) {
  const cls = pillClass[a.kind] || pillClass.orange;
  if (a.to) return <Link to={a.to} className={cls}>{a.label}</Link>;
  const external = a.href.startsWith("http");
  return (
    <a href={a.href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {a.label}
    </a>
  );
}

function Actions({ list, style }) {
  if (!list || !list.length) return null;
  return (
    <div className="bn-actions" style={style}>
      {list.map((a) => (
        <Action key={a.label} a={a} />
      ))}
    </div>
  );
}

function Block({ b }) {
  switch (b.t) {
    case "navy":
      return (
        <section className="bn-section">
          <div className="bn-card bn-card--navy bn-arnavy">
            <span className="bn-eyebrow bn-eyebrow--light">{b.eyebrow}</span>
            <h2 className="bn-ar-h2-light">
              {b.h} <span>{b.hspan}</span>
            </h2>
            {b.p.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <Actions list={b.actions} style={{ marginTop: 6 }} />
          </div>
        </section>
      );
    case "stats":
      return (
        <section className="bn-section">
          {b.eyebrow && <span className="bn-eyebrow bn-ar-label">{b.eyebrow}</span>}
          <div className="bn-arstats">
            {b.items.map((s) => (
              <div key={s.l} className="bn-stat">
                <strong>{s.n}</strong>
                <span>{s.l}</span>
                {s.s && <span className="bn-grey">{s.s}</span>}
              </div>
            ))}
          </div>
        </section>
      );
    case "cards":
      return (
        <section className="bn-section">
          <span className="bn-eyebrow">{b.eyebrow}</span>
          <h2 className="bn-h2 bn-h2--sm bn-ar-sech">{b.h}</h2>
          <div className={b.cols === 2 ? "bn-talks" : "bn-arcards"}>
            {b.items.map((c) => (
              <div key={c.h} className={"bn-card bn-card--white " + (c.list ? "bn-offer" : "bn-arcard")}>
                <h3>{c.h}</h3>
                <p>{c.p}</p>
                {c.list && (
                  <ul>
                    {c.list.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      );
    case "rows":
      return (
        <section className="bn-section">
          <div className="bn-card bn-card--white">
            <span className="bn-eyebrow">{b.eyebrow}</span>
            <h2 className="bn-h2 bn-h2--sm">{b.h}</h2>
            <ul className="bn-rows" style={{ margin: 0, padding: 0 }}>
              {b.items.map((r) => {
                const inner = (
                  <>
                    <span className="a">{r.a}</span>
                    <span className="b">{r.b}</span>
                    <span className="c">{r.c}</span>
                  </>
                );
                return (
                  <li key={r.b} className="bn-row" style={{ listStyle: "none" }}>
                    {r.href ? (
                      <a href={r.href} target="_blank" rel="noopener noreferrer" className="bn-arrow">{inner}</a>
                    ) : (
                      <div className="bn-arrow">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            {b.link && (
              <Link to={b.link.to} className="bn-pill bn-pill--outline" style={{ alignSelf: "flex-start" }}>
                {b.link.label}
              </Link>
            )}
          </div>
        </section>
      );
    case "card":
      return (
        <section className="bn-section">
          <div className="bn-card bn-card--white bn-topic">
            <span className="bn-eyebrow">{b.eyebrow}</span>
            <h2 className="bn-h2 bn-h2--sm">{b.h}</h2>
            {b.p && b.p.map((t) => <p key={t}>{t}</p>)}
            {b.list && (
              <ul>
                {b.list.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
            {b.note && <p className="bn-topic-note">{b.note}</p>}
            <Actions list={b.actions} style={{ marginTop: 6 }} />
          </div>
        </section>
      );
    case "book":
      return (
        <section className="bn-section">
          <div className="bn-card bn-card--alt bn-arbook">
            <img src="/img/human-in-the-loop-cover.webp" alt="غلاف كتاب الإنسان في حلقة القرار (Human in the Loop)" width="421" height="645" loading="lazy" decoding="async" />
            <div>
              <span className="bn-eyebrow">{b.eyebrow}</span>
              <h2 className="bn-h2 bn-h2--sm">{b.h}</h2>
              <p className="bn-grey" dir="auto">{b.sub}</p>
              <p>{b.p}</p>
              <Actions list={b.actions} style={{ marginTop: 10 }} />
            </div>
          </div>
        </section>
      );
    case "talks":
      return (
        <section className="bn-section">
          <span className="bn-eyebrow">{b.eyebrow}</span>
          <h2 className="bn-h2 bn-ar-sech">{b.h}</h2>
          <div className="bn-artalks">
            {b.items.map((k) => (
              <div key={k.n} className="bn-card bn-card--white bn-artalk">
                <span className="bn-artalk-n">{k.n}</span>
                <h3>{k.h}</h3>
                <span className="bn-eyebrow">{k.d}</span>
                <p>{k.p}</p>
                <p className="bn-grey"><strong>الجمهور:</strong> {k.aud}</p>
                <ul>
                  {k.out.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      );
    case "links":
      return (
        <section className="bn-section">
          <div className="bn-card bn-card--white bn-topic">
            <span className="bn-eyebrow">{b.eyebrow}</span>
            <ul className="bn-topic-links">
              {b.items.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    case "form":
      return (
        <section className="bn-section" id="inquiry">
          <div className="bn-card bn-card--alt">
            <span className="bn-eyebrow">{b.eyebrow}</span>
            <h2 className="bn-h2 bn-h2--sm">{b.h}</h2>
            <InquiryForm lang="ar" />
          </div>
        </section>
      );
    case "cta":
      return (
        <section className="bn-section">
          <div className="bn-card bn-card--navy">
            <h2 className="bn-ar-h2-light">{b.h}</h2>
            <p>{b.p}</p>
            <Actions list={b.actions} />
          </div>
        </section>
      );
    default:
      return null;
  }
}

function Faq({ title, faqs }) {
  return (
    <section className="bn-faq" aria-labelledby="ar-faq-title">
      <div className="bn-faq-intro">
        <span className="bn-eyebrow">إجابات سريعة</span>
        <h2 className="bn-h2" id="ar-faq-title">{title}</h2>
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
  );
}

export default function ArPage({ path }) {
  const p = arPages[path];
  const url = `${SITE}${path}`;
  const enUrl = `${SITE}${p.en === "/" ? "/" : p.en}`;
  const isTopic = p.kind === "topic";
  const h1 = isTopic ? p.h1 : p.hero.h1;

  const graph = [
    {
      "@type": isTopic ? "Article" : "WebPage",
      "@id": `${url}#page`,
      "url": url,
      "name": p.title,
      "headline": isTopic ? p.h1 : undefined,
      "description": p.description,
      "inLanguage": "ar",
      "dateModified": "2026-12-08",
      ...(isTopic ? { "datePublished": "2026-12-08" } : {}),
      "author": { "@id": `${SITE}/#person` },
      "about": { "@id": `${SITE}/#person` },
      "translationOfWork": { "@type": "WebPage", "url": enUrl },
    },
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      "name": "Syed Tufail Ahmed",
      "alternateName": AR_NAME,
      "description": "استراتيجي في حوكمة الذكاء الاصطناعي ومؤلف كتاب «الإنسان في حلقة القرار» (Human in the Loop)، مقيم في الرياض. مدير برامج أول في وزارة الثقافة السعودية ورئيس مركز التميز لإدارة المشاريع، وسفير عالمي للمجلس العالمي للذكاء الاصطناعي المسؤول (GCRAI).",
      "jobTitle": "استراتيجي حوكمة الذكاء الاصطناعي ومدير برامج أول",
      "knowsAbout": ["حوكمة الذكاء الاصطناعي", "الذكاء الاصطناعي المسؤول", "الإنسان في حلقة القرار", "الحوكمة بالتصميم", "أخلاقيات الذكاء الاصطناعي", "سياسة الذكاء الاصطناعي في السعودية"],
      "url": SITE,
      "email": EMAIL,
    },
  ];
  if (p.faqs) {
    graph.push({
      "@type": "FAQPage",
      "inLanguage": "ar",
      "mainEntity": p.faqs.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
    });
  }
  graph.push({
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": `${SITE}/ar` },
      ...(path === "/ar" ? [] : [{ "@type": "ListItem", "position": 2, "name": isTopic ? arTopicTitles[path] : h1, "item": url }]),
    ],
  });
  const schema = { "@context": "https://schema.org", "@graph": graph };

  return (
    <>
      <Helmet>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" />
        <title>{p.title}</title>
        <meta name="description" content={p.description} />
        <link rel="canonical" href={url} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content={isTopic ? "article" : "website"} />
        <meta property="og:locale" content="ar_SA" />
        <meta property="og:site_name" content="سيد طفيل أحمد" />
        <meta property="og:title" content={p.title} />
        <meta property="og:description" content={p.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${SITE}/og/home.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={p.title} />
        <meta name="twitter:description" content={p.description} />
        <meta name="twitter:image" content={`${SITE}/og/home.png`} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      {/* HERO */}
      {p.kind === "home" && (
        <section className="bn-hero">
          <span className="bn-eyebrow">{p.hero.eyebrow}</span>
          <h1>
            {p.hero.h1} <span>{p.hero.h1span}</span>
          </h1>
          <p className="bn-hero-sub">{p.hero.lead}</p>
          <div className="bn-hero-cta">
            {p.hero.actions.map((a) => (
              <Action key={a.label} a={a} />
            ))}
          </div>
        </section>
      )}

      {p.kind === "page" && (
        <section className={p.hero.image ? "bn-section bn-grid" : "bn-section"} style={{ paddingTop: 40 }}>
          <div className={"bn-card bn-card--navy" + (p.hero.image ? " bn-s7" : "")} style={{ gap: 18, justifyContent: "center" }}>
            <span className="bn-eyebrow bn-eyebrow--light">{p.hero.eyebrow}</span>
            <h1 className="bn-about-h1">
              {p.hero.h1} <span dir="auto">{p.hero.h1span}</span>
            </h1>
            <p className="bn-about-lead">{p.hero.lead}</p>
            <Actions list={p.hero.actions} style={{ marginTop: 6 }} />
          </div>
          {p.hero.image && (
            <div className="bn-card bn-card--alt bn-s5 bn-coverstage">
              <img src={p.hero.image.src} alt={p.hero.image.alt} width={p.hero.image.w} height={p.hero.image.h} loading="eager" decoding="async" />
            </div>
          )}
        </section>
      )}

      {isTopic && (
        <>
          <section className="bn-section" style={{ paddingTop: 40 }}>
            <div className="bn-card bn-card--navy" style={{ gap: 18 }}>
              <span className="bn-eyebrow bn-eyebrow--light">{p.eyebrow}</span>
              <h1 className="bn-about-h1">{p.h1}</h1>
              <p className="bn-about-lead">{p.lead}</p>
            </div>
          </section>
          <section className="bn-section">
            <div className="bn-card bn-card--white bn-topic">
              <span className="bn-eyebrow">الجواب المختصر</span>
              <p className="bn-topic-short">{p.short}</p>
            </div>
          </section>
          {p.sections.map((s) => (
            <section className="bn-section" key={s.h}>
              <div className="bn-card bn-card--white bn-topic">
                <h2 className="bn-h2 bn-h2--sm">{s.h}</h2>
                <p>{s.p}</p>
                {s.list && (
                  <ul>
                    {s.list.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </>
      )}

      {!isTopic && p.blocks.map((b, i) => <Block key={i} b={b} />)}

      {p.faqs && <Faq title={p.faqTitle || "أسئلة يطرحها الناس."} faqs={p.faqs} />}

      {p.notice && <p className="bn-disclaimer">{p.notice}</p>}

      {isTopic && (
        <section className="bn-section">
          <div className="bn-card bn-card--white bn-topic">
            <span className="bn-eyebrow">تابع القراءة</span>
            <ul className="bn-topic-links">
              {p.related.map((r) => (
                <li key={r}>
                  <Link to={r}>{arTopicTitles[r]}</Link>
                </li>
              ))}
              <li><Link to="/ar/book">كتاب «الإنسان في حلقة القرار»</Link></li>
              <li><Link to="/ar/about">نبذة عن سيد طفيل أحمد</Link></li>
            </ul>
            <p className="bn-topic-note">
              بقلم <Link to="/ar/about">سيد طفيل أحمد</Link>، استراتيجي في حوكمة الذكاء الاصطناعي ومدير برامج أول في وزارة الثقافة السعودية، الرياض. لمناقشة هذا الموضوع لمؤسستك أو فعاليتك راسله على{" "}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </div>
        </section>
      )}
    </>
  );
}
