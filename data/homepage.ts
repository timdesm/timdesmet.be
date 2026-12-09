export const siteMeta = {
  title: "Tim De Smet | Technical Product & Innovation Lead",
  description:
    "Tim De Smet helps companies turn complex business and technical challenges into working digital products, platforms and operations through product leadership, software engineering and infrastructure expertise.",
  url: "https://timdesmet.be",
  email: "hello@timdesmet.be",
  phone: "+32 3 369 33 51",
  location: "Antwerp, Belgium",
  availability: "Available for selected freelance and fractional assignments.",
} as const;

export type MenuItem = {
  href: string;
  caption: string;
  icon: string;
};

export const mainNavigation: MenuItem[] = [
  { href: "#home", caption: "Home", icon: "ph ph-house-simple" },
  { href: "#work", caption: "Work", icon: "ph ph-briefcase" },
  { href: "#capabilities", caption: "Capabilities", icon: "ph ph-squares-four" },
  { href: "#approach", caption: "Approach", icon: "ph ph-path" },
  { href: "#about", caption: "About", icon: "ph ph-user" },
  { href: "#contact", caption: "Contact", icon: "ph ph-envelope" },
] as const;

export const heroHighlights = [
  "Clarify the real problem before building.",
  "Lead the product, technical and delivery path.",
  "Stay close enough to implementation to keep decisions real.",
] as const;

export const footerMarqueeItems = [
  "Technical leadership",
  "Business automation",
  "From idea to production",
] as const;

export type ProcessPillar = {
  step: string;
  title: string;
  description: string;
};

export const processPillars: ProcessPillar[] = [
  {
    step: "01",
    title: "Understand",
    description:
      "Identify the real business problem, the constraints around it, and the outcome that actually matters before picking tools or architecture.",
  },
  {
    step: "02",
    title: "Define",
    description:
      "Turn ambiguity into direction, requirements, architecture, priorities and an execution plan the team can actually work with.",
  },
  {
    step: "03",
    title: "Lead",
    description:
      "Coordinate stakeholders, internal teams, freelancers and partners so decisions stay aligned and delivery keeps moving.",
  },
  {
    step: "04",
    title: "Deliver",
    description:
      "Stay close enough to implementation to make pragmatic decisions, remove blockers and bring the initiative into production.",
  },
];

export type ResponsibilityArea = {
  title: string;
  outcome: string;
  responsibilities: string[];
  technologies: string[];
};

export const responsibilityAreas: ResponsibilityArea[] = [
  {
    title: "Product and platform delivery",
    outcome:
      "Turn a promising but unclear initiative into a scoped product and a delivery path that can survive real constraints.",
    responsibilities: [
      "Product discovery",
      "Requirements and scope",
      "Architecture",
      "Prototyping",
      "Software delivery",
      "Launch and iteration",
    ],
    technologies: ["Product strategy", "UX direction", "Laravel", "Next.js", "APIs"],
  },
  {
    title: "Technical leadership",
    outcome:
      "Provide direction, ownership and coordination when the initiative matters enough to need senior accountability.",
    responsibilities: [
      "Technical direction",
      "Team coordination",
      "Project ownership",
      "Stakeholder communication",
      "Vendor and freelancer management",
      "Delivery recovery",
    ],
    technologies: ["Roadmaps", "Architecture reviews", "Delivery leadership", "Client communication"],
  },
  {
    title: "Infrastructure and scale",
    outcome:
      "Make sure platforms are deployable, operable and resilient after launch instead of becoming someone else's problem.",
    responsibilities: [
      "Cloud and private infrastructure",
      "Kubernetes and container platforms",
      "Networking",
      "Reliability",
      "Security",
      "Deployment and operational processes",
    ],
    technologies: ["Kubernetes", "Linux", "Networking", "CI/CD", "Observability"],
  },
  {
    title: "Business automation",
    outcome:
      "Connect systems, workflows and AI-assisted tooling so operational work becomes faster, clearer and less repetitive.",
    responsibilities: [
      "Process analysis",
      "System integrations",
      "Internal platforms",
      "Data flows",
      "AI-assisted workflows",
      "Removing repetitive operational work",
    ],
    technologies: ["Integrations", "Workflow automation", "Data pipelines", "AI-assisted tooling"],
  },
];

