import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, BookOpen, FileText, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const sources = [
  {
    category: 'Coinbase/Better Partnership',
    icon: FileText,
    items: [
      {
        title: 'Better and Coinbase Launch the First Token-Backed, Conforming Mortgage',
        source: 'Better Investor Relations',
        date: 'March 26, 2026',
        url: 'https://investors.better.com/news/news-details/2026/Better-and-Coinbase-Launch-the-First-Token-Backed-Conforming-Mortgage/default.aspx',
        description: 'Official announcement of the token-backed mortgage product with Fannie Mae backing'
      },
      {
        title: 'Fannie Mae will accept Coinbase\'s crypto-backed mortgages',
        source: 'eMarketer',
        date: 'March 27, 2026',
        url: 'https://www.emarketer.com/content/better-coinbase-partner-crypto-mortgages',
        description: 'Analysis of the two-tiered loan structure and implications for lenders'
      },
      {
        title: 'Better, Coinbase launch crypto-backed conforming mortgage product',
        source: 'HousingWire',
        date: 'March 26, 2026',
        url: 'https://www.housingwire.com/articles/token-backed-mortgage-down-payment/',
        description: 'Details on the dual-loan structure and target demographic'
      }
    ]
  },
  {
    category: 'Ledn & CeFi Lending',
    icon: FileText,
    items: [
      {
        title: 'Best Bitcoin-Backed Loan Rates in March 2026',
        source: 'Ledn',
        date: 'March 30, 2026',
        url: 'https://www.ledn.io/post/bitcoin-loan-rates',
        description: 'Current rates (9.99%-11.49%) and comparison table of lending platforms'
      },
      {
        title: 'Ledn Official Website - Borrowing Products',
        source: 'Ledn',
        date: '2026',
        url: 'https://www.ledn.io/borrowing',
        description: 'Product details, collateral management, and Proof of Reserves information'
      }
    ]
  },
  {
    category: 'Nexo Regulatory',
    icon: FileText,
    items: [
      {
        title: 'Nexo is back in the US: What changed after the 2023 crypto lending crackdown?',
        source: 'TradingView / Cointelegraph',
        date: 'March 2, 2026',
        url: 'https://www.tradingview.com/news/cointelegraph:38c1efb28094b:0-nexo-is-back-in-the-us-what-changed-after-the-2023-crypto-lending-crackdown/',
        description: '$45 million SEC settlement details and 2026 reentry through regulated partners'
      }
    ]
  },
  {
    category: 'Morgan Stanley ETF',
    icon: Globe,
    items: [
      {
        title: 'Morgan Stanley\'s bitcoin ETF draws $34 million on day one',
        source: 'CoinDesk',
        date: 'April 9, 2026',
        url: 'https://www.coindesk.com/markets/2026/04/08/morgan-stanley-s-bitcoin-etf-draws-usd34-million-on-day-one',
        description: 'MSBT launch with 0.14% expense ratio - cheapest in category'
      },
      {
        title: 'Morgan Stanley Takes Aim at IBIT With Cheapest Bitcoin ETF Yet',
        source: 'ETF.com',
        date: 'April 9, 2026',
        url: 'https://www.etf.com/sections/features/morgan-stanley-takes-aim-ibit-cheapest-bitcoin-etf-yet',
        description: 'Fee comparison with BlackRock IBIT (0.25%) and Grayscale (0.15%)'
      },
      {
        title: 'Morgan Stanley Bitcoin Trust ETF',
        source: 'Morgan Stanley',
        date: 'April 8, 2026',
        url: 'https://www.morganstanley.com/im/en-us/financial-advisor/products/etfs/digital-assets/morgan-stanley-bitcoin-trust.html',
        description: 'Official fund information and expense ratio details'
      }
    ]
  },
  {
    category: 'Ghana VASP Sandbox',
    icon: Globe,
    items: [
      {
        title: 'Ghana opens crypto trading sandbox with 11 firms under new VASP law',
        source: 'CoinDesk',
        date: 'March 11, 2026',
        url: 'https://www.coindesk.com/policy/2026/03/11/ghana-opens-crypto-trading-sandbox-with-11-firms-under-new-vasp-law',
        description: '12-month pilot program under Virtual Asset Service Providers Act, 2025'
      },
      {
        title: 'OFFICIAL ANNOUNCEMENT OF VIRTUAL ASSET SANDBOX PARTICIPANTS',
        source: 'SEC Ghana',
        date: 'March 10, 2026',
        url: 'https://sec.gov.gh/press-release-official-announcement-of-virtual-asset-sandbox-participants/',
        description: 'Official list of 11 admitted VASPs including WhiteBIT, Africoin, and Hyro Exchange'
      },
      {
        title: 'BANK OF GHANA ROADMAP FOR VIRTUAL ASSET SERVICE PROVIDERS',
        source: 'Bank of Ghana',
        date: '2025',
        url: 'https://www.bog.gov.gh/wp-content/uploads/2025/09/BoG-VASP-Roadmap.pdf',
        description: 'Regulatory timeline and phased operationalization of VASP Act'
      }
    ]
  },
  {
    category: 'DeFi Protocols',
    icon: BookOpen,
    items: [
      {
        title: 'Compare DeFi Lending Rates & APY Yields 2026',
        source: 'DeFi Rate',
        date: 'March 30, 2026',
        url: 'https://defirate.com/lend/',
        description: 'Comprehensive comparison of Aave, Morpho, Compound, and other protocols'
      },
      {
        title: 'Top 10 Crypto Lending Platforms in 2025',
        source: 'Sats Terminal',
        date: 'March 27, 2026',
        url: 'https://www.satsterminal.com/blog/top-10-crypto-lending-platforms-in-2025',
        description: 'Platform comparison including rates, LTV, and custody models'
      },
      {
        title: 'Aave vs Compound vs Morpho: DeFi Lending Rates Compared',
        source: 'Eco',
        date: 'March 25, 2026',
        url: 'https://eco.com/support/en/articles/12271620-aave-vs-compound-vs-morpho-defi-lending-rates-compared',
        description: 'Detailed analysis of rate structures and protocol differences'
      }
    ]
  }
];

