import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Home, Bitcoin, Code, Globe, Check, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const audienceProfiles = [
  {
    id: 'homeowners',
    title: 'Prospective Homeowners',
    icon: Home,
    color: '#d0ff59',
    recommendation: 'Coinbase/Better',
    reasoning: 'Optimal for those seeking to convert onchain wealth into real estate without triggering taxes or risking margin calls, all while benefiting from US regulatory protections.',
    benefits: [
      'No margin call risk',
      'Fannie Mae backing',
      'Tax-efficient down payment',
      'Single combined payment',
      'US regulatory protection'
    ],
    cta: 'Explore Token-Backed Mortgages'
  },
  {
    id: 'maximalists',
    title: 'Long-term Bitcoin Maximalists',
    icon: Bitcoin,
    color: '#f7931a',
    recommendation: 'Ledn',
    reasoning: 'Best for those who prioritize native BTC custody and transparency. Ledn\'s lack of rehypothecation and $10B+ track record provide the "peace of mind" premium that long-term holders require.',
    benefits: [
      'Native BTC only',
      'No rehypothecation',
      'Proof of Reserves',
      '$10B+ track record',
      'Zero client asset losses'
    ],
    cta: 'Explore Ledn Loans'
  },
  {
    id: 'defi',
    title: 'DeFi-Native Power Users',
    icon: Code,
    color: '#4ade80',
    recommendation: 'Morpho / Aave',
    reasoning: 'Suitable for users who prioritize the lowest possible variable rates and permissionless access, and who possess the technical sophistication to manage smart contract and "wrapping" risks.',
    benefits: [
      'Lowest rates (3-7%)',
      'Permissionless access',
      'No KYC required',
      'Real-time onchain transparency',
      'Self-custody options'
    ],
    cta: 'Explore DeFi Protocols'
  },
  {
    id: 'diversified',
    title: 'Diversified Portfolio Holders (Non-US)',
    icon: Globe,
    color: '#3b82f6',
    recommendation: 'Nexo',
    reasoning: 'A viable option for international users with large altcoin holdings who are comfortable navigating native token economics to lower their headline borrowing costs.',
    benefits: [
      '60+ supported assets',
      'Global availability',
      'Platinum tier rates',
      'Multi-asset collateral',
      'Flexible terms'
    ],
    cta: 'Explore Nexo'
  }
];

export default function TargetAudience() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.audience-card');
        gsap.fromTo(cards,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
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
      id="target-audience"
      className="relative w-full py-20 lg:py-32 bg-[#010101] noise-overlay"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div className="mb-12 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#d0ff59]" />
            <span className="text-xs font-mono text-[#d0ff59] uppercase tracking-wider">Section 06</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Target Audience Suitability
          </h2>
          <p className="text-lg text-[#c0c0c0] max-w-2xl">
            Different borrower profiles have different needs. Here's our strategic recommendation 
            for each type of crypto holder.
          </p>
        </div>

        {/* Audience cards grid */}
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {audienceProfiles.map((profile) => (
            <div 
              key={profile.id}
              className="audience-card group glass rounded-xl p-6 border border-[#323232] hover:border-[#d0ff59]/50 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${profile.color}20` }}
                  >
                    <profile.icon className="w-7 h-7" style={{ color: profile.color }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{profile.title}</h3>
                    <p className="text-sm" style={{ color: profile.color }}>
                      Recommended: {profile.recommendation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Reasoning */}
              <p className="text-[#eeeeee] leading-relaxed mb-6">
                {profile.reasoning}
              </p>

              {/* Benefits */}
              <div className="space-y-2 mb-6">
                {profile.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#d0ff59]" />
                    <span className="text-sm text-[#c0c0c0]">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button className="inline-flex items-center gap-2 text-sm font-medium text-[#d0ff59] group-hover:text-white transition-colors">
                <span>{profile.cta}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Summary insight */}
        <div className="mt-12 p-8 rounded-xl bg-gradient-to-r from-[#1a1a1a] to-[#0a0a0a] border border-[#323232]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#d0ff59]/20 flex items-center justify-center flex-shrink-0">
              <Home className="w-6 h-6 text-[#d0ff59]" />
            </div>
            <div>
              <h4 className="text-xl font-semibold text-white mb-3">The Homeownership Revolution</h4>
              <p className="text-[#eeeeee] leading-relaxed max-w-3xl">
                With <span className="text-[#d0ff59] font-semibold">52 million American adults</span> now owning digital assets, 
                the Coinbase/Better partnership represents a watershed moment. For the first time, crypto holders can access 
                the $14 trillion US mortgage market without liquidating their positions or triggering taxable events. 
                This is particularly significant for younger buyers: <span className="text-white font-semibold">12.7% of Gen Z and Millennial 
                homebuyers</span> have already sold tokenized assets to fund a down payment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
