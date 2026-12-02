// Search-focused topic pages. Public facts about Saudi policy are kept general on purpose,
// with a pointer to SDAIA for the current status, because the policy is still moving.
export const topics = {
  "responsible-ai-saudi-arabia": {
    path: "/responsible-ai-saudi-arabia",
    title: "Responsible AI in Saudi Arabia: A Practitioner's Guide | Syed Tufail Ahmed",
    description:
      "What responsible AI means in Saudi Arabia today: the Kingdom's AI ethics principles, the move toward supervision, and what organisations should put in place. By Syed Tufail Ahmed, Riyadh.",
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
    title: "AI Policy in Saudi Arabia: Where It Stands and Where It Is Heading | Syed Tufail Ahmed",
    description:
      "A plain-language guide to AI policy in Saudi Arabia: the national strategy, AI ethics principles, the draft Responsible AI Policy and what it means for organisations. By Syed Tufail Ahmed.",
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
    title: "AI Governance and Ethics: From Principles to Architecture | Syed Tufail Ahmed",
    description:
      "What AI governance and AI ethics mean, how they differ, and how to turn principles into working controls using Governance by Design. By Syed Tufail Ahmed, AI governance strategist in Riyadh.",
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
};

export const topicList = Object.values(topics);
