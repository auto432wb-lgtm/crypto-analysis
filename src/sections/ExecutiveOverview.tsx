import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, Building2, Layers, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const statusItems = [
  { 
    icon: Building2, 
    label: 'RWA Integration', 
    status: 'Active',
    description: 'Fannie Mae-backed tokenized mortgages'
  },
  { 
    icon: Activity, 
    label: 'CeFi Status', 
    status: 'Mature',
    description: 'Regulated custody with proven track records'
  },
  { 
    icon: Layers, 
    label: 'DeFi Status', 
    status: 'Expanding',
    description: 'Permissionless protocols with smart contract risk'
  }
];

export default function ExecutiveOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content reveal
      if (contentRef.current) {
        const elements = contentRef.current.querySelectorAll('.reveal-item');
        elements.forEach((el, i) => {
          gsap.fromTo(el,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: i * 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
              }
            }
          );
        });
      }

      // Status panel slide in
      if (statusRef.current) {
        gsap.fromTo(statusRef.current,
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statusRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="executive-overview"
      className="relative w-full py-20 lg:py-32 bg-[#010101] noise-overlay"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div className="mb-12 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#d0ff59]" />
            <span className="text-xs font-mono text-[#d0ff59] uppercase tracking-wider">Section 01</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Executive Overview
          </h2>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left column - Status Panel (Sticky on desktop) */}
          <div className="lg:col-span-4">
            <div 
              ref={statusRef}
              className="lg:sticky lg:top-32 space-y-4"
            >
              <div className="glass rounded-xl p-6 border border-[#323232]">
                <h3 className="text-sm font-mono text-[#c0c0c0] uppercase tracking-wider mb-6">
                  Market Status
                </h3>
                <div className="space-y-4">
                  {statusItems.map((item, index) => (
                    <div 
                      key={index}
                      className="group flex items-start gap-4 p-4 rounded-lg bg-[#1a1a1a]/50 border border-[#323232] hover:border-[#d0ff59]/50 transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#d0ff59]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#d0ff59]/20 transition-colors">
                        <item.icon className="w-5 h-5 text-[#d0ff59]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-white">{item.label}</span>
                          <span className="text-xs font-mono text-[#d0ff59]">{item.status}</span>
                        </div>
                        <p className="text-xs text-[#c0c0c0]">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick stat */}
              <div className="glass rounded-xl p-6 border border-[#323232] bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]">
                <p className="text-xs text-[#c0c0c0] mb-2">Token-Backed Mortgage Benefit</p>
                <p className="text-3xl font-mono font-bold text-[#d0ff59]">$46,000+</p>
                <p className="text-xs text-[#c0c0c0] mt-1">Estimated upfront savings vs. selling BTC</p>
              </div>
            </div>
          </div>

          {/* Right column - Narrative content */}
          <div ref={contentRef} className="lg:col-span-8 space-y-8">
            {/* Main narrative block */}
            <div className="reveal-item glass rounded-xl p-8 border border-[#323232]">
              <h3 className="text-xl lg:text-2xl font-semibold text-white mb-6">
                The Institutionalization of Digital Assets
              </h3>
              <div className="prose prose-invert max-w-none">
                <p className="text-[#eeeeee] leading-relaxed mb-4">
                  The institutionalization of digital assets has reached a pivotal inflection point 
                  where onchain wealth is no longer siloed from the traditional financial system. 
                  The primary distinction in the current market lies between the "Real World Asset" 
                  (RWA) integration of the Coinbase/Better mortgage partnership and the digital-native 
                  lending models of Centralized Finance (CeFi) and Decentralized Finance (DeFi).
                </p>
                <p className="text-[#c0c0c0] leading-relaxed">
                  While platforms like Ledn and Morpho provide essential liquidity, the Coinbase/Better 
                  model represents a structural shift: the integration of digital collateral into the 
                  Fannie Mae-backed secondary mortgage market. This allows borrowers to utilize the 
                  existing US housing finance infrastructure, contrasting sharply with the independent, 
                  often volatile, ecosystems of platforms like Nexo or Aave.
                </p>
              </div>
            </div>

            {/* Key insight card */}
            <div className="reveal-item relative overflow-hidden rounded-xl bg-gradient-to-r from-[#d0ff59]/10 to-transparent border border-[#d0ff59]/30 p-8">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#d0ff59]/5 rounded-full blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-5 h-5 text-[#d0ff59]" />
                  <span className="text-sm font-mono text-[#d0ff59] uppercase tracking-wider">Analyst Insight</span>
                </div>
                <p className="text-lg text-white leading-relaxed">
                  "The Coinbase/Better model is the first to successfully bridge the gap between 
                  'onchain' net worth and the traditional credit environment without requiring 
                  the liquidation of the underlying asset."
                </p>
              </div>
            </div>

            {/* Feature highlights */}
            <div className="reveal-item grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 rounded-xl bg-[#1a1a1a] border border-[#323232] hover:border-[#d0ff59]/30 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-[#d0ff59]/10 flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6 text-[#d0ff59]" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Fannie Mae Integration</h4>
                <p className="text-sm text-[#c0c0c0]">
                  First token-backed mortgage with conforming loan guidelines and federal backing
                </p>
              </div>
              
              <div className="p-6 rounded-xl bg-[#1a1a1a] border border-[#323232] hover:border-[#d0ff59]/30 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-[#d0ff59]/10 flex items-center justify-center mb-4">
                  <Layers className="w-6 h-6 text-[#d0ff59]" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Dual-Loan Structure</h4>
                <p className="text-sm text-[#c0c0c0]">
                  Standard mortgage + crypto-secured down payment loan with single combined payment
                </p>
              </div>
            </div>

            {/* CTA Link */}
            <div className="reveal-item">
              <a 
                href="#comparative-structure"
                className="inline-flex items-center gap-2 text-[#d0ff59] hover:text-white transition-colors group"
              >
                <span className="text-sm font-medium">Explore loan mechanics</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
