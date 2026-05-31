import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Search, Zap, Target, BarChart3, Users, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#0B0D0C] text-[#F4F0E8]">
      {/* Hero */}
      <section className="pt-32 pb-24 px-8">
        <div className="max-w-screen-2xl mx-auto text-center">
          <div className="uppercase tracking-[2px] text-xs text-[#B6FF3B] mb-4">CAPABILITIES</div>
          <h1 className="text-6xl md:text-7xl font-semibold tracking-tighter leading-none mb-8">
            Enterprise SEO Systems
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-[#A8A096]">
            We build search as durable infrastructure — technical excellence, content operations, and strategic governance at global scale.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-8 pb-28">
        <div className="max-w-screen-2xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { 
              title: "Technical SEO", 
              desc: "Architecture and optimization at enterprise scale.",
              href: "/technical-seo",
              icon: <Zap className="w-6 h-6" />
            },
            { 
              title: "Content SEO", 
              desc: "Strategic content systems that rank and convert.",
              href: "/content-seo",
              icon: <Target className="w-6 h-6" />
            },
            { 
              title: "SEO Audit & Intelligence", 
              desc: "Deep technical and strategic assessment.",
              href: "/seo-audit",
              icon: <Search className="w-6 h-6" />
            },
            { 
              title: "Search Intelligence", 
              desc: "Continuous market and competitor monitoring.",
              icon: <BarChart3 className="w-6 h-6" />
            },
            { 
              title: "Global SEO", 
              desc: "International targeting and programmatic execution.",
              icon: <Globe className="w-6 h-6" />
            },
            { 
              title: "Competitor Analysis", 
              desc: "Structured intelligence across markets.",
              icon: <Users className="w-6 h-6" />
            }
          ].map((service, i) => (
            <Card key={i} className="bg-[#1C211D] border-[#2F6F3E]/20 hover:border-[#B6FF3B]/40 group transition-all">
              <CardHeader>
                <div className="w-12 h-12 rounded-2xl bg-[#2F6F3E]/20 flex items-center justify-center text-[#B6FF3B] mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <CardTitle className="text-2xl tracking-tight">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#A8A096]">{service.desc}</p>
                {service.href && (
                  <Link to={service.href}>
                    <Button variant="outline" className="mt-8 border-[#2F6F3E] w-full group-hover:bg-[#2F6F3E]">
                      Learn more <ArrowRight className="ml-2" />
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-[#1C211D] bg-[#141714]">
        <div className="max-w-2xl mx-auto text-center px-8">
          <h2 className="text-4xl font-semibold tracking-tighter">Ready to strengthen your search infrastructure?</h2>
          <Button asChild size="lg" className="mt-8 bg-[#B6FF3B] text-[#0B0D0C] hover:bg-white">
            <Link to="/contact">Start a conversation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
