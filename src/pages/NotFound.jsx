import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page not found | Syed Tufail Ahmed</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="bn-section" style={{ paddingTop: 40 }}>
        <div className="bn-card bn-card--navy" style={{ gap: 18 }}>
          <span className="bn-eyebrow bn-eyebrow--light">404</span>
          <h1 className="bn-about-h1">Page not found.</h1>
          <p className="bn-about-lead">
            That page does not exist or has moved. Try the <Link to="/" style={{ textDecoration: "underline" }}>home page</Link>, the{" "}
            <Link to="/writing" style={{ textDecoration: "underline" }}>writing</Link> or the{" "}
            <Link to="/about" style={{ textDecoration: "underline" }}>about page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
