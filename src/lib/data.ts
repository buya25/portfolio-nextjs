export const site = {
  name: "Yabs Mullo Ouma",
  headline:
    "Systems Administrator & Full-Stack Software Engineer | Java/Spring Boot · React/TypeScript · Azure | Document Control",
  location: "Doha, Qatar",
  nationality: "Kenyan",
  notice: "Open to relocation · 1-month notice, negotiable",
  email: "yabsmullo0@gmail.com",
  phone: "+974 71036965",
  github: "https://github.com/buya25",
  githubHandle: "buya25",
  linkedin: "https://www.linkedin.com/in/yabs-mullo",
  jobCardRegister: "https://job-card-register.onrender.com/",
  summary:
    "Systems Administrator and Document Controller with 5 years of professional experience since 2021, spanning software engineering, production systems support, data systems and document control. At Medgulf Construction in Doha I designed and built the Job Card Register — a near-ERP for plant and workshop operations tracking around 2,000 vehicles and pieces of equipment — which saves an estimated 21 hours of manual work per week. Before that: maintaining a Java/Spring Boot production system at Ison Experience, e-commerce and payments at Fortified Ltd, and independent product work.",
};

export const heroMetrics = [
  { value: "5 years", label: "professional experience, since 2021" },
  { value: "~21 hrs/week", label: "of manual work removed by the Job Card Register" },
  { value: "22,144", label: "job cards recorded in the register" },
  { value: "1,758", label: "fleet numbers tracked (of ~2,000 vehicles & equipment)" },
];

