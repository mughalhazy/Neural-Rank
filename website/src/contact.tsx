import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0B0D0C] text-[#F4F0E8] flex items-center">
      <div className="max-w-2xl mx-auto px-8 py-24 text-center">
        <h1 className="text-6xl font-semibold tracking-tighter leading-none mb-8">Let’s build your search infrastructure together.</h1>
        
        <p className="text-xl text-[#A8A096] mb-12">
          We work with a limited number of enterprise clients. If you’re ready for disciplined, long-term SEO systems, we should talk.
        </p>

        <div className="space-y-6 max-w-sm mx-auto">
          <Button size="lg" className="w-full h-16 bg-[#B6FF3B] text-[#0B0D0C] hover:bg-white text-lg">
            Schedule a Discovery Call
          </Button>
          
          <p className="text-sm text-[#A8A096]">or email us at <span className="text-[#F4F0E8]">hello@vanguardseo.com</span></p>
        </div>

        <div className="mt-20 text-xs tracking-widest text-[#A8A096]">
          LONDON • DUBAI • SINGAPORE
        </div>
      </div>
    </div>
  );
}
