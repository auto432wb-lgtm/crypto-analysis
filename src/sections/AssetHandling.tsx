import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, X, Shield, FileText, AlertTriangle, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AssetHandling() {
  const sectionRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Divider wave distortion on scroll
      if (dividerRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            const amplitude = Math.sin(self.progress * Math.PI * 4) * 5;
            gsap.to(dividerRef.current, {
              x: amplitude,
              duration: 0.1
            });
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="asset-handling"
      className="relative w-full py-20 lg:py-32 bg-[#010101] noise-overlay"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div className="mb-12 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#d0ff59]" />
            <span className="text-xs font-mono text-[#d0ff59] uppercase tracking-wider">Section 05</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Asset Handling & Tax Implications
          </h2>
          <p className="text-lg text-[#c0c0c0] max-w-2xl">
            For US-based users, the regulatory and tax environment is often more important than the interest rate itself.
          </p>
        </div>

        {/* Split comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 mb-12">
          {/* Left side - Native/Pledged */}
          <div className="relative p-8 lg:p-12 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#323232] rounded-l-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#d0ff59]/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#d0ff59]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Native / Pledged</h3>
                <p className="text-sm text-[#d0ff59]">Clean, Solid, Tax-Efficient</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-[#010101]/50 border border-[#323232]">
                <div className="flex items-center gap-2 mb-2">
                  <Check className="w-5 h-5 text-[#d0ff59]" />
                  <span className="font-medium text-white">Native BTC Support</span>
                </div>
                <p className="text-sm text-[#c0c0c0] ml-7">
                  Both Ledn and Coinbase/Better mortgage support native BTC. This eliminates the "synthetic" risk associated with wrappers and bridges.
                </p>
              </div>
              
              <div className="p-4 rounded-lg bg-[#010101]/50 border border-[#323232]">
                <div className="flex items-center gap-2 mb-2">
                  <Check className="w-5 h-5 text-[#d0ff59]" />
                  <span className="font-medium text-white">Tax Advantage</span>
                </div>
                <p className="text-sm text-[#c0c0c0] ml-7">
                  Pledging assets for a mortgage or CeFi loan is generally not a taxable event. The Coinbase/Better model is currently the most tax-efficient "RWA" play.
                </p>
              </div>
              
              <div className="p-4 rounded-lg bg-[#010101]/50 border border-[#323232]">
                <div className="flex items-center gap-2 mb-2">
                  <Check className="w-5 h-5 text-[#d0ff59]" />
                  <span className="font-medium text-white">Ledn Transparency</span>
                </div>
                <p className="text-sm text-[#c0c0c0] ml-7">
                  Ledn remains the gold standard for CeFi transparency, publishing regular Proof of Reserves and Open Book Reports.
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div 
            ref={dividerRef}
            className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <div className="w-px h-64 bg-gradient-to-b from-transparent via-[#d0ff59] to-transparent" />
          </div>

          {/* Right side - Wrapped */}
          <div className="relative p-8 lg:p-12 bg-gradient-to-bl from-[#1a1a1a] to-[#0a0a0a] border border-[#323232] border-l-0 rounded-r-xl scanline">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#a72f00]/20 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-[#a72f00]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Wrapped (DeFi)</h3>
                <p className="text-sm text-[#a72f00]">Bridge Risk, Tax Complexity</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-[#010101]/50 border border-[#323232]">
                <div className="flex items-center gap-2 mb-2">
                  <X className="w-5 h-5 text-[#a72f00]" />
                  <span className="font-medium text-white">Wrapping Required</span>
                </div>
                <p className="text-sm text-[#c0c0c0] ml-7">
                  To use Bitcoin in DeFi, the asset must be "wrapped" (e.g., WBTC or Coinbase's native cbBTC). This introduces bridge and smart contract risks.
                </p>
              </div>
              
              <div className="p-4 rounded-lg bg-[#010101]/50 border border-[#323232]">
                <div className="flex items-center gap-2 mb-2">
                  <X className="w-5 h-5 text-[#a72f00]" />
                  <span className="font-medium text-white">Taxable Event Risk</span>
                </div>
                <p className="text-sm text-[#c0c0c0] ml-7">
                  "Wrapping" Bitcoin into cbBTC or WBTC for DeFi use may be viewed as a taxable disposal in certain jurisdictions, potentially triggering capital gains tax.
                </p>
              </div>
              
              <div className="p-4 rounded-lg bg-[#010101]/50 border border-[#323232]">
                <div className="flex items-center gap-2 mb-2">
                  <X className="w-5 h-5 text-[#a72f00]" />
                  <span className="font-medium text-white">Smart Contract Exploits</span>
                </div>
                <p className="text-sm text-[#c0c0c0] ml-7">
                  The late 2025 Balancer V2 exploit, which resulted in over $100 million in losses due to a rounding error, serves as a stark reminder of systemic risks.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory comparison table */}
        <div className="glass rounded-xl overflow-hidden border border-[#323232]">
          <div className="p-6 border-b border-[#323232]">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#d0ff59]" />
              Regulatory Standing Comparison
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#323232] bg-[#1a1a1a]">
                  <th className="text-left py-4 px-6 text-sm font-mono text-[#c0c0c0] uppercase">Platform</th>
                  <th className="text-left py-4 px-6 text-sm font-mono text-[#c0c0c0] uppercase">Regulatory Status</th>
                  <th className="text-left py-4 px-6 text-sm font-mono text-[#c0c0c0] uppercase">Consumer Protection</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#323232]">
                  <td className="py-4 px-6">
                    <span className="font-medium text-white">Better/Coinbase</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d0ff59]/10 text-[#d0ff59] text-sm">
                      <Check className="w-4 h-4" />
                      Fully US-regulated
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[#eeeeee]">
                    Federal and state-level consumer protections via Fannie Mae
                  </td>
                </tr>
                <tr className="border-b border-[#323232]">
                  <td className="py-4 px-6">
                    <span className="font-medium text-white">Ledn</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fbbf24]/10 text-[#fbbf24] text-sm">
                      <Shield className="w-4 h-4" />
                      Cayman Islands regulated
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[#eeeeee]">
                    Clean regulatory history, Proof of Reserves
                  </td>
                </tr>
                <tr className="border-b border-[#323232]">
                  <td className="py-4 px-6">
                    <span className="font-medium text-white">Nexo</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#a72f00]/10 text-[#a72f00] text-sm">
                      <AlertTriangle className="w-4 h-4" />
                      $45M SEC settlement (2023)
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[#c0c0c0]">
                    Exited US market, discontinued Proof of Reserves
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6">
                    <span className="font-medium text-white">Morpho/Aave</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#323232] text-[#c0c0c0] text-sm">
                      <ExternalLink className="w-4 h-4" />
                      Permissionless protocols
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[#c0c0c0]">
                    No legal recourse. "Code is law" - smart contract failure = total loss
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Key takeaway */}
        <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-[#d0ff59]/10 to-transparent border border-[#d0ff59]/30">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#d0ff59]/20 flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-[#d0ff59]" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">Key Takeaway</h4>
              <p className="text-[#eeeeee] leading-relaxed">
                The Coinbase/Better model is currently the most tax-efficient "RWA" play for accessing secondary 
                mortgage market liquidity. Unlike DeFi protocols that offer no legal recourse, this model operates 
                under the oversight of Fannie Mae and US banking authorities, providing meaningful consumer protection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
