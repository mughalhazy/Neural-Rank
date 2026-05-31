import React from 'react';
import { Button } from '@/components/ui/button';
import { Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ContentSEO() {
  return (
    <div className="min-h-screen bg-[#0B0D0C] text-[#F4F0E8]">
      <section className="pt-32 pb-20 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-[#B6FF3B] text-sm tracking-widest mb-4">CONTENT SEO</div>
          <h1 className="text-6xl font-semibold tracking-tighter leading-none">Content systems engineered for search performance</h1>
          <p className="mt-8 text-xl text-[#A8A096]">
            We build topic cluster architectures and content operations that align with business objectives and search intent at scale.
          </p>
        </div>
      </section>

      <section className="px-8 pb-28 max-w-4xl mx-auto">
        <h3 className="uppercase tracking-widest text-xs text-[#B6FF3B] mb-8">WHAT IS INCLUDED</h3>
        <ul className="space-y-8 text-[17px]">
          {[
            "Entity-based topic cluster strategy",
            "Content gap and opportunity analysis",
            "Editorial workflow and governance frameworks",
            "Scalable programmatic content architecture",
            "Performance monitoring and iteration systems"
          ].map((item) => (
            <li key={item} className="flex gap-4 border-l-2 border-[#2F6F3E] pl-6">{item}</li>
          ))}
        </ul>
      </section>

      <section className="py-20 bg-[#141714] px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-medium tracking-tight">Delivery Approach</h3>
          <p className="text-[#A8A096] mt-6 max-w-md mx-auto">Collaborative sprints with your content, SEO, and product teams. Clear ownership and measurable milestones.</p>
        </div>
      </section>

      <section className="py-20 px-8 border-t border-[#1C211D]">
        <div className="max-w-2xl mx-auto text-center">
          <Button asChild size="lg" className="bg-[#B6FF3B] text-black">
            <Link to="/contact">Build your content SEO system <ArrowRight className="ml-2" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
