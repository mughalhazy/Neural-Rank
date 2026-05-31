import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
    <div className="min-h-screen bg-[#0B0D0C] text-[#F4F0E8] font-sans overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#1C211D]">
        <div className="max-w-screen-2xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-[#B6FF3B] flex items-center justify-center">
              <span className="text-[#0B0D0C] font-bold text-xl tracking-tighter">V</span>
            </div>
            <span className="font-semibold tracking-tight text-2xl">Vanguard SEO</span>
          </div>

          <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-widest">
            <a href="#services" className="hover:text-[#B6FF3B] transition-colors">Services</a>
            <a href="#methodology" className="hover:text-[#B6FF3B] transition-colors">Methodology</a>
            <a href="#enterprise" className="hover:text-[#B6FF3B] transition-colors">For Enterprise</a>
            <a href="#models" className="hover:text-[#B6FF3B] transition-colors">Engagements</a>
          </div>

          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              className="border-[#2F6F3E] text-[#F4F0E8] hover:bg-[#2F6F3E] hover:text-white hidden md:flex"
            >
              Schedule Audit
            </Button>
            <Button className="bg-[#B6FF3B] text-[#0B0D0C] hover:bg-[#A8E835] font-medium">
              Get in touch
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-8 relative">
        <div className="max-w-screen-2xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#1C211D] rounded-full px-4 py-1.5 mb-8 border border-[#2F6F3E]">
              <Badge variant="secondary" className="bg-[#2F6F3E] text-[#B6FF3B] text-xs tracking-widest">ENTERPRISE SEO</Badge>
              <span className="text-xs text-[#A8A096]">Global • Technical • Strategic</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-semibold tracking-tighter leading-none mb-8">
              Search visibility<br />built like business<br />infrastructure.
            </h1>

            <p className="text-xl text-[#A8A096] max-w-2xl mx-auto mb-12">
              We help global businesses turn SEO into a measurable growth system — combining technical audits, content operations, search intelligence, and execution governance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#B6FF3B] hover:bg-[#A8E835] text-[#0B0D0C] text-lg h-14 px-10 rounded-xl">
                Start with a Technical Audit
                <ArrowRight className="ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="border-[#2F6F3E] h-14 px-10 rounded-xl text-lg">
                Watch 3-minute overview
              </Button>
            </div>

            <div className="mt-16 flex items-center justify-center gap-12 text-sm opacity-70">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#B6FF3B]" />
                <span>Fortune 500 ready</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#B6FF3B]" />
                <span>Multi-market expertise</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#B6FF3B]" />
                <span>Zero spam tactics</span>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle visual accent */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-[#B6FF3B]/10 to-transparent" />
      </section>

      {/* Trust Strip */}
      <section className="border-t border-b border-[#1C211D] py-8 bg-[#141714]">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8 opacity-60">
            <div className="text-2xl font-light tracking-widest">SIEMENS</div>
            <div className="text-2xl font-light tracking-widest">PHILIPS</div>
            <div className="text-2xl font-light tracking-widest">SCHNEIDER</div>
            <div className="text-2xl font-light tracking-widest">NOVARTIS</div>
            <div className="text-2xl font-light tracking-widest">MAERSK</div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 px-8 bg-[#0B0D0C]">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-5">
              <div className="sticky top-28">
                <div className="uppercase tracking-[3px] text-xs text-[#B6FF3B] mb-4">THE REALITY</div>
                <h2 className="text-5xl font-semibold tracking-tighter leading-none">
                  Most SEO programs<br />fail at enterprise scale.
                </h2>
                <p className="mt-8 text-[#A8A096] text-lg leading-relaxed">
                  Disconnected efforts. Technical debt accumulation. Content that doesn't rank. No governance. No system.
                </p>
              </div>
            </div>

            <div className="md:col-span-7 space-y-6">
              {[
                "Fragmented technical foundation leading to crawl budget waste",
                "Content teams producing material that search engines ignore",
                "No unified view of competitor movements across markets",
                "SEO reporting that doesn't connect to revenue outcomes",
                "Tactical fixes instead of strategic infrastructure"
              ].map((item, i) => (
                <div key={i} className="flex gap-6 bg-[#141714] p-8 rounded-2xl border border-[#1C211D]">
                  <div className="w-8 h-8 rounded-full border border-[#2F6F3E] flex-shrink-0 flex items-center justify-center text-[#B6FF3B]">
                    {i+1}
                  </div>
                  <p className="text-[#A8A096]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 px-8 bg-[#141714]">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-16">
            <div className="uppercase text-xs tracking-widest text-[#B6FF3B]">CAPABILITIES</div>
            <h2 className="text-5xl font-semibold tracking-tighter mt-3">Enterprise SEO Systems</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Search className="w-6 h-6" />,
                title: "SEO Audit & Site Intelligence",
                desc: "Comprehensive technical and strategic audits with proprietary crawling infrastructure."
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Technical SEO",
                desc: "Core web vitals, schema architecture, crawl optimization, and enterprise indexing governance."
              },
              {
                icon: <Target className="w-6 h-6" />,
                title: "Content SEO",
                desc: "Topic cluster architecture, entity optimization, and content velocity systems."
              },
              {
                icon: <BarChart3 className="w-6 h-6" />,
                title: "Search Intelligence",
                desc: "Real-time SERP monitoring, ranking volatility analysis, and opportunity mapping."
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Competitor Analysis",
                desc: "Deep competitive intelligence across multiple markets and verticals."
              },
              {
                icon: <Globe className="w-6 h-6" />,
                title: "Global & Programmatic SEO",
                desc: "International targeting, hreflang architecture, and scalable programmatic strategies."
              }
            ].map((service, index) => (
              <Card key={index} className="bg-[#1C211D] border-[#2F6F3E]/30 hover:border-[#B6FF3B]/40 transition-all duration-300 group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-[#2F6F3E]/30 flex items-center justify-center text-[#B6FF3B] mb-6 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl tracking-tight">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-[#A8A096] text-[15px] leading-relaxed">
                    {service.desc}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section id="methodology" className="py-24 px-8 bg-[#0B0D0C]">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-5/12">
              <div className="uppercase tracking-widest text-sm text-[#B6FF3B]">OUR PROCESS</div>
              <h2 className="text-5xl font-semibold tracking-tighter leading-none mt-6">
                A disciplined system for sustainable search growth.
              </h2>
              <p className="mt-8 text-[#A8A096] text-lg">
                We don't chase algorithm updates. We build infrastructure that adapts.
              </p>
            </div>

            <div className="lg:w-7/12">
              <div className="space-y-8">
                {[
                  { step: "Discover", desc: "Deep business and market context analysis" },
                  { step: "Diagnose", desc: "Multi-layer technical and content audits" },
                  { step: "Prioritize", desc: "Impact vs effort matrix and roadmap creation" },
                  { step: "Execute", desc: "Coordinated delivery across teams and systems" },
                  { step: "Measure", desc: "Business-aligned KPIs and attribution modeling" },
                  { step: "Improve", desc: "Continuous optimization loops and governance" }
                ].map((phase, idx) => (
                  <div key={idx} className="flex gap-8 group">
                    <div className="w-12 h-12 rounded-2xl bg-[#1C211D] flex items-center justify-center text-[#B6FF3B] font-mono text-xl border border-[#2F6F3E]/50 group-hover:border-[#B6FF3B]">
                      0{idx+1}
                    </div>
                    <div>
                      <div className="text-2xl font-medium tracking-tight">{phase.step}</div>
                      <p className="text-[#A8A096] mt-2">{phase.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Differentiator */}
      <section id="enterprise" className="py-24 px-8 bg-[#141714]">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-5xl tracking-tighter font-semibold">Built for complex organizations</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-[#1C211D] border-[#2F6F3E]/30 p-10">
              <div className="text-[#B6FF3B] mb-4">
                <Globe className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-medium">Multi-market Mastery</h3>
              <p className="mt-6 text-[#A8A096]">International SEO architecture, localized content strategies, and regional compliance handling.</p>
            </Card>

            <Card className="bg-[#1C211D] border-[#2F6F3E]/30 p-10">
              <div className="text-[#B6FF3B] mb-4">
                <BarChart3 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-medium">Governance &amp; Scale</h3>
              <p className="mt-6 text-[#A8A096]">Enterprise dashboards, stakeholder reporting, and cross-functional alignment frameworks.</p>
            </Card>

            <Card className="bg-[#1C211D] border-[#2F6F3E]/30 p-10">
              <div className="text-[#B6FF3B] mb-4">
                <Target className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-medium">Revenue Alignment</h3>
              <p className="mt-6 text-[#A8A096]">SEO programs directly connected to pipeline and revenue metrics.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section id="models" className="py-24 px-8 bg-[#0B0D0C]">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm uppercase tracking-widest text-[#B6FF3B]">ENGAGEMENT MODELS</div>
            <h2 className="text-5xl font-semibold tracking-tighter mt-3">Choose how we work together</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "SEO Audit Sprint",
                duration: "4–6 weeks",
                desc: "Comprehensive technical + strategic audit with prioritized roadmap and executive presentation.",
                price: "Project-based"
              },
              {
                title: "Monthly SEO Growth Partner",
                duration: "Ongoing",
                desc: "Dedicated strategist + delivery team. Monthly sprints with full execution support.",
                price: "Retainer"
              },
              {
                title: "Enterprise SEO Operations",
                duration: "Long-term",
                desc: "Embedded team model with governance frameworks, training, and platform integration.",
                price: "Custom"
              }
            ].map((model, i) => (
              <Card key={i} className="bg-[#1C211D] border border-[#2F6F3E]/40 hover:border-[#B6FF3B] transition-all p-10 flex flex-col">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-3xl tracking-tight">{model.title}</CardTitle>
                  <p className="text-[#B6FF3B] mt-1 text-sm tracking-widest">{model.duration}</p>
                </CardHeader>
                <CardContent className="px-0 flex-1 flex flex-col">
                  <p className="text-[#A8A096] flex-1">{model.desc}</p>
                  
                  <div className="pt-8 mt-auto border-t border-[#2F6F3E]/30">
                    <div className="text-xs uppercase tracking-widest text-[#A8A096]">Starting at</div>
                    <div className="text-2xl font-medium mt-1">{model.price}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 px-8 bg-gradient-to-b from-[#141714] to-[#0B0D0C]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-5xl font-semibold tracking-tighter">Ready to build search as a growth system?</h2>
          <p className="mt-6 text-xl text-[#A8A096]">Let's begin with a deep technical and strategic audit.</p>
          
          <div className="mt-12">
            <Button size="lg" className="bg-[#B6FF3B] hover:bg-white text-black text-lg h-16 px-16 rounded-2xl">
              Start Your SEO Audit
            </Button>
          </div>
          
          <p className="text-xs text-[#A8A096] mt-8">Limited to 8 enterprise clients per quarter</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-[#1C211D] py-20 px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded bg-[#B6FF3B] flex items-center justify-center">
                  <span className="text-[#0B0D0C] font-bold text-xl">V</span>
                </div>
                <span className="font-semibold tracking-tighter text-2xl">Vanguard SEO</span>
              </div>
              <p className="mt-6 text-sm text-[#A8A096] max-w-xs">
                Premium enterprise search optimization. Built with discipline.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-16 text-sm">
              <div>
                <div className="font-medium mb-4 text-[#F4F0E8]">Company</div>
                <div className="space-y-3 text-[#A8A096]">
                  <p>About</p>
                  <p>Methodology</p>
                  <p>Our Team</p>
                </div>
              </div>
              <div>
                <div className="font-medium mb-4 text-[#F4F0E8]">Services</div>
                <div className="space-y-3 text-[#A8A096]">
                  <p>Technical SEO</p>
                  <p>Content Strategy</p>
                  <p>Global Programs</p>
                  <p>Audits</p>
                </div>
              </div>
              <div>
                <div className="font-medium mb-4 text-[#F4F0E8]">Resources</div>
                <div className="space-y-3 text-[#A8A096]">
                  <p>SEO Framework</p>
                  <p>Case Architecture</p>
                  <p>Search Intelligence</p>
                </div>
              </div>
              <div>
                <div className="font-medium mb-4 text-[#F4F0E8]">Contact</div>
                <div className="space-y-3 text-[#A8A096]">
                  <p>hello@vanguardseo.com</p>
                  <p>+44 20 8133 4481</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-[#1C211D] text-xs text-[#A8A096] flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2026 Vanguard SEO. All rights reserved.</p>
            <p className="flex items-center gap-6">
              <span>Privacy</span>
              <span>Legal</span>
              <span>Not affiliated with any search engine</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