export const flagship = {
  title: "Job Card Register — fleet & workshop system of record",
  tag: "Flagship · Medgulf Construction, Doha · In daily use",
  liveUrl: "https://job-card-register.onrender.com/",
  intro:
    "Not a tutorial project. A near-ERP built inside a working construction company, adopted by the team, and still running the workshop today. I started in document control and saw workshop truth living in manual registers and scattered files. Answering “what did this vehicle cost us, and when is it due next?” took a day or two of chasing paper. So I designed, built and deployed one system for the Plant Facilities operation — then kept improving it with the team that uses it every day. That system moved me into systems administration.",
  bullets: [
    "Almost 2,000 vehicles and equipment with full repair and service history",
    "22,144 job cards recorded — repairs, parts, spend and profit/loss per asset",
    "20,019 service records, with next-service dates surfaced before they become breakdowns",
    "Reports that took a day or two are now one click — PDF, Excel or CSV",
  ],
  stack: [
    "Node.js",
    "Express",
    "PostgreSQL",
    "Vite PWA",
    "REST APIs",
    "RBAC",
    "GitHub Actions",
    "Render",
    "Vercel",
  ],
  deepDive: [
    {
      title: "Architecture",
      body: "A Vite-built progressive web app (PWA) in front of a Node.js/Express REST backend, with PostgreSQL as the single system of record. The asset — vehicle or equipment — sits at the centre of the data model; job cards, parts, expenses, inspections and service history all hang off it. That one modelling decision is what makes cost-per-asset, profit/loss and next-service answers possible at all.",
    },
    {
      title: "Backend & API design",
      body: "The backend is organised as 31 domain REST modules — each area of the workshop operation owns its routes, validation and business rules, instead of one tangled file of endpoints. That keeps changes reviewable, lets permissions attach cleanly per domain, and means a new feature (tyres, inspections, utilisation) lands as a new module rather than surgery on everything else.",
    },
    {
      title: "Security & access control",
      body: "Role-based access control where each role sees and edits only what its job requires; fine-grained permissions with per-user overrides, because real organisations always have exceptions; data minimisation so users only ever see the fields their role needs; and a site-scoped portal so each site sees its own assets and work — nothing more.",
    },
    {
      title: "Data integrity & auditability",
      body: "An audit trail so “who changed this, and when?” always has an answer; soft void & restore instead of hard deletes, so mistakes are reversible and history is never silently erased; JSONB point-in-time snapshots of record state; and idempotent schema changes so deploys and recoveries stay boring — exactly what you want in production.",
    },
    {
      title: "Operational intelligence",
      body: "A register only records. This system also watches: anomaly and service review queues surface the records a human should look at; expenses are reconciled against material requests; inspections and tyre life are tracked per asset; and utilisation data feeds hire/keep/retire decisions with evidence instead of opinion.",
    },
    {
      title: "Delivery & DevOps",
      body: "Shipped through GitHub Actions CI/CD to Render / Vercel, with the frontend delivered as an installable PWA so workshop users get an app-like experience without app-store friction.",
    },
  ],
  honestGaps: [
    "Automated test coverage — expand tests around the critical money and permission workflows.",
    "Observability — structured logging, error tracking and uptime alerting.",
    "Offline-first sync — queue work in low-connectivity site conditions and resolve conflicts on reconnect.",
    "Load & performance testing — prove behaviour as job cards grow well past 22,144.",
    "Multi-company tenancy — the site-scoped model is a strong start; full tenancy is what productising this for other fleets would require.",
    "Backup & restore drills — scheduled, rehearsed restores with documented recovery steps.",
  ],
};

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  intro: string;
  metrics: { value: string; label: string }[];
  problem: string;
  architecture: string;
  decisions: string[];
  security: string;
  results: string;
  lessons: string[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "job-card-register",
    tag: "Case study 1 · Greenfield ownership · Medgulf Construction, Doha",
    title: "Job Card Register — from paper registers to a fleet system of record",
    summary:
      "Built a near-ERP fleet system of record at Medgulf — from paper registers to one trusted system the workshop runs on daily.",
    intro:
      "I started in document control and saw workshop truth living in manual registers and scattered files. I designed, built and deployed one system for the Plant Facilities operation, drove its adoption with the team that uses it daily, and still own it. That system moved me into systems administration.",
    metrics: [
      { value: "~2,000", label: "vehicles & equipment tracked" },
      { value: "22,144", label: "job cards recorded" },
      { value: "~21 hrs/week", label: "of manual work removed" },
      { value: "1 click", label: "reports that took 1–2 days" },
    ],
    problem:
      "Answering “what did this vehicle cost us, and when is it due next?” took a day or two of chasing paper. Repairs, parts, spend and service dates lived apart, so cost-per-asset and profit/loss were arguments, not answers — and upcoming services were easy to miss until they became breakdowns.",
    architecture:
      "Vite PWA → Node.js / Express REST API → PostgreSQL → reports & review queues. The asset sits at the centre of the data model; the backend is 31 domain REST modules, delivered through GitHub Actions CI/CD to Render / Vercel.",
    decisions: [
      "Model the asset, not the form. Mirroring the paper register would have digitised the problem; modelling the asset makes P/L per asset and next-service dates answerable at all.",
      "Modular backend over a big ball of routes — each workshop area owns its rules and permissions.",
      "Automate the entry, not just the report. Cutting manual entry mattered more than prettier dashboards: less typing means fewer errors upstream.",
      "Surface work, don't just store it. Anomaly and service review queues turn records into a supervisor's to-do list.",
    ],
    security:
      "RBAC with fine-grained permissions and per-user overrides; data minimisation and a site-scoped portal; audit trail, soft void/restore and JSONB snapshots; idempotent schema changes so deploys and recoveries are safe to re-run.",
    results:
      "Almost 2,000 assets and 22,144 job cards in one trusted register; ~21 hours a week back to the team; 1–2 day reports reduced to one click (PDF, Excel or CSV); expenses reconciled against material requests; inspections, tyre life and utilisation tracked per asset. And a document controller promoted into systems administration on the strength of it.",
    lessons: [
      "Adoption is a feature — sitting with the operation first, as document controller, is why the team trusted and used the system.",
      "Correct modelling beats clever reporting — the one-click report exists because the data underneath was structured right.",
      "Trust is engineered: audit trails and reversible records are what let management and auditors believe the numbers.",
    ],
    stack: ["Node.js · Express", "PostgreSQL · JSONB", "Vite PWA", "RBAC", "Audit trails", "GitHub Actions", "Render · Vercel"],
  },
  {
    id: "ison-production",
    tag: "Case study 2 · Production stewardship · Ison Experience, Nairobi · Feb 2022 – Apr 2024",
    title: "Keeping a live Java / Spring Boot system healthy while it changed",
    summary:
      "Two-plus years maintaining a live Java/Spring Boot production system at Ison Experience — safe, incremental change under real usage.",
    intro:
      "To be precise about my role: I did not build this system from scratch. For over two years I maintained, improved and updated a production Java/Spring Boot system people depended on daily — API enhancements, fixes and releases, without breaking the clients already integrated with it. That discipline is its own senior skill.",
    metrics: [
      { value: "2+ years", label: "maintaining this production system" },
      { value: "~4 years", label: "Java / Spring Boot depth overall" },
      { value: "Production", label: "live users, real consequences" },
      { value: "Incremental", label: "small, reviewable releases — no big-bang rewrite" },
    ],
    problem:
      "A system in daily production use needed to keep evolving — new API capability, defect fixes, ongoing updates — while existing React frontends and Node.js services depended on its contracts. The risk was never “can we write the feature?” It was “can we change this safely, this week, without breaking someone else's work?”",
    architecture:
      "React clients → REST APIs → Spring Boot / Node services → CI/CD + code review. My work sat in the service layer: enhancing endpoints, fixing behaviour, and shipping through an Agile/Scrum process with code review and CI/CD as the gates.",
    decisions: [
      "Incremental change over rewrites — small, reviewable changes are the safest way to evolve software that cannot go down.",
      "API contracts are promises — enhancements respected existing consumers.",
      "Fix the pipeline, not just the code — CI/CD optimisation and code reviews caught defects before release.",
      "Understand before touching — in a system you didn't write, reading existing behaviour comes before improving it.",
    ],
    security:
      "On a live system, security is largely change control: reviewed code, gated pipelines, contract-respecting API changes, and no unreviewed path to production. Every change had another pair of eyes on it before users saw it — the habit I later carried into RBAC and audit-trail design on the Job Card Register.",
    results:
      "The system kept improving for over two years under real usage — enhancements shipped, fixes landed, releases went out through a tighter pipeline. I won't invent uptime or traffic numbers I can't evidence; the honest result is ~4 years of Java/Spring Boot depth earned the hard way: keeping a real system healthy while it changed underneath its users.",
    lessons: [
      "Shipping is half the job; keeping it running is the other half.",
      "The cheapest defect is the one caught in review — pipelines and peer review are product features, not bureaucracy.",
      "Legacy code is usually load-bearing. Respect what it carries before replacing it.",
    ],
    stack: ["Java · Spring Boot", "REST APIs", "React", "Node.js", "CI/CD", "Code review", "Agile / Scrum"],
  },
  {
    id: "data-automation",
    tag: "Case study 3 · Data & reporting automation · Medgulf Construction, Doha",
    title: "Cutting manual data entry by 35% — and making reports audit-ready",
    summary:
      "Automation that cut manual data entry by 35% at Medgulf and turned 1–2 day hand-built reports into one-click, audit-ready outputs.",
    intro:
      "Before there was a flagship system, there was a records problem: technical workshop records, asset logs and project documentation maintained by hand, with Oracle EBS records work, QC audits and Excel/Power BI reporting on top. Automation cut manual entry by 35% — and the reporting discipline behind it became the Job Card Register.",
    metrics: [
      { value: "35%", label: "less manual data entry" },
      { value: "1–2 days → 1 click", label: "report turnaround" },
      { value: "~21 hrs/week", label: "returned to the team (with the register)" },
      { value: "Audit-ready", label: "QC checks & data-integrity focus" },
    ],
    problem:
      "Manual entry is slow and error-prone: the same facts retyped into registers, spreadsheets and reports, each copy a chance to drift. Reports assembled by hand took a day or two, and by the time they landed, the operation had moved on. QC audits then had to trust numbers nobody could fully trace.",
    architecture:
      "Source records → validate once → one structured store → Excel · Power BI · PDF / CSV. Enter each fact once, validated at entry, then generate every view from it. Python scripts handled repetitive transforms; Oracle EBS remained a records source to reconcile against, not another place to retype.",
    decisions: [
      "Automate entry before automating reports — a fast report built on retyped data is just faster wrong answers.",
      "Validate early, reconcile always — checks at capture plus reconciliation catch drift while it's still cheap to fix.",
      "One source, many outputs — management PDF, analyst Excel and system CSV all derive from the same records.",
      "Design for the auditor — traceability was treated as a requirement, not an afterthought.",
    ],
    security:
      "Operational records drive spend, so access follows the same rules as the register: role-based permissions, data minimisation, site scoping, audit trails and soft void/restore instead of silent edits or deletions.",
    results:
      "Manual entry down 35%; reports that took a day or two became one click; together with the register, about 21 hours a week returned to the team. Just as important: QC audits and management decisions now run on records that can be traced, reconciled and defended.",
    lessons: [
      "Bad data is an operations cost, not an IT inconvenience — it shows up as breakdowns, audit findings and wrong spend.",
      "Accuracy is a workflow design problem: validate at entry and people stop needing to be careful in five places at once.",
      "Document control taught me engineering requirements — traceability, retention and proof — that pure software roles often learn the hard way.",
    ],
    stack: ["Python automation", "PostgreSQL", "Advanced Excel", "Power BI", "Oracle EBS records", "QC audits", "PDF / Excel / CSV export"],
  },
];

