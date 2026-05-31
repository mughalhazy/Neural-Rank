import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ArrowRight, 
  CheckCircle, 
  BarChart3, 
  Globe, 
  Search, 
  Target, 
  Users, 
  Zap 
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0D0C] text-[#F4F0E8] font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#1C211D]/80 bg-[#0B0D0C]/90 backdrop-blur-md">
        <div className="max-w-screen-2xl mx-auto px-8 py-6 flex items-center justify-between">
          <Link to="/grok2" className="flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-[#B6FF3B] flex items-center justify-center">
              <span className="text-[#0B0D0C] font-bold text-xl tracking-tighter">V</span>
            </div>
            <span className="font-semibold tracking-tighter text-2xl">Vanguard SEO</span>
          </Link>

          <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[1.5px] font-medium">
            <Link to="/grok2/services" className="hover:text-[#B6FF3B] transition-colors">Services</Link>
            <Link to="/grok2/technical-seo" className="hover:text-[#B6FF3B] transition-colors">Technical SEO</Link>
            <Link to="/grok2/content-seo" className="hover:text-[#B6FF3B] transition-colors">Content SEO</Link>
            <Link to="/grok2/seo-audit" className="hover:text-[#B6FF3B] transition-colors">SEO Audit</Link>
          </div>

          <div className="flex items-center gap-4">
            <Button 
              asChild
              variant="outline" 
              className="border-[#2F6F3E] text-[#F4F0E8] hover:bg-[#2F6F3E] hover:text-white hidden md:flex text-sm"
            >
              <Link to="/grok2/seo-audit">Book Audit</Link>
            </Button>
            <Button asChild className="bg-[#B6FF3B] text-[#0B0D0C] hover:bg-[#A8E835] font-medium px-8">
              <Link to="/grok2/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-32 px-8 relative overflow-hidden">
        <div className="max-w-screen-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2.5 bg-[#1C211D] border border-[#2F6F3E] rounded-full px-5 py-1.5 mb-10">
            <span className="text-[#B6FF3B] text-xs tracking-[2px] font-medium">ENTERPRISE SEARCH SYSTEMS</span>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-[82px] font-semibold tracking-[-3px] leading-none mb-8">
            Search visibility<br />built like critical<br />business infrastructure.
          </h1>

          <p className="max-w-[620px] mx-auto text-xl text-[#A8A096] leading-relaxed">
            We design and operate SEO as a strategic growth system for global enterprises, integrating technical architecture, content operations, search intelligence, and governance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Button asChild size="lg" className="bg-[#B6FF3B] hover:bg-white text-[#0B0D0C] text-lg h-16 px-12 rounded-2xl font-medium">
              <Link to="/grok2/technical-seo">
                Begin with a Technical Audit
                <ArrowRight className="ml-3" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-[#2F6F3E] h-16 px-10 rounded-2xl text-lg">
              <Link to="/grok2/contact">Speak with the team</Link>
            </Button>
          </div>

          <div className="mt-16 flex items-center justify-center gap-8 text-sm text-[#A8A096]">
            {["Multi-market execution", "Governance-first approach", "Long-term compounding growth"].map((text, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#B6FF3B]" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-y border-[#1C211D] py-9 bg-[#141714]">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8 opacity-50 text-2xl font-light tracking-widest">
            <div>SIEMENS</div>
            <div>PHILIPS</div>
            <div>SCHNEIDER ELECTRIC</div>
            <div>NOVARTIS</div>
            <div>MAERSK</div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-28 px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-5">
              <div className="uppercase tracking-[2px] text-xs text-[#B6FF3B] mb-3">THE CHALLENGE</div>
              <h2 className="text-5xl font-semibold tracking-tighter leading-none">
                Most enterprise SEO programs remain fragmented and underperforming.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {[
                "Technical foundations that degrade over time",
                "Content strategies disconnected from search behavior",
                "Absence of unified intelligence across global markets",
                "Reporting that fails to link to business outcomes",
                "Tactical execution without strategic governance"
              ].map((item, i) => (
                <div key={i} className="flex gap-6 bg-[#141714] p-9 rounded-3xl border border-[#1C211D] hover:border-[#2F6F3E] transition-colors">
                  <div className="text-[#B6FF3B] font-mono text-xl mt-1">0{i+1}</div>
                  <p className="text-[#A8A096] text-[17px] leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-28 px-8 bg-[#141714]">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-16">
            <div className="uppercase text-xs tracking-[2px] text-[#B6FF3B]">CAPABILITIES</div>
            <h2 className="text-5xl font-semibold tracking-tighter mt-4">Core SEO Systems</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Search className="w-6 h-6" />,
                title: "SEO Audit & Site Intelligence",
                desc: "In-depth technical and strategic assessment using proprietary infrastructure and competitive intelligence.",
                href: "/grok2/seo-audit"
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Technical SEO Architecture",
                desc: "Crawl efficiency, schema strategy, Core Web Vitals optimization, and enterprise-scale indexing governance.",
                href: "/grok2/technical-seo"
              },
              {
                icon: <Target className="w-6 h-6" />,
                title: "Content SEO Operations",
                desc: "Entity-based topic architecture, content velocity systems, and editorial workflow integration.",
                href: "/grok2/content-seo"
              },
              {
                icon: <BarChart3 className="w-6 h-6" />,
                title: "Search Intelligence",
                desc: "Continuous SERP monitoring, ranking volatility analysis, and opportunity identification across markets.",
                href: "/grok2/services"
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Competitor Intelligence",
                desc: "Structured competitive tracking and strategic gap analysis across global markets.",
                href: "/grok2/services"
              },
              {
                icon: <Globe className="w-6 h-6" />,
                title: "Global & Programmatic SEO",
                desc: "International targeting frameworks, hreflang architecture, and scalable content generation systems.",
                href: "/grok2/services"
              }
            ].map((service, index) => (
              <Card key={index} className="bg-[#1C211D] border border-[#2F6F3E]/20 hover:border-[#B6FF3B]/30 group transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-2xl bg-[#2F6F3E]/20 flex items-center justify-center text-[#B6FF3B] mb-8 group-hover:bg-[#B6FF3B]/10 transition-colors">
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl tracking-tight">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#A8A096] leading-relaxed">{service.desc}</p>
                  <Link to={service.href} className="mt-8 inline-flex items-center text-sm font-medium text-[#B6FF3B]">
                    Open service
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section id="methodology" className="py-28 px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-5/12">
              <div className="uppercase tracking-[2px] text-xs text-[#B6FF3B]">PROCESS</div>
              <h2 className="text-5xl font-semibold tracking-tighter leading-none mt-6">
                A repeatable system for sustainable enterprise search growth.
              </h2>
              <p className="mt-8 text-[#A8A096] text-lg pr-12">
                We engineer SEO infrastructure that compounds over years, rather than chasing short-term tactical wins.
              </p>
            </div>

            <div className="lg:w-7/12 space-y-10">
              {[
                { num: "01", title: "Discover", desc: "Business objectives, market dynamics, and technical baseline" },
                { num: "02", title: "Diagnose", desc: "Multi-layered audits across technical, content, and competitive dimensions" },
                { num: "03", title: "Prioritize", desc: "High-impact initiatives mapped against effort and expected business value" },
                { num: "04", title: "Execute", desc: "Coordinated cross-functional delivery with clear accountability" },
                { num: "05", title: "Measure", desc: "Revenue-aligned KPIs and attribution frameworks" },
                { num: "06", title: "Improve", desc: "Continuous optimization cycles and institutional knowledge capture" }
              ].map((phase) => (
                <div key={phase.num} className="flex gap-8 group">
                  <div className="font-mono text-4xl text-[#2F6F3E] group-hover:text-[#B6FF3B] transition-colors tracking-tighter">{phase.num}</div>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight">{phase.title}</h3>
                    <p className="text-[#A8A096] mt-2 text-[17px]">{phase.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Differentiators */}
      <section id="enterprise" className="py-28 px-8 bg-[#141714]">
        <div className="max-w-screen-2xl mx-auto">
          <h2 className="text-5xl font-semibold tracking-tighter text-center mb-16">Designed for complex global organizations</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Globe className="w-9 h-9" />,
                title: "International Scale",
                desc: "Unified yet localized SEO strategies across multiple regions, languages, and regulatory environments."
              },
              {
                icon: <BarChart3 className="w-9 h-9" />,
                title: "Governance & Visibility",
                desc: "Executive reporting frameworks, cross-team alignment, and centralized SEO operations."
              },
              {
                icon: <Target className="w-9 h-9" />,
                title: "Business Outcome Focus",
                desc: "SEO programs engineered to directly influence pipeline, revenue, and market positioning."
              }
            ].map((item, i) => (
              <Card key={i} className="bg-[#1C211D] border border-[#2F6F3E]/30 p-10 hover:border-[#B6FF3B]/40 transition-colors">
                <div className="text-[#B6FF3B] mb-8">{item.icon}</div>
                <h3 className="text-2xl font-medium tracking-tight mb-4">{item.title}</h3>
                <p className="text-[#A8A096] leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section id="models" className="py-28 px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-16">
            <div className="uppercase tracking-[2px] text-xs text-[#B6FF3B]">ENGAGEMENT MODELS</div>
            <h2 className="text-5xl font-semibold tracking-tighter mt-4">How we work with enterprise clients</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "SEO Audit Sprint",
                duration: "4–6 weeks",
                desc: "Comprehensive technical + strategic audit, gap analysis, prioritized roadmap, and executive debrief.",
                type: "Project",
                href: "/grok2/seo-audit"
              },
              {
                title: "Monthly Growth Partner",
                duration: "Ongoing",
                desc: "Dedicated team delivering continuous execution, monthly strategy cycles, and performance governance.",
                type: "Retainer",
                href: "/grok2/services"
              },
              {
                title: "Embedded SEO Operations",
                duration: "12+ months",
                desc: "Full integration into your organization with governance frameworks, team training, and platform ownership.",
                type: "Strategic Partnership",
                href: "/grok2/contact"
              }
            ].map((model, i) => (
              <Card key={i} className="bg-[#1C211D] border border-[#2F6F3E]/30 hover:border-[#B6FF3B] p-10 flex flex-col transition-all group">
                <CardHeader className="p-0">
                  <div className="text-sm tracking-widest text-[#B6FF3B] mb-2">{model.type}</div>
                  <CardTitle className="text-3xl tracking-tight">{model.title}</CardTitle>
                  <p className="text-[#B6FF3B] text-sm mt-1">{model.duration}</p>
                </CardHeader>
                <CardContent className="p-0 mt-8 flex-1 flex flex-col">
                  <p className="text-[#A8A096] text-[17px] flex-1">{model.desc}</p>
                  <Button asChild variant="outline" className="mt-10 border-[#2F6F3E] group-hover:bg-[#2F6F3E] group-hover:text-white transition-all">
                    <Link to={model.href}>Learn more about this model</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-8 bg-[#0B0D0C] border-t border-[#1C211D]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-semibold tracking-tighter leading-none">
            Build search as a durable competitive advantage.
          </h2>
          <p className="mt-8 text-xl text-[#A8A096]">
            Begin with a rigorous technical and strategic audit.
          </p>

          <div className="mt-12">
            <Button asChild size="lg" className="bg-[#B6FF3B] hover:bg-white text-[#0B0D0C] text-xl h-16 px-14 rounded-2xl">
              <Link to="/grok2/seo-audit">Start Your Enterprise Audit</Link>
            </Button>
          </div>

          <p className="text-xs text-[#A8A096] mt-8 tracking-wider">ONLY 6 CLIENT ENGAGEMENTS ACCEPTED PER QUARTER</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-20 px-8 border-t border-[#1C211D]">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-16">
            <div>
              <Link to="/grok2" className="flex items-center gap-3">
                <div className="w-7 h-7 rounded bg-[#B6FF3B] flex items-center justify-center">
                  <span className="text-[#0B0D0C] font-bold text-xl">V</span>
                </div>
                <span className="font-semibold tracking-tighter text-2xl">Vanguard SEO</span>
              </Link>
              <p className="mt-6 max-w-xs text-[#A8A096]">
                Strategic SEO infrastructure for global enterprises.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-16 gap-y-12 text-sm">
              <div>
                <div className="font-medium mb-5">Company</div>
                <div className="space-y-3 text-[#A8A096]">
                  <Link to="/grok2/services" className="block hover:text-[#B6FF3B]">Services</Link>
                  <Link to="/grok2#methodology" className="block hover:text-[#B6FF3B]">Process</Link>
                  <Link to="/grok2#enterprise" className="block hover:text-[#B6FF3B]">Enterprise</Link>
                </div>
              </div>
              <div>
                <div className="font-medium mb-5">Services</div>
                <div className="space-y-3 text-[#A8A096]">
                  <Link to="/grok2/technical-seo" className="block hover:text-[#B6FF3B]">Technical SEO</Link>
                  <Link to="/grok2/content-seo" className="block hover:text-[#B6FF3B]">Content Systems</Link>
                  <Link to="/grok2/services" className="block hover:text-[#B6FF3B]">Global Programs</Link>
                  <Link to="/grok2/seo-audit" className="block hover:text-[#B6FF3B]">Audits &amp; Intelligence</Link>
                </div>
              </div>
              <div>
                <div className="font-medium mb-5">Insights</div>
                <div className="space-y-3 text-[#A8A096]">
                  <Link to="/grok2/services" className="block hover:text-[#B6FF3B]">SEO Framework</Link>
                  <Link to="/grok2/services" className="block hover:text-[#B6FF3B]">Market Intelligence</Link>
                  <Link to="/grok2/services" className="block hover:text-[#B6FF3B]">Enterprise Playbooks</Link>
                </div>
              </div>
              <div>
                <div className="font-medium mb-5">Contact</div>
                <div className="space-y-3 text-[#A8A096]">
                  <Link to="/grok2/contact" className="block hover:text-[#B6FF3B]">Contact route</Link>
                  <p>hello@vanguardseo.com</p>
                  <p>+44 20 8133 4481</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-[#1C211D] text-xs text-[#A8A096] flex flex-col md:flex-row justify-between gap-4">
            <p>© 2026 Vanguard SEO. All rights reserved.</p>
            <p>Privacy • Legal • Independent SEO advisory</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
