import { ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { operatingSignals } from "@/content/pages";

export function CommandCenterVisual() {
  return (
    <figure
      aria-label="Enterprise SEO operating model visualization"
      className="command-surface command-grid relative overflow-hidden rounded-lg border border-softgold/25 p-4 shadow-luxury md:p-5"
    >
      <div className="flex items-center justify-between gap-4 border-b border-softgold/20 pb-4">
        <div>
          <p className="text-xs font-medium text-softgold">Search operations layer</p>
          <p className="mt-1 text-sm text-stone">From signal to governed work</p>
        </div>
        <Badge
          variant="outline"
          className="border-deepgreen/45 bg-deepgreen/15 text-ivory"
        >
          Enterprise cadence
        </Badge>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {operatingSignals.map((signal, index) => (
          <div
            key={signal}
            className="rounded-lg border border-ivory/10 bg-background/45 p-4 shadow-insetline"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-ivory">{signal}</span>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-acid/70"
              />
            </div>
            <div aria-hidden="true" className="mt-4 space-y-2">
              <span
                className="block h-2 rounded-full bg-softgold/55"
                style={{ width: `${72 - index * 8}%` }}
              />
              <span
                className="block h-2 rounded-full bg-deepgreen/75"
                style={{ width: `${58 + index * 7}%` }}
              />
              <span className="block h-2 w-2/3 rounded-full bg-ivory/16" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-3 rounded-lg border border-softgold/20 bg-card/75 p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <div>
          <p className="text-sm font-medium text-ivory">Decision inputs</p>
          <p className="mt-1 text-xs leading-5 text-stone">
            Demand, crawl, content, analytics, stakeholder, and market context.
          </p>
        </div>
        <ChevronRight className="hidden h-5 w-5 text-softgold sm:block" />
        <div>
          <p className="text-sm font-medium text-ivory">Owned execution</p>
          <p className="mt-1 text-xs leading-5 text-stone">
            Prioritized actions, QA gates, release paths, and measurement loops.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {["Risk", "Impact", "Owner"].map((label) => (
          <div
            key={label}
            className="rounded-lg border border-ivory/10 bg-background/45 p-3 text-center"
          >
            <p className="text-xs text-stone">{label}</p>
            <p className="mt-1 text-sm font-semibold text-ivory">Defined</p>
          </div>
        ))}
      </div>
    </figure>
  );
}