export const experience = [
  {
    period: "Nov 2024 — Present",
    role: "Systems Administrator & Document Controller",
    org: "Medgulf Construction Company · Doha, Qatar",
    summary:
      "Started in document control, built the Job Card Register, and moved into systems administration on the strength of it.",
    points: [
      "Started as Document Controller for technical workshop records, asset logs and project documentation; moved into systems administration after building the Job Card Register.",
      "Designed, built and administer the Job Card Register — 22,144 job cards, 1,758 fleet numbers, 20,019 service records — saving an estimated 21 hours per week.",
      "Oracle EBS records work, QC audits and data-integrity checks; Excel and Power BI reporting.",
      "Automation that cut manual entry by 35%, with a data accuracy and compliance focus.",
    ],
  },
  {
    period: "May — Oct 2024",
    role: "Independent Software Projects / Freelance Developer",
    org: "Remote · client and product work",
    summary:
      "Shipped ChamaVault, Seraphic, TaskFlow and DevMetrics — React/Next.js/TypeScript, Node.js, PostgreSQL and payments.",
    points: [
      "Built and shipped ChamaVault, Seraphic, TaskFlow and DevMetrics with React/Next.js/TypeScript, Node.js, PostgreSQL and payment integrations.",
    ],
  },
  {
    period: "Feb 2022 — Apr 2024",
    role: "Software Developer",
    org: "Ison Experience · Nairobi, Kenya",
    summary:
      "Maintained, improved and updated an already-built production Java/Spring Boot system for over two years.",
    points: [
      "Maintained, improved and updated an already-built production Java/Spring Boot system — API enhancements, fixes and releases.",
      "RESTful APIs between React frontends and Node.js backends; CI/CD optimisation; Agile/Scrum and code reviews.",
    ],
  },
  {
    period: "Apr 2021 — Jan 2022",
    role: "Software Engineer",
    org: "Fortified Ltd · Nairobi, Kenya",
    summary:
      "Built a full-stack e-commerce platform with payment integrations — 30% faster page loads, 20% fewer post-launch bugs.",
    points: [
      "Built a full-stack e-commerce platform with payment gateway integrations (React, Node.js, MySQL, REST APIs).",
      "Query optimisation and caching reduced page load times by 30%; unit testing and documentation cut post-launch bugs by 20%.",
    ],
  },
];

