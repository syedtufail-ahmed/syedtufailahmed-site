import { Helmet } from "react-helmet-async";

export default function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.syedtufailahmed.com/#website",
        "url": "https://www.syedtufailahmed.com/",
        "name": "Syed Tufail Ahmed",
        "description": "Official website of Syed Tufail Ahmed, AI governance strategist, author and keynote speaker based in Riyadh, Saudi Arabia.",
        "inLanguage": "en",
        "publisher": { "@type": "Person", "name": "Syed Tufail Ahmed", "url": "https://www.syedtufailahmed.com/" },
      },
      {
        "@type": "ProfilePage",
        "@id": "https://www.syedtufailahmed.com/#profile",
        "url": "https://www.syedtufailahmed.com/",
        "name": "Syed Tufail Ahmed | AI Governance Strategist, Author and Keynote Speaker",
        "isPartOf": { "@id": "https://www.syedtufailahmed.com/#website" },
        "dateModified": "2026-11-30",
        "mainEntity": { "@type": "Person", "name": "Syed Tufail Ahmed", "url": "https://www.syedtufailahmed.com/" },
      },
    ],
  };
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
