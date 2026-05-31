import { ArrowRight, BadgeCheck, Check } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  contactDelivery,
  contactIcon as ContactIcon,
  contactPreparation,
} from "@/content/pages";

export function ContactPage() {
  return (
    <>
      <section className="grain site-grid border-b border-border/70">
        <div className="container grid gap-10 py-16 md:grid-cols-[0.95fr_1.05fr] md:items-center md:py-24">
          <div>
            <Badge
              variant="outline"
              className="mb-5 border-softgold/30 bg-softgold/10 text-softgold"
            >
              Contact
            </Badge>
            <h1 className="max-w-4xl font-display text-4xl leading-tight text-ivory sm:text-5xl md:text-6xl">
              Start with the operating constraint, not a generic SEO brief.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-stone">
              Use this page to request a senior review of your search program,
              site estate, and delivery model. There is no backend form and no
              ranking promise. The next step is a direct context exchange.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-ivory text-background hover:bg-softgold">
                <a href="mailto:hello@neuralrank.com?subject=Enterprise%20SEO%20infrastructure%20review">
                  Email review request
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-softgold/35 text-ivory hover:bg-softgold/10"
              >
                <Link to="/services">Review services first</Link>
              </Button>
            </div>
          </div>

          <Card className="border-softgold/20 bg-panel/90 shadow-luxury">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-softgold/25 bg-softgold/10 text-softgold">
                <ContactIcon className="h-6 w-6" />
              </div>
              <CardTitle className="pt-4 text-2xl leading-tight text-ivory">
                Clear service explanation
              </CardTitle>
              <CardDescription className="text-base leading-7 text-stone">
                Contact is for scoping the right operating model: audit sprint,
                monthly growth partner, or enterprise SEO operations. The first
                exchange should clarify constraints before deliverables are
                proposed.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-3">
          <InfoPanel title="What is included" items={contactDelivery} checked />
          <InfoPanel title="Who it is for" items={[
            "Enterprise teams with complex sites, multiple markets, or distributed ownership",
            "Leaders preparing for technical audits, migrations, content scale, or reporting governance",
            "Teams that need search opportunity translated into executable work",
          ]} />
          <InfoPanel title="Delivery approach" items={[
            "Exchange context first: estate, markets, constraints, stakeholders, and timing",
            "Identify the right entry point without creating speculative promises",
            "Move into a scoped engagement only when ownership and decision paths are clear",
          ]} />
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface/45 py-16 md:py-24">
        <div className="container grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <Badge
              variant="outline"
              className="mb-4 border-softgold/30 bg-softgold/10 text-softgold"
            >
              Before reaching out
            </Badge>
            <h2 className="font-display text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
              Bring the details that shape execution.
            </h2>
            <p className="mt-5 text-base leading-7 text-stone">
              The strongest review starts with operating context. These details
              help separate search strategy from generic SEO activity.
            </p>
          </div>
          <Card className="border-softgold/15 bg-panel/85">
            <CardContent className="p-6">
              <ul className="space-y-3">
                {contactPreparation.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-stone">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-softgold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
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
                Request review
              </Badge>
              <h2 className="font-display text-3xl leading-tight text-ivory sm:text-4xl">
                Ask for a search infrastructure review.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-stone">
                Include the site URL, markets, known constraints, and what
                business decision the SEO review needs to support.
              </p>
            </div>
            <Button asChild size="lg" className="bg-ivory text-background hover:bg-softgold">
              <a href="mailto:hello@neuralrank.com?subject=Enterprise%20SEO%20infrastructure%20review">
                Email Neural Rank
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoPanel({
  title,
  items,
  checked = false,
}: {
  title: string;
  items: string[];
  checked?: boolean;
}) {
  return (
    <Card className="h-full border-softgold/15 bg-panel/85">
      <CardHeader>
        <CardTitle className="text-2xl leading-tight text-ivory">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-stone">
              {checked ? (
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
