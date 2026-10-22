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
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  featured: boolean;
  confidentialityNote?: string;
  externalLink?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Ominity",
    shortTitle: "Ominity",
    category: "Product Platform",

    headline: "Engineering a modular enterprise platform from the ground up",

    challenge:
        "Traditional bespoke software often duplicates the same foundations while becoming increasingly difficult to maintain and evolve. The goal was to create a reusable platform capable of supporting commerce, content, automation and business operations without sacrificing flexibility.",

    responsibility:
        "Product strategy, platform architecture, software engineering, infrastructure and long-term product ownership.",

    approach:
        "Designed Ominity as an API-first, modular platform where capabilities could evolve independently while remaining part of a cohesive ecosystem. Built the core architecture, backend and frontend foundations, SDK packages, multilingual capabilities, commerce engine, automation workflows and integration framework. Introduced an execution and audit engine to trace business operations, enabling enterprise-grade debugging, transparency and compliance. Every client implementation continuously strengthened the platform through reusable capabilities instead of one-off customizations.",

    outcome:
        "A production-ready platform powering multiple client implementations while providing a scalable foundation for digital commerce, business automation and operational software.",

    capabilities: [
      "Product strategy",
      "Platform architecture",
      "Modular architecture",
      "API-first design",
      "Enterprise software",
      "SDK development",
      "Developer experience",
      "Integration framework",
      "Third-party integrations",
      "Execution & audit engine",
      "Commerce engine",
      "Workflow automation",
      "Business process automation",
      "Multi-language architecture",
      "Backend engineering",
      "Frontend engineering",
      "Infrastructure & deployment",
    ],

    image: {
      src: "/img/works/ominity.jpg",
      alt: "Ominity modular SaaS platform interface",
      width: 1100,
      height: 1400,
    },

    featured: true,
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

    image: {
      src: "/img/works/onetagger.jpg",
      alt: "Onetagger server-side tracking platform",
      width: 1400,
      height: 1050,
    },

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
      "Operations",
      "Business development",
      "Brand development",
    ],

    image: {
      src: "/img/works/wizzou.jpg",
      alt: "Wizzou company showcase",
      width: 1100,
      height: 1400,
    },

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

    image: {
      src: "/img/works/saferoads.jpg",
      alt: "SafeRoads digital platform",
      width: 1400,
      height: 1400,
    },

    featured: true,
    externalLink: "https://www.saferoads.be",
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

    featured: false,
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
