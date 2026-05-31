import { ArrowRight, BadgeCheck, Check } from "lucide-react";
import { Link } from "react-router-dom";

import { SectionHeading } from "@/components/site/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { servicePages, type ServiceSlug } from "@/content/pages";

type ServiceDetailPageProps = {
  slug: ServiceSlug;
};

export function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const page = servicePages[slug];
  const Icon = page.icon;

  return (
    <>
      <section className="grain site-grid border-b border-border/70">
        <div className="container grid gap-10 py-16 md:grid-cols-[0.95fr_1.05fr] md:items-center md:py-24">
          <div>
            <Badge
              variant="outline"
              className="mb-5 border-softgold/30 bg-softgold/10 text-softgold"
            >
              {page.eyebrow}
            </Badge>
            <h1 className="max-w-4xl font-display text-4xl leading-tight text-ivory sm:text-5xl md:text-6xl">
              {page.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-stone">
              {page.summary}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-ivory text-background hover:bg-softgold">
                <Link to="/contact">
                  Discuss this service
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-softgold/35 text-ivory hover:bg-softgold/10"
              >
                <Link to="/services">View all services</Link>
              </Button>
            </div>
          </div>

          <Card className="border-softgold/20 bg-panel/90 shadow-luxury">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-softgold/25 bg-softgold/10 text-softgold">
                <Icon className="h-6 w-6" />
              </div>
              <CardTitle className="pt-4 text-2xl leading-tight text-ivory">
                Clear service explanation
              </CardTitle>
              <CardDescription className="text-base leading-7 text-stone">
                {page.explanation}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <SectionHeading
          eyebrow="Scope"
          title="What the work includes."
          copy="The scope is designed to make findings actionable across leadership, marketing, product, engineering, analytics, and regional stakeholders."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {page.included.map((item) => (
            <Card key={item} className="border-softgold/15 bg-panel/85">
              <CardContent className="flex gap-3 p-5 text-sm leading-6 text-stone">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-softgold" />
                <span>{item}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface/45 py-16 md:py-24">
        <div className="container grid gap-8 lg:grid-cols-2">
          <Panel title="Who it is for" items={page.whoFor} />
          <Panel title="Delivery approach" items={page.approach} />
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
                Next step
              </Badge>
              <h2 className="font-display text-3xl leading-tight text-ivory sm:text-4xl">
                {page.ctaTitle}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-stone">
                {page.ctaCopy}
              </p>
            </div>
            <Button asChild size="lg" className="bg-ivory text-background hover:bg-softgold">
              <Link to="/contact">
                Request review
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function Panel({ title, items }: { title: string; items: string[] }) {
  return (
    <Card className="h-full border-softgold/15 bg-panel/85">
      <CardHeader>
        <CardTitle className="text-2xl leading-tight text-ivory">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-stone">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-softgold" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
