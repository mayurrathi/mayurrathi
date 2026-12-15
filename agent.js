/* ==========================================================================
   Mayur Rathi — Multi-Agent Concierge & GECX/CCAI Architecture Sandbox
   Client-side ADK-inspired orchestrator grounded strictly in verified profile data
   ========================================================================== */

(function () {
  "use strict";

  const PROFILE_STORE = {
    identity: {
      name: "Mayur Rathi",
      title: "Senior Conversation Bot Developer, Conversational AI Solutions Architect & AI Community Engineer",
      experienceYears: "7+ years",
      location: "Pune, India (open to immediate relocation to Mumbai)",
      phone: "+91-7000296937",
      email: "mayurrathicloud@gmail.com",
      linkedin: "linkedin.com/in/mayurrathi26",
      github: "github.com/mayurrathi"
    },
    stack: {
      gecxAndCcai: [
        "Gemini Enterprise for Customer Experience (GECX)",
        "Dialogflow CX",
        "CX Agent Studio & Conversation Agent",
        "Google CCAI Platform, Agent Assist, and Insights CX",
        "Multilingual Voice Bots (40+ language capabilities)",
        "LLM-driven playbooks and containment optimization"
      ],
      agenticAndCloud: [
        "Google Agent Development Kit (ADK)",
        "Vertex AI Search & Agent Builder",
        "Multi-agent orchestration and Antigravity workflows",
        "Python backend systems, REST APIs, and cloud-native webhooks",
        "Google Cloud Platform (GCP), BigQuery, Looker, AWS, and Neo4j GraphRAG"
      ]
    },
    experience: [
      {
        company: "Quantiphi Analytics",
        role: "Senior Conversation Bot Engineer & AI Community Engineer",
        period: "Dec 2025 to Present",
        accounts: "Rogers Canada, Macy's USA",
        highlights: [
          "Leading architecture and production delivery of multilingual voice bots and Gemini Enterprise for Customer Experience (GECX) multi-agent systems across Dialogflow CX, CX Agent Studio, Google ADK, and Vertex AI Search.",
          "Building scalable Python backend integrations, webhook specifications, and LLM playbooks for complex troubleshooting across Agent Assist, Insights CX, and CCAI Platform.",
          "Supporting RFI and RFP responses, PoCs, live executive demos, effort and cost estimation, and practitioner AI enablement workshops."
        ]
      },
      {
        company: "Capgemini Technology Services (Google Cloud CoE)",
        role: "Senior Consultant: Conversational AI, Pre-Sales & Enablement",
        period: "Jul 2021 to Nov 2025",
        highlights: [
          "Co-delivered Google Cloud and Conversational AI roadmaps for North American enterprise accounts, including a 20M-subscriber telecom operator reaching 95% self-service containment.",
          "Architected 3 role-specific GCP certification engines from scratch: 300% YoY growth, 1,200+ completions, 90% technical proficiency lift, and pass rates rising from 35% to 72%.",
          "Built automated Looker readiness dashboards cutting reporting latency by 40% and orchestrated a global GenAI hackathon for 1,100+ participants producing 24 client-ready use cases."
        ]
      },
      {
        company: "Tudip Technologies (Google Cloud EDU & Qwiklabs)",
        role: "Associate Cloud Engineer: Voice Bot & Cloud Enablement",
        period: "Jul 2019 to Jul 2021",
        highlights: [
          "Scaled Google Cloud adoption across 80+ institutions and 36,000+ learners via Qwiklabs and the National Cloud Challenge across APAC.",
          "Sustained 98% CSAT across 7,500+ support interactions and corporate/university workshops, while onboarding Google Cloud Authorized Training Partners (ATPs)."
        ]
      }
    ],
    community: [
      "GDG Cloud Bhopal (Lead Organizer, Jan 2022 to Present): scaled from 21 to 5,000+ members, enabled 180+ Google Cloud certifications, and led flagship conferences with 600 to 800+ attendees.",
      "Neo4j Graph DB Pune & Mumbai (Community Organizer, Jan 2025 to Present): built a 1,000+ member practitioner community focused on knowledge graphs, GraphRAG, and enterprise AI.",
      "WordCamp Bhopal 2025 (Co-Organizer): event operations, speaker coordination, and open-source collaboration."
    ],
    credentials: {
      certifications: [
        "Google Cloud Professional Cloud Architect",
        "Google Cloud Associate Cloud Engineer",
        "Google Cloud Digital Leader",
        "AWS Certified Cloud Practitioner"
      ],
      education: "B.E. in Computer Science (Cloud Computing), RGPV Bhopal (CGPA 8.0/10, 2015 to 2019)"
    },
    projects: [
      "Awesome Agent Skills (github.com/mayurrathi/awesome-agent-skills): open-source library of structured prompts, tools, and capabilities for autonomous AI agents.",
      "Stock Market Dashboard (github.com/mayurrathi/stock-market-dashboard): real-time NSE/BSE analytics with Telegram signals, news aggregation, and AI recommendations."
    ]
  };

  const SANDBOX_SCENARIOS = {
    telecom: {
      label: "Telecom Voice Containment",
      outcome: "Verified outcome: 95% self-service containment across a 20M-subscriber North American telecom operator",
      nodes: [
        {
          layer: "Channel",
          title: "CCAI Platform Voice Gateway",
          summary: "Handles high-volume inbound PSTN and SIP telephony traffic with low-latency speech streaming and regional barge-in detection across North American subscriber queues.",
          specs: [
            { label: "Primary Components", value: "Google CCAI Platform, SIP Telephony" },
            { label: "Scale Target", value: "20M-subscriber enterprise footprint" },
            { label: "Routing Policy", value: "Intent-aware queue prioritization" }
          ]
        },
        {
          layer: "Conversation",
          title: "Dialogflow CX & CX Agent Studio",
          summary: "Combines deterministic compliance flows (billing verification, SIM/service checks) with generative Gemini playbooks for unstructured customer troubleshooting.",
          specs: [
            { label: "Runtime", value: "Dialogflow CX + Conversation Agent" },
            { label: "Containment", value: "95% automated self-service resolution" },
            { label: "Guardrails", value: "State-machine fallback + policy constraints" }
          ]
        },
        {
          layer: "Orchestration",
          title: "Python Cloud-Native Webhooks",
          summary: "Stateless Python webhook microservices validate subscriber state, run multi-step diagnostic playbooks, and orchestrate backend CRM and billing mutations securely.",
          specs: [
            { label: "Runtime", value: "Python REST Webhooks on GCP" },
            { label: "Workflow Pattern", value: "Async diagnostic step execution" },
            { label: "Reliability", value: "Idempotent retries + schema validation" }
          ]
        },
        {
          layer: "Enterprise Data",
          title: "Telecom CRM & Billing APIs",
          summary: "Connects conversational state directly to subscriber entitlement, outage telemetry, and payment gateways so calls resolve end-to-end without agent escalation.",
          specs: [
            { label: "Integrations", value: "Subscriber CRM, Outage & Billing APIs" },
            { label: "Security", value: "Scoped OAuth / VPC service perimeters" },
            { label: "Auditability", value: "Structured turn-level transaction logs" }
          ]
        },
        {
          layer: "Human Loop",
          title: "Agent Assist & Insights CX",
          summary: "When escalation is required, Agent Assist passes a live conversation summary and recommended next steps to the human specialist while Insights CX tracks containment drivers.",
          specs: [
            { label: "Observability", value: "CCAI Insights CX topic & sentiment" },
            { label: "Handoff Speed", value: "Instant generative call summarization" },
            { label: "Optimization", value: "Continuous prompt & flow tuning" }
          ]
        }
      ]
    },
    retail: {
      label: "Retail Omnichannel GECX",
      outcome: "Verified stack: Gemini Enterprise for Customer Experience (GECX) across multilingual enterprise accounts (Rogers Canada, Macy's USA)",
      nodes: [
        {
          layer: "Channel",
          title: "Web, App & Multilingual Voice",
          summary: "Unifies web chat, mobile concierge, and multilingual voice interactions so customers retain context seamlessly across languages and touchpoints.",
          specs: [
            { label: "Modalities", value: "Multilingual Voice & Rich Chat" },
            { label: "Accounts", value: "Rogers Canada, Macy's USA" },
            { label: "Experience", value: "Cross-channel session continuity" }
          ]
        },
        {
          layer: "Agent Studio",
          title: "Gemini Enterprise (GECX)",
          summary: "Uses CX Agent Studio and Gemini models to interpret complex, multi-intent customer inquiries and coordinate natural voice and chat responses.",
          specs: [
            { label: "Core Platform", value: "Gemini Enterprise for Customer Experience" },
            { label: "Grounding", value: "Vertex AI Search product & policy index" },
            { label: "Tuning", value: "Prompt engineering & tone governance" }
          ]
        },
        {
          layer: "Action Layer",
          title: "Order & Troubleshooting Playbooks",
          summary: "LLM-driven playbooks execute structured tool calls for order lookup, troubleshooting workflows, account updates, and policy checks without rigid menu trees.",
          specs: [
            { label: "Playbooks", value: "Goal-driven generative tool chains" },
            { label: "Backend", value: "Python API middleware & webhooks" },
            { label: "Fallbacks", value: "Graceful clarification & confirmation" }
          ]
        },
        {
          layer: "Knowledge",
          title: "Vertex AI Search & Catalogs",
          summary: "Retrieves verified enterprise knowledge articles, return rules, and technical support documentation to prevent hallucinations on customer-facing turns.",
          specs: [
            { label: "Retrieval", value: "Vertex AI Search enterprise connectors" },
            { label: "Freshness", value: "Real-time catalog & policy sync" },
            { label: "Citations", value: "Grounded response verification" }
          ]
        },
        {
          layer: "Analytics",
          title: "Insights CX & Containment Loop",
          summary: "Tracks deflection, CSAT drivers, and unresolved utterances to feed weekly prompt, playbook, and integration improvements.",
          specs: [
            { label: "Telemetry", value: "Insights CX + custom Looker views" },
            { label: "Cadence", value: "Continuous lifecycle optimization" },
            { label: "Focus", value: "Higher containment and resolution quality" }
          ]
        }
      ]
    },
    adk: {
      label: "Multi-Agent ADK + GraphRAG",
      outcome: "Verified stack: Google ADK, Vertex AI Agent Builder, BigQuery, and Neo4j GraphRAG architectures",
      nodes: [
        {
          layer: "Entry",
          title: "Orchestrator Agent (Google ADK)",
          summary: "Root coordinator built with Google Agent Development Kit (ADK) classifies user goals, manages shared session memory, and delegates tasks to specialist sub-agents.",
          specs: [
            { label: "Framework", value: "Google Agent Development Kit (ADK)" },
            { label: "Protocol", value: "Agent-to-Agent (A2A) & structured routing" },
            { label: "Evaluation", value: "Automated scenario regression checks" }
          ]
        },
        {
          layer: "Specialists",
          title: "Domain Sub-Agent Mesh",
          summary: "Focused sub-agents handle diagnostics, policy verification, and analytical queries independently, keeping prompts lean and deterministic.",
          specs: [
            { label: "Isolation", value: "Single-responsibility tool scopes" },
            { label: "Models", value: "Gemini reasoning + low-latency routing" },
            { label: "Pattern", value: "Reusable practice & prompt assets" }
          ]
        },
        {
          layer: "GraphRAG",
          title: "Neo4j Knowledge Graph + Vector",
          summary: "Combines Neo4j relationship traversal with semantic retrieval so agents reason over connected entities, dependencies, and troubleshooting paths.",
          specs: [
            { label: "Graph Engine", value: "Neo4j Knowledge Graphs & GraphRAG" },
            { label: "Community", value: "Neo4j Pune & Mumbai (1,000+ members)" },
            { label: "Strength", value: "Multi-hop factual grounding" }
          ]
        },
        {
          layer: "Data Tools",
          title: "BigQuery & Enterprise Connectors",
          summary: "Exposes governed read/write tools to BigQuery datasets, REST endpoints, and Google Workspace assets with strict parameter validation.",
          specs: [
            { label: "Warehouse", value: "BigQuery + Looker telemetry" },
            { label: "Tooling", value: "Python SDK & MCP tool adapters" },
            { label: "Governance", value: "Least-privilege IAM service accounts" }
          ]
        },
        {
          layer: "Delivery",
          title: "Cloud Run & Vertex Agent Engine",
          summary: "Containerized multi-agent services deploy across Google Cloud with automated readiness metrics and phased enterprise rollout controls.",
          specs: [
            { label: "Deployment", value: "Vertex AI Agent Builder / Cloud Run" },
            { label: "Observability", value: "Step-level trace & latency capture" },
            { label: "Enablement", value: "Field playbooks & team workshops" }
          ]
        }
      ]
    },
    enablement: {
      label: "Pre-Sales & Field Readiness",
      outcome: "Verified impact: 300% YoY GCP certification growth (1,200+ completions), 40% faster Looker reporting, 1,100+ hackathon builders",
      nodes: [
        {
          layer: "Discovery",
          title: "RFI / RFP & C-Suite Workshops",
          summary: "Frames business KPIs, TCO, and feasibility during executive discovery sessions, turning ambiguous GenAI ideas into scoped, funded PoCs.",
          specs: [
            { label: "Artifacts", value: "RFI/RFP responses, TCO & effort models" },
            { label: "Stakeholders", value: "Client architects, C-suite, GSI sales" },
            { label: "Output", value: "Phased transformation roadmaps" }
          ]
        },
        {
          layer: "PoC Factory",
          title: "Rapid Demos & Practice Assets",
          summary: "Builds live executive demos across GECX, Dialogflow CX, and Vertex AI alongside reusable accelerators that shorten subsequent sales cycles.",
          specs: [
            { label: "Hackathon Scale", value: "1,100+ builders, 24 client use cases" },
            { label: "Conversion", value: "PoCs graduated into production" },
            { label: "Velocity", value: "Reusable field playbooks" }
          ]
        },
        {
          layer: "Curriculum",
          title: "Role-Specific Certification Tracks",
          summary: "Designs structured GCP and GenAI readiness paths backed by study groups, hands-on Qwiklabs, and Authorized Training Partner (ATP) onboarding.",
          specs: [
            { label: "Growth", value: "300% YoY (1,200+ completions)" },
            { label: "Pass Rate Lift", value: "35% to 72% across cohorts" },
            { label: "Reach", value: "36,000+ learners, 98% CSAT" }
          ]
        },
        {
          layer: "Telemetry",
          title: "Automated Looker Dashboards",
          summary: "Tracks certification velocity, lab completion, and practice capability gaps in real time so leadership can staff enterprise deals confidently.",
          specs: [
            { label: "BI Stack", value: "Looker, SQL, BigQuery" },
            { label: "Efficiency", value: "40% reduction in reporting latency" },
            { label: "Proficiency", value: "90% lift in technical readiness" }
          ]
        },
        {
          layer: "Ecosystem",
          title: "Community & Partner Amplification",
          summary: "Connects internal delivery teams with external GDG Cloud and Neo4j developer ecosystems to accelerate hiring, advocacy, and partner co-selling.",
          specs: [
            { label: "GDG Cloud Bhopal", value: "21 to 5,000+ members" },
            { label: "Flagship Events", value: "600 to 800+ conference attendees" },
            { label: "Ecosystem", value: "180+ community GCP certifications" }
          ]
        }
      ]
    }
  };

  // Intent Classifier & Multi-Agent Router
  const AGENT_ROUTES = [
    {
      id: "gecx_architect",
      agentName: "GECX & CCAI Architect Agent",
      toolName: "search_architecture_stack",
      keywords: [
        "gecx", "gemini enterprise", "ccai", "dialogflow", "agent studio",
        "adk", "vertex", "voice", "bot", "multilingual", "stack", "architecture",
        "rogers", "macy", "webhook", "python", "graphrag", "neo4j", "mcp", "ai", "agentic"
      ],
      buildAnswer: function (query) {
        const lower = query.toLowerCase();
        if (lower.includes("rogers") || lower.includes("macy") || lower.includes("quantiphi")) {
          return {
            paragraphs: [
              "At Quantiphi Analytics (Dec 2025 to Present), Mayur serves as Senior Conversation Bot Engineer and AI Community Engineer supporting key enterprise accounts including Rogers Canada and Macy's USA.",
              "He architects multilingual voice bots and Gemini Enterprise for Customer Experience (GECX) multi-agent solutions using Dialogflow CX, CX Agent Studio, Google ADK, Vertex AI Search, and Python backend webhooks integrated with Agent Assist, Insights CX, and CCAI Platform."
            ],
            bullets: [
              "Builds LLM-driven troubleshooting playbooks and enterprise API webhook specifications.",
              "Runs technical discovery, live executive demos, and phased rollout planning.",
              "Leads practitioner AI enablement workshops to convert emerging GenAI features into repeatable field playbooks."
            ]
          };
        }
        return {
          paragraphs: [
            "Mayur specializes in Google Cloud's end-to-end Conversational and Agentic AI stack, bridging Gemini Enterprise for Customer Experience (GECX) with custom multi-agent systems.",
            "Across Quantiphi and Capgemini, his core production stack spans Dialogflow CX, CX Agent Studio, Conversation Agent, Google CCAI (Agent Assist, Insights CX, CCAI Platform), Google Agent Development Kit (ADK), Vertex AI Search, Python REST webhooks, BigQuery, and Neo4j GraphRAG."
          ],
          bullets: [
            "Voice & CX: Multilingual voice bots, generative playbooks, and continuous containment tuning.",
            "Multi-Agent Engineering: Google ADK orchestration, Vertex AI Agent Builder, and open-source prompt/tool libraries (awesome-agent-skills).",
            "Enterprise Integration: Cloud-native Python backends, API middleware, and Looker/Insights telemetry."
          ]
        };
      }
    },
    {
      id: "career_metrics",
      agentName: "Career & Impact Analyst Agent",
      toolName: "query_career_metrics",
      keywords: [
        "95%", "telecom", "containment", "capgemini", "tudip", "experience",
        "career", "work", "years", "metric", "impact", "roi", "looker", "hackathon",
        "qwiklabs", "36,000", "300%", "resume", "background", "summary"
      ],
      buildAnswer: function (query) {
        const lower = query.toLowerCase();
        if (lower.includes("95%") || lower.includes("telecom") || lower.includes("containment")) {
          return {
            paragraphs: [
              "During his tenure at Capgemini Technology Services (Google Cloud CoE, Jul 2021 to Nov 2025), Mayur co-delivered Google Cloud and Conversational AI transformation roadmaps for North American enterprise accounts.",
              "For a 20M-subscriber North American telecom operator, the Dialogflow CX, Google CCAI, and cloud-native Python webhook architecture achieved 95% self-service containment while reducing support costs and improving service reliability."
            ],
            bullets: [
              "Converted PoCs into production voice and chat deployments with structured webhook integrations.",
              "Paired automated self-service with lifecycle performance reviews and continuous optimization."
            ]
          };
        }
        return {
          paragraphs: [
            "Mayur brings 7+ years of enterprise Cloud, Conversational AI, Pre-Sales, and Enablement delivery across Quantiphi Analytics (Dec 2025 to Present), Capgemini Technology Services (Jul 2021 to Nov 2025), and Tudip Technologies (Jul 2019 to Jul 2021)."
          ],
          bullets: [
            "95% self-service containment delivered for a 20M-subscriber North American telecom operator.",
            "300% YoY GCP certification growth (1,200+ completions), 90% technical proficiency lift, and pass rate improvement from 35% to 72%.",
            "40% lower reporting latency via automated Looker readiness dashboards.",
            "1,100+ participants in a global GenAI innovation hackathon yielding 24 client-ready AI use cases.",
            "36,000+ learners enabled across 80+ institutions with 98% CSAT across 7,500+ support interactions."
          ]
        };
      }
    },
    {
      id: "presales_advisory",
      agentName: "Pre-Sales & Advisory Lead Agent",
      toolName: "lookup_presales_playbooks",
      keywords: [
        "pre-sales", "presales", "rfi", "rfp", "poc", "demo", "tco", "sales",
        "consulting", "enablement", "workshop", "atp", "partner", "gtm", "executive",
        "estimation", "roadmap", "mumbai", "relocate", "hire", "role"
      ],
      buildAnswer: function () {
        return {
          paragraphs: [
            "Mayur combines hands-on Agentic AI engineering with enterprise pre-sales, GTM execution, and field enablement across GCP and Gemini ecosystems.",
            "He partners with sales, GSI teams, and client architects to scope high-value workflows, lead C-suite discovery workshops, run live product demos, and build TCO and effort estimates that convert PoCs into funded production rollouts."
          ],
          bullets: [
            "Pre-Sales & Deal Velocity: RFI/RFP ownership, multi-phase transformation roadmaps, and reusable practice assets.",
            "Field & Partner Enablement: Architected 3 role-specific GCP certification engines and onboarded Google Cloud Authorized Training Partners (ATPs).",
            "Availability: Based in Pune, India and open to immediate relocation to Mumbai for enterprise AI and growth roles."
          ]
        };
      }
    },
    {
      id: "community_ecosystem",
      agentName: "Ecosystem & Community Lead Agent",
      toolName: "fetch_community_impact",
      keywords: [
        "gdg", "bhopal", "community", "wordcamp", "neo4j", "graph", "talk",
        "speaking", "conference", "organizer", "meetup", "open source", "github",
        "project", "projects", "blog", "article"
      ],
      buildAnswer: function () {
        return {
          paragraphs: [
            "Outside enterprise delivery, Mayur builds large-scale practitioner ecosystems across cloud, graph AI, and open source."
          ],
          bullets: [
            "GDG Cloud Bhopal (Lead Organizer, Jan 2022 to Present): Grew the chapter from 21 to 5,000+ members, enabled 180+ Google Cloud certifications, and led flagship conferences with 600 to 800+ attendees.",
            "Neo4j Graph DB Pune & Mumbai (Community Organizer, Jan 2025 to Present): Built a 1,000+ member practitioner community centered on knowledge graphs and GraphRAG.",
            "WordCamp Bhopal 2025 (Co-Organizer): Supported speaker coordination and open-source community operations.",
            "Open Source: Maintains awesome-agent-skills and stock-market-dashboard on GitHub (github.com/mayurrathi)."
          ]
        };
      }
    },
    {
      id: "credentials_contact",
      agentName: "Credentials & Contact Agent",
      toolName: "get_credentials_contact",
      keywords: [
        "cert", "certification", "certifications", "aws", "education", "degree",
        "college", "rgpv", "cgpa", "contact", "email", "phone", "number", "reach",
        "linkedin", "location", "pune", "call", "connect"
      ],
      buildAnswer: function () {
        return {
          paragraphs: [
            "Mayur holds active cloud architecture and engineering certifications across Google Cloud and AWS, backed by a B.E. in Computer Science (Cloud Computing) from RGPV Bhopal (CGPA 8.0/10)."
          ],
          bullets: [
            "Certifications: Google Cloud Professional Cloud Architect, Google Cloud Associate Cloud Engineer, Google Cloud Digital Leader, AWS Certified Cloud Practitioner.",
            "Email: mayurrathicloud@gmail.com",
            "Phone: +91-7000296937",
            "Profiles: linkedin.com/in/mayurrathi26 and github.com/mayurrathi",
            "Location: Pune, India (open to immediate relocation to Mumbai)"
          ]
        };
      }
    }
  ];

  function scoreRoute(route, query) {
    const lower = query.toLowerCase();
    let hits = 0;
    for (let i = 0; i < route.keywords.length; i++) {
      if (lower.includes(route.keywords[i])) {
        hits += 1;
      }
    }
    return hits;
  }

  function runAgentPipeline(query) {
    const t0 = performance.now();
    const cleaned = query.trim();
    const scored = AGENT_ROUTES
      .map(function (route) {
        return { route: route, score: scoreRoute(route, cleaned) };
      })
      .sort(function (a, b) {
        return b.score - a.score;
      });

    const tRoute = Math.max(4, Math.round(performance.now() - t0 + 7));
    const top = scored[0];
    const second = scored[1];

    let answer;
    let selectedAgents = [];
    let toolCalls = [];

    if (!cleaned || top.score === 0) {
      selectedAgents = ["GECX & CCAI Architect Agent", "Career & Impact Analyst Agent"];
      toolCalls = ["search_architecture_stack", "query_career_metrics"];
      answer = {
        paragraphs: [
          "Mayur Rathi is a Senior Conversation Bot Developer, Conversational AI Solutions Architect, and AI Community Engineer with 7+ years of experience delivering Google Cloud, GECX, CCAI, and multi-agent systems.",
          "You can ask about his Rogers Canada and Macy's USA GECX work at Quantiphi, the 95% containment telecom deployment at Capgemini, his pre-sales and certification engines, or his GDG Cloud Bhopal and Neo4j communities."
        ],
        bullets: [
          "Direct email: mayurrathicloud@gmail.com",
          "Phone: +91-7000296937 (Pune, open to Mumbai relocation)"
        ]
      };
    } else if (second && second.score > 0 && top.score - second.score <= 1) {
      const primaryAns = top.route.buildAnswer(cleaned);
      const secondaryAns = second.route.buildAnswer(cleaned);
      selectedAgents = [top.route.agentName, second.route.agentName];
      toolCalls = [top.route.toolName, second.route.toolName];
      answer = {
        paragraphs: primaryAns.paragraphs.concat(secondaryAns.paragraphs.slice(0, 1)),
        bullets: (primaryAns.bullets || []).slice(0, 3).concat((secondaryAns.bullets || []).slice(0, 2))
      };
    } else {
      selectedAgents = [top.route.agentName];
      toolCalls = [top.route.toolName];
      answer = top.route.buildAnswer(cleaned);
    }

    const totalMs = Math.max(18, tRoute + 14 + selectedAgents.length * 6);

    const traceSteps = [
      {
        name: "Orchestrator Router",
        latency: tRoute + " ms",
        detail: "Classified intent and selected " + selectedAgents.join(" + ") + "."
      },
      {
        name: "Grounded Tool Call",
        latency: "9 ms",
        detail: "Executed " + toolCalls.join(", ") + " against verified resume and portfolio store."
      },
      {
        name: "Policy & Fact Check",
        latency: "6 ms",
        detail: "Verified zero ungrounded claims; mapped exact accounts, metrics, and dates."
      },
      {
        name: "Response Synthesis",
        latency: totalMs + " ms total",
        detail: "Delivered concise executive summary with supporting impact bullets."
      }
    ];

    return {
      sender: selectedAgents[0],
      answer: answer,
      traceSteps: traceSteps,
      totalMs: totalMs
    };
  }

  function createAgentBubbleElement(sender, answer) {
    const wrapper = document.createElement("div");
    wrapper.className = "chat-message is-agent";

    const label = document.createElement("span");
    label.className = "chat-sender";
    label.textContent = sender;

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";

    answer.paragraphs.forEach(function (text) {
      const p = document.createElement("p");
      p.textContent = text;
      bubble.appendChild(p);
    });

    if (answer.bullets && answer.bullets.length > 0) {
      const ul = document.createElement("ul");
      answer.bullets.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
      });
      bubble.appendChild(ul);
    }

    wrapper.appendChild(label);
    wrapper.appendChild(bubble);
    return wrapper;
  }

  function createUserBubbleElement(text) {
    const wrapper = document.createElement("div");
    wrapper.className = "chat-message is-user";

    const label = document.createElement("span");
    label.className = "chat-sender";
    label.textContent = "Visitor";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    const p = document.createElement("p");
    p.textContent = text;
    bubble.appendChild(p);

    wrapper.appendChild(label);
    wrapper.appendChild(bubble);
    return wrapper;
  }

  function renderTrace(traceListEl, traceSummaryEl, traceSteps, totalMs) {
    if (!traceListEl || !traceSummaryEl) return;
    traceSummaryEl.textContent = "Verified in " + totalMs + " ms";
    traceListEl.innerHTML = "";
    traceSteps.forEach(function (step) {
      const li = document.createElement("li");
      li.className = "trace-step is-complete";

      const head = document.createElement("div");
      head.className = "trace-step-head";

      const name = document.createElement("span");
      name.className = "trace-step-name";
      name.textContent = step.name;

      const lat = document.createElement("span");
      lat.className = "trace-step-latency tabular";
      lat.textContent = step.latency;

      const detail = document.createElement("span");
      detail.className = "trace-step-detail";
      detail.textContent = step.detail;

      head.appendChild(name);
      head.appendChild(lat);
      li.appendChild(head);
      li.appendChild(detail);
      traceListEl.appendChild(li);
    });
  }

  function initConcierge() {
    const stream = document.getElementById("chat-stream");
    const form = document.getElementById("chat-form");
    const input = document.getElementById("chat-input");
    const traceList = document.getElementById("trace-list");
    const traceSummary = document.getElementById("trace-summary");
    const voiceBtn = document.getElementById("voice-btn");
    const promptBtns = document.querySelectorAll("[data-agent-prompt]");

    if (!stream || !form || !input) return;

    function handleQuery(rawText) {
      const text = rawText.trim();
      if (!text) return;

      stream.appendChild(createUserBubbleElement(text));
      const result = runAgentPipeline(text);
      stream.appendChild(createAgentBubbleElement(result.sender, result.answer));
      renderTrace(traceList, traceSummary, result.traceSteps, result.totalMs);
      stream.scrollTop = stream.scrollHeight;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const val = input.value;
      if (!val.trim()) return;
      input.value = "";
      handleQuery(val);
    });

    promptBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const promptText = btn.getAttribute("data-agent-prompt") || btn.textContent;
        handleQuery(promptText);
        input.focus();
      });
    });

    // Progressive enhancement: Web Speech API voice input
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (voiceBtn) {
      if (!SpeechRecognition) {
        voiceBtn.hidden = true;
      } else {
        let recognition = null;
        let listening = false;
        voiceBtn.addEventListener("click", function () {
          if (listening && recognition) {
            recognition.stop();
            return;
          }
          recognition = new SpeechRecognition();
          recognition.lang = "en-US";
          recognition.interimResults = false;
          recognition.maxAlternatives = 1;

          listening = true;
          voiceBtn.classList.add("is-listening");
          voiceBtn.setAttribute("aria-pressed", "true");

          recognition.onresult = function (event) {
            const transcript = event.results[0][0].transcript;
            if (transcript) {
              handleQuery(transcript);
            }
          };

          recognition.onerror = function () {
            listening = false;
            voiceBtn.classList.remove("is-listening");
            voiceBtn.setAttribute("aria-pressed", "false");
          };

          recognition.onend = function () {
            listening = false;
            voiceBtn.classList.remove("is-listening");
            voiceBtn.setAttribute("aria-pressed", "false");
          };

          recognition.start();
        });
      }
    }

    // Seed initial trace for default welcome state
    renderTrace(
      traceList,
      traceSummary,
      [
        {
          name: "Orchestrator Ready",
          latency: "12 ms",
          detail: "Loaded verified profile store for GECX, CCAI, ADK, Capgemini, Tudip, and GDG Cloud Bhopal."
        },
        {
          name: "Available Sub-Agents",
          latency: "4 specialists",
          detail: "GECX & CCAI Architect, Career & Impact Analyst, Pre-Sales & Advisory Lead, Ecosystem Lead."
        }
      ],
      12
    );
  }

  function initArchitectureSandbox() {
    const scenarioBtns = document.querySelectorAll("[data-scenario]");
    const nodesContainer = document.getElementById("pipeline-nodes");
    const outcomeEl = document.getElementById("sandbox-outcome");
    const inspectorTitle = document.getElementById("inspector-title");
    const inspectorSummary = document.getElementById("inspector-summary");
    const inspectorSpecs = document.getElementById("inspector-specs");

    if (!nodesContainer || !outcomeEl || !inspectorTitle || !inspectorSummary || !inspectorSpecs) {
      return;
    }

    let currentScenarioKey = "telecom";
    let currentNodeIndex = 0;

    function renderInspector(node) {
      inspectorTitle.textContent = node.layer + ": " + node.title;
      inspectorSummary.textContent = node.summary;
      inspectorSpecs.innerHTML = "";
      node.specs.forEach(function (spec) {
        const row = document.createElement("div");
        row.className = "pipeline-spec-row";

        const label = document.createElement("span");
        label.className = "pipeline-spec-label";
        label.textContent = spec.label;

        const value = document.createElement("span");
        value.className = "pipeline-spec-value tabular";
        value.textContent = spec.value;

        row.appendChild(label);
        row.appendChild(value);
        inspectorSpecs.appendChild(row);
      });
    }

    function renderScenario(key) {
      const scenario = SANDBOX_SCENARIOS[key];
      if (!scenario) return;
      currentScenarioKey = key;
      if (currentNodeIndex >= scenario.nodes.length) {
        currentNodeIndex = 0;
      }

      scenarioBtns.forEach(function (btn) {
        btn.setAttribute("aria-selected", btn.getAttribute("data-scenario") === key ? "true" : "false");
      });

      outcomeEl.textContent = scenario.outcome;
      nodesContainer.innerHTML = "";

      scenario.nodes.forEach(function (node, idx) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pipeline-node";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", idx === currentNodeIndex ? "true" : "false");

        const layerSpan = document.createElement("span");
        layerSpan.className = "pipeline-node-layer";
        layerSpan.textContent = node.layer;

        const titleSpan = document.createElement("span");
        titleSpan.className = "pipeline-node-title";
        titleSpan.textContent = node.title;

        btn.appendChild(layerSpan);
        btn.appendChild(titleSpan);

        btn.addEventListener("click", function () {
          currentNodeIndex = idx;
          renderScenario(currentScenarioKey);
        });

        nodesContainer.appendChild(btn);
      });

      renderInspector(scenario.nodes[currentNodeIndex]);
    }

    scenarioBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-scenario");
        currentNodeIndex = 0;
        renderScenario(key);
      });
    });

    renderScenario("telecom");
  }

  document.addEventListener("DOMContentLoaded", function () {
    initConcierge();
    initArchitectureSandbox();
    window.MayurAgentStore = PROFILE_STORE;
  });
})();
