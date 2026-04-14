import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingDown, TrendingUp, AlertTriangle, Info, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const rateData = [
  { 
    platform: 'Morpho/Aave', 
    rate: '3-7%', 
    type: 'DeFi',
    variable: true,
    description: 'Lowest rates but highly variable based on market demand',
    color: '#4ade80'
  },
  { 
    platform: 'Nexo (Platinum)', 
    rate: '6.9%', 
    type: 'CeFi',
    variable: false,
    description: 'Conditional on holding substantial NEXO tokens',
    warning: 'NEXO token depreciation can increase effective cost',
    color: '#fbbf24'
  },
  { 
    platform: 'Ledn', 
    rate: '11.49%', 
    type: 'CeFi',
    variable: false,
    description: 'Transparent rate, $10B+ track record, no rehypothecation',
    color: '#d0ff59'
  },
  { 
    platform: 'Coinbase/Better', 
    rate: 'Conforming', 
    type: 'RWA',
    variable: false,
    description: 'Fannie Mae-backed rates + 1% rebate for Coinbase One members',
    highlight: true,
    color: '#d0ff59'
  }
];

export default function InterestRateAnalysis() {
  const sectionRef = useRef<HTMLElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const [activeBar, setActiveBar] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Chart bars growth animation
      if (chartRef.current) {
        const bars = chartRef.current.querySelectorAll('.rate-bar');
        gsap.fromTo(bars,
          { scaleY: 0, transformOrigin: 'bottom' },
          {
            scaleY: 1,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: chartRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getBarHeight = (rate: string) => {
    if (rate === 'Conforming') return 25;
    if (rate.includes('-')) {
      const max = parseInt(rate.split('-')[1]);
      return (max / 15) * 100;
    }
    const num = parseFloat(rate);
    return (num / 15) * 100;
  };

  return (
    <section 
      ref={sectionRef}
      id="interest-rates"
      className="relative w-full py-20 lg:py-32 bg-[#010101] noise-overlay"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div className="mb-12 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#d0ff59]" />
            <span className="text-xs font-mono text-[#d0ff59] uppercase tracking-wider">Section 03</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Interest Rate & Cost Analysis
          </h2>
          <p className="text-lg text-[#c0c0c0] max-w-2xl">
            The cost of capital in these ecosystems is driven by the source of liquidity 
            and the regulatory burden of the lender.
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left column - Rate comparison chart */}
          <div className="space-y-6">
            <div className="glass rounded-xl p-6 border border-[#323232]">
              <h3 className="text-lg font-semibold text-white mb-6">Annual Percentage Rate Comparison</h3>
              
              {/* Bar chart */}
              <div 
                ref={chartRef}
                className="relative h-80 flex items-end justify-around gap-4 pb-12 border-b border-[#323232]"
              >
                {rateData.map((item, index) => (
                  <div 
                    key={index}
                    className="relative flex flex-col items-center flex-1 max-w-[120px]"
                    onMouseEnter={() => setActiveBar(index)}
                    onMouseLeave={() => setActiveBar(null)}
                  >
                    {/* Bar */}
                    <div 
                      className={`rate-bar w-full rounded-t-lg transition-all duration-300 cursor-pointer ${
                        item.highlight ? 'bg-[#d0ff59]' : 'bg-[#323232]'
                      } ${activeBar === index ? 'opacity-100' : activeBar !== null ? 'opacity-50' : 'opacity-100'}`}
                      style={{ 
                        height: `${getBarHeight(item.rate)}%`,
                        boxShadow: item.highlight ? '0 0 20px rgba(208, 255, 89, 0.3)' : 'none'
                      }}
                    />
                    
                    {/* Label */}
                    <div className="absolute -bottom-10 text-center w-full">
                      <p className={`text-xs font-mono ${item.highlight ? 'text-[#d0ff59]' : 'text-[#c0c0c0]'}`}>
                        {item.platform}
                      </p>
                      <p className={`text-sm font-bold ${item.highlight ? 'text-white' : 'text-[#eeeeee]'}`}>
                        {item.rate}
                      </p>
                    </div>

                    {/* Tooltip on hover */}
                    {activeBar === index && (
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full glass rounded-lg p-3 border border-[#323232] z-20 w-48">
                        <p className="text-xs text-[#c0c0c0] mb-1">{item.type}</p>
                        <p className="text-sm text-white">{item.description}</p>
                        {item.warning && (
                          <p className="text-xs text-[#a72f00] mt-2 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" />
                            {item.warning}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Rate visualization image */}
            <div className="relative rounded-xl overflow-hidden">
              <img 
                src={`${import.meta.env.BASE_URL}interest-chart.jpg`}
                alt="Interest rate visualization"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#010101] to-transparent" />
            </div>
          </div>

          {/* Right column - Detailed analysis */}
          <div className="space-y-6">
            {/* Coinbase/Better */}
            <div className="glass rounded-xl p-6 border border-[#d0ff59]/30 bg-[#d0ff59]/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#d0ff59]/20 flex items-center justify-center">
                  <TrendingDown className="w-5 h-5 text-[#d0ff59]" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">Coinbase/Better Mortgages</h4>
                  <p className="text-sm text-[#d0ff59]">Lowest Cost Option</p>
                </div>
              </div>
              <p className="text-[#eeeeee] leading-relaxed mb-4">
                By leveraging Fannie Mae backing, these loans offer significantly lower interest rates 
                than digital-native alternatives. Furthermore, Coinbase One members receive a 
                <span className="text-[#d0ff59] font-semibold"> 1% rebate (capped at $10,000)</span> to offset closing costs.
              </p>
              <div className="flex items-center gap-2 text-sm text-[#c0c0c0]">
                <Info className="w-4 h-4 text-[#d0ff59]" />
                <span>USDC rewards on pledged collateral create net interest offset</span>
              </div>
            </div>

            {/* Ledn */}
            <div className="glass rounded-xl p-6 border border-[#323232]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#323232] flex items-center justify-center">
                  <span className="text-sm font-bold text-white">L</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">Ledn</h4>
                  <p className="text-sm text-[#c0c0c0]">Premium for Transparency</p>
                </div>
              </div>
              <p className="text-[#eeeeee] leading-relaxed mb-4">
                Offers a transparent <span className="text-[#d0ff59] font-semibold">11.49% rate</span> for Bitcoin-backed loans. 
                Since 2018, Ledn has funded over <span className="text-white font-semibold">$10 billion</span> in loans with 
                <span className="text-[#d0ff59] font-semibold"> zero client asset losses</span>, justifying its premium 
                via a track record of stability.
              </p>
              <div className="flex items-center gap-2 text-sm text-[#7ca700]">
                <TrendingUp className="w-4 h-4" />
                <span>Proof of Reserves + No rehypothecation</span>
              </div>
            </div>

            {/* Nexo Warning */}
            <div className="glass rounded-xl p-6 border border-[#a72f00]/30 bg-[#a72f00]/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#a72f00]/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-[#a72f00]" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">Nexo</h4>
                  <p className="text-sm text-[#a72f00]">Token-Dependent Rates</p>
                </div>
              </div>
              <p className="text-[#eeeeee] leading-relaxed">
                Advertises a "Platinum" tier rate of <span className="text-[#fbbf24] font-semibold">6.9%</span>. However, 
                this is conditional on holding substantial amounts of the native NEXO token. Analysts must note 
                that the NEXO token has historically depreciated significantly; 
                <span className="text-[#a72f00]"> the loss in token value often makes the effective cost of borrowing far higher than the headline rate</span>.
              </p>
            </div>

            {/* DeFi */}
            <div className="glass rounded-xl p-6 border border-[#323232]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#323232] flex items-center justify-center">
                  <span className="text-sm font-bold text-[#4ade80]">DeFi</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">Morpho / Aave</h4>
                  <p className="text-sm text-[#4ade80]">Variable Rates</p>
                </div>
              </div>
              <p className="text-[#eeeeee] leading-relaxed">
                Protocols like Morpho and Aave offer the lowest rates (<span className="text-[#4ade80] font-semibold">3–7%</span>), 
                but these are highly variable and fluctuate based on real-time market demand. 
                Smart contract and wrapping risks must be factored into the total cost.
              </p>
            </div>
          </div>
        </div>

        {/* USDC Rewards highlight */}
        <div className="mt-12 p-8 rounded-xl bg-gradient-to-r from-[#1a1a1a] to-[#0a0a0a] border border-[#d0ff59]/30">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#d0ff59]/20 flex items-center justify-center flex-shrink-0">
              <TrendingDown className="w-6 h-6 text-[#d0ff59]" />
            </div>
            <div>
              <h4 className="text-xl font-semibold text-white mb-3">USDC Rewards & Net Interest Offset</h4>
              <p className="text-[#eeeeee] leading-relaxed max-w-3xl">
                The Coinbase/Better model introduces a unique <span className="text-[#d0ff59] font-semibold">"productive collateral"</span> feature. 
                Borrowers who pledge USDC continue to earn rewards on that collateral. This creates a net interest offset 
                where the rewards earned by the idle collateral effectively reduce the total monthly mortgage obligation—a 
                rarity in traditional lending where down payments are typically non-productive cash.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-end">
          <a 
            href="#liquidation"
            className="inline-flex items-center gap-2 text-[#d0ff59] hover:text-white transition-colors group"
          >
            <span className="text-sm font-medium">Explore liquidation mechanics</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