export const projects = [
  {
    name: "Job Card Register",
    category: "Flagship · Fleet & workshop ERP",
    description:
      "Near-ERP system of record for Medgulf Plant Facilities: ~2,000 vehicles & equipment, 22,144 job cards, repairs, parts, spend, profit/loss, next-service alerts and one-click reporting. In daily use.",
    stack: ["Node.js", "Express", "PostgreSQL", "Vite PWA", "RBAC"],
    url: "https://job-card-register.onrender.com/",
  },
  {
    name: "ChamaVault",
    category: "Fintech",
    description:
      "A savings platform for chamas (group savings circles): member contributions, M-Pesa payments, loans and reporting — built for how Kenyan groups actually save and lend.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "M-Pesa"],
  },
  {
    name: "Seraphic",
    category: "E-commerce",
    description:
      "Full e-commerce build with catalogue, checkout and payment gateway integration — the same pattern first shipped professionally at Fortified Ltd, where query optimisation and caching cut page loads by 30%.",
    stack: ["React", "Node.js", "REST APIs", "Payments"],
  },
  {
    name: "TaskFlow",
    category: "Collaboration",
    description:
      "Real-time team task collaboration — live updates across users, built to explore the hard parts of shared state and instant feedback.",
    stack: ["React", "TypeScript", "Node.js", "Real-time"],
  },
  {
    name: "DevMetrics",
    category: "Analytics",
    description:
      "Developer analytics dashboard turning raw activity data into readable trends — the reporting instinct behind the Job Card Register, applied to engineering teams.",
    stack: ["Next.js", "PostgreSQL", "Data viz"],
  },
  {
    name: "Senior Code Snippets (CipherCompile)",
    category: "Open source · GitHub",
    description:
      "The code behind the daily CipherCompile series: senior-level snippets and worked answers from the LinkedIn questions, published as a public repository.",
    stack: ["Java", "TypeScript", "Python", "Kotlin"],
    url: "https://github.com/buya25/senior-code-snippets",
  },
];

