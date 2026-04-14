import { TrendingUp, Github, Twitter, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full py-16 bg-[#010101] border-t border-[#323232]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#d0ff59]/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#d0ff59]" />
              </div>
              <span className="text-xl font-bold text-white">Crypto-Financial Analysis</span>
            </div>
            <p className="text-[#c0c0c0] leading-relaxed max-w-md mb-6">
              An institutional-grade breakdown of crypto-backed mortgages, CeFi, and DeFi lending models. 
              Bridging the gap between traditional finance and decentralized systems.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-[#c0c0c0] hover:text-[#d0ff59] hover:bg-[#d0ff59]/10 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-[#c0c0c0] hover:text-[#d0ff59] hover:bg-[#d0ff59]/10 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-[#c0c0c0] hover:text-[#d0ff59] hover:bg-[#d0ff59]/10 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-[#c0c0c0] hover:text-[#d0ff59] hover:bg-[#d0ff59]/10 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-mono text-[#d0ff59] uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#executive-overview" className="text-[#c0c0c0] hover:text-white transition-colors">Executive Overview</a>
              </li>
              <li>
                <a href="#comparative-structure" className="text-[#c0c0c0] hover:text-white transition-colors">Comparative Structure</a>
              </li>
              <li>
                <a href="#interest-rates" className="text-[#c0c0c0] hover:text-white transition-colors">Interest Rate Analysis</a>
              </li>
              <li>
                <a href="#liquidation" className="text-[#c0c0c0] hover:text-white transition-colors">Liquidation Mechanics</a>
              </li>
              <li>
                <a href="#sources" className="text-[#c0c0c0] hover:text-white transition-colors">Sources & Citations</a>
              </li>
            </ul>
          </div>

          {/* Key Stats */}
          <div>
            <h4 className="text-sm font-mono text-[#d0ff59] uppercase tracking-wider mb-4">Key Metrics</h4>
            <div className="space-y-3">
              <div>
                <p className="text-2xl font-mono font-bold text-white">52M</p>
                <p className="text-xs text-[#c0c0c0]">US Crypto Owners</p>
              </div>
              <div>
                <p className="text-2xl font-mono font-bold text-[#d0ff59]">$10B+</p>
                <p className="text-xs text-[#c0c0c0]">Ledn Loans Funded</p>
              </div>
              <div>
                <p className="text-2xl font-mono font-bold text-white">0.14%</p>
                <p className="text-xs text-[#c0c0c0]">Morgan Stanley ETF Fee</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[#323232]">
          <p className="text-sm text-[#c0c0c0] mb-4 md:mb-0">
            © 2026 Crypto-Financial Analysis. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-[#c0c0c0] hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-[#c0c0c0] hover:text-white transition-colors">Terms of Service</a>
            <button 
              onClick={scrollToTop}
              className="w-10 h-10 rounded-lg bg-[#d0ff59] flex items-center justify-center text-black hover:bg-[#d0ff59]/90 transition-colors"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