export type Differentiator = {
  title: string;
  description: string;
};

export const differentiators: Differentiator[] = [
  {
    title: "I think like an owner",
    description:
      "Budgets, delivery risk, commercial reality and the pressure to ship are part of the decision-making, not an afterthought.",
  },
  {
    title: "I connect disciplines",
    description:
      "Business, product, design, software, infrastructure and operations stay connected instead of being translated from one silo to another.",
  },
  {
    title: "I can lead and execute",
    description:
      "I am comfortable setting direction, coordinating people and getting hands-on where that moves the work forward faster.",
  },
  {
    title: "I reduce translation loss",
    description:
      "Companies do not need separate people constantly translating between management, designers, developers and infrastructure teams.",
  },
  {
    title: "I optimize for outcomes",
    description:
      "Technology choices follow business impact, team reality and lifecycle fit rather than fashion or buzz.",
  },
  {
    title: "I thrive in ambiguity",
    description:
        "Early-stage ideas, changing priorities and incomplete information do not slow progress. I create clarity while moving forward.",
  },
];

export type CaseVisual = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type CaseStudy = {
  title: string;
  shortTitle: string;
  category: string;
  headline: string;
  challenge: string;
  responsibility: string;
  approach: string;
  outcome: string;
  capabilities: string[];
  technologies?: string[];
  images?: CaseVisual[];
  featured: boolean;
  confidentialityNote?: string;
  externalLink?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Ominity",
    shortTitle: "Ominity",
    category: "Product Platform",

    headline: "Engineering a modular business platform from the ground up",

    challenge:
        "Bespoke business software keeps rebuilding the same foundations and becomes harder to maintain with every project. The goal was one headless platform that could run content, commerce, customer relations, documents and business automation for very different companies, without giving up flexibility or turning every client into a fork.",

    responsibility:
        "Product strategy, platform architecture, software engineering, infrastructure and long-term product ownership.",

    approach:
        "Designed Ominity as an API-first modular monolith: a Laravel core with plug-in modules that register their own triggers, actions and AI tools, exposed through REST (HAL+JSON), GraphQL and SDKs for TypeScript, PHP, Laravel and Next.js. Built a CMS with blueprints, custom content types, localization and versioning with drafts and restore; a commerce engine covering products, orders, channels, subscriptions, bookings and UBL invoicing with Peppol delivery; a document template system with PDF rendering; and Liquid-based email templating. Added a durable workflow engine with a visual editor, approval steps and sandboxed code steps, on top of an execution and audit engine with idempotency, an outbox and full traces. A central Platform API handles licensing, instance provisioning and an AI gateway that powers the built-in assistant, while an MCP server lets AI agents work with CMS, commerce, documents, workflows and more. Every client implementation feeds reusable modules back into the platform instead of one-off customizations.",

    outcome:
        "A production platform that runs as a dedicated installation per client and covers CMS, commerce, CRM, PIM, documents and automation, extended through 17 core modules and integrations such as Mollie, Picqer, Channable, Trustpilot and Yuki, and ready for AI agents through its own MCP server.",

    capabilities: [
      "Product strategy",
      "Platform architecture",
      "Modular monolith",
      "API-first & headless design",
      "Module & plugin system",
      "SDK development",
      "Headless CMS",
      "Commerce & PIM",
      "E-invoicing (UBL & Peppol)",
      "Document generation",
      "Workflow engine",
      "Execution & audit engine",
      "AI assistant & MCP server",
      "Multi-language architecture",
      "Third-party integrations",
      "Instance provisioning & licensing",
      "Infrastructure & deployment",
    ],

    technologies: [
      "PHP",
      "Laravel",
      "Vue.js",
      "Inertia.js",
      "TypeScript",
      "PrimeVue",
      "Tailwind CSS",
      "Laravel Horizon",
      "Laravel Reverb",
      "Streaming",
      "Laravel Octane",
      "FrankenPHP",
      "MySQL",
      "Redis",
      "MinIO / S3",
      "GraphQL",
      "Model Context Protocol",
      "OpenAI",
      "DeepL",
      "TipTap",
      "Vue Flow",
      "Next.js",
      "Capacitor",
      "Cloudflare",
    ],

    images: [
      {
        src: "/img/works/ominity.jpg",
        alt: "Ominity platform dashboard",
        width: 1100,
        height: 1400,
      },
    ],

    featured: true,
    externalLink: "https://ominity.com",
  },
  {
    title: "Onetagger",
    shortTitle: "Onetagger",
    category: "Data Platform",

    headline: "Building the infrastructure behind privacy-first measurement",

    challenge:
        "Modern analytics require reliable data while increasing privacy expectations make traditional browser-side tracking less dependable. The platform needed to provide accurate measurement while remaining scalable, secure and easy to deploy.",

    responsibility:
        "Product architecture, software engineering, infrastructure engineering and customer implementations.",

    approach:
        "Helped shape Onetagger into a production platform by combining software engineering with infrastructure design. Built Kubernetes environments, deployment automation, networking, customer onboarding flows and platform integrations while contributing to product design, branding and technical architecture. Worked closely with customers to translate marketing requirements into scalable server-side data collection.",

    outcome:
        "A production platform enabling organizations to improve data quality through resilient server-side tracking infrastructure while simplifying deployment and long-term operations.",

    capabilities: [
      "Product architecture",
      "Server-side tracking",
      "Marketing technology",
      "Data collection",
      "Privacy-first architecture",
      "Platform engineering",
      "Kubernetes",
      "Cloud infrastructure",
      "Container orchestration",
      "Deployment automation",
      "Networking",
      "CI/CD",
      "Customer implementations",
      "Product design",
      "Brand development",
    ],

    technologies: [
      "Laravel",
      "PHP",
      "Redis",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Kubernetes",
      "Talos Linux",
      "Proxmox",
      "Terraform",
      "Ansible",
      "Flux",
      "Cilium",
      "HAProxy",
      "Prometheus",
      "Azure Pipelines",
    ],

    images: [
      {
        src: "/img/works/onetagger.jpg",
        alt: "Onetagger server-side tracking platform",
        width: 1400,
        height: 1050,
      },
    ],

    featured: true,
    externalLink: "https://www.onetagger.com",
  },
  {
    title: "Wizzou",
    shortTitle: "Wizzou",
    category: "Business & Delivery",

    headline: "Building the company behind complex digital initiatives",

    challenge:
        "Create a multidisciplinary company capable of delivering complete digital initiatives without relying on fragmented agencies or disconnected teams.",

    responsibility:
        "Co-founder, business strategy, technical leadership, solution architecture and operational management.",

    approach:
        "Co-built Wizzou from the ground up by defining its services, positioning and delivery model while remaining deeply involved in execution. Led software development, infrastructure engineering, solution architecture, project scoping, client advisory, sales, branding and operational decision-making. Built internal tooling, managed multidisciplinary freelance teams and established processes that allowed projects to move seamlessly from proposal through long-term production support.",

    outcome:
        "A digital consultancy capable of delivering products, platforms, infrastructure and business transformation projects through a single point of ownership.",

    capabilities: [
      "Entrepreneurship",
      "Business strategy",
      "Technical leadership",
      "Solution architecture",
      "Service design",
      "Pre-sales engineering",
      "Client advisory",
      "Project scoping",
      "Project management",
      "Team leadership",
      "Delivery management",
      "Infrastructure",
      "Server infrastructure design",
      "Networking",
      "Cybersecurity",
      "Operations",
      "Business development",
      "Brand development",
    ],

    technologies: [
      "Next.js",
      "React",
      "Vue.js",
      "TypeScript",
      "Node.js",
      "Laravel",
      "PHP",
      ".NET",
      "Tailwind CSS",
      "Kubernetes",
      "Cisco",
      "FortiGate",
      "RIPE NCC (LIR)",
    ],

    images: [
      {
        src: "/img/works/wizzou.jpg",
        alt: "Wizzou company showcase",
        width: 1100,
        height: 1400,
      },
    ],

    featured: true,
    externalLink: "https://www.wizzou.com",
  },
  {
    title: "SafeRoads",
    shortTitle: "SafeRoads",
    category: "Business Transformation",

    headline: "Connecting operations, customers and digital experiences",

    challenge:
        "The business required more than a new website. Operational processes, customer interactions and digital communication needed to work together through a single platform that could support future growth.",

    responsibility:
        "Discovery, solution architecture, platform implementation and workflow automation.",

    approach:
        "Started by understanding the business before designing the technology. Mapped operational processes, identified improvement opportunities and built a tailored platform on Ominity that combined content management, customer-facing functionality and internal workflows. Integrated business logic, structured data and automation into a single connected system while redesigning the company's digital presence.",

    outcome:
        "A unified platform supporting both day-to-day operations and the customer experience while reducing manual work and providing a scalable digital foundation for the business.",

    capabilities: [
      "Business analysis",
      "Discovery workshops",
      "Requirements engineering",
      "Solution architecture",
      "Digital transformation",
      "Business process automation",
      "Workflow automation",
      "Platform implementation",
      "Content modelling",
      "Data modelling",
      "System integration",
      "UX strategy",
    ],

    technologies: [
      "Ominity",
      "Laravel",
      "Livewire",
      "PHP",
      "Redis",
      "TypeScript",
      "SCSS",
    ],

    images: [
      {
        src: "/img/works/saferoads.jpg",
        alt: "SafeRoads digital platform",
        width: 1400,
        height: 1400,
      },
    ],

    featured: true,
    externalLink: "https://www.saferoads.be",
  },
  {
    title: "SD Worx",
    shortTitle: "SD Worx",
    category: "Enterprise Marketplace",

    headline: "Co-founding a marketplace for employer services and partner benefits",

    challenge:
        "Give employers a single place to discover, order and manage services from SD Worx and its partner ecosystem, including benefit providers such as Monizze and Kadonation, while integrating securely with third parties and with the central SD Worx systems that hold employer data.",

    responsibility:
        "Founding developer and technical lead, software architecture, full-stack engineering and integration design.",

    approach:
        "Joined as one of the two founding developers and leads of the project. Helped make the core architectural decisions and set up the foundations the wider team built on. Modelled the business domain with Domain-Driven Design in .NET, built the Angular single-page application and designed secure connections to partner platforms. Retrieved employer information from the central SD Worx systems so orders and services were always tied to the right customer context, and implemented broadcasting and live event management so changes from SD Worx and partners were reflected across the marketplace as they happened.",

    outcome:
        "A marketplace platform where employers order and manage SD Worx and partner services through one connected experience, built on a domain-driven foundation that let the team keep adding partners and services without reworking the core.",

    capabilities: [
      "Founding engineer",
      "Technical leadership",
      "Agile delivery (Scrum)",
      "Software architecture",
      "Domain-Driven Design",
      "Marketplace platform",
      "Partner integrations",
      "Secure third-party connections",
      "Enterprise system integration",
      "Event broadcasting",
      "Live event management",
      "Backend engineering",
      "Frontend engineering",
    ],

    technologies: [
      ".NET",
      "C#",
      "Entity Framework",
      "REST API",
      "Angular",
      "TypeScript",
      "MS SQL",
      "Azure",
      "Azure Functions",
      "Event streaming",
    ],

    featured: false,

    confidentialityNote:
        "Delivered while consulting for SD Worx. Implementation details are intentionally kept at a high level.",
  },
  {
    title: "Dematic",
    shortTitle: "Dematic",
    category: "Industrial Robotics",

    headline: "Leading the development of remote diagnostics for autonomous warehouse robots",

    challenge:
        "Enable engineers to remotely monitor, diagnose and troubleshoot autonomous warehouse robots by providing real-time visibility into robot state, sensor data and operational behavior without requiring physical access to the robots.",

    responsibility:
        "Founding engineer, team lead, solution architecture and software engineering.",

    approach:
        "Joined the initiative as its first engineer and established a new development team that grew to four people under my technical leadership. Helped define the platform architecture, coordinated development and remained hands-on throughout implementation. Designed and built a diagnostics platform using Python, Node.js and VNC technologies to remotely connect to autonomous robots, visualize live LiDAR and sensor data, record complete diagnostic sessions and replay historical events to reproduce and analyze issues. Worked directly with the robots in Dematic's testing lab, validating new functionality, reproducing real-world scenarios and continuously refining the platform through live testing on production-grade robotic systems.",

    outcome:
        "Delivered a diagnostics platform that significantly improved remote troubleshooting, reduced the time required to investigate incidents and provided engineers with the tooling needed to understand and reproduce robot behavior without requiring on-site intervention.",

    capabilities: [
      "Technical leadership",
      "Team building",
      "Solution architecture",
      "Python",
      "Node.js",
      "Industrial robotics",
      "LiDAR visualization",
      "Remote diagnostics",
      "Data recording & replay",
      "Real-time systems",
      "System integration",
      "Testing & validation",
    ],

    technologies: [
      "Python",
      "Node.js",
      "VNC",
      "LiDAR",
    ],

    featured: false,

    confidentialityNote:
        "Delivered while consulting at Dematic. Technical implementation details are intentionally kept at a high level.",
  },
  {
    title: "Private Cloud",
    shortTitle: "Private Cloud",
    category: "Cloud Platform",
    headline: "Engineering a production private cloud from rack to Kubernetes",

    challenge:
        "Design and operate a resilient cloud platform capable of running production SaaS products, customer workloads and colocation infrastructure with high availability, strong security and operational resilience.",

    responsibility:
        "Infrastructure architecture, platform engineering, networking, security, automation and operational ownership.",

    approach:
        "Designed and built the platform from the ground up, from enterprise-grade Dell EMC servers and redundant Cisco networking to Kubernetes orchestration and deployment automation. Built a private cloud consisting of 10 physical servers hosting hundreds of virtual machines and multiple production Kubernetes clusters. Engineered a redundant 40 Gbps fiber backbone, IPv4 and IPv6 networking across multiple /21 address ranges, a 3-2-1 backup strategy, automatic failover and disaster recovery procedures. Managed DDoS mitigation, monitoring, capacity planning and day-to-day production operations for both internal SaaS platforms and customer environments.",

    outcome:
        "A production-grade private cloud providing a secure and resilient foundation for SaaS products, customer infrastructure and colocation services, with automated deployments, enterprise networking and operational practices designed for long-term reliability.",

    capabilities: [
      "Cloud platform architecture",
      "Kubernetes",
      "Platform engineering",
      "Virtualization",
      "Enterprise networking",
      "Infrastructure security",
      "High availability",
      "Backup & disaster recovery",
      "Deployment automation",
      "Monitoring & observability",
      "DDoS mitigation",
      "Production operations",
    ],

    technologies: [
      "Dell EMC",
      "Cisco",
      "Proxmox",
      "Kubernetes",
      "Talos Linux",
      "Cilium",
      "HAProxy",
      "Terraform",
      "Ansible",
      "Prometheus",
      "Zabbix",
    ],
    featured: false,
  },
  {
    title: "Financial Automation",
    shortTitle: "Financial Automation",
    category: "Business Operations",
    headline: "Automating financial operations across multiple business systems",

    challenge:
        "Eliminate manual invoicing and accounting work by connecting multiple billing platforms with the accounting system while ensuring reliable financial data and regulatory compliance.",

    responsibility:
        "Solution architecture, integration design, software engineering and process automation.",

    approach:
        "Designed and built an internal integration platform that consolidates invoices from multiple billing systems into a single automated workflow. The platform validates and transforms financial data, synchronizes it with the accounting software and automatically delivers compliant electronic invoices over Peppol, removing manual processing and reducing operational overhead.",

    outcome:
        "A fully automated invoicing pipeline that reduced repetitive administrative work, improved data consistency and enabled invoices to flow seamlessly from billing systems to accounting and electronic delivery.",

    capabilities: [
      "System integration",
      "Business process automation",
      "Accounting integrations",
      "API development",
      "Data transformation",
      "Peppol",
      "Financial workflows",
    ],

    technologies: [
      "Laravel",
      "PHP",
      "Vue.js",
      "Inertia.js",
      "TypeScript",
      "Tailwind CSS",
      "Yuki",
      "HostBill",
      "Peppol",
    ],

    featured: false,
  },
  {
    title: "Immo Bigsand",
    shortTitle: "Immo Bigsand",
    category: "Real Estate Integration",
    headline: "Keeping a real estate website in sync with the agency's property software",

    challenge:
        "Immo Bigsand manages its listings in Zabun, a real estate CRM, and needed every property on its new WordPress website to stay accurate without manual updates. The sync had to cope with large photo sets and the limits of regular WordPress hosting, where long-running PHP processes get stopped, background tasks are unreliable and server load matters.",

    responsibility:
        "Solution design, custom WordPress plugin development and website delivery through Wizzou.",

    approach:
        "Built a custom WordPress plugin that imports properties from the Zabun API as a dedicated property post type, with taxonomies for type, city, transaction, energy, flooding, town planning and other regulatory data, and shortcodes to show listings and property details on the site. Designed the sync as an asynchronous engine that works in small time-boxed slices: progress is stored after every property, so a run resumes where it stopped, even after a timeout or a crash. Each slice starts the next one in the background, with WP-Cron as a watchdog, and a token-based lock keeps a single run active. Incremental runs skip properties that did not change in Zabun, photos download in parallel, and the engine slows down when server load is high or the API rate-limits. Properties that are no longer public in Zabun are kept on the site as offline records instead of being lost. Editors can exclude single properties from the sync, items in the trash are respected, and every run is logged with progress, errors and the option to cancel.",

    outcome:
        "A website that always shows the agency's current portfolio, kept up to date by a sync that recovers from failures on its own, while past listings remain available as offline records.",

    capabilities: [
      "Solution design",
      "WordPress plugin development",
      "API integration",
      "Data synchronization",
      "Background processing",
      "Fault-tolerant job design",
      "Content modelling",
      "Performance optimization",
      "Website delivery",
    ],

    technologies: [
      "WordPress",
      "PHP",
      "Zabun API",
      "WP-Cron",
      "MySQL",
      "SCSS",
    ],

    images: [
      {
        src: "/img/works/immobigsand.jpg",
        alt: "Immo Bigsand real estate website",
        width: 2100,
        height: 1575,
      },
    ],

    featured: false,
    externalLink: "https://immobigsand.be",
  },
  {
    title: "Delhaize",
    shortTitle: "Delhaize",
    category: "Implementation contribution",
    headline: "Improving online measurement through server-side infrastructure",
    challenge:
        "Improve online measurement reliability with a more robust server-side tracking setup.",
    responsibility:
        "Server-side tracking implementation and platform configuration through an Onetagger implementation.",
    approach:
        "Contributed to the technical setup, platform configuration and data collection design needed to support more reliable customer journey measurement while aligning with marketing requirements.",
    outcome:
        "A stronger measurement foundation for online customer tracking and data collection.",
    capabilities: [
      "Server-side tracking",
      "Implementation design",
      "Data quality",
      "Platform configuration",
      "Marketing-tech alignment",
    ],
    technologies: [
      "Onetagger",
      "Google Tag Manager",
      "Google Analytics 4",
      "Google Ads",
    ],
    featured: false,
    confidentialityNote: "Delivered through an Onetagger implementation. Details are intentionally kept high-level.",
  },
];

