import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CheckCircle,
  FileSearch,
  Globe,
  Search,
  Target,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Grok2Page = {
  eyebrow: string;
  title: string;
  copy: string;
  included: string[];
  whoFor: string[];
  approach: string[];
  icon: LucideIcon;
};

const pages = {
  "technical-seo": {
    eyebrow: "TECHNICAL SEO",
    title: "Technical SEO architecture for enterprise site estates.",
    copy:
      "Crawl systems, rendering, schema, index controls, and release governance built for global platforms with complex templates and markets.",
    included: [
      "Crawl, render, indexation, canonicals, redirects, and schema review",
      "Template, internal link, faceted navigation, and taxonomy analysis",
      "Migration, release QA, and technical backlog governance",
    ],
    whoFor: [
      "Large sites with technical debt or platform constraints",
      "Teams preparing for migrations, replatforming, or international expansion",
      "Product and engineering teams that need SEO requirements in implementation language",
    ],
    approach: [
      "Map the technical surface area",
      "Prioritize fixes by impact, dependency, and ownership",
      "Turn findings into release-ready requirements and QA checks",
    ],
    icon: Zap,
  },
  "content-seo": {
    eyebrow: "CONTENT SEO",
    title: "Content SEO systems for durable search visibility.",
    copy:
      "Intent architecture, topic systems, editorial governance, and internal linking designed to make enterprise content defensible.",
    included: [
      "Intent mapping, topical authority planning, and gap analysis",
      "Brief systems, refresh governance, and internal linking rules",
      "Content quality review across templates, markets, and lifecycle stages",
    ],
    whoFor: [
      "Content teams publishing across product lines or regions",
      "Brands with libraries that need rationalization before expansion",
      "Marketing leaders connecting search demand to editorial investment",
    ],
    approach: [
      "Define demand clusters and page roles",
      "Create governance rules and editorial standards",
      "Measure search signal, demand quality, and lifecycle action",
    ],
    icon: Target,
  },
  "seo-audit": {
    eyebrow: "SEO AUDIT",
    title: "An SEO audit that becomes an executive operating plan.",
    copy:
      "A technical, content, market, and governance review that clarifies what matters, who owns it, and how it should move.",
    included: [
      "Technical, content, search intelligence, and governance assessment",
      "Market context without speculative forecasts or ranking guarantees",
      "Risk-ranked backlog with ownership, sequencing, and dependencies",
    ],
    whoFor: [
      "Leadership teams deciding where to invest SEO capacity",
      "Organizations with technical debt, content sprawl, or reporting noise",
      "Teams preparing for migrations, growth planning, or global expansion",
    ],
    approach: [
      "Audit the estate, market, measurement model, and workflow",
      "Separate urgent risk from strategic opportunity",
      "Deliver a sequenced plan for leadership, content, product, and engineering",
    ],
    icon: FileSearch,
  },
} satisfies Record<string, Grok2Page>;

const serviceCards = [
  {
    title: "SEO Audit & Site Intelligence",
    copy: "Technical, content, market, and governance review translated into an executive action plan.",
    href: "/grok2/seo-audit",
    icon: FileSearch,
  },
  {
    title: "Technical SEO",
    copy: "Architecture, crawl access, rendering, schema, migrations, and release QA for complex site estates.",
    href: "/grok2/technical-seo",
    icon: Zap,
  },
  {
    title: "Content SEO",
    copy: "Intent systems, topic architecture, editorial governance, internal links, and refresh rules.",
    href: "/grok2/content-seo",
    icon: Target,
  },
  {
    title: "Global Search Intelligence",
    copy: "SERP behavior, market demand, competitor pressure, and opportunity prioritization across regions.",
    href: "/grok2/services",
    icon: Globe,
  },
  {
    title: "Competitor Intelligence",
    copy: "Structured competitive tracking across technical patterns, content depth, and SERP ownership.",
    href: "/grok2/services",
    icon: BarChart3,
  },
  {
    title: "Execution Governance",
    copy: "Ownership, QA, reporting, and decision cadence so SEO work ships through the organization.",
    href: "/grok2/contact",
    icon: Search,
  },
];

