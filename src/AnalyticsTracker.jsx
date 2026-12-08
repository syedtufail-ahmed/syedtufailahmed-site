import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function send(name, params) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", name, { transport_type: "beacon", ...params });
  }
}

// Maps a clicked link to a GA4 event. Returns null for links we do not track.
function classify(a) {
  const href = a.getAttribute("href") || "";
  const where = a.closest("header") ? "header" : a.closest("footer") ? "footer" : "page";

  if (a.classList.contains("bn-lang")) {
    return ["language_toggle", { to_language: a.getAttribute("hreflang") || "", link_location: where }];
  }
  if (href.startsWith("mailto:")) {
    if (/beta/i.test(href)) return ["beta_reader_click", { link_location: where }];
    return ["email_click", { link_location: where }];
  }
  if (/amazon\.(com|sa)/i.test(href)) {
    return ["buy_click", { store: /amazon\.sa/i.test(href) ? "amazon.sa" : "amazon.com", link_location: where }];
  }
  if (/linkedin\.com\/newsletters\//i.test(href)) return ["newsletter_click", { link_location: where }];
  if (/linkedin\.com\/pulse\//i.test(href)) return ["linkedin_article_click", { link_location: where }];
  if (/^\/(ar\/)?speaking\/?$/.test(href) && a.classList.contains("bn-nav-cta")) {
    return ["speaking_cta_click", { link_location: where }];
  }
  return null;
}

export default function AnalyticsTracker() {
  const location = useLocation();
  const first = useRef(true);

  useEffect(() => {
    // The first page_view is sent by the gtag config snippet in index.html. Sending another one here
    // on mount counted every first load twice, so only later route changes (SPA navigation) fire it.
    if (first.current) {
      first.current = false;
      return;
    }
    // Wait a tick so the page title has been updated for the new route.
    const t = setTimeout(() => {
      if (window.gtag) {
        window.gtag("event", "page_view", {
          page_path: location.pathname + location.search,
          page_location: window.location.href,
          page_title: document.title,
        });
      }
    }, 50);
    return () => clearTimeout(t);
  }, [location]);

  useEffect(() => {
    function onClick(e) {
      const a = e.target && e.target.closest ? e.target.closest("a") : null;
      if (!a) return;
      const hit = classify(a);
      if (hit) send(hit[0], { page_path: window.location.pathname, ...hit[1] });
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
