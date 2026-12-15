import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { arNav, arFooter, pairs, EMAIL } from "../../data/ar";

const SITE = "https://www.syedtufailahmed.com";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/speaking", label: "Speaking" },
  { to: "/book", label: "Book" },
  { to: "/writing", label: "Writing" },
  { to: "/executive-credentials", label: "Credentials" },
];

function TranslateIcon() {
  return (
    <svg className="bn-lang-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="2.5" y="2.5" width="12" height="12" rx="2.2" />
      <path d="M5.2 6.2h6.6M8.5 4.6v1.6M6.2 12.2c1.9-.9 3.1-2.6 3.5-6M7.4 8.4c.8 1.9 2.2 3.1 4 3.8" />
      <rect x="9.5" y="9.5" width="12" height="12" rx="2.2" fill="var(--bn-navy)" />
      <path d="M12.6 18.6l2.9-6.1 2.9 6.1M13.7 16.6h3.6" />
    </svg>
  );
}

const stripSlash = (p) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

export default function BentoLayout() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const path = stripSlash(pathname);
  const isAr = path === "/ar" || path.startsWith("/ar/");
  const pair = pairs.find((p) => p.en === path || p.ar === path);
  const navLinks = isAr ? arNav : links;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Single-page navigation keeps the old scroll position, so reset it on every route change,
  // or jump to the anchor when the link carries one (for example /writing#newsletter).
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  // Language switcher target: the same page in the other language when it exists, else the other home page.
  const switchTo = isAr ? (pair ? pair.en : "/") : pair ? pair.ar : "/ar";
  const switchLabel = isAr ? "English" : "العربية";

  return (
    <div className="bn" {...(isAr ? { lang: "ar", dir: "rtl" } : {})}>
      <Helmet>
        {isAr ? <html lang="ar" dir="rtl" /> : <html lang="en" />}
        {pair && <link rel="alternate" hrefLang="en" href={`${SITE}${pair.en}`} />}
        {pair && <link rel="alternate" hrefLang="ar" href={`${SITE}${pair.ar}`} />}
        {pair && <link rel="alternate" hrefLang="x-default" href={`${SITE}${pair.en}`} />}
      </Helmet>
      <a className="bn-skip" href="#main">{isAr ? "انتقل إلى المحتوى" : "Skip to content"}</a>
      <div className="bn-wrap">
        <header className={"bn-nav" + (open ? " is-open" : "")}>
          <Link to={isAr ? "/ar" : "/"} className="bn-brand">
            {isAr ? "سيد طفيل أحمد" : "Syed Tufail Ahmed"}<span>.</span>
          </Link>
          <nav className="bn-links" aria-label={isAr ? "القائمة الرئيسية" : "Main"}>
            {navLinks.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <Link to={switchTo} className="bn-lang" hrefLang={isAr ? "en" : "ar"} lang={isAr ? "en" : "ar"}>
            <span>{switchLabel}</span>
            <TranslateIcon />
          </Link>
          <button
            type="button"
            className="bn-menu"
            aria-expanded={open}
            aria-controls="bn-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {isAr ? (open ? "إغلاق" : "القائمة") : open ? "Close" : "Menu"}
          </button>
          <Link to={isAr ? "/ar/speaking" : "/speaking"} className="bn-pill bn-pill--orange bn-nav-cta">
            {isAr ? "ادعُني للحديث" : "Invite me to speak"}
          </Link>
          <nav id="bn-mobile" className="bn-mobile" aria-label={isAr ? "قائمة الجوال" : "Mobile"}>
            {navLinks.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end}>
                {l.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main id="main">
          <Outlet />
        </main>

        <footer className="bn-footer">
          <div className="bn-footer-grid">
            <div className="bn-footer-main">
              <div>
                {isAr ? (
                  <p className="bn-footer-head">
                    {arFooter.head} <span>{arFooter.headSpan}</span>
                  </p>
                ) : (
                  <p className="bn-footer-head">
                    Let&apos;s talk about keeping <span>humans in the loop.</span>
                  </p>
                )}
                <div className="bn-actions">
                  <a href={`mailto:${EMAIL}`} className="bn-pill bn-pill--orange-solid">
                    {EMAIL}
                  </a>
                  <Link to={isAr ? "/ar/credentials" : "/executive-credentials"} className="bn-pill bn-pill--outline-light">
                    {isAr ? arFooter.credentials : "View credentials"}
                  </Link>
                </div>
              </div>
              <nav className="bn-footer-meta" aria-label={isAr ? "المواضيع" : "Topics"}>
                {isAr ? (
                  arFooter.topics.map((t) => (
                    <Link key={t.to} to={t.to}>{t.label}</Link>
                  ))
                ) : (
                  <>
                    <Link to="/responsible-ai-saudi-arabia">Responsible AI in Saudi Arabia</Link>
                    <Link to="/ai-policy-saudi-arabia">AI policy in Saudi Arabia</Link>
                    <Link to="/ai-governance-and-ethics">AI governance and ethics</Link>
                    <Link to="/governance-by-design">Governance by Design</Link>
                    <Link to="/human-in-the-loop-ai">Human-in-the-loop AI</Link>
                    <Link to="/writing#newsletter">Newsletter</Link>
                    <Link to="/work-with-me">Work with me</Link>
                    <Link to="/media-kit">Media kit</Link>
                  </>
                )}
              </nav>
              <div className="bn-footer-meta">
                <span>
                  © {new Date().getFullYear()} {isAr ? arFooter.copy : "Syed Tufail Ahmed · Riyadh, Saudi Arabia"}
                </span>
                <span>
                  <a href="https://www.linkedin.com/in/tufailsa/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  {" · "}
                  <a href="https://orcid.org/0009-0009-3435-4361" target="_blank" rel="noopener noreferrer">ORCID</a>
                </span>
              </div>
            </div>
            <img
              className="bn-footer-photo"
              src="/img/syed-portrait-skyline-bw.webp"
              alt={isAr ? "صورة بالأبيض والأسود لسيد طفيل أحمد" : "Black and white portrait of Syed Tufail Ahmed"}
              width="800"
              height="878"
              loading="lazy"
              decoding="async"
            />
          </div>
        </footer>
      </div>
    </div>
  );
}
