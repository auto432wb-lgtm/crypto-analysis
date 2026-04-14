import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, X, Minus, Info, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const comparisonData = [
  {
    feature: 'Loan Structure',
    coinbase: 'Dual loan: Standard conforming mortgage + second loan for down payment',
    cefi: 'Single collateralized loan (USDC/fiat) against digital assets',
    highlight: 'coinbase'
  },
  {
    feature: 'Underwriting',
    coinbase: 'Standard conforming loan guidelines (Fannie Mae)',
    cefi: 'Asset-centric; typically no traditional credit checks',
    highlight: null
  },
  {
    feature: 'Payment Model',
    coinbase: 'Single Combined Payment: One monthly term for both loans',
    cefi: 'Interest-only, flexible, or monthly (platform dependent)',
    highlight: 'coinbase'
  },
  {
    feature: 'Asset Custody',
    coinbase: 'Pledged (held as collateral for the down payment loan)',
    cefi: 'CeFi: Custodied or Rehypothecated. DeFi: Smart contract/Wrapped',
    highlight: null
  },
  {
    feature: 'Asset Support',
    coinbase: 'Bitcoin (BTC) and USDC',
    cefi: 'Varies: BTC-only (Ledn) to 60+ assets (Nexo) to Wrapped BTC (DeFi)',
    highlight: null
  },
  {
    feature: 'Interest Rate',
    coinbase: 'Conforming mortgage rates (significantly lower)',
    cefi: '9.99% - 18.9% depending on platform and token holdings',
    highlight: 'coinbase'
  },
  {
    feature: 'Margin Call Risk',
    coinbase: 'No margin calls - only 60-day delinquency triggers liquidation',
    cefi: 'Yes - LTV thresholds trigger alerts or automatic liquidation',
    highlight: 'coinbase'
  }
];

export default function ComparativeStructure() {
  const sectionRef = useRef<HTMLElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Table 3D tilt entrance
      if (tableRef.current) {
        gsap.fromTo(tableRef.current,
          { rotateX: 20, opacity: 0, transformPerspective: 1000 },
          {
            rotateX: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: tableRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Row cascade
        const rows = tableRef.current.querySelectorAll('.table-row');
        gsap.fromTo(rows,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: tableRef.current,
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
      id="comparative-structure"
      className="relative w-full py-20 lg:py-32 bg-[#010101] noise-overlay"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div className="mb-12 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#d0ff59]" />
            <span className="text-xs font-mono text-[#d0ff59] uppercase tracking-wider">Section 02</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Comparative Structure
          </h2>
          <p className="text-lg text-[#c0c0c0] max-w-2xl">
            The fundamental architectural difference between these products lies in how they 
            interact with the borrower's balance sheet and the legal framework of the loan.
          </p>
        </div>

        {/* Interactive Table */}
        <div 
          ref={tableRef}
          className="relative"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Table container */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              {/* Table Header */}
              <thead>
                <tr className="border-b-2 border-[#323232]">
                  <th className="text-left py-4 px-4 text-sm font-mono text-[#c0c0c0] uppercase tracking-wider w-[20%]">
                    Feature
                  </th>
                  <th className="text-left py-4 px-4 w-[40%]">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#d0ff59]/20 flex items-center justify-center">
                        <span className="text-xs font-bold text-[#d0ff59]">CB</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">Coinbase/Better</p>
                        <p className="text-xs text-[#d0ff59]">RWA Mortgage</p>
                      </div>
                    </div>
                  </th>
                  <th className="text-left py-4 px-4 w-[40%]">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#323232] flex items-center justify-center">
                        <span className="text-xs font-bold text-[#c0c0c0]">CF</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">CeFi/DeFi</p>
                        <p className="text-xs text-[#c0c0c0]">Digital-Native Lending</p>
                      </div>
                    </div>
                  </th>
                </tr>
              </thead>
              
              {/* Table Body */}
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr 
                    key={index}
                    className={`table-row border-b border-[#323232] transition-all duration-300 cursor-pointer ${
                      hoveredRow === index ? 'bg-[#1a1a1a]' : ''
                    } ${hoveredRow !== null && hoveredRow !== index ? 'opacity-60' : ''}`}
                    onMouseEnter={() => setHoveredRow(index)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                      transform: hoveredRow === index ? 'translateZ(20px)' : 'translateZ(0)',
                      boxShadow: hoveredRow === index ? '0 10px 40px rgba(0,0,0,0.4)' : 'none'
                    }}
                  >
                    <td className="py-5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white">{row.feature}</span>
                        {row.highlight && (
                          <Info className="w-4 h-4 text-[#d0ff59]" />
                        )}
                      </div>
                    </td>
                    <td className="py-5 px-4">
                      <div className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                        row.highlight === 'coinbase' ? 'bg-[#d0ff59]/10 border border-[#d0ff59]/30' : ''
                      }`}>
                        <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          row.highlight === 'coinbase' ? 'text-[#d0ff59]' : 'text-[#7ca700]'
                        }`} />
                        <span className={`text-sm ${
                          row.highlight === 'coinbase' ? 'text-white' : 'text-[#eeeeee]'
                        }`}>
                          {row.coinbase}
                        </span>
                      </div>
                    </td>
                    <td className="py-5 px-4">
                      <div className="flex items-start gap-3">
                        {row.highlight === 'coinbase' ? (
                          <X className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#a72f00]" />
                        ) : (
                          <Minus className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#c0c0c0]" />
                        )}
                        <span className="text-sm text-[#c0c0c0]">{row.cefi}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Key insight banner */}
          <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-[#1a1a1a] to-[#0a0a0a] border border-[#323232]">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#d0ff59]/20 flex items-center justify-center flex-shrink-0">
                <Info className="w-5 h-5 text-[#d0ff59]" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Critical Architecture Note</h4>
                <p className="text-[#c0c0c0] leading-relaxed">
                  The Coinbase/Better product utilizes a "Single Combined Payment" structure, which is a market first. 
                  While the borrower manages one payment and one term, the backend consists of a dual-loan hierarchy: 
                  a primary Fannie Mae mortgage on the home and a secondary loan secured by the pledged crypto to 
                  cover the down payment. It is critical to note that <span className="text-[#d0ff59] font-medium">the crypto is pledged specifically to the down payment loan, not the primary mortgage</span>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation to next section */}
        <div className="mt-12 flex justify-end">
          <a 
            href="#interest-rates"
            className="inline-flex items-center gap-2 text-[#d0ff59] hover:text-white transition-colors group"
          >
            <span className="text-sm font-medium">Explore interest rates</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
