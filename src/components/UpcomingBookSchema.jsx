import { Helmet } from "react-helmet-async";

export default function UpcomingBookSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Book",
    "name": "Leading Your First AI Project",
    "alternateName": "Leading Your First AI Project: A Field Guide to 12 Decisions from Pilot to Production",
    "author": { "@type": "Person", "name": "Syed Tufail Ahmed", "url": "https://www.syedtufailahmed.com/" },
    "bookEdition": "First edition",
    "inLanguage": "en",
    "image": "https://www.syedtufailahmed.com/img/leading-your-first-ai-project-cover.webp",
    "url": "https://www.syedtufailahmed.com/",
    "description": "A field guide to twelve decisions in four parts for leaders running their first AI project: understand the assignment, plan the project, build and test, launch and hand over.",
    "about": [
      { "@type": "Thing", "name": "AI project management" },
      { "@type": "Thing", "name": "AI governance" },
    ],
  };
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
