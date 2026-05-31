import React from 'react';
import { Button } from '@/components/ui/button';
import { Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SEOAudit() {
  return (
    <div className="min-h-screen bg-[#0B0D0C] text-[#F4F0E8]">
      <section className="pt-32 pb-20 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-[#B6FF3B] text-sm tracking-widest mb-4">SEO AUDIT SPRINT</div>
          <h1 className="text-6xl font-semibold tracking-tighter leading-none">Comprehensive technical and strategic audit</h1>
          <p className="mt-8 text-xl text-[#A8A096]">A deep diagnostic of your current search infrastructure with clear prioritization and execution roadmap.</p>
        </div>
      </section>

      <section className="px-8 pb-28">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {[
            "Full-site technical crawl and analysis",
            "Content quality and topical authority assessment",
            "Competitor benchmarking across key markets",
            "Opportunity sizing and prioritization matrix",
            "Executive presentation and 90-day roadmap"
          ].map((item) => (
            <div key={item} className="bg-[#1C211D] p-8 rounded-3xl border border-[#2F6F3E]/30">{item}</div>
          ))}
        </div>
      </section>

      <section className="py-20 px-8 bg-[#141714]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-[#A8A096]">4–6 week engagement. Delivered with actionable insights tailored for enterprise decision-making.</p>
        </div>
      </section>

      <section className="py-20 px-8 border-t border-[#1C211D]">
        <div className="max-w-2xl mx-auto text-center">
          <Button asChild size="lg" className="bg-[#B6FF3B] text-black hover:bg-white">
            <Link to="/contact">Schedule your Audit Sprint <ArrowRight className="ml-2" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
