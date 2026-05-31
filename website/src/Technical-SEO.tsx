import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TechnicalSEO() {
  return (
    <div className="min-h-screen bg-[#0B0D0C] text-[#F4F0E8]">
      <section className="pt-32 pb-20 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-[#B6FF3B] text-sm tracking-widest mb-4">TECHNICAL SEO</div>
          <h1 className="text-6xl font-semibold tracking-tighter leading-none">Enterprise-grade technical infrastructure</h1>
          <p className="mt-8 text-xl text-[#A8A096]">
            We design and maintain search engine-friendly architectures that scale across complex enterprise environments.
          </p>
        </div>
      </section>

      <section className="px-8 pb-28">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none text-[#A8A096] text-[17px] leading-relaxed">
            <p>From crawl budget optimization and schema architecture to Core Web Vitals and indexing governance — we treat technical SEO as foundational infrastructure, not a series of fixes.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-16">
            {[
              "Crawl efficiency and budget management",
              "Schema markup and structured data strategy",
              "Core Web Vitals optimization at scale",
              "Enterprise indexing governance",
              "Hreflang and international architecture",
              "Log file analysis and server-side optimization"
            ].map((item, i) => (
              <Card key={i} className="bg-[#1C211D] border-[#2F6F3E]/30 p-8">
                <div className="flex items-start gap-4">
                  <div className="text-[#B6FF3B] mt-1">•</div>
                  <p>{item}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#141714] py-20 px-8">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-medium mb-8">Who this is for</h3>
          <p className="text-[#A8A096]">Large organizations with complex websites, multiple domains, or significant technical debt where search visibility directly impacts revenue.</p>
        </div>
      </section>

      <section className="py-20 px-8 border-t border-[#1C211D]">
        <div className="max-w-2xl mx-auto text-center">
          <Button asChild size="lg" className="bg-[#B6FF3B] text-black hover:bg-white">
            <Link to="/contact">Discuss your technical foundation <ArrowRight className="ml-2" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
