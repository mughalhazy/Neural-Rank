import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { footerBadgeIcon as FooterBadgeIcon, navIcon as NavIcon, navItems } from "@/content/pages";

type SiteLayoutProps = {
  children: ReactNode;
};

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <nav className="container flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3" aria-label="Neural Rank home">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-softgold/25 bg-surface text-softgold">
              <NavIcon className="h-4 w-4" />
            </span>
            <span className="text-base font-semibold text-ivory">Neural Rank</span>
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `text-sm transition-colors hover:text-ivory ${
                    isActive ? "text-ivory" : "text-stone"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <Button
            asChild
            className="bg-ivory text-background hover:bg-softgold"
            size="sm"
          >
            <Link to="/contact">Request review</Link>
          </Button>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="border-t border-border/70 bg-surface/75">
        <div className="container grid gap-8 py-10 md:grid-cols-[1.1fr_0.9fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-softgold/25 bg-card text-softgold">
                <NavIcon className="h-4 w-4" />
              </span>
              <span className="text-base font-semibold text-ivory">Neural Rank</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-stone">
              Enterprise SEO services for global businesses that need organic
              search to operate with governance, measurement, and delivery
              discipline.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ivory">Services</h3>
            <div className="mt-4 grid gap-2 text-sm text-stone">
              <Link to="/seo-audit" className="hover:text-ivory">
                SEO audits
              </Link>
              <Link to="/technical-seo" className="hover:text-ivory">
                Technical SEO
              </Link>
              <Link to="/content-seo" className="hover:text-ivory">
                Content SEO
              </Link>
              <Link to="/services" className="hover:text-ivory">
                Global SEO
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ivory">Operating model</h3>
            <div className="mt-4 grid gap-2 text-sm text-stone">
              <Link to="/services" className="hover:text-ivory">
                Services
              </Link>
              <Link to="/seo-audit" className="hover:text-ivory">
                Audit sprint
              </Link>
              <Link to="/contact" className="hover:text-ivory">
                Request review
              </Link>
            </div>
          </div>
        </div>
        <Separator className="bg-border/70" />
        <div className="container flex flex-col gap-3 py-5 text-sm text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>Neural Rank enterprise SEO services.</p>
          <div className="flex items-center gap-2">
            <FooterBadgeIcon className="h-4 w-4 text-softgold" />
            <span>No ranking guarantees. No vanity reporting.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
