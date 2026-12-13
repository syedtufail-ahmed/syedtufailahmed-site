// Search-focused topic pages. Public facts about Saudi policy are kept general on purpose,
// with a pointer to SDAIA for the current status, because the policy is still moving.
export const topics = {
  "responsible-ai-saudi-arabia": {
    path: "/responsible-ai-saudi-arabia",
    title: "Responsible AI in Saudi Arabia | Syed Tufail Ahmed",
    description:
      "What responsible AI means in Saudi Arabia: national AI ethics principles, the move toward supervision, and the controls organisations should put in place.",
    eyebrow: "Responsible AI",
    h1: "Responsible AI in Saudi Arabia, in practice.",
    lead:
      "A practitioner's guide for organisations building or buying AI in the Kingdom, from someone who runs delivery governance inside a Saudi government ministry.",
    short:
      "Responsible AI in Saudi Arabia means building and using AI in line with the Kingdom's national AI ethics principles and SDAIA guidance, with clear human accountability for every AI-assisted decision. Policy is moving from voluntary principles toward a more supervisory model, so organisations are better off building the controls now than waiting to be told.",
    sections: [
      {
        h: "What the Kingdom has put in place",
        p: "The Saudi Data and AI Authority (SDAIA) leads national AI policy. Publicly, the picture is a growing stack of instruments rather than a single AI law:",
        list: [
          "AI Ethics Principles that set a national framework for anyone designing, developing, deploying or using AI systems in Saudi Arabia.",
          "Guidelines for the responsible use of generative AI.",
          "A draft Responsible AI Policy that went to public consultation in 2026 and signals a move from guidance toward supervision.",
          "A national AI risk management framework launched in July 2026 to guide government and private entities.",
        ],
        note: "This area is changing quickly. Check SDAIA for the current status of each instrument before relying on it.",
      },
      {
        h: "What organisations should have in place",
        p: "Whatever the final wording of the policy, the same five controls keep appearing in every serious framework:",
        list: [
          "A named human owner for every AI-assisted decision, not a committee.",
          "Written decision rights: what the AI may recommend, and what only a person may decide.",
          "Human review that is active, with thresholds that stop automation when uncertainty is high.",
          "An audit trail that records the machine recommendation and the human reasoning side by side.",
          "Local data residency and sovereignty requirements built into the architecture from day one.",
        ],
      },
      {
        h: "My view: trusted autonomy",
        p: "The Saudi approach is not about isolation. It is about operational sovereignty: owning the infrastructure, workflows and decision systems while taking part fully in the global AI ecosystem. I call this trusted autonomy, and it is the thinking behind the Governance by Design framework I use with delivery teams.",
      },
    ],
    faqs: [
      {
        q: "What is responsible AI in Saudi Arabia?",
        a: "It is the development and use of AI in line with Saudi Arabia's national AI ethics principles and SDAIA guidance, with clear human accountability, transparency, fairness and data protection built into how systems are designed and run.",
      },
      {
        q: "Who regulates AI in Saudi Arabia?",
        a: "The Saudi Data and AI Authority (SDAIA) leads national AI and data policy, alongside sector regulators and the Personal Data Protection Law for personal data.",
      },
      {
        q: "Where should an organisation start?",
        a: "Start by naming a human owner for each AI-assisted decision, writing down decision rights and escalation points, and keeping an audit trail of both the machine output and the human judgment.",
      },
    ],
    related: ["ai-policy-saudi-arabia", "ai-governance-and-ethics"],
  },

  "ai-policy-saudi-arabia": {
    path: "/ai-policy-saudi-arabia",
    title: "AI Policy in Saudi Arabia | Syed Tufail Ahmed",
    description:
      "A plain guide to AI policy in Saudi Arabia: the national strategy, AI ethics principles, the draft Responsible AI Policy and what to do about it.",
    eyebrow: "AI policy",
    h1: "AI policy in Saudi Arabia: where it stands.",
    lead:
      "Saudi Arabia is moving from principles to operational rules. Here is the landscape in plain language, and what to do about it now.",
    short:
      "Saudi Arabia currently governs AI mainly through national strategy, AI ethics principles, sector guidance and data protection law, rather than a single AI-specific statute. A draft Responsible AI Policy points toward a more supervisory regime, so organisations should treat today's guidance as the baseline for tomorrow's obligations.",
    sections: [
      {
        h: "The policy stack",
        p: "Read from the top down, the main layers are:",
        list: [
          "The National Strategy for Data and AI, which sets the Kingdom's objectives through 2030 for skills, policy, investment and research.",
          "AI Ethics Principles that apply to stakeholders who design, deploy or use AI in Saudi Arabia.",
          "Guidelines on generative AI, covering responsible use, risks and recommended practice.",
          "The Personal Data Protection Law, which governs the personal data that AI systems depend on.",
          "A draft Responsible AI Policy and a national AI risk management framework, which add operational detail.",
        ],
        note: "Some of these are binding and some are guidance. Confirm the status of each with SDAIA before treating it as a legal requirement.",
      },
      {
        h: "What is changing",
        p: "Public commentary on the draft Responsible AI Policy describes a shift from a guiding regime to a supervisory one, with defined roles and responsibilities and the idea of responsible AI assessors who monitor systems and safety controls. Whether or not every detail survives consultation, the direction is clear: organisations will be expected to show how AI decisions are governed, not just that principles exist.",
      },
      {
        h: "What to do now",
        p: "Treat policy as a design input, not a paperwork exercise:",
        list: [
          "Inventory the AI systems you build, buy or embed, and who owns each one.",
          "Map each system to the risk it creates and the human decision it affects.",
          "Build review, escalation and audit into the workflow itself.",
          "Keep evidence. If you cannot reconstruct a decision afterwards, you cannot defend it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Saudi Arabia have an AI law?",
        a: "As of this writing, Saudi Arabia governs AI mainly through strategy, ethics principles, guidance and data protection law rather than a single AI-specific statute. Policy is evolving, so check SDAIA for the latest.",
      },
      {
        q: "What is the draft Responsible AI Policy?",
        a: "It is a policy published by SDAIA for public consultation that aims to make responsible AI practice more operational across government, private and non-profit entities.",
      },
      {
        q: "How should organisations prepare?",
        a: "Inventory AI systems, assign human owners, document decision rights and escalation paths, and keep an audit trail so decisions can be explained and reviewed.",
      },
    ],
    related: ["responsible-ai-saudi-arabia", "ai-governance-and-ethics"],
  },

  "ai-governance-and-ethics": {
    path: "/ai-governance-and-ethics",
    title: "AI Governance and Ethics Explained | Syed Tufail Ahmed",
    description:
      "What AI governance and AI ethics mean, how they differ, and how Governance by Design turns principles into working controls.",
    eyebrow: "AI governance and ethics",
    h1: "AI governance and ethics: from principles to architecture.",
    lead:
      "Most organisations have AI principles. Few have AI that actually behaves according to them. That gap is where governance work lives.",
    short:
      "AI ethics describes the values an organisation wants its AI to respect. AI governance is the set of decision rights, controls and accountability that makes those values operate in practice. Governance by Design builds both into workflows, permissions and audit systems, so ethics becomes architecture rather than a policy document.",
    sections: [
      {
        h: "Governance by Design",
        p: "Governance by Design treats accountability as a property of the system rather than a managerial promise. It rests on three principles:",
        list: [
          "Explicit decision rights: AI may recommend, but every outcome traces to a named human role with final authority.",
          "The moral checkpoint: confidence-based routing, so low-risk work proceeds, uncertain work stops for human review, and the lowest-confidence cases go straight to qualified experts.",
          "Sovereign layers: a control layer between users and foundation models that enforces local regulation, policy and domain rules.",
        ],
      },
      {
        h: "Meaningful human authority",
        p: "Human-in-the-loop only works if humans can actually act. I use five tests:",
        list: [
          "Awareness: the person understands the recommendation and its uncertainty.",
          "Authority: they have a real ability to override.",
          "Timeliness: they can intervene before harm happens.",
          "Accountability: ownership traces to an individual role.",
          "Auditability: the decision can be reconstructed afterwards.",
        ],
      },
      {
        h: "Where governance usually fails",
        p: "Real failures are rarely about the model. A healthcare algorithm that used spending as a proxy for illness severity gave underserved patients less support: the data reflected history, not need. And review processes that approve almost everything become rubber stamps. I counter that with cognitive friction: written justifications, challenge questions and periodic blind audits that keep human judgment sharp.",
      },
    ],
    faqs: [
      {
        q: "What is the difference between AI ethics and AI governance?",
        a: "Ethics defines the values AI should respect. Governance defines who decides, which controls apply and who is accountable, so those values are enforced in daily operation.",
      },
      {
        q: "What is Governance by Design?",
        a: "It is a framework by Syed Tufail Ahmed that builds accountability into workflows, approval structures, permissions and audit systems, instead of adding it as policy afterwards.",
      },
      {
        q: "What is cognitive friction in AI oversight?",
        a: "It is a set of deliberate checks, such as written justifications, challenge questions and blind audits, that interrupt automation bias so human review stays meaningful.",
      },
    ],
    related: ["responsible-ai-saudi-arabia", "ai-policy-saudi-arabia"],
  },
  "governance-by-design": {
    path: "/governance-by-design",
    title: "Governance by Design: AI Accountability Framework | Syed Tufail Ahmed",
    description:
      "Governance by Design builds accountability into AI workflows, decision rights and audit systems from the start. Learn the three principles and four pillars.",
    intro:
      "Governance by Design is an AI governance framework that builds accountability, transparency and human judgment into a system before it goes live, instead of checking for compliance afterward. It answers a practical question for any organization using AI: when the system acts, which named human owns the decision, and where is the evidence?",
    eyebrow: "Framework",
    h1: "Governance by Design: accountability that is architected, not audited.",
    lead:
      "The framework behind my keynote and my work with delivery teams: treat accountability as a property of the system, not a promise made in a policy document.",
    short:
      "Governance by Design is a framework for building accountability, transparency and human judgment directly into AI workflows, approval structures, permissions and audit systems. Instead of checking an AI system for compliance after it is live, you design the system so that the right human decides, the right evidence is recorded and the wrong action cannot happen quietly.",
    sections: [
      {
        h: "Why audit-after-the-fact falls short",
        p: "A policy document says what should happen. It does not stop the wrong thing happening at two in the morning. When accountability is added after deployment, it depends on people remembering to follow it. When it is architected in, the system itself makes the accountable path the easy path.",
      },
      {
        h: "How it differs from AI ethics principles and compliance checklists",
        p: "AI ethics principles state what an organization values. Compliance checklists confirm that a rule was followed at one point in time. Governance by Design sits between them and makes the values operational. It assigns decision rights to named roles, routes low-confidence outputs to a human checkpoint, limits what the system is allowed to do on its own, and records every consequential decision so it can be reviewed later.",
      },
      {
        h: "Three working principles",
        p: "In practice the framework rests on three ideas:",
        list: [
          "Explicit decision rights: AI may recommend, but every outcome traces to a named human role with final authority.",
          "The moral checkpoint: confidence-based routing, so low-risk work proceeds, uncertain work stops for human review, and the lowest-confidence cases go straight to qualified experts.",
          "Sovereign layers: a control layer between users and foundation models that enforces local regulation, policy and domain rules.",
        ],
      },
      {
        h: "Decision Accountability Architecture",
        p: "The practical backbone is what I call Decision Accountability Architecture, built on four pillars:",
        list: [
          "Interruptibility: a human can stop or override the system in time.",
          "Traceable decision ownership: every outcome maps to a named role.",
          "Bounded autonomy: the system acts only inside limits that were set on purpose.",
          "Audit infrastructure: the decision can be reconstructed afterwards, including the machine output and the human reasoning.",
        ],
      },
      {
        h: "Who it is for",
        p: "The framework is written for people who have to answer for AI decisions:",
        list: [
          "Program and PMO leaders running their first AI project, who need decision rights defined before the pilot starts.",
          "Governance, risk and compliance teams who need audit evidence that does not depend on people remembering to log it.",
          "Executives and boards who need to know who is accountable when an AI system acts.",
          "Public sector teams applying AI inside regulated, high-trust environments.",
        ],
        links: [
          { to: "/human-in-the-loop-ai", label: "Human-in-the-loop AI" },
          { to: "/responsible-ai-saudi-arabia", label: "Responsible AI in Saudi Arabia" },
        ],
      },
      {
        h: "Where it has been presented",
        p: "I delivered the keynote Governance by Design: Why AI Accountability Must Be Architected, Not Audited at the International Conference on Quantum, AI and Multidisciplinary Management, where it was recognised with an award by the organisers.",
      },
    ],
    faqs: [
      {
        q: "What is Governance by Design?",
        a: "It is a framework by Syed Tufail Ahmed that builds accountability into AI workflows, approval structures, permissions and audit systems, instead of adding it as policy afterwards.",
      },
      {
        q: "What is Decision Accountability Architecture?",
        a: "It is the operating backbone of Governance by Design, built on four pillars: interruptibility, traceable decision ownership, bounded autonomy and audit infrastructure.",
      },
      {
        q: "How is it different from AI compliance?",
        a: "Compliance checks a system against rules, usually after it is built. Governance by Design makes the rules part of how the system works, so accountability does not depend on someone remembering to check.",
      },
    ],
    related: ["ai-governance-and-ethics", "cognitive-friction-ai-oversight", "human-in-the-loop-ai"],
  },

  "cognitive-friction-ai-oversight": {
    path: "/cognitive-friction-ai-oversight",
    title: "Cognitive Friction in AI Oversight | Syed Tufail Ahmed",
    description:
      "Cognitive friction is a set of deliberate checks that stop human review of AI from becoming a rubber stamp. What it is and how to apply it.",
    eyebrow: "Framework",
    h1: "Cognitive friction: keeping human review of AI honest.",
    lead:
      "A human in the loop only helps if the human is actually thinking. Cognitive friction is how you keep it that way.",
    short:
      "Cognitive friction is a set of deliberate checks, such as written justifications, challenge questions and periodic blind audits, that interrupt automation bias so that human review of AI output stays meaningful instead of becoming a rubber stamp.",
    sections: [
      {
        h: "The problem it solves",
        p: "When an AI system is usually right, reviewers start to approve whatever it suggests. Review still happens on paper, but nobody is really deciding. The more accurate the system, the stronger this pull, which is why the risk grows as AI improves.",
      },
      {
        h: "Three practical techniques",
        p: "Cognitive friction adds a small, deliberate amount of effort at the moment of review:",
        list: [
          "Written justifications: the reviewer states in their own words why they accept or reject the recommendation.",
          "Challenge questions: the review step asks the reviewer to consider what would make the recommendation wrong.",
          "Periodic blind audits: a sample of decisions is re-reviewed without showing the AI recommendation, to test whether human judgment is still independent.",
        ],
      },
      {
        h: "How to tell if review has become a rubber stamp",
        p: "Two warning signs are an approval rate that sits very close to one hundred percent, and reviews that take the same few seconds regardless of how complex the case is. If you see either, add friction before adding more automation.",
      },
      {
        h: "Where it fits",
        p: "Cognitive friction is one part of Governance by Design. Decision rights say who is accountable. Friction makes sure the person holding that accountability is genuinely exercising it.",
      },
    ],
    faqs: [
      {
        q: "What is cognitive friction in AI oversight?",
        a: "It is a set of deliberate checks, such as written justifications, challenge questions and blind audits, that interrupt automation bias so human review stays meaningful.",
      },
      {
        q: "What is automation bias?",
        a: "It is the tendency to accept a machine's recommendation without real scrutiny, especially when the machine is usually right.",
      },
      {
        q: "Does friction slow everything down?",
        a: "Only where it matters. Low-risk work can proceed automatically, while friction is applied to higher-risk or lower-confidence decisions where real human judgment is needed.",
      },
    ],
    related: ["governance-by-design", "human-in-the-loop-ai", "ai-governance-and-ethics"],
  },

  "human-in-the-loop-ai": {
    path: "/human-in-the-loop-ai",
    title: "Human-in-the-Loop AI Explained | Syed Tufail Ahmed",
    description:
      "What human-in-the-loop AI means, the five tests for meaningful human authority, and why a human in the loop is not the same as accountability.",
    eyebrow: "Human-in-the-loop",
    h1: "Human-in-the-loop AI: authority, not just presence.",
    lead:
      "Putting a person somewhere in the process is easy. Giving that person real authority over the outcome is the hard part, and the subject of my book.",
    short:
      "Human-in-the-loop AI means a person stays accountable for decisions an AI system informs or makes. It only works when the human can understand the recommendation, genuinely override it, act in time, be named as the owner and be audited afterwards. A person who merely clicks approve is presence, not oversight.",
    sections: [
      {
        h: "Five tests for meaningful human authority",
        p: "Before calling a process human-in-the-loop, check it against five tests:",
        list: [
          "Awareness: the person understands the recommendation and its uncertainty.",
          "Authority: they have a real ability to override.",
          "Timeliness: they can intervene before harm happens.",
          "Accountability: ownership traces to an individual role.",
          "Auditability: the decision can be reconstructed afterwards.",
        ],
      },
      {
        h: "Why it matters",
        p: "When AI acts and no identifiable person owns the outcome, a responsibility gap opens. In government, healthcare and finance that gap is not acceptable. Human-in-the-loop is how organisations close it, which is why I treat it as a governance principle rather than a safety add-on.",
      },
      {
        h: "Read and go deeper",
        p: "My essay Human-in-the-Loop AI as a Governance Imperative sets out the argument in full, and the book Human in the Loop, published by Notion Press in January 2026, develops it across a whole system.",
      },
    ],
    faqs: [
      {
        q: "What is human-in-the-loop AI?",
        a: "It is an approach where a person remains accountable for decisions an AI system informs or makes, with real ability to understand, override and answer for them.",
      },
      {
        q: "Is human-in-the-loop just a safety checkbox?",
        a: "No. Done properly it is a structural governance principle that assigns accountability. Done badly it becomes a rubber stamp.",
      },
      {
        q: "Where can I read more?",
        a: "Read the essay Human-in-the-Loop AI as a Governance Imperative on this site, or the book Human in the Loop by Syed Tufail Ahmed.",
      },
    ],
    related: ["governance-by-design", "cognitive-friction-ai-oversight", "responsible-ai-saudi-arabia"],
  },
};

export const topicList = Object.values(topics);
