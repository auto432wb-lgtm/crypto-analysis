import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, User, Cpu, CheckCircle, Info } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const liquidationModels = [
  {
    id: 'mortgage',
    title: 'Mortgage "No Margin Call"',
    subtitle: 'Payment-Based Liquidation',
    icon: Shield,
    color: '#d0ff59',
    trigger: '60-day payment delinquency',
    risk: 'Lowest',
    description: 'Market volatility never triggers liquidation. Even a 90% drop in Bitcoin\'s price does not affect the loan.',
    features: [
      'No margin calls ever',
      'No top-ups required',
      'Aligned with foreclosure timelines',
      'Traditional real estate risk profile'
    ]
  },
  {
    id: 'cefi',
    title: 'CeFi "Human-in-the-Loop"',
    subtitle: 'Discretionary Partial Liquidation',
    icon: User,
    color: '#fbbf24',
    trigger: '70% LTV alert threshold',
    risk: 'Moderate',
    description: 'Platforms like Ledn operate in a margin call environment but offer personalized alerts and partial liquidation.',
    features: [
      'Alerts at 70% LTV',
      'Partial liquidation only',
      'Human oversight',
      'Minimum sale to restore LTV'
    ]
  },
  {
    id: 'defi',
    title: 'DeFi "Mechanical"',
    subtitle: 'Automated Aggressive Liquidation',
    icon: Cpu,
    color: '#a72f00',
    trigger: 'Smart contract threshold breach',
    risk: 'Highest',
    description: 'Liquidations are automated, aggressive, and immediate. Smart contracts liquidate without grace periods.',
    features: [
      'Immediate execution',
      'No grace periods',
      'Often liquidates more than necessary',
      'No human intervention'
    ]
  }
];

export default function LiquidationMechanics() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeModel, setActiveModel] = useState<string>('mortgage');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Track line draw
      if (trackRef.current) {
        const line = trackRef.current.querySelector('.track-line');
        const nodes = trackRef.current.querySelectorAll('.track-node');
        
        gsap.fromTo(line,
          { scaleX: 0, transformOrigin: 'left' },
          {
            scaleX: 1,
            duration: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: trackRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        gsap.fromTo(nodes,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.2,
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: trackRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeData = liquidationModels.find(m => m.id === activeModel);

  return (
    <section 
      ref={sectionRef}
      id="liquidation"
      className="relative w-full py-20 lg:py-32 bg-[#010101] noise-overlay"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div className="mb-12 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#d0ff59]" />
            <span className="text-xs font-mono text-[#d0ff59] uppercase tracking-wider">Section 04</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Liquidation Mechanics
          </h2>
          <p className="text-lg text-[#c0c0c0] max-w-2xl">
            Risk management is the area of greatest divergence between these models, 
            moving from the "mechanical" speed of DeFi to the "delinquency" timelines of traditional real estate.
          </p>
        </div>

        {/* Risk Spectrum Track */}
        <div ref={trackRef} className="mb-12">
          <div className="relative">
            {/* Track line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#323232] -translate-y-1/2 rounded-full" />
            <div className="track-line absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#d0ff59] via-[#fbbf24] to-[#a72f00] -translate-y-1/2 rounded-full" />
            
            {/* Nodes */}
            <div className="relative flex justify-between">
              {liquidationModels.map((model) => (
                <button
                  key={model.id}
                  onClick={() => setActiveModel(model.id)}
                  className={`track-node group relative flex flex-col items-center gap-3 p-4 rounded-xl transition-all duration-300 ${
                    activeModel === model.id 
                      ? 'bg-[#1a1a1a] border border-[#323232]' 
                      : 'hover:bg-[#1a1a1a]/50'
                  }`}
                >
                  <div 
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                      activeModel === model.id 
                        ? 'bg-[#d0ff59] scale-110' 
                        : 'bg-[#323232] group-hover:bg-[#323232]/80'
                    }`}
                  >
                    <model.icon className={`w-7 h-7 transition-colors ${
                      activeModel === model.id ? 'text-black' : 'text-white'
                    }`} />
                  </div>
                  <div className="text-center">
                    <p className={`text-sm font-medium transition-colors ${
                      activeModel === model.id ? 'text-white' : 'text-[#c0c0c0]'
                    }`}>
                      {model.title}
                    </p>
                    <p className="text-xs text-[#c0c0c0]">{model.subtitle}</p>
                  </div>
                  
                  {/* Active indicator */}
                  {activeModel === model.id && (
                    <div className="absolute -bottom-2 w-2 h-2 rounded-full bg-[#d0ff59]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active model detail card */}
        {activeData && (
          <div className="glass rounded-xl p-8 border border-[#323232] mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left column - Main info */}
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4 mb-6">
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${activeData.color}20` }}
                  >
                    <activeData.icon className="w-7 h-7" style={{ color: activeData.color }} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{activeData.title}</h3>
                    <p className="text-[#c0c0c0]">{activeData.subtitle}</p>
                  </div>
                </div>
                
                <p className="text-lg text-[#eeeeee] leading-relaxed mb-6">
                  {activeData.description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeData.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#d0ff59]" />
                      <span className="text-sm text-[#eeeeee]">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Right column - Key metrics */}
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-[#1a1a1a] border border-[#323232]">
                  <p className="text-xs text-[#c0c0c0] uppercase tracking-wider mb-2">Liquidation Trigger</p>
                  <p className="text-sm font-medium text-white">{activeData.trigger}</p>
                </div>
                
                <div className="p-4 rounded-lg bg-[#1a1a1a] border border-[#323232]">
                  <p className="text-xs text-[#c0c0c0] uppercase tracking-wider mb-2">Risk Level</p>
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: activeData.color }}
                    />
                    <span className="text-sm font-medium text-white">{activeData.risk}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Risk visualization image */}
        <div className="relative rounded-xl overflow-hidden mb-12">
          <img 
            src={`${import.meta.env.BASE_URL}risk-spectrum.jpg`}
            alt="Risk spectrum visualization"
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#010101] via-transparent to-transparent" />
        </div>

        {/* Analyst recommendation */}
        <div className="p-6 rounded-xl bg-gradient-to-r from-[#1a1a1a] to-[#0a0a0a] border border-[#323232]">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#d0ff59]/20 flex items-center justify-center flex-shrink-0">
              <Info className="w-5 h-5 text-[#d0ff59]" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">Analyst Recommendation</h4>
              <p className="text-[#eeeeee] leading-relaxed">
                To mitigate volatility risk, experienced borrowers across all platforms typically maintain an 
                <span className="text-[#d0ff59] font-semibold"> LTV of 30–40%</span> to provide a sufficient buffer 
                against flash crashes. This conservative approach provides protection even during extreme market events.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
