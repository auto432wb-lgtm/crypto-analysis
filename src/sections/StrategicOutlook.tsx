import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, Shield, Scale, Building2, Globe, Activity, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const strategicPillars = [
  {
    icon: Shield,
    title: 'Counterparty Risk Interrogation',
    description: 'Distinguish between transparent, native-asset lenders like Ledn and yield-chasing platforms. With Nexo having exited the U.S. and discontinued Proof of Reserves, the "premium" for regulated, transparent custody is no longer optional—it is a mandatory cost of capital preservation.',
    action: 'Prioritize platforms with Proof of Reserves'
  },
  {
    icon: TrendingUp,
    title: 'Institutional Fee War Maneuvers',
    description: 'The entry of Morgan Stanley with a 0.14% ETF fee signals the end of high-margin "crypto-native" products. Strategists must expect continued margin compression and move toward platforms that offer integrated banking and crypto rails to maintain operational efficiency.',
    action: 'Expect continued margin compression'
  },
  {
    icon: Scale,
    title: 'Regulatory Arbitrage Expiration',
    description: 'The "sandbox" successes in jurisdictions like Ghana indicate that the era of unregulated operation is closing. Strategists should prioritize firms securing early mover advantages in data-driven frameworks, as broader licensing will bring a flood of competition.',
    action: 'Monitor regulatory developments in key markets'
  }
];

const institutionalUpdates = [
  {
    title: 'Morgan Stanley MSBT Launch',
    date: 'April 8, 2026',
    icon: Building2,
    highlight: '0.14% expense ratio - cheapest in market',
    description: 'The first BTC ETF issued directly by a major U.S. investment bank rather than an asset manager. Intentionally undercuts BlackRock (0.25%) and Grayscale (0.15%), enabling Morgan Stanley\'s 16,000 financial advisors to capture outside assets.',
    source: 'CoinDesk, April 9 2026'
  },
  {
    title: 'Ghana VASP Sandbox',
    date: 'March 2026',
    icon: Globe,
    highlight: '11 companies in 12-month pilot',
    description: 'Under the Virtual Asset Service Providers Act of 2025, Ghana\'s SEC launched a regulatory sandbox with firms like WhiteBIT, Africoin, and Hyro Exchange. First-mover advantages for early graduates before broader licensing opens in early 2027.',
    source: 'SEC Ghana, March 10 2026'
  },
  {
    title: 'CME Group Expansion',
    date: '2026',
    icon: Activity,
    highlight: 'Avalanche and Sui futures added',
    description: 'Expansion of digital asset derivatives suite with focus on "micro-contracts" to increase capital efficiency, allowing institutional desks to manage tight margin requirements with higher precision.',
    source: 'CME Group'
  }
];

export default function StrategicOutlook() {
  const sectionRef = useRef<HTMLElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const networkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pillars animation
      if (pillarsRef.current) {
        const pillars = pillarsRef.current.querySelectorAll('.pillar-card');
        gsap.fromTo(pillars,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: pillarsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Network image animation
      if (networkRef.current) {
        gsap.fromTo(networkRef.current,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: networkRef.current,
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
      id="strategic-outlook"
      className="relative w-full py-20 lg:py-32 bg-[#010101] noise-overlay"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div className="mb-12 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#d0ff59]" />
            <span className="text-xs font-mono text-[#d0ff59] uppercase tracking-wider">Section 07</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            2026 Strategic Outlook
          </h2>
          <p className="text-lg text-[#c0c0c0] max-w-2xl">
            Senior investment strategists must account for these three pillars when navigating 
            the 2026 crypto-financial landscape.
          </p>
        </div>

        {/* Network constellation image */}
        <div ref={networkRef} className="relative mb-12 rounded-xl overflow-hidden">
          <img 
            src={`${import.meta.env.BASE_URL}network-constellation.jpg`}
            alt="Strategic network visualization"
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#010101] via-[#010101]/50 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-sm text-[#c0c0c0]">
              The convergence of TradFi and DeFi is creating new strategic imperatives for institutional capital allocation
            </p>
          </div>
        </div>

        {/* Strategic Pillars */}
        <div ref={pillarsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {strategicPillars.map((pillar, index) => (
            <div 
              key={index}
              className="pillar-card glass rounded-xl p-6 border border-[#323232] hover:border-[#d0ff59]/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#d0ff59]/20 flex items-center justify-center mb-4">
                <pillar.icon className="w-6 h-6 text-[#d0ff59]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{pillar.title}</h3>
              <p className="text-sm text-[#c0c0c0] leading-relaxed mb-4">
                {pillar.description}
              </p>
              <div className="flex items-center gap-2 text-xs text-[#d0ff59]">
                <ChevronRight className="w-4 h-4" />
                <span>{pillar.action}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Institutional Updates */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Building2 className="w-6 h-6 text-[#d0ff59]" />
            Institutional Bridging Developments
          </h3>
          
          <div className="space-y-4">
            {institutionalUpdates.map((update, index) => (
              <div 
                key={index}
                className="glass rounded-xl p-6 border border-[#323232] hover:border-[#d0ff59]/30 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] flex items-center justify-center flex-shrink-0">
                    <update.icon className="w-6 h-6 text-[#d0ff59]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h4 className="text-lg font-semibold text-white">{update.title}</h4>
                      <span className="text-xs font-mono text-[#c0c0c0]">{update.date}</span>
                    </div>
                    <p className="text-[#d0ff59] font-medium mb-2">{update.highlight}</p>
                    <p className="text-sm text-[#eeeeee] leading-relaxed mb-2">
                      {update.description}
                    </p>
                    <p className="text-xs text-[#c0c0c0]">Source: {update.source}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Strategic Summary */}
        <div className="p-8 rounded-xl bg-gradient-to-r from-[#d0ff59]/10 via-[#1a1a1a] to-[#0a0a0a] border border-[#d0ff59]/30">
          <h3 className="text-2xl font-bold text-white mb-4">Final Strategic Summary</h3>
          <div className="prose prose-invert max-w-none">
            <p className="text-[#eeeeee] leading-relaxed">
              The institutionalization of digital assets has reached a pivotal inflection point. Traditional financial 
              titans are no longer merely offering exposure to digital assets; they are integrating them into the 
              fundamental plumbing of banking and credit. This transition legitimizes digital assets as a core asset 
              class and provides a bridge for the <span className="text-[#d0ff59] font-semibold">52 million American adults</span> who now own digital assets to utilize 
              their onchain wealth in the legacy economy.
            </p>
            <p className="text-[#c0c0c0] leading-relaxed mt-4">
              The high-profile collapses of early-cycle lenders in 2022–2023 acted as a purifying fire, forcing a 
              sophisticated divergence between CeFi and DeFi lending models. By 2026, these sectors have matured into 
              the primary liquidity engines for the digital asset ecosystem. Borrowing has transcended its origins as 
              a tool for speculative leverage, evolving into a foundational pillar of institutional capital management.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
