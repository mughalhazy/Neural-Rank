import {
  BarChart3,
  Building2,
  CircleGauge,
  FileSearch,
  Globe2,
  Landmark,
  Layers3,
  LockKeyhole,
  Network,
  Radar,
  Search,
  ShieldCheck,
  Target,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type ServiceSlug = "technical-seo" | "content-seo" | "seo-audit";

export type ServiceCard = {
  title: string;
  category: string;
  description: string;
  icon: LucideIcon;
  href: string;
};

export type ServicePageContent = {
  slug: ServiceSlug;
  eyebrow: string;
  title: string;
  summary: string;
  explanation: string;
  included: string[];
  whoFor: string[];
  approach: string[];
  ctaTitle: string;
  ctaCopy: string;
  icon: LucideIcon;
};

export const navItems = [
  { label: "Services", href: "/services" },
  { label: "Technical SEO", href: "/technical-seo" },
  { label: "Content SEO", href: "/content-seo" },
  { label: "SEO Audit", href: "/seo-audit" },
];

export const trustItems = [
  "International architecture and market governance",
  "Technical risk translated into owned work",
  "Content operations tied to search demand",
  "Executive SEO reporting without rank promises",
];

export const problems = [
  {
    title: "Search decisions are scattered across functions",
    description:
      "Engineering, content, analytics, brand, and regional teams all influence visibility. Without a shared operating model, high-value SEO work loses ownership before it ships.",
  },
  {
    title: "Technical risk hides inside templates and releases",
    description:
      "Rendering, indexation, internal links, schema, hreflang, and migration details can quietly suppress growth. We turn those constraints into sequenced, accountable remediation.",
  },
  {
    title: "Content scale fails without governance",
    description:
      "Enterprise publishing needs intent standards, topical architecture, QA, and measurement discipline. Volume alone does not create durable visibility.",
  },
];

export const services: ServiceCard[] = [
  {
    title: "SEO Audit & Site Intelligence",
    category: "Diagnostic",
    description:
      "A board-ready view of technical health, content quality, indexation exposure, market opportunity, and the backlog required to move.",
    icon: FileSearch,
    href: "/seo-audit",
  },
  {
    title: "Technical SEO",
    category: "Infrastructure",
    description:
      "Architecture, rendering, crawling, structured data, performance, migrations, and release QA for complex site estates.",
    icon: CircleGauge,
    href: "/technical-seo",
  },
  {
    title: "Content SEO",
    category: "Operations",
    description:
      "Intent systems, topic maps, editorial briefs, internal linking rules, and quality controls for search-led publishing.",
    icon: Layers3,
    href: "/content-seo",
  },
  {
    title: "Search Intelligence",
    category: "Market signal",
    description:
      "Demand mapping, SERP behavior, intent classification, and opportunity sizing that guides enterprise prioritization.",
    icon: Radar,
    href: "/services",
  },
  {
    title: "Competitor Analysis",
    category: "Positioning",
    description:
      "Search landscape review across content depth, technical patterns, authority signals, SERP ownership, and defensible gaps.",
    icon: Target,
    href: "/services",
  },
  {
    title: "Programmatic SEO Planning",
    category: "Scale design",
    description:
      "Template strategy, data requirements, index controls, QA gates, and governance before scaled page production begins.",
    icon: Network,
    href: "/services",
  },
  {
    title: "Global SEO",
    category: "International",
    description:
      "Market prioritization, localization workflows, hreflang, regional architecture, and governance for distributed teams.",
    icon: Globe2,
    href: "/services",
  },
  {
    title: "SEO Reporting & Governance",
    category: "Control layer",
    description:
      "Leadership reporting, decision rules, action ownership, and measurement that separates operating signal from activity.",
    icon: BarChart3,
    href: "/services",
  },
];

export const methodology = [
  {
    label: "Discover",
    detail:
      "Define markets, revenue priorities, constraints, decision makers, and the role organic search should play.",
  },
  {
    label: "Diagnose",
    detail:
      "Audit the technical, content, authority, analytics, and workflow conditions that shape visibility.",
  },
  {
    label: "Prioritize",
    detail:
      "Sequence the work by commercial impact, dependency risk, implementation effort, and operational readiness.",
  },
  {
    label: "Execute",
    detail:
      "Convert recommendations into briefs, tickets, QA rules, approval paths, and stakeholder cadence.",
  },
  {
    label: "Measure",
    detail:
      "Connect work to search visibility, qualified demand, conversion paths, and operating health.",
  },
  {
    label: "Improve",
    detail:
      "Use performance and delivery signals to refine the system, not just repeat SEO activity.",
  },
];

export const engagementModels = [
  {
    title: "SEO Audit Sprint",
    fit: "For teams that need clarity before committing roadmap capacity.",
    description:
      "A concentrated diagnostic that turns site, market, and operating risk into a prioritized executive plan.",
    points: [
      "Technical, content, and market intelligence review",
      "Risk-ranked remediation backlog",
      "Leadership readout with operating recommendations",
    ],
  },
  {
    title: "Monthly SEO Growth Partner",
    fit: "For teams that need senior search direction and implementation rhythm.",
    description:
      "An ongoing advisory and execution layer that keeps technical, content, and analytics work moving together.",
    points: [
      "Monthly planning and decision cadence",
      "Content and technical workstream governance",
      "Reporting focused on signal, risk, and next actions",
    ],
  },
  {
    title: "Enterprise SEO Operations",
    fit: "For large sites, international programs, migrations, and multi-team delivery.",
    description:
      "A governed search operating model for complex portfolios where SEO success depends on cross-functional control.",
    points: [
      "Cross-functional SEO operating model",
      "Market, template, and release governance",
      "Executive visibility into progress and constraints",
    ],
  },
];

export const servicePages: Record<ServiceSlug, ServicePageContent> = {
  "technical-seo": {
    slug: "technical-seo",
    eyebrow: "Technical SEO",
    title: "Technical SEO built for complex site estates.",
    summary:
      "We identify and govern the infrastructure decisions that shape crawl access, rendering, indexation, internal equity, and release risk.",
    explanation:
      "Technical SEO in an enterprise environment is not a checklist. It is the operating discipline that keeps templates, platforms, markets, and releases from eroding search visibility over time.",
    included: [
      "Crawl, render, indexation, canonicals, redirects, and structured data review",
      "Template, internal link, faceted navigation, and taxonomy evaluation",
      "International architecture, hreflang, localization, and market routing review",
      "Migration, release QA, monitoring, and technical backlog governance",
    ],
    whoFor: [
      "Enterprise teams managing large, multi-template websites",
      "Organizations planning migrations, replatforming, or international expansion",
      "Product and engineering teams that need SEO requirements translated into implementation detail",
    ],
    approach: [
      "Map the technical surface area and isolate visibility constraints",
      "Prioritize fixes by search impact, implementation risk, and ownership",
      "Convert findings into release-ready requirements, QA rules, and measurement checks",
    ],
    ctaTitle: "Stabilize the technical foundation before scaling demand.",
    ctaCopy:
      "Share the platform, site estate, and release context. We will define the technical risks that need executive attention and owned execution.",
    icon: CircleGauge,
  },
  "content-seo": {
    slug: "content-seo",
    eyebrow: "Content SEO",
    title: "Content SEO governed for durable search visibility.",
    summary:
      "We build content systems around search intent, topical architecture, editorial standards, internal links, and measurable business relevance.",
    explanation:
      "Enterprise content only compounds when quality, demand, structure, and governance move together. The work is less about producing more pages and more about making the right pages defensible.",
    included: [
      "Intent mapping, topical authority planning, and content gap analysis",
      "Editorial brief systems, internal linking rules, and refresh governance",
      "Content quality review across templates, markets, and lifecycle stages",
      "Measurement framework for visibility, demand quality, and operating health",
    ],
    whoFor: [
      "Content teams scaling across product lines, regions, or audience segments",
      "Brands with content libraries that need rationalization before expansion",
      "Marketing leaders who need search demand connected to editorial investment",
    ],
    approach: [
      "Define demand clusters and the role each content type should play",
      "Build briefs, governance rules, and internal linking standards",
      "Measure content performance by search signal, quality of demand, and lifecycle action",
    ],
    ctaTitle: "Turn content operations into a search growth system.",
    ctaCopy:
      "Bring the content estate, market priorities, and publishing workflow. We will identify what should be created, improved, merged, or retired.",
    icon: Layers3,
  },
  "seo-audit": {
    slug: "seo-audit",
    eyebrow: "SEO Audit & Site Intelligence",
    title: "An SEO audit that becomes an executive operating plan.",
    summary:
      "We connect technical health, content quality, market demand, competitive pressure, and governance gaps into a prioritized plan of action.",
    explanation:
      "A useful audit does not stop at findings. It clarifies what matters, why it matters, who should own it, and how the business should sequence the work.",
    included: [
      "Technical, content, search intelligence, and governance assessment",
      "Market and competitor context without fake forecasts or ranking promises",
      "Risk-ranked backlog with ownership, sequencing, and dependency notes",
      "Executive readout focused on decisions, constraints, and next actions",
    ],
    whoFor: [
      "Leadership teams that need clarity before investing in SEO execution",
      "Organizations inheriting technical debt, content sprawl, or reporting noise",
      "Teams preparing for migrations, growth planning, or international expansion",
    ],
    approach: [
      "Audit the site, market, measurement model, and delivery workflow",
      "Separate urgent risk from strategic opportunity and low-signal activity",
      "Deliver a sequenced plan that leadership, product, content, and engineering can act on",
    ],
    ctaTitle: "Replace scattered SEO findings with a sequenced plan.",
    ctaCopy:
      "Share the site estate, markets, and constraints. We will map what needs attention first and how it should move through the organization.",
    icon: FileSearch,
  },
};

export const enterpriseDifferentiators = [
  {
    title: "Governance",
    description:
      "Ownership, approval paths, QA checks, and decision criteria are defined so recommendations become accountable work.",
    icon: LockKeyhole,
  },
  {
    title: "Systems",
    description:
      "Demand, SERP behavior, templates, content depth, internal links, analytics, and release risk are evaluated together.",
    icon: Workflow,
  },
  {
    title: "Scale",
    description:
      "Large page inventories, international structures, migrations, and programmatic planning are governed by shared rules.",
    icon: Building2,
  },
];

export const operatingSignals = [
  "Market demand",
  "Crawl systems",
  "Content depth",
  "Release risk",
];

export const contactPreparation = [
  "Primary markets, languages, and business units involved",
  "Known technical, content, or reporting constraints",
  "Upcoming migrations, launches, or platform changes",
  "Internal teams responsible for approvals and implementation",
];

export const contactDelivery = [
  "Initial context review and fit assessment",
  "Recommended engagement model and immediate risks",
  "Clear next-step scope without ranking guarantees or speculative metrics",
];

export const navIcon = Search;
export const footerBadgeIcon = Landmark;
export const contactIcon = ShieldCheck;