export default function Sources() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('.source-item');
      if (items) {
        gsap.fromTo(items,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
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
      id="sources"
      className="relative w-full py-20 lg:py-32 bg-[#010101] noise-overlay"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div className="mb-12 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#d0ff59]" />
            <span className="text-xs font-mono text-[#d0ff59] uppercase tracking-wider">References</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Sources & Citations
          </h2>
          <p className="text-lg text-[#c0c0c0] max-w-2xl">
            All claims in this analysis are backed by verified sources from industry publications, 
            regulatory filings, and official company announcements.
          </p>
        </div>

        {/* Sources grid */}
        <div className="space-y-8">
          {sources.map((category, catIndex) => (
            <div key={catIndex} className="source-item">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#d0ff59]/20 flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-[#d0ff59]" />
                </div>
                <h3 className="text-xl font-semibold text-white">{category.category}</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.items.map((item, itemIndex) => (
                  <a
                    key={itemIndex}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group glass rounded-xl p-5 border border-[#323232] hover:border-[#d0ff59]/50 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm font-medium text-white group-hover:text-[#d0ff59] transition-colors pr-4">
                        {item.title}
                      </h4>
                      <ExternalLink className="w-4 h-4 text-[#c0c0c0] flex-shrink-0 group-hover:text-[#d0ff59] transition-colors" />
                    </div>
                    <p className="text-xs text-[#c0c0c0] mb-2">{item.description}</p>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-[#d0ff59]">{item.source}</span>
                      <span className="text-[#323232]">|</span>
                      <span className="text-[#c0c0c0]">{item.date}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-12 p-6 rounded-xl bg-[#1a1a1a] border border-[#323232]">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#323232] flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-5 h-5 text-[#c0c0c0]" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">Disclaimer</h4>
              <p className="text-sm text-[#c0c0c0] leading-relaxed">
                This analysis is for informational purposes only and does not constitute financial advice. 
                Cryptocurrency investments carry significant risk, including the potential loss of capital. 
                Interest rates, regulatory statuses, and platform terms are subject to change. Readers should 
                conduct their own research and consult with qualified financial advisors before making investment 
                decisions. All rates and terms mentioned are accurate as of the publication date but may have changed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
