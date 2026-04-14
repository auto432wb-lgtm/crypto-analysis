import { useState, useEffect } from 'react';
import { Menu, X, TrendingUp } from 'lucide-react';

const navLinks = [
  { label: 'Overview', href: '#executive-overview' },
  { label: 'Structure', href: '#comparative-structure' },
  { label: 'Rates', href: '#interest-rates' },
  { label: 'Liquidation', href: '#liquidation' },
  { label: 'Tax', href: '#asset-handling' },
  { label: 'Audience', href: '#target-audience' },
  { label: 'Outlook', href: '#strategic-outlook' },
  { label: 'Sources', href: '#sources' }
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#010101]/90 backdrop-blur-lg border-b border-[#323232]' 
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#d0ff59]/20 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-[#d0ff59]" />
              </div>
              <span className={`font-semibold text-white transition-opacity duration-300 ${
                isScrolled ? 'opacity-100' : 'opacity-0'
              }`}>
                Crypto-Analysis
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="px-3 py-2 text-sm text-[#c0c0c0] hover:text-white rounded-lg hover:bg-[#1a1a1a] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <a
                href="#sources"
                onClick={(e) => handleLinkClick(e, '#sources')}
                className="px-4 py-2 text-sm font-medium bg-[#d0ff59] text-black rounded-lg hover:bg-[#d0ff59]/90 transition-colors"
              >
                View Sources
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-white"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div 
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div 
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div 
          className={`absolute top-16 left-0 right-0 bg-[#1a1a1a] border-b border-[#323232] transition-transform duration-300 ${
            isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="container mx-auto px-4 py-6">
            <div className="space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block px-4 py-3 text-[#c0c0c0] hover:text-white hover:bg-[#323232] rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#323232]">
              <a
                href="#sources"
                onClick={(e) => handleLinkClick(e, '#sources')}
                className="block w-full px-4 py-3 text-center font-medium bg-[#d0ff59] text-black rounded-lg"
              >
                View Sources
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
