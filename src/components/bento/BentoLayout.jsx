import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/speaking", label: "Speaking" },
  { to: "/book", label: "Book" },
  { to: "/writing", label: "Writing" },
  { to: "/executive-credentials", label: "Credentials" },
];

export default function BentoLayout() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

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

  return (
    <div className="bn">
      <a className="bn-skip" href="#main">Skip to content</a>
      <div className="bn-wrap">
        <header className={"bn-nav" + (open ? " is-open" : "")}>
          <Link to="/" className="bn-brand">
            Syed Tufail Ahmed<span>.</span>
          </Link>
          <nav className="bn-links" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="bn-menu"
            aria-expanded={open}
            aria-controls="bn-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <Link to="/speaking" className="bn-pill bn-pill--orange bn-nav-cta">
            Invite me to speak
          </Link>
          <nav id="bn-mobile" className="bn-mobile" aria-label="Mobile">
            {links.map((l) => (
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
                <p className="bn-footer-head">
                  Let&apos;s talk about keeping <span>humans in the loop.</span>
                </p>
                <div className="bn-actions">
                  <a href="mailto:syed@syedtufailahmed.com" className="bn-pill bn-pill--orange-solid">
                    syed@syedtufailahmed.com
                  </a>
                  <Link to="/executive-credentials" className="bn-pill bn-pill--outline-light">
                    View credentials
                  </Link>
                </div>
              </div>
              <nav className="bn-footer-meta" aria-label="Topics">
                <Link to="/responsible-ai-saudi-arabia">Responsible AI in Saudi Arabia</Link>
                <Link to="/ai-policy-saudi-arabia">AI policy in Saudi Arabia</Link>
                <Link to="/ai-governance-and-ethics">AI governance and ethics</Link>
                <Link to="/governance-by-design">Governance by Design</Link>
                <Link to="/human-in-the-loop-ai">Human-in-the-loop AI</Link>
                <Link to="/writing#newsletter">Newsletter</Link>
              </nav>
              <div className="bn-footer-meta">
                <span>
                  © {new Date().getFullYear()} Syed Tufail Ahmed · Riyadh, Saudi Arabia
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
              alt="Black and white portrait of Syed Tufail Ahmed"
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
