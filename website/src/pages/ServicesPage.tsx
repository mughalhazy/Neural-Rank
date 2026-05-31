import { ArrowRight, BadgeCheck, Check } from "lucide-react";
import { Link } from "react-router-dom";

import { SectionHeading } from "@/components/site/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { services } from "@/content/pages";

const included = [
  "Technical SEO, content SEO, audit, search intelligence, and governance workstreams",
  "Market, template, and workflow review before execution is scaled",
  "Prioritized backlog with ownership, sequencing, and quality controls",
  "Reporting focused on risk, progress, demand quality, and next decisions",
];

const whoFor = [
  "Global businesses managing multiple sites, languages, markets, or product lines",
  "Marketing leaders who need SEO to connect with product, engineering, and analytics",
  "Teams with search opportunity but fragmented ownership or unclear execution paths",
];

const approach = [
  "Start with the business constraint and the search surfaces that affect it",
  "Diagnose technical, content, market, and governance conditions together",
  "Move the highest-leverage work into accountable execution and measurement",
];

export function ServicesPage() {
  return (
    <>
      <section className="grain site-grid border-b border-border/70">
        <div className="container py-16 md:py-24">
          <Badge
            variant="outline"
            className="mb-5 border-softgold/30 bg-softgold/10 text-softgold"
          >
            Enterprise SEO services
          </Badge>
          <h1 className="max-w-4xl font-display text-4xl leading-tight text-ivory sm:text-5xl md:text-6xl">
            A search operating system for global websites.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone">
            Neural Rank brings technical architecture, content operations, market
            intelligence, and execution governance into one senior SEO operating
            layer.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-ivory text-background hover:bg-softgold">
              <Link to="/contact">
                Request service review
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-softgold/35 text-ivory hover:bg-softgold/10"
            >
              <Link to="/seo-audit">Start with an audit</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <SectionHeading
          eyebrow="Service explanation"
          title="SEO services built around operating control."
          copy="The service mix depends on the constraint: technical debt, content scale, international architecture, reporting noise, or delivery governance."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Card
                key={service.title}
                className="flex h-full flex-col border-softgold/15 bg-panel/85 transition-colors hover:border-softgold/45"
              >
                <CardHeader>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-softgold/25 bg-softgold/10 text-softgold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-md border border-deepgreen/30 bg-deepgreen/15 px-2 py-1 text-xs text-stone">
                      {service.category}
                    </span>
                  </div>
                  <CardTitle className="text-lg leading-6 text-ivory">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <CardDescription className="text-sm leading-6 text-stone">
                    {service.description}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Link
                    to={service.href}
                    className="inline-flex items-center text-sm font-medium text-softgold transition-colors hover:text-ivory"
                  >
                    View route
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface/45 py-16 md:py-24">
        <div className="container grid gap-8 lg:grid-cols-3">
          <InfoColumn title="What is included" items={included} />
          <InfoColumn title="Who it is for" items={whoFor} />
          <InfoColumn title="Delivery approach" items={approach} />
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="overflow-hidden rounded-lg border border-softgold/25 bg-panel shadow-luxury">
          <div className="gold-divider h-px w-full" />
          <div className="grid gap-8 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-10">
            <div>
              <Badge
                variant="outline"
                className="mb-4 border-softgold/30 bg-softgold/10 text-softgold"
              >
                Service fit review
              </Badge>
              <h2 className="font-display text-3xl leading-tight text-ivory sm:text-4xl">
                Identify the right operating model before adding more SEO work.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-stone">
                Share the site estate, markets, teams, and constraints. We will
                recommend the service path that fits the current operating risk.
              </p>
            </div>
            <Button asChild size="lg" className="bg-ivory text-background hover:bg-softgold">
              <Link to="/contact">
                Request fit review
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <Card className="h-full border-softgold/15 bg-panel/85">
      <CardHeader>
        <CardTitle className="text-2xl leading-tight text-ivory">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-stone">
              {title === "What is included" ? (
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-softgold" />
              ) : (
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-softgold" />
              )}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