export function Grok2ServicesPage() {
  return (
    <Grok2PageShell>
      <section className="px-8 pb-24 pt-32">
        <div className="mx-auto max-w-screen-2xl">
          <div className="max-w-4xl">
            <div className="mb-5 text-xs font-medium tracking-[2px] text-[#B6FF3B]">
              SERVICES
            </div>
            <h1 className="text-5xl font-semibold leading-none tracking-[-2px] text-[#F4F0E8] md:text-7xl">
              Enterprise SEO services connected to operating control.
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-relaxed text-[#A8A096]">
              A coordinated system for technical architecture, content
              operations, market intelligence, global governance, and executive
              decision-making.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceCards.map((service) => {
              const Icon = service.icon;

              return (
                <Card
                  key={service.title}
                  className="border border-[#2F6F3E]/25 bg-[#1C211D] transition-colors hover:border-[#B6FF3B]/40"
                >
                  <CardHeader>
                    <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2F6F3E]/20 text-[#B6FF3B]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl tracking-tight text-[#F4F0E8]">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-relaxed text-[#A8A096]">{service.copy}</p>
                    <Link
                      to={service.href}
                      className="mt-8 inline-flex items-center text-sm font-medium text-[#B6FF3B]"
                    >
                      Open route
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </Grok2PageShell>
  );
}

export function Grok2ServiceDetailPage({ slug }: { slug: keyof typeof pages }) {
  const page = pages[slug];
  const Icon = page.icon;

  return (
    <Grok2PageShell>
      <section className="px-8 pb-20 pt-32">
        <div className="mx-auto grid max-w-screen-2xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <div className="mb-5 text-xs font-medium tracking-[2px] text-[#B6FF3B]">
              {page.eyebrow}
            </div>
            <h1 className="text-5xl font-semibold leading-none tracking-[-2px] text-[#F4F0E8] md:text-7xl">
              {page.title}
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-relaxed text-[#A8A096]">
              {page.copy}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-14 rounded-2xl bg-[#B6FF3B] px-10 text-[#0B0D0C] hover:bg-white"
              >
                <Link to="/grok2/contact">
                  Discuss this service
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 rounded-2xl border-[#2F6F3E] px-10 text-[#F4F0E8]"
              >
                <Link to="/grok2/services">View all services</Link>
              </Button>
            </div>
          </div>

          <Card className="border border-[#2F6F3E]/30 bg-[#1C211D] p-8">
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2F6F3E]/20 text-[#B6FF3B]">
              <Icon className="h-7 w-7" />
            </div>
            <h2 className="text-3xl font-medium tracking-tight text-[#F4F0E8]">
              What is included
            </h2>
            <ul className="mt-8 space-y-4">
              {page.included.map((item) => (
                <li key={item} className="flex gap-3 text-[#A8A096]">
                  <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-[#B6FF3B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section className="border-y border-[#1C211D] bg-[#141714] px-8 py-24">
        <div className="mx-auto grid max-w-screen-2xl gap-8 lg:grid-cols-2">
          <RoutePanel title="Who it is for" items={page.whoFor} />
          <RoutePanel title="Delivery approach" items={page.approach} />
        </div>
      </section>
    </Grok2PageShell>
  );
}

export function Grok2ContactPage() {
  return (
    <Grok2PageShell>
      <section className="px-8 pb-24 pt-32">
        <div className="mx-auto grid max-w-screen-2xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <div className="mb-5 text-xs font-medium tracking-[2px] text-[#B6FF3B]">
              CONTACT
            </div>
            <h1 className="text-5xl font-semibold leading-none tracking-[-2px] text-[#F4F0E8] md:text-7xl">
              Start with the operating constraint.
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-relaxed text-[#A8A096]">
              Request a senior review of the site estate, markets, technical
              constraints, content operations, and internal delivery model.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-10 h-14 rounded-2xl bg-[#B6FF3B] px-10 text-[#0B0D0C] hover:bg-white"
            >
              <a href="mailto:hello@vanguardseo.com?subject=Enterprise%20SEO%20review">
                Email review request
                <ArrowRight className="ml-3 h-5 w-5" />
              </a>
            </Button>
          </div>

          <Card className="border border-[#2F6F3E]/30 bg-[#1C211D] p-8">
            <h2 className="text-3xl font-medium tracking-tight text-[#F4F0E8]">
              Useful context to include
            </h2>
            <ul className="mt-8 space-y-4">
              {[
                "Primary markets, languages, and business units involved",
                "Known technical, content, reporting, or governance constraints",
                "Upcoming migrations, launches, or platform changes",
                "Internal teams responsible for approvals and implementation",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[#A8A096]">
                  <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-[#B6FF3B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </Grok2PageShell>
  );
}

function Grok2PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0B0D0C] text-[#F4F0E8]">
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-[#1C211D]/80 bg-[#0B0D0C]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-8 py-6">
          <Link to="/grok2" className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-[#B6FF3B]">
              <span className="text-xl font-bold tracking-tighter text-[#0B0D0C]">
                V
              </span>
            </div>
            <span className="text-2xl font-semibold tracking-tighter">
              Vanguard SEO
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium uppercase tracking-[1.5px] md:flex">
            <Link to="/grok2/services" className="hover:text-[#B6FF3B]">
              Services
            </Link>
            <Link to="/grok2/technical-seo" className="hover:text-[#B6FF3B]">
              Technical SEO
            </Link>
            <Link to="/grok2/content-seo" className="hover:text-[#B6FF3B]">
              Content SEO
            </Link>
            <Link to="/grok2/seo-audit" className="hover:text-[#B6FF3B]">
              SEO Audit
            </Link>
          </div>

          <Button
            asChild
            className="bg-[#B6FF3B] px-8 text-[#0B0D0C] hover:bg-white"
          >
            <Link to="/grok2/contact">Contact Us</Link>
          </Button>
        </div>
      </nav>

      {children}
    </div>
  );
}

function RoutePanel({ title, items }: { title: string; items: string[] }) {
  return (
    <Card className="border border-[#2F6F3E]/25 bg-[#1C211D] p-8">
      <h2 className="text-3xl font-medium tracking-tight text-[#F4F0E8]">
        {title}
      </h2>
      <ul className="mt-8 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[#A8A096]">
            <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-[#B6FF3B]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
