/* Node/edge schema for the interactive mind-map (R9). Single source of truth (R8).
   Hierarchy (F6, deepened 2026-08-23 per Marc's request to stop Skills crowding):
   hub > primary (About/Experience/Projects/Skills/Certifications/Books/Contact)
       > secondary (individual projects under Projects; skill categories under Skills)
       > leaf/link. */
const GRAPH = {
  nodes: [
    {
      id: 'hub', label: 'Marc Massa Capó', kind: 'hub', image: 'assets/brand/hub.png',
      detail: {
        title: 'Marc Massa Capó', teaser: 'Senior AI Automation Engineer',
        body: 'Palma de Mallorca · Remote. Building the infrastructure that lets AI agents run in production, not just demos.'
      }
    },

    {
      id: 'about', label: 'About', kind: 'primary', image: 'assets/icons/about.svg',
      detail: {
        title: 'About', teaser: 'Senior AI Automation Engineer · Platform Engineering',
        body: '5+ years in cloud infrastructure and automation. Senior DevOps & Platform Engineer specializing in Multi-Agent Systems, LLM security, and GenAI platform engineering — now applying that platform experience as a Senior AI Automation Engineer. Hands-on production experience with microservices and monoliths, AI services like Gemini Enterprise and implementing CI/CD platforms, not just certifications.'
      }
    },

    {
      id: 'experience', label: 'Experience', kind: 'primary', image: 'assets/icons/experience.svg',
      detail: {
        title: 'Experience', teaser: '7+ years — Appfire',
        body: 'Career timeline, cloud infra and automation track record.',
        timeline: [
          {
            role: 'Senior AI Automation Engineer', company: 'Appfire · Palma (remote)', dates: 'Oct 2026 - Current',
            bullets: []
          },
          {
            role: 'Senior DevOps Engineer', company: 'Indra · Palma (Remote)', dates: 'Feb 2023 – Oct 2026',
            bullets: [
              'CI/CD automation (Jenkins/GitLab) platform to deploy in cloud native or monoliths',
              'Created SecurIT and Hypermove (see Projects)',
              'Fixed the finOps improving reliability and increasing clients to the platform which went from negative to positive numbres.',
              'Mentoring new members to avoid siloing and improve the onboarding process'
            ]
          },
          {
            role: 'DevOps Engineer', company: 'RIU Hotels · Palma', dates: 'Jun 2021 – Feb 2023',
            bullets: [
              'OpenShift orchestration for containerizing critical services — +50% resilience',
              'Ansible + Jenkins automation — -25% human error'
            ]
          },
          {
            role: 'Systems Operator', company: ' RIU Hotels · Palma', dates: 'Mar 2019 - Jun 2021',
            bullets: [
              'Deploy monitoring and reducing time-to-response in SLA',
              'Automating manual daily tasks',
              'Deploying new versions to production',
              'Implementing new servers for new openings until production ready'
            ]
          }
        ]
      }
    },

    {
      id: 'projects', label: 'Projects', kind: 'primary', image: 'assets/icons/projects.svg',
      detail: { title: 'Projects', teaser: 'Talayot, OpenLab, Proxffic, SecurIT, Hypermove, Harness', body: 'Click a connected node to see each project in depth.' }
    },

    {
      id: 'skills', label: 'Skills', kind: 'primary', image: 'assets/icons/skills.svg',
      detail: {
        title: 'Skills', teaser: 'Stack across cloud, AI infra, and automation — plus how I actually work',
        body: 'Real hands-on tools, not just certifications. Click a category to see the tools in it and how each one shows up in my day-to-day work.'
      }
    },

    {
      id: 'certifications', label: 'Certifications', kind: 'primary', image: 'assets/icons/certifications.svg',
      detail: {
        title: 'Certifications', teaser: 'Google Skills (Gold League, both profiles) + infrastructure & AI foundations',
        body: 'Education: Sys. Admin and Networking (ASIR), Sant Josep Obrer. Every badge below is real and dated — pulled directly from my two Google Skills profiles.',
        certGroups: [
          {
            category: 'Gemini Enterprise Agent Platform — Governance & Security (2026)', items: [
              'Govern Agent Access with Gemini Enterprise Agent Platform', 'Secure your Agents with Gemini Enterprise Agent Platform',
              'Govern agents with Agent Gateway, Agent Registry, and Policies', 'Model Armor: Securing AI Deployments',
              'Deploy Gemini Enterprise with Workspace Data Sources and Model Armor'
            ]
          },
          {
            category: 'Gemini Enterprise Agent Platform — Deployment & Search (2026)', items: [
              'Improve Agent Search Results on Agent Platform', 'Agent Search UI configurations on Agent Platform',
              'Deploy the Gemini Enterprise app to Transform Enterprises', 'Deploy Multi-Agent Systems with Gemini Enterprise Agent Platform',
              'Plan Change Management for Gemini Enterprise Deployments', 'Add Agents to Gemini Enterprise',
              'Accelerate Knowledge Exchange with Gemini Enterprise', 'Introduction to Gemini Enterprise',
              'Create Your First Gemini Enterprise Application', 'Enterprise Agents and Use Cases'
            ]
          },
          {
            category: 'Agent Development Kit (ADK) & Agent Fundamentals (2026)', items: [
              'Engineer AI Agents with Agent Development Kit (ADK)', 'Build Your First Agent with Agent Development Kit (ADK)',
              'Build Agents with Agent Development Kit (ADK)', 'Agent Fundamentals', 'Introduction to AI Agents',
              'Use a Third-Party Identity Provider with Workforce Identity Federation'
            ]
          },
          {
            category: 'Generative AI Foundations (2023)', items: [
              'Introduction to Generative AI', 'Introduction to Large Language Models', 'Introduction to Responsible AI',
              'Generative AI Fundamentals', 'Introduction to Vertex AI Studio', 'Introduction to Image Generation',
              'Create Image Captioning Models', 'Transformer Models and BERT Model', 'Attention Mechanism', 'Encoder-Decoder Architecture'
            ]
          },
          {
            category: 'Gen AI: Navigate & Transform series (2026)', items: [
              'Gen AI Agents: Transform Your Organization', 'Gen AI Apps: Transform Your Work',
              'Gen AI: Navigate the Landscape', 'Gen AI: Unlock Foundational Concepts', 'Gen AI: Beyond the Chatbot'
            ]
          },
          {
            category: 'Infrastructure & Networking', items: [
              'Implementing Cloud Load Balancing for Compute Engine', 'RHCSA (Red Hat Certified)', 'CCNA (Cisco Networking)',
              'K8s for IT Admin (LinkedIn)', 'Snyk Security for Devs', 'Security Monitoring'
            ]
          },
          {
            category: 'AI Foundations (external)', items: [
              'CS50 AI with Python — Harvard/edX (2026)', 'Orchestrating Workflows for GenAI — DeepLearning.AI',
              'Claude Code: Agentic Coding — DeepLearning.AI'
            ]
          }
        ],
        links: [
          { label: 'Google Skills — work profile (Gold League)', url: 'https://partner.skills.google/public_profiles/233d475a-59ee-4c93-946f-c3b893ae5375' },
          { label: 'Google Skills — personal profile (Gold League)', url: 'https://www.skills.google/public_profiles/38b79667-4fb6-4ebc-aa2c-49376698ba1a' }
        ]
      }
    },

    {
      id: 'books', label: 'Books', kind: 'primary', image: 'assets/icons/books.svg',
      detail: {
        title: 'Books', teaser: 'Currently reading — an ongoing list, not a finished one',
        body: 'What I\'m actively reading right now to go deeper — a short, honest, in-progress list, not padded out for show.',
        booksList: [
          { name: 'AI Engineering', author: 'Chip Huyen', note: 'Currently reading — practical foundations for building real AI/LLM applications' },
          { name: 'The Software Engineer\'s Guidebook', author: 'Gergely Orosz', note: 'Currently reading — navigating technical and career growth as a senior engineer' },
          { name: 'The Effective Software Engineer', author: 'Addy Osmani', note: 'Finished — practical strategies for becoming a more effective engineer' },
          { name: 'Designing Machine Learning Systems', author: 'Chip Huyen', note: 'Currently reading — practical foundations for building real AI/LLM applications' }
        ]
      }
    },

    {
      id: 'contact', label: 'Contact', kind: 'primary', image: 'assets/icons/contact.svg',
      detail: { title: 'Contact', teaser: 'GitHub, Ko-fi, LinkedIn', body: 'Connected nodes open directly — no detail panel for pure links.' }
    },

    // Projects (secondary tier, under "Projects")
    {
      id: 'securit', label: 'SecurIT', kind: 'secondary', image: 'assets/icons/securit.svg',
      detail: {
        title: 'SecurIT', teaser: 'Sole developer, end-to-end — adopted across 30+ teams at Indra',
        status: 'Production — actively maintained, sole developer',
        body: 'Kubernetes-native DevSecOps compliance platform centralizing every analysis and test result of a product — SonarQube, Trivy, SBOM (CycloneDX/SPDX), Dependency-Check — into a single place. AI-powered (Google ADK/Gemini) license mitigation.',
        approach: 'Each scanner writes into a common schema in PostgreSQL, so one dashboard reasons over SAST, SCA, and SBOM data without re-implementing any of the underlying tools. The AI licensing-mitigation layer runs as a bounded advisory step, not an autonomous approver — every suggestion is reviewed by a human before it reaches a merge.',
        challenge: 'Getting 30+ teams to trust one source of truth meant the schema had to survive scanner version drift without breaking dashboards — solved by normalizing each tool\'s raw output into a stable internal format at ingestion time, so upstream tool changes never leak into the UI.',
        stack: 'Python · TypeScript · React · PostgreSQL · Kubernetes', metric: 'Adopted across 30+ product teams at Indra — review cycles cut from days to hours'
      }
    },
    
    {
      id: 'talayot', label: 'Talayot', kind: 'secondary', flagship: true, image: 'assets/icons/talayot-mark-small.svg',
      detail: {
        diagrams: [ { src: 'assets/diagrams/talayot-evidence.svg', caption: 'Talayot — release evidence', description: 'Existing scanner reports are normalized into one findings model, findings are closed by recorded decisions, and the release freezes the findings, SBOM, OpenVEX and original reports in a hashed evidence package.' } ],
        title: 'Talayot', teaser: 'Personal project — SecurIT\'s successor, rebuilt as a self-hosted product',
        status: 'v2.0.0 released — actively developed, sole developer',
        body: 'Self-hosted platform that turns the security reports a team already produces — SBOM (CycloneDX/SPDX), Trivy, Grype, SonarQube, SARIF, Dependency-Check — into the evidence behind each software release: what was analysed, who decided what and why, and a frozen, hashed package to hand to the customer.',
        approach: 'Reports are recognised by their content, not their file name, and normalised into one findings model in PostgreSQL. Every finding is closed by a recorded decision — reason, author, expiry — rather than a status flag. A release freezes all of it into an evidence package: the findings, an SBOM, an OpenVEX document and the original reports, each with its SHA-256.',
        challenge: 'Evidence only counts if it cannot drift after the fact. A frozen release is immutable, anything discovered later is reported alongside it instead of rewriting it, and uploads are strictly allow-listed — a field the schema does not know is rejected with its exact path, not silently stored.',
        stack: 'Python · Flask · TypeScript · PostgreSQL · Redis · Docker · Kubernetes', metric: 'Reads 10+ report formats · 7,600+ backend and 2,300+ frontend tests behind a single gate · read-only public demo',
        links: [
          { label: 'talayot.eu', url: 'https://talayot.eu' }
        ]
      }
    },

    {
      id: 'openlab', label: 'OpenLab', kind: 'secondary', image: 'assets/icons/openlab.svg',
      detail: {
        diagrams: [ { src: 'assets/diagrams/openlab-evaluation.svg', caption: 'OpenLab — local evaluation capabilities', description: 'Four independent capabilities: measure agent sessions, evaluate changes, compare local models, and inspect the repository context loaded by an agent.' } ],
        title: 'OpenLab', teaser: 'Personal project — a local workbench to measure coding agents and models with evidence',
        status: 'Actively developed — sole developer, public demo',
        body: 'A workbench that runs entirely on your own machine and answers four questions with evidence: what your coding-agent sessions cost and how often they pass, whether a change to an agent improves its results, which local model answers better (Ollama), and which instructions, skills and hooks a repository loads into an agent. Agent profiles run in Docker; the examples cover LangGraph, LangChain and PyTorch.',
        approach: 'The Python package has no runtime dependencies beyond the standard library, and one command (`olab`) serves the workbench and drives every evaluation, so it installs wherever an agent runs. The interface is bilingual (Spanish and English) and built with plain TypeScript and esbuild.',
        stack: 'Python · TypeScript · Docker · Ollama',
        metric: '2,290 automated tests · everything runs locally',
        links: [
          { label: 'Public demo', url: 'https://open-lab-demo.vercel.app/' }
        ]
      }
    },

    {
      id: 'proxffic', label: 'Proxffic', kind: 'secondary', image: 'assets/icons/proxffic.svg',
      detail: {
        poster: { editorial: 'assets/project-cards/project-map-light.png', industrial: 'assets/project-cards/project-map-dark.png', url: 'https://github.com/marcmassa/proxffic' },
        diagrams: [ { src: 'assets/diagrams/proxffic-simulation.svg', caption: 'Proxffic — conceptual mobility simulation', description: 'Road network and scenario inputs feed the simulator; control options include traffic light policies and diversions, and the citizen view displays simulated alerts and alternative-route links. This is a prototype, not a deployed traffic-control system.' } ],
        title: 'Proxffic', teaser: 'GDG Mallorca hackathon — a real-time traffic control centre for Palma and Mallorca',
        status: 'Open source (MIT) — public demo',
        body: 'Simulates the road network of Palma and the rest of Mallorca, detects bottlenecks, regulates traffic lights (manual, fast discharge of a saturated junction, queue-pressure adaptive and corridor green waves) and diverts traffic with variable message signs, across five scenarios from the morning rush to rain on the Ma-20. An installable citizen view shows live alerts, says who ordered each diversion and hands the alternative route to Google Maps or Apple Maps, and from the phone to Android Auto or CarPlay.',
        approach: 'With a Google key, each corridor follows the real street geometry from the Routes API, split into normal, slow and jammed stretches, and the measured delay feeds the simulation. Without one, a vector map of its own keeps the demo working for anyone, with no sign-up.',
        stack: 'TypeScript · React · Vite · Express · WebSockets · Google Maps Platform',
        links: [
          { label: 'Control panel', url: 'https://proxffic.vercel.app' },
          { label: 'Citizen view', url: 'https://proxffic.vercel.app/ciutada/' },
          { label: 'Source on GitHub', url: 'https://github.com/marcmassa/proxffic' }
        ]
      }
    },

    {
      id: 'hypermove', label: 'Hypermove', kind: 'secondary', image: 'assets/icons/hypermove.svg',
      detail: {
        title: 'Hypermove', teaser: 'Developer, Product Owner & architect — VMware Exit migration solution',
        status: 'Production — company-wide standard tool',
        body: 'End-to-end VMware Exit platform, owned across the full lifecycle — architecture, product direction, and implementation: concurrent batch migration engine, automated IaC generation (K8s/Helm/Terraform), a D3 topology map with VLAN visualization, and real-time SSE log streaming.',
        approach: 'The Go migration engine and the IaC-generation layer are kept deliberately decoupled, so a failed migration batch can never corrupt the Helm/Terraform output already generated for the batches that succeeded.',
        challenge: 'Real-time visibility was the hard part to get right: SSE log streaming plus a D3 topology map with VLAN visualization, so operators could watch a live migration in progress instead of tailing logs blind — that observability is what got it adopted company-wide instead of staying a personal tool.',
        stack: 'Go · React · Kubernetes · Terraform', metric: 'Full company-wide adoption as Indra\'s standard vSphere → Kubernetes migration tool'
      }
    },

    {
      id: 'harness', label: 'Harness Dashboard', kind: 'secondary', image: 'assets/icons/harness.svg',
      detail: {
        poster: { editorial: 'assets/project-cards/project-graph-light.png', industrial: 'assets/project-cards/project-graph-dark.png', url: 'https://github.com/marcmassa/harness-manager' },
        diagrams: [ { src: 'assets/diagrams/harness-dashboard.svg', caption: 'Harness Dashboard — architecture visibility', description: 'The developer opens a workspace, discovers agent architecture and specifications, visualizes relationships in the IDE, and navigates to source and specs for review.' } ],
        title: 'Harness Dashboard', teaser: 'Creator & maintainer — 2.3k+ installs on Open-VSX',
        status: 'Open-source — actively maintained',
        body: 'VS Code/IDE extension for visualizing and developing AI architectures on a graphical whiteboard. Part of the open-source Harness SDD Framework — a spec-driven development template for structured AI-human collaboration.',
        stack: 'TypeScript', metric: '2.3k+ installs on Open-VSX',
        links: [
          { label: 'View on Open-VSX', url: 'https://open-vsx.org/extension/marcmassacapo/harness-dashboard-vscode' },
          { label: 'Source on GitHub', url: 'https://github.com/marcmassa/harness-manager' }
        ]
      }
    },

    {
      id: 'framework', label: 'SMFF', kind: 'secondary', image: 'assets/icons/framework.svg',
      detail: {
        poster: { editorial: 'assets/project-cards/project-flow-light.png', industrial: 'assets/project-cards/project-flow-dark.png', url: 'https://github.com/marcmassa/harness-sdd-template' },
        title: 'SMFF — Small Modular Factory Framework', teaser: 'The methodology this very portfolio was built with — and this is a live example of it',
        status: 'Open-source — living methodology, used to build this site',
        body: 'An open-source template for structuring a repo so AI agents can work in it autonomously, traceably, and verifiably — combining four ideas: Harness Engineering (the repo IS the system — AGENTS.md, specs/, progress/ as shared memory instead of a person\'s head or a chat log), Spec-Driven Development (no code before requirements → design → tasks are written and approved), a Human-in-the-Loop gate (a human reviews and approves every spec before implementation starts — no exceptions, even when the agent disagrees), and Context Engineering (state lives on disk, not in the conversation — a new session reads one distilled file instead of re-deriving history from a growing transcript, which keeps inference cost flat instead of scaling with conversation length). It also standardizes on the emerging AGENTS.md convention for cross-CLI agent instructions, with subagents (harness/spec-author/implementer/reviewer), skills loaded via progressive disclosure, and lifecycle hooks — one manifest (`agentic.json`) rendered into whichever CLI is actually running (Claude Code, Codex, Cursor, Gemini CLI, opencode, Antigravity). This site is a live example, not a demo: every round of feedback in this conversation became a spec update in `specs/portfolio-site/`, reviewed before I (the agent) touched the code — including a local/global steering pilot — `portfolio/` carries its own local guardrails on top of the project\'s global rules.',
        stack: 'Bash · JSON manifest · Python renderer',
        diagrams: [
          { src: 'assets/diagrams/harness-engineering.svg', caption: 'Harness Engineering — the four pillars', description: 'The repository is the system, spec-driven development, operational memory, and executable verification.' },
          { src: 'assets/diagrams/sdd-flow.svg', caption: 'Spec-Driven Development — the lifecycle', description: 'Pending feature, spec_ready, human review and approval, implementation in_progress, and done after check.sh succeeds. Requirements use EARS notation.' },
          { src: 'assets/diagrams/hitl-gate.svg', caption: 'Human-in-the-Loop — the approval gate in detail', description: 'The spec-author prepares requirements.md, design.md and tasks.md; the human either approves or requests changes and the spec-author resubmits.' },
          { src: 'assets/diagrams/context-engineering.svg', caption: 'Context engineering — why state lives on disk', description: 'The diagram contrasts re-reading a growing chat transcript with targeting repository files that contain distilled decisions and progress.' },
          { src: 'assets/diagrams/agent-architecture.svg', caption: 'AI agent standards — AGENTS.md, subagents, hooks', description: 'AGENTS.md and agentic.json coordinate the subagents, skills, hooks and CLI adapters shown in the framework design.' }
        ],
        links: [
          { label: 'Harness Dashboard (companion VS Code extension)', url: 'https://open-vsx.org/extension/marcmassacapo/harness-dashboard-vscode' },
          { label: 'Source on GitHub', url: 'https://github.com/marcmassa/harness-sdd-template' }
        ]
      }
    },

    {
      id: 'kiro', label: 'Kiro Task Manager', kind: 'secondary', image: 'assets/icons/kiro.svg',
      detail: {
        poster: { editorial: 'assets/project-cards/project-board-light.png', industrial: 'assets/project-cards/project-board-dark.png', url: 'https://github.com/marcmassa/kiro-task-manager' },
        diagrams: [ { src: 'assets/diagrams/kiro-workflow.svg', caption: 'Kiro Task Manager — agent-assisted tasks', description: 'Tasks move through the Kanban board. Agents interact via the bundled MCP server, feedback and human review precede closure, and completed tasks feed the productivity view.' } ],
        title: 'Kiro Task Manager', teaser: 'Built during an AWS-Spain Kiro workshop but went beyond',
        status: 'Completed — workshop project, scope went beyond the brief',
        body: 'Kanban-style task management web app with a Spanish-language UI — three columns (Por Hacer / En Progreso / Completadas) plus a productivity analytics dashboard. Single-package monorepo (no separate bundler config); ships its own MCP server.',
        approach: 'Kept to a single-package monorepo with no separate bundler config, to move fast under workshop time pressure — the productivity analytics dashboard and its own bundled MCP server went beyond what the workshop actually asked for.',
        challenge: 'Shipping an MCP server alongside the app itself, inside workshop time constraints, meant learning the protocol hands-on rather than from docs — that experience now directly informs how I evaluate agent tooling at work.',
        stack: 'Bun · Elysia · React · Tailwind · SQLite',
        links: [{ label: 'Source on GitHub', url: 'https://github.com/marcmassa/kiro-task-manager' }]
      }
    },

    // Skill categories (secondary tier, under "Skills") — R9/F6 restructure, 2026-08-23:
    // was skills → skill (30+ leaves crowding one node), now skills → category → skill.
    {
      id: 'cat-cloud-ai', label: 'Cloud & AI Platforms', kind: 'secondary', image: 'assets/icons/cat-cloud.svg',
      detail: {
        title: 'Cloud & AI Platforms', teaser: 'Where the infrastructure and the AI stack meet',
        body: 'Click a connected node for how each one shows up in my work.',
        skillsList: [
          { name: 'GCP', note: 'By far my primary cloud — Compute Engine, Cloud SQL, Load Balancing, Cloud Run, GKE, and IaC-managed infrastructure end to end' },
          { name: 'GKE', note: 'Operating production workloads on Google Kubernetes Engine' },
          { name: 'Gemini Enterprise Agent Platform', note: 'AI platform work — model serving & agent orchestration (Vertex AI\'s current branding post Cloud Next 2026)' },
          { name: 'Azure', note: 'Cloud infrastructure and services on Microsoft Azure' },
          { name: 'OpenShift', note: 'Enterprise Kubernetes — used at RIU Hotels to containerize critical services (+50% resilience)' }
        ]
      }
    },

    {
      id: 'cat-ai-agents', label: 'AI Coding Agents & CLIs', kind: 'secondary', image: 'assets/icons/agent-cli.svg',
      detail: {
        title: 'AI Coding Agents & CLIs', teaser: 'Hands-on, not just aware of them',
        body: 'The tools I actually drive day to day — this portfolio itself is proof of the first one.',
        skillsList: [
          { name: 'Claude Code', note: 'Built this portfolio\'s interactive graph and its Harness SDD framework tooling end-to-end' },
          { name: 'GitHub Copilot', note: 'Daily coding assistant across projects' },
          { name: 'Gemini CLI', note: 'One of the CLIs the Harness SDD Framework renders adapters for — used hands-on, not just supported' },
          { name: 'Kiro CLI', note: 'Used at the AWS-Spain workshop that produced Kiro Task Manager' }
        ]
      }
    },

    {
      id: 'cat-automation', label: 'Automation & Agentic AI', kind: 'secondary', image: 'assets/icons/cat-automation.svg',
      detail: {
        title: 'Automation & Agentic AI', teaser: 'From deterministic pipelines to agent-assisted flows',
        body: 'Click a connected node for how each one shows up in my work.',
        skillsList: [
          { name: 'n8n', note: 'Workflow automation, from deterministic pipelines to agent-assisted flows' },
          { name: 'MCP', note: 'Connecting agent workflows to real tools and data via the Model Context Protocol' }
        ]
      }
    },

    {
      id: 'cat-containers-iac', label: 'Container Orchestration & IaC', kind: 'secondary', image: 'assets/icons/cat-containers.svg',
      detail: {
        title: 'Container Orchestration & IaC', teaser: 'Declarative infra, GitOps-delivered',
        body: 'Click a connected node for how each one shows up in my work.',
        skillsList: [
          { name: 'Kubernetes', note: 'Container orchestration across cloud and on-prem environments' },
          { name: 'Terraform', note: 'Infrastructure as code for reproducible cloud provisioning' },
          { name: 'Argo CD', note: 'GitOps continuous delivery for Kubernetes, paired with Terraform for declarative infra' },
          { name: 'GitOps', note: 'Git as the single source of truth for infra and config state' }
        ]
      }
    },

    {
      id: 'cat-cicd', label: 'CI/CD & Version Control', kind: 'secondary', image: 'assets/icons/cat-cicd.svg',
      detail: {
        title: 'CI/CD & Version Control', teaser: 'Pipeline automation across every project',
        body: 'Click a connected node for how each one shows up in my work.',
        skillsList: [
          { name: 'Jenkins', note: 'CI/CD pipeline automation at Indra, primarily for Kubernetes deployments' },
          { name: 'GitLab CI', note: 'Pipeline automation across Indra projects, alongside Jenkins' },
          { name: 'GitHub Actions', note: 'CI/CD for open-source projects, including Harness Dashboard' },
          { name: 'Azure DevOps', note: 'Pipelines and work-item tracking on Microsoft\'s DevOps suite' }
        ]
      }
    },

    {
      id: 'cat-languages', label: 'Languages', kind: 'secondary', image: 'assets/icons/cat-languages.svg',
      detail: {
        title: 'Languages', teaser: 'What I actually shipped each one in',
        body: 'Click a connected node for how each one shows up in my work.',
        skillsList: [
          { name: 'Python', note: 'SecurIT\'s backend and automation tooling' },
          { name: 'TypeScript', note: 'SecurIT frontend and the Harness Dashboard extension' },
          { name: 'Go', note: 'Hypermove\'s migration engine and backend services' }
        ]
      }
    },

    {
      id: 'cat-ticketing', label: 'Ticketing & Task Management', kind: 'secondary', image: 'assets/icons/cat-ticketing.svg',
      detail: {
        title: 'Ticketing & Task Management', teaser: 'Tools and methodology, day to day',
        body: 'Click a connected node for how each one shows up in my work.',
        skillsList: [
          { name: 'Jira', note: 'Daily ticketing and workflow tracking across teams' },
          { name: 'EasyVista', note: 'ITSM ticketing for infrastructure and support requests' },
          { name: 'OpenProject', note: 'Project management and planning' },
          { name: 'ITIL', note: 'Working within ITIL-aligned service management practices' },
          { name: 'Agile / Kanban', note: 'Day-to-day delivery workflow across teams' }
        ]
      }
    },

    {
      id: 'cat-soft-skills', label: 'Soft Skills', kind: 'secondary', image: 'assets/icons/cat-soft.svg',
      detail: {
        title: 'Soft Skills', teaser: 'How I actually work with people, not just tools',
        body: 'Click a connected node for how each one shows up in my work.',
        skillsList: [
          { name: 'Ownership', note: 'Taking a project from architecture to production alone and owning the outcome (SecurIT, Hypermove)' },
          { name: 'Cross-team collaboration', note: 'Partnering across DevOps, business development, and client-facing teams to land shared wins' },
          { name: 'Build-vs-buy judgment', note: 'Evaluating market alternatives honestly before deciding to build in-house (SecurIT)' },
          { name: 'Technical documentation', note: 'Structuring collaboration between humans and AI agents (Harness SDD Framework)' }
        ]
      }
    },

    // Skill leaves — Cloud & AI Platforms
    { id: 'skill-gcp', label: 'GCP', kind: 'leaf', parent: 'cat-cloud-ai' },
    { id: 'skill-gke', label: 'GKE', kind: 'leaf', parent: 'cat-cloud-ai' },
    { id: 'skill-gemini', label: 'Gemini Enterprise Agent Platform', kind: 'leaf', parent: 'cat-cloud-ai' },
    { id: 'skill-azure', label: 'Azure', kind: 'leaf', parent: 'cat-cloud-ai' },
    { id: 'skill-openshift', label: 'OpenShift', kind: 'leaf', parent: 'cat-cloud-ai' },
    // Skill leaves — AI Coding Agents & CLIs
    { id: 'skill-claudecode', label: 'Claude Code', kind: 'leaf', parent: 'cat-ai-agents' },
    { id: 'skill-copilot', label: 'GitHub Copilot', kind: 'leaf', parent: 'cat-ai-agents' },
    { id: 'skill-geminicli', label: 'Gemini CLI', kind: 'leaf', parent: 'cat-ai-agents' },
    { id: 'skill-kirocli', label: 'Kiro CLI', kind: 'leaf', parent: 'cat-ai-agents' },
    // Skill leaves — Automation & Agentic AI
    { id: 'skill-n8n', label: 'n8n', kind: 'leaf', parent: 'cat-automation' },
    { id: 'skill-mcp', label: 'MCP', kind: 'leaf', parent: 'cat-automation' },
    // Skill leaves — Container Orchestration & IaC
    { id: 'skill-k8s', label: 'Kubernetes', kind: 'leaf', parent: 'cat-containers-iac' },
    { id: 'skill-tf', label: 'Terraform', kind: 'leaf', parent: 'cat-containers-iac' },
    { id: 'skill-argo', label: 'Argo CD', kind: 'leaf', parent: 'cat-containers-iac' },
    { id: 'skill-gitops', label: 'GitOps', kind: 'leaf', parent: 'cat-containers-iac' },
    // Skill leaves — CI/CD & Version Control
    { id: 'skill-jenkins', label: 'Jenkins', kind: 'leaf', parent: 'cat-cicd' },
    { id: 'skill-gitlabci', label: 'GitLab CI', kind: 'leaf', parent: 'cat-cicd' },
    { id: 'skill-githubactions', label: 'GitHub Actions', kind: 'leaf', parent: 'cat-cicd' },
    { id: 'skill-azuredevops', label: 'Azure DevOps', kind: 'leaf', parent: 'cat-cicd' },
    // Skill leaves — Languages
    { id: 'skill-python', label: 'Python', kind: 'leaf', parent: 'cat-languages' },
    { id: 'skill-typescript', label: 'TypeScript', kind: 'leaf', parent: 'cat-languages' },
    { id: 'skill-go', label: 'Go', kind: 'leaf', parent: 'cat-languages' },
    // Skill leaves — Ticketing & Task Management
    { id: 'skill-jira', label: 'Jira', kind: 'leaf', parent: 'cat-ticketing' },
    { id: 'skill-easyvista', label: 'EasyVista', kind: 'leaf', parent: 'cat-ticketing' },
    { id: 'skill-openproject', label: 'OpenProject', kind: 'leaf', parent: 'cat-ticketing' },
    { id: 'skill-itil', label: 'ITIL', kind: 'leaf', parent: 'cat-ticketing' },
    { id: 'skill-agilekanban', label: 'Agile / Kanban', kind: 'leaf', parent: 'cat-ticketing' },
    // Skill leaves — Soft Skills
    { id: 'soft-ownership', label: 'Ownership', kind: 'leaf', parent: 'cat-soft-skills' },
    { id: 'soft-collab', label: 'Cross-team collaboration', kind: 'leaf', parent: 'cat-soft-skills' },
    { id: 'soft-buildbuy', label: 'Build-vs-buy judgment', kind: 'leaf', parent: 'cat-soft-skills' },
    { id: 'soft-docs', label: 'Technical documentation', kind: 'leaf', parent: 'cat-soft-skills' },

    // Project stack leaves
    { id: 'securit-py', label: 'Python', kind: 'leaf', parent: 'securit' },
    { id: 'securit-ts', label: 'TypeScript', kind: 'leaf', parent: 'securit' },
    { id: 'securit-react', label: 'React', kind: 'leaf', parent: 'securit' },
    { id: 'securit-pg', label: 'PostgreSQL', kind: 'leaf', parent: 'securit' },

    // Contact links
    { id: 'link-github', label: 'GitHub', kind: 'link', parent: 'contact', image: 'assets/icons/github.svg', url: 'https://github.com/marcmassa' },
    { id: 'link-kofi', label: 'Ko-fi', kind: 'link', parent: 'contact', image: 'assets/icons/kofi.svg', url: 'https://ko-fi.com/marcmassa' },
    { id: 'link-linkedin', label: 'LinkedIn', kind: 'link', parent: 'contact', image: 'assets/icons/linkedin.svg', url: 'https://www.linkedin.com/in/marc-massa-capo' }
  ],

  edges: [
    { source: 'hub', target: 'about' },
    { source: 'hub', target: 'experience' },
    { source: 'hub', target: 'projects' },
    { source: 'hub', target: 'skills' },
    { source: 'hub', target: 'certifications' },
    { source: 'hub', target: 'books' },
    { source: 'hub', target: 'contact' },

    { source: 'projects', target: 'securit' },
    { source: 'projects', target: 'talayot' },
    { source: 'projects', target: 'openlab' },
    { source: 'projects', target: 'proxffic' },
    { source: 'projects', target: 'hypermove' },
    { source: 'projects', target: 'harness' },
    { source: 'projects', target: 'kiro' },
    { source: 'projects', target: 'framework' },

    { source: 'skills', target: 'cat-cloud-ai' },
    { source: 'skills', target: 'cat-ai-agents' },
    { source: 'skills', target: 'cat-automation' },
    { source: 'skills', target: 'cat-containers-iac' },
    { source: 'skills', target: 'cat-cicd' },
    { source: 'skills', target: 'cat-languages' },
    { source: 'skills', target: 'cat-ticketing' },
    { source: 'skills', target: 'cat-soft-skills' },

    { source: 'cat-cloud-ai', target: 'skill-gcp' },
    { source: 'cat-cloud-ai', target: 'skill-gke' },
    { source: 'cat-cloud-ai', target: 'skill-gemini' },
    { source: 'cat-cloud-ai', target: 'skill-azure' },
    { source: 'cat-cloud-ai', target: 'skill-openshift' },

    { source: 'cat-ai-agents', target: 'skill-claudecode' },
    { source: 'cat-ai-agents', target: 'skill-copilot' },
    { source: 'cat-ai-agents', target: 'skill-geminicli' },
    { source: 'cat-ai-agents', target: 'skill-kirocli' },

    { source: 'cat-automation', target: 'skill-n8n' },
    { source: 'cat-automation', target: 'skill-mcp' },

    { source: 'cat-containers-iac', target: 'skill-k8s' },
    { source: 'cat-containers-iac', target: 'skill-tf' },
    { source: 'cat-containers-iac', target: 'skill-argo' },
    { source: 'cat-containers-iac', target: 'skill-gitops' },

    { source: 'cat-cicd', target: 'skill-jenkins' },
    { source: 'cat-cicd', target: 'skill-gitlabci' },
    { source: 'cat-cicd', target: 'skill-githubactions' },
    { source: 'cat-cicd', target: 'skill-azuredevops' },

    { source: 'cat-languages', target: 'skill-python' },
    { source: 'cat-languages', target: 'skill-typescript' },
    { source: 'cat-languages', target: 'skill-go' },

    { source: 'cat-ticketing', target: 'skill-jira' },
    { source: 'cat-ticketing', target: 'skill-easyvista' },
    { source: 'cat-ticketing', target: 'skill-openproject' },
    { source: 'cat-ticketing', target: 'skill-itil' },
    { source: 'cat-ticketing', target: 'skill-agilekanban' },

    { source: 'cat-soft-skills', target: 'soft-ownership' },
    { source: 'cat-soft-skills', target: 'soft-collab' },
    { source: 'cat-soft-skills', target: 'soft-buildbuy' },
    { source: 'cat-soft-skills', target: 'soft-docs' },

    { source: 'securit', target: 'securit-py' },
    { source: 'securit', target: 'securit-ts' },
    { source: 'securit', target: 'securit-react' },
    { source: 'securit', target: 'securit-pg' },

    { source: 'contact', target: 'link-github' },
    { source: 'contact', target: 'link-kofi' },
    { source: 'contact', target: 'link-linkedin' }
  ]
};