export const skillGroups = [
  {
    title: "Backend engineering",
    blurb: "Production APIs and services, maintained and shipped for years — not just written once.",
    pinned: ["Java", "Spring Boot", "React"],
    skills: [
      "Java",
      "Spring Boot",
      "Python",
      "FastAPI",
      "Node.js",
      "NestJS",
      "Express",
      "C# / .NET",
      "PHP / Laravel",
      "REST APIs",
      "GraphQL",
    ],
  },
  {
    title: "Frontend",
    blurb: "Interfaces teams open every morning — fast, clear, and honest about the data.",
    pinned: ["React"],
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Angular", "Flutter", "HTML / CSS", "Vite", "PWA"],
  },
  {
    title: "Data, cloud & delivery",
    blurb: "From schema design to CI/CD pipelines and the dashboard leadership actually reads.",
    skills: [
      "PostgreSQL",
      "SQL Server",
      "MySQL",
      "MongoDB",
      "Redis",
      "Microsoft Azure",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Git",
      "GitHub",
      "Power BI",
    ],
  },
  {
    title: "Systems, document control & delivery practice",
    blurb: "The discipline that makes records audit-ready — and the reason my systems get trusted.",
    skills: [
      "Systems Administration",
      "Document Control",
      "Oracle EBS",
      "QC Audits",
      "Advanced Excel",
      "SharePoint",
      "Power Apps",
      "Microsoft 365",
      "Agile / Scrum",
      "Project Management",
      "Data Reconciliation",
      "Reporting & Audit Trails",
    ],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  detail: string;
  credentialId?: string;
  verifyUrl?: string;
  skills?: string[];
  courses?: string[];
};

export const certifications: Certification[] = [
  { name: "Prepare for AZ-204: Developing Solutions for Microsoft Azure", issuer: "Microsoft · via Coursera", date: "Completed 30 December 2026", detail: "Microsoft Coursera course preparing for the AZ-204 Azure Developer Associate exam, covering Azure compute, storage, security, monitoring and troubleshooting.", credentialId: "LI9CX1UPIMDN", verifyUrl: "https://www.coursera.org/verify/LI9CX1UPIMDN", skills: ["Microsoft Azure", "AZ-204", "Cloud Development"] },
  { name: "Secure your Cloud Data", issuer: "Microsoft · via Coursera", date: "Completed 29 December 2026", detail: "Microsoft Coursera course on securing cloud data in Azure, including encryption, Azure Key Vault, managed identities and network security.", credentialId: "LM2BT1VW0ACX", verifyUrl: "https://www.coursera.org/verify/LM2BT1VW0ACX", skills: ["Microsoft Azure", "Cloud Security", "Data Protection"] },
  { name: "Deploy a website to Azure with Azure App Service", issuer: "Microsoft · via Coursera", date: "Completed 29 December 2026", detail: "Microsoft Coursera course on deploying and managing websites with Azure App Service, including deployment slots, custom domains and SSL.", credentialId: "H9HYE0NWS76Q", verifyUrl: "https://www.coursera.org/verify/H9HYE0NWS76Q", skills: ["Microsoft Azure", "Azure App Service", "Cloud Deployment"] },
  { name: "Manage Resources in Azure", issuer: "Microsoft · via Coursera", date: "Completed 29 December 2026", detail: "Microsoft Coursera course on managing Azure resources with Azure CLI and PowerShell, organizing resources and planning Azure costs.", credentialId: "ZAFWA5AT3HSD", verifyUrl: "https://www.coursera.org/verify/ZAFWA5AT3HSD", skills: ["Microsoft Azure", "Azure CLI", "Resource Management"] },
  { name: "Deploy a website with Azure Virtual Machines", issuer: "Microsoft · via Coursera", date: "Completed 29 December 2026", detail: "Microsoft Coursera course on creating, configuring and managing Linux and Windows virtual machines in Azure to host web applications.", credentialId: "DMQ04N59MUU8", verifyUrl: "https://www.coursera.org/verify/DMQ04N59MUU8", skills: ["Microsoft Azure", "Virtual Machines", "Cloud Deployment"] },
  { name: "Data Storage in Microsoft Azure for Associate Developers", issuer: "Microsoft · via Coursera", date: "Completed 28 December 2026", detail: "Microsoft Coursera course on data storage in Microsoft Azure for associate developers.", credentialId: "XLQ4DNPS0A3R", verifyUrl: "https://www.coursera.org/verify/XLQ4DNPS0A3R", skills: ["Microsoft Azure", "Data Storage"] },
  { name: "Create Serverless Applications", issuer: "Microsoft Learn", date: "Completed 27 December 2026", detail: "Microsoft Learn path covering Azure Functions, Logic Apps, Event Grid, Durable Functions and serverless application patterns.", skills: ["Azure Functions", "Logic Apps", "Event Grid", "Durable Functions"] },
  { name: "Connect Your Services with Microsoft Azure Service Bus", issuer: "Microsoft Learn", date: "Completed 27 December 2026", detail: "Microsoft Learn path covering Azure Service Bus queues, topics, subscriptions and messaging patterns for integrating services.", skills: ["Azure Service Bus", "Messaging", "Queues & Topics"] },   {     name: "Data Storage in Microsoft Azure for Associate Developers",     issuer: "Microsoft · via Coursera",     date: "Completed 28 December 2026",     detail:       "Microsoft Coursera course on data storage in Microsoft Azure for associate developers.",     credentialId: "XLQ4DNPS0A3R",     verifyUrl: "https://www.coursera.org/verify/XLQ4DNPS0A3R",     skills: ["Microsoft Azure", "Data Storage"],   }, { name: "Create Serverless Applications", issuer: "Microsoft · Microsoft Learn", date: "27 December 2026", detail: "Microsoft Learn training — designing and building serverless applications on Azure.", }, { name: "Connect Your Services with Microsoft Azure Service Bus", issuer: "Microsoft · Microsoft Learn", date: "27 December 2026", detail: "Microsoft Learn training — connecting services with Azure Service Bus messaging.", },
  {
    name: "Google Project Management Professional Certificate",
    issuer: "Google · via Coursera",
    date: "Completed 26 December 2026",
    detail:
      "The full Google Project Management Professional Certificate — all seven courses completed, covering foundations, initiation, planning, execution, agile delivery and a real-world capstone.",
    courses: [
      "Foundations of Project Management",
      "Project Initiation: Starting a Successful Project",
      "Project Planning: Putting It All Together",
      "Project Execution: Running the Project",
      "Agile Project Management",
      "Capstone: Applying Project Management in the Real World",
      "Accelerate Your Job Search with AI",
    ],
    credentialId: "BERUB8YEMK66",
    verifyUrl: "https://www.coursera.org/verify/professional-cert/BERUB8YEMK66",
    skills: [
      "Project Management",
      "Agile Project Management",
      "Scrum",
      "Project Planning",
      "Project Scheduling",
      "Risk Management",
      "Stakeholder Management",
      "Change Management",
      "Waterfall Project Management",
    ],
  },
  {
    name: "Professional Certificate in Advanced Software Engineering",
    issuer: "ALX Africa · online, part-time",
    date: "Feb 2023 – Jun 2024",
    detail:
      "Advanced software engineering specialisation completed part-time alongside full-time work, with a backend focus.",
  },
  {
    name: "Google Project Management — individual course certificates",
    issuer: "Google · via Coursera",
    date: "Dec 2026",
    detail:
      "Foundations of Project Management (99.37%, credential ELDHQSHEH9TG); Project Initiation (100%, K8B8F2HG61MJ); Project Planning (94.5%, 7HIGT5Y1T3VH); Project Execution (94.74%); Agile Project Management (92.5%) — all now rolled into the full Professional Certificate above.",
  },
  {
    name: "Computer Packages Certificate",
    issuer: "Distinction",
    date: "2016",
    detail: "Foundation IT certification, passed with Distinction.",
  },
];

export const education = [
  {
    title: "BSc Information Technology",
    org: "Machakos University, Kenya",
    period: "Oct 2016 – Mar 2021",
    detail: "Bachelor of Science in Information Technology.",
  },
  {
    title: "Professional Certificate in Advanced Software Engineering",
    org: "ALX Africa · part-time alongside work",
    period: "Feb 2023 – Jun 2024",
    detail: "Backend specialisation, taken part-time while working full-time.",
  },
  {
    title: "KCSE",
    org: "Kenya",
    period: "2015",
    detail: "Mean grade C+ — Mathematics C+, English C+, Kiswahili C+.",
  },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Kiswahili (Swahili)", level: "Fluent" },
];

export const leadership = [
  {
    title: "Technical ownership",
    body: "Identified the workshop records problem at Medgulf, designed and built the Job Card Register, drove its adoption with the team, and still own it in daily use. Ownership earned the move from document control to systems administration.",
  },
  {
    title: "Quality & review discipline",
    body: "Code reviews and CI/CD optimisation at Ison Experience; QC audits and data-integrity checks at Medgulf. The habit is the same everywhere: catch it in review or audit, not in production.",
  },
  {
    title: "Teaching & project leadership",
    body: "A daily public series (CipherCompile) of senior-level questions, snippets and worked answers on LinkedIn — plus the Google Project Management Professional Certificate, completed December 2026, formalising planning, initiation, execution and agile delivery.",
  },
];

export const refereesNote =
  "No invented testimonials. Recommendations are only published when attributable to a named person who agreed to it. Named referees — my supervisors at Medgulf Construction and Ison Experience, and a senior ERP support contact at Fortified Ltd — are available on request for a serious role; I don't publish other people's contact details without their say-so.";

export const cvDownloads = [
  { label: "Master CV", file: "/cv/Yabs-Mullo-Ouma-CV-Master.pdf", note: "Everything — full experience, credentials and referees." },
  { label: "Software CV", file: "/cv/Yabs-Mullo-Ouma-CV-Software.pdf", note: "For software engineering roles." },
  { label: "Document Control CV", file: "/cv/Yabs-Mullo-Ouma-CV-Document-Control.pdf", note: "For document control / QatarEnergy-style roles." },
  { label: "Data & Systems CV", file: "/cv/Yabs-Mullo-Ouma-CV-Data-Systems.pdf", note: "For data and systems roles." },
  { label: "NGO CV", file: "/cv/Yabs-Mullo-Ouma-CV-NGO.pdf", note: "For NGO / UN roles." },
];