export type ApproachStep = {
  step: string;
  title: string;
  description: string;
};

export const approachSteps: ApproachStep[] = [
  {
    step: "01",
    title: "Understand the business and constraints",
    description:
      "Start with the objective, the operational reality and the constraints that shape what is actually viable.",
  },
  {
    step: "02",
    title: "Define the outcome and priorities",
    description:
      "Translate the challenge into a concrete target, decision framework and delivery priorities.",
  },
  {
    step: "03",
    title: "Design the product and technical approach",
    description:
      "Choose the structure, scope and architecture that fit the business instead of forcing a preferred stack.",
  },
  {
    step: "04",
    title: "Bring together the right people",
    description:
      "Align stakeholders and contributors so work, responsibilities and trade-offs are visible early.",
  },
  {
    step: "05",
    title: "Build, validate and launch",
    description:
      "Keep delivery practical, remove blockers and stay close enough to implementation to avoid decision drift.",
  },
  {
    step: "06",
    title: "Improve based on real usage",
    description:
      "Use production reality to refine the platform, process or product rather than treating launch as the finish line.",
  },
];

export type EngagementModel = {
  title: string;
  description: string;
};

export const engagementModels: EngagementModel[] = [
  {
    title: "Project or initiative lead",
    description:
      "Ownership of a defined product, platform or transformation project from discovery through delivery.",
  },
  {
    title: "Fractional technical leadership",
    description:
      "Part-time senior technical leadership for companies that need direction and execution without immediately hiring a full-time CTO or engineering leader.",
  },
  {
    title: "Technical problem solving",
    description:
      "Focused involvement in complex, stalled or high-risk initiatives that need clarity, direction and forward movement.",
  },
  {
    title: "Architecture and delivery support",
    description:
      "Support for internal teams that need stronger technical decisions, better delivery structure or faster blocker removal.",
  },
];

export type TechnicalGroup = {
  title: string;
  items: string[];
};

export const technicalGroups: TechnicalGroup[] = [
  {
    title: "Product and software",
    items: ["Product architecture", "Laravel and PHP", "Next.js, React and Vue"],
  },
  {
    title: "Platforms and infrastructure",
    items: ["APIs and integrations", "Kubernetes and containers", "Linux and networking", "Private and public cloud"],
  },
  {
    title: "Delivery systems",
    items: ["CI/CD and automation", "Databases and distributed systems", "Analytics and server-side tracking"],
  },
  {
    title: "Experience and operations",
    items: ["UX and interface design", "Branding and digital experience", "AI-assisted business automation"],
  },
];

export const aboutParagraphs = [
  "I have spent my career building across the full digital stack: products, software, infrastructure, brands, teams and businesses.",
  "Working as both founder and technical lead made one thing clear. Complex initiatives rarely fail because nobody can write the code. They fail when business goals, scope, architecture and execution drift apart.",
  "That is the role I offer to companies: understand the challenge, define the way forward and help deliver the result all the way into production.",
  "Outside project work, curiosity still matters. Motorcycles, travel and new environments keep the thinking practical: observe carefully, adapt quickly and keep moving.",
] as const;
