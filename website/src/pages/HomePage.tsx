import { ArrowRight, BadgeCheck, Check, ChevronRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

import { CommandCenterVisual } from "@/components/site/CommandCenterVisual";
import { SectionHeading } from "@/components/site/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  engagementModels,
  enterpriseDifferentiators,
  methodology,
  problems,
  services,
  trustItems,
} from "@/content/pages";

export function HomePage() {
  return (
    <>
      <section className="grain site-grid border-b border-border/70">
        <div className="container grid gap-12 py-14 md:grid-cols-[0.98fr_1.02fr] md:items-center md:py-24 lg:gap-16">
          <div>
            <Badge
              variant="outline"
              className="mb-5 border-softgold/30 bg-softgold/10 text-softgold"
            >
              Global enterprise SEO operations
            </Badge>
            <h1 className="max-w-4xl font-display text-4xl leading-[0.96] text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
              Search visibility built like business infrastructure.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone md:text-xl">
              For global businesses, SEO becomes a measurable growth system when
              technical audits, content operations, search intelligence, and
              execution governance operate together.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="w-full bg-ivory text-background hover:bg-softgold sm:w-auto"
              >
                <Link to="/contact">
                  Request SEO review
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-softgold/35 text-ivory hover:bg-softgold/10 sm:w-auto"
              >
                <Link to="/services">Explore services</Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-stone sm:grid-cols-3">
              {[
                "International architecture",
                "Technical risk control",
                "Content governance",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-softgold/15 bg-surface/70 px-3 py-3"
                >
                  <Check className="h-4 w-4 text-softgold" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <CommandCenterVisual />
        </div>
      </section>

      <section className="border-b border-border/70 bg-surface/65">
        <div className="container grid gap-5 py-8 md:grid-cols-[0.72fr_1.28fr] md:items-center">
          <p className="text-sm font-medium text-softgold">
            Built for search programs where visibility depends on operations
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map((item) => (
              <div key={item} className="flex items-start gap-2 text-sm leading-6 text-stone">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-softgold" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <Badge
              variant="outline"
              className="mb-4 border-softgold/30 bg-softgold/10 text-softgold"
            >
              Enterprise search constraint
            </Badge>
            <h2 className="font-display text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
              SEO stops compounding when it is treated as a campaign.
            </h2>
            <p className="mt-5 text-base leading-7 text-stone">
              Enterprise visibility is shaped by architecture, publishing
              standards, analytics, approvals, release cycles, and regional
              priorities. The work compounds only when those systems are
              governed together.
            </p>
          </div>

          <Card className="border-softgold/20 bg-panel/90 shadow-luxury">
            <CardContent className="p-6">
              <Accordion type="single" collapsible defaultValue="item-0">
                {problems.map((problem, index) => (
                  <AccordionItem key={problem.title} value={`item-${index}`}>
                    <AccordionTrigger className="text-base text-ivory">
                      {problem.title}
                    </AccordionTrigger>
                    <AccordionContent className="leading-7 text-stone">
                      {problem.description}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface/45 py-16 md:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="Search services designed as an operating system."
            copy="The work spans diagnostics, architecture, content governance, market intelligence, execution control, and leadership reporting."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Card
                  key={service.title}
                  className="group h-full border-softgold/15 bg-panel/85 transition-colors hover:border-softgold/45"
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
                  <CardContent>
                    <CardDescription className="text-sm leading-6 text-stone">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Link
                      to={service.href}
                      className="inline-flex items-center text-sm font-medium text-softgold transition-colors hover:text-ivory"
                    >
                      Read more
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <SectionHeading
          eyebrow="Methodology"
          title="Discover. Diagnose. Prioritize. Execute. Measure. Improve."
          copy="The process is built to move from insight to shipped work, with decision rules and measurement in place before velocity increases."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {methodology.map((step, index) => (
            <Card key={step.label} className="h-full border-border/90 bg-card/80">
              <CardHeader>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-deepgreen/40 bg-deepgreen/20 text-sm font-semibold text-ivory">
                    {index + 1}
                  </span>
                  {index < methodology.length - 1 ? (
                    <ChevronRight className="hidden h-4 w-4 text-softgold/80 md:block" />
                  ) : null}
                </div>
                <CardTitle className="text-xl text-ivory">{step.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-stone">{step.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface/45 py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <Badge
              variant="outline"
              className="mb-4 border-softgold/30 bg-softgold/10 text-softgold"
            >
              Enterprise differentiator
            </Badge>
            <h2 className="font-display text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
              Built for governance, scale, and executive clarity.
            </h2>
            <p className="mt-5 text-base leading-7 text-stone">
              We work where SEO touches engineering, analytics, brand,
              compliance, regional teams, and commercial leadership. The goal is
              not more recommendations. It is operating control.
            </p>
          </div>

          <Tabs defaultValue="governance" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              {enterpriseDifferentiators.map((item) => (
                <TabsTrigger
                  key={item.title}
                  value={item.title.toLowerCase()}
                  className="px-2 text-xs sm:text-sm"
                >
                  {item.title}
                </TabsTrigger>
              ))}
            </TabsList>
            {enterpriseDifferentiators.map((item) => {
              const Icon = item.icon;

              return (
                <TabsContent key={item.title} value={item.title.toLowerCase()}>
                  <Card className="border-softgold/20 bg-panel/90">
                    <CardHeader>
                      <Icon className="h-6 w-6 text-softgold" />
                      <CardTitle className="text-2xl leading-tight text-ivory">
                        {item.title === "Governance"
                          ? "Execution is controlled before it is accelerated."
                          : item.title === "Systems"
                            ? "Search intelligence informs the operating system."
                            : "Large estates need standards before speed."}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm leading-6 text-stone">
                      <p>{item.description}</p>
                      <Separator className="bg-border/80" />
                      <p>
                        This gives leadership a clearer view of risk, ownership,
                        and progress before more work is added to the pipeline.
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <SectionHeading
          eyebrow="Engagement models"
          title="Choose the level of operating support the program needs."
          copy="Each model is scoped around the constraint: diagnosis, recurring growth rhythm, or enterprise-wide operating control."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {engagementModels.map((model) => (
            <Card
              key={model.title}
              className="flex h-full flex-col border-softgold/15 bg-panel/85 transition-colors hover:border-softgold/45"
            >
              <CardHeader>
                <Badge
                  variant="outline"
                  className="mb-3 max-w-full whitespace-normal border-deepgreen/35 bg-deepgreen/15 text-left leading-5 text-stone"
                >
                  {model.fit}
                </Badge>
                <CardTitle className="text-2xl leading-tight text-ivory">
                  {model.title}
                </CardTitle>
                <CardDescription className="pt-2 text-sm leading-6 text-stone">
                  {model.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {model.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-stone">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-softgold" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link
                  to="/contact"
                  className="inline-flex items-center text-sm font-medium text-softgold transition-colors hover:text-ivory"
                >
                  Discuss this model
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="container pb-16 md:pb-24">
        <div className="overflow-hidden rounded-lg border border-softgold/25 bg-panel shadow-luxury">
          <div className="gold-divider h-px w-full" />
          <div className="grid gap-8 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-10">
            <div>
              <Badge
                variant="outline"
                className="mb-4 border-softgold/30 bg-softgold/10 text-softgold"
              >
                Search infrastructure review
              </Badge>
              <h2 className="font-display text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
                Bring the search program into operating control.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-stone">
                Share the site estate, markets, constraints, and internal
                delivery model. We will identify the highest-leverage path from
                search opportunity to governed execution.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <Button
                asChild
                size="lg"
                className="w-full bg-ivory text-background hover:bg-softgold sm:w-auto"
              >
                <Link to="/contact">
                  Request infrastructure review
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-softgold/35 text-ivory hover:bg-softgold/10 sm:w-auto"
              >
                <Link to="/services">Compare engagement models</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
