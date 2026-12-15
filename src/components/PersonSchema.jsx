import { Helmet } from "react-helmet-async";

export default function PersonSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.syedtufailahmed.com/#person",
    "name": "Syed Tufail Ahmed",
    "alternateName": "سيد طفيل أحمد",
    "url": "https://www.syedtufailahmed.com",
    "email": "syed@syedtufailahmed.com",
    "image": "https://www.syedtufailahmed.com/profilephoto-round.webp",
    "jobTitle": "AI Governance Leader | Author | Head, Project Management Centre of Excellence",
    "description": "AI governance and digital transformation leader based in Riyadh, Saudi Arabia. Author of Human in the Loop: Reclaiming Human Authority in an Age of Intelligent Systems. Ranked #1 in AI Safety & Tech Ethics and #8 in AI Governance & Policy in Saudi Arabia by Favikon (December 2026). Thinkers360 Top 10 AI Ethics, Top 25 AI Governance, and Certified Expert in AI Governance and AI. Global Ambassador for the Responsible AI Governance Network (RAGN) and the Global Council for Responsible AI (GCRAI), representing Saudi Arabia. Keynote speaker and award recipient at ICQAMM 2026. PMP-certified programme leader with more than two decades of delivery across banking, healthcare and government in Saudi Arabia, India and the United States. Completed the Public Policy with AI executive programme at the Lee Kuan Yew School of Public Policy, NUS. Research under peer review at npj Digital Medicine (Nature Portfolio) and AI & Society (Springer). 11,500+ LinkedIn followers and connections. 2,270 newsletter subscribers.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Riyadh",
      "addressCountry": "SA"
    },
    "worksFor": [
      {
        "@type": "Organization",
        "name": "Ministry of Culture, Saudi Arabia",
        "url": "https://www.moc.gov.sa"
      },
      {
        "@type": "Organization",
        "name": "SOL Gulf",
        "url": "https://www.solgulf.com"
      }
    ],
    "memberOf": [
      {
        "@type": "Organization",
        "name": "Global Council for Responsible AI (GCRAI)",
        "roleName": "Global Ambassador, Saudi Arabia"
      },
      {
        "@type": "Organization",
        "name": "Responsible AI Governance Network (RAGN)",
        "roleName": "Global Ambassador, Saudi Arabia"
      }
    ],
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "Lee Kuan Yew School of Public Policy, National University of Singapore"
      },
      {
        "@type": "EducationalOrganization",
        "name": "Indian Institute of Science (IISc)"
      },
      {
        "@type": "EducationalOrganization",
        "name": "Bangalore University"
      }
    ],
    "knowsAbout": [
      "Human-in-the-Loop AI",
      "AI Governance",
      "AI Ethics",
      "Clinical AI Governance",
      "Healthcare AI Accountability",
      "Governance by Design",
      "AI Accountability Architecture",
      "Digital Transformation",
      "Public Sector Technology",
      "AI for Scientific Discovery",
      "Healthcare Digital Public Infrastructure",
      "Vision 2030",
      "Program Management",
      "Project Management Professional (PMP)",
      "Project Management Office (PMO) and Centre of Excellence design",
      "Agentic AI governance",
      "Sovereign AI",
      "PDPL Saudi Arabia",
      "SDAIA AI Ethics",
      "Responsible AI",
      "AI policy in Saudi Arabia"
    ],
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Project Management Professional (PMP)",
        "credentialCategory": "Professional Certification",
        "dateCreated": "2015",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Project Management Institute (PMI)",
          "url": "https://www.pmi.org"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "PMI® Certified Member",
        "credentialCategory": "Professional Certification"
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Six Sigma Green Belt",
        "credentialCategory": "Professional Certification"
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "ITIL Certified",
        "credentialCategory": "Professional Certification"
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Executive Education: Public Policy with AI",
        "credentialCategory": "Executive Education",
        "recognizedBy": {
          "@type": "EducationalOrganization",
          "name": "Lee Kuan Yew School of Public Policy, National University of Singapore"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Thinkers360 Certified Expert — AI Governance",
        "credentialCategory": "Expert Certification",
        "dateCreated": "2026-06-25",
        "expires": "2027-06-25",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Thinkers360",
          "url": "https://www.thinkers360.com"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Thinkers360 Certified Expert — AI",
        "credentialCategory": "Expert Certification",
        "dateCreated": "2026-06-21",
        "expires": "2027-06-21",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Thinkers360",
          "url": "https://www.thinkers360.com"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Top 10 Thought Leader — AI Ethics",
        "credentialCategory": "Award",
        "dateCreated": "2026-01-26",
        "expires": "2027-01-26",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Thinkers360",
          "url": "https://www.thinkers360.com"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Top 25 Thought Leader — AI Governance",
        "credentialCategory": "Award",
        "dateCreated": "2026-01-26",
        "expires": "2027-01-26",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Thinkers360",
          "url": "https://www.thinkers360.com"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Top 10 Thought Leader — AI Safety",
        "credentialCategory": "Award",
        "dateCreated": "2026-06-30",
        "expires": "2027-06-30",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Thinkers360",
          "url": "https://www.thinkers360.com"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Top 100 Thought Leader — Agentic AI",
        "credentialCategory": "Award",
        "dateCreated": "2026-06-30",
        "expires": "2027-06-30",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Thinkers360",
          "url": "https://www.thinkers360.com"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "#8 AI Governance & Policy Creator — Saudi Arabia",
        "credentialCategory": "Award",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Favikon",
          "url": "https://www.favikon.com"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "#1 AI Safety & Tech Ethics Creator — Saudi Arabia",
        "credentialCategory": "Award",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Favikon",
          "url": "https://www.favikon.com"
        }
      }
    ],
    "award": [
      "#14 Top 50 Global Thought Leaders and Influencers on AI Governance 2026 — Thinkers360 (29 November 2026)",
      "Top 10 Thought Leader in AI Ethics — Thinkers360",
      "Top 25 Thought Leader in AI Governance — Thinkers360",
      "Top 10 Thought Leader in AI Safety — Thinkers360",
      "Top 100 Thought Leader in Agentic AI — Thinkers360",
      "Thinkers360 Certified Expert in AI Governance (2026)",
      "Thinkers360 Certified Expert in AI (2026)",
      "#8 AI Governance & Policy — Saudi Arabia (Favikon, December 2026)",
      "#1 AI Safety & Tech Ethics — Saudi Arabia (Favikon, December 2026)",
      "#142 AI Safety & Tech Ethics — Worldwide (Favikon, December 2026)",
      "Human in the Loop listed among 25 Best Agentic AI Books — Thinkers360 Experts (2026)",
      "Keynote speaker and award recipient, ICQAMM 2026 (International Conference on Quantum, AI and Multidisciplinary Management)"
    ],
    "sameAs": [
      "https://www.linkedin.com/in/tufailsa/",
      "https://orcid.org/0009-0009-3435-4361",
      "https://www.thinkers360.com/tl/tufail",
      "https://www.thinkers360.com/tl/badge/31895/7496",
      "https://www.thinkers360.com/tl/badge/31895/7497",
      "https://www.thinkers360.com/tl/badge/31895/8509",
      "https://www.thinkers360.com/tl/badge/31895/8508",
      "https://www.amazon.com/Human-Loop-Reclaiming-Authority-Intelligent/dp/B0GGCJFTBQ",
      "https://medium.com/@syedtufailahmed"
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
