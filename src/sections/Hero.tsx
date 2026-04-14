import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, TrendingUp, Shield, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation - split characters
      if (titleRef.current) {
        const chars = titleRef.current.querySelectorAll('.char');
        gsap.fromTo(chars, 
          { y: '100%', opacity: 0 },
          { 
            y: '0%', 
            opacity: 1, 
            duration: 1.2, 
            stagger: 0.03,
            ease: 'power4.out',
            delay: 0.2
          }
        );
      }

      // Subtitle typewriter effect
      if (subtitleRef.current) {
        gsap.fromTo(subtitleRef.current,
          { opacity: 0, width: 0 },
          { opacity: 1, width: '100%', duration: 1, delay: 0.8, ease: 'none' }
        );
      }

      // Body text
      if (bodyRef.current) {
        gsap.fromTo(bodyRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: 1.2, ease: 'power3.out' }
        );
      }

      // CTA button
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, delay: 1.4, ease: 'elastic.out(1, 0.5)' }
        );
      }

      // Hero image 3D unfold
      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { rotateX: 90, opacity: 0, transformPerspective: 1000 },
          { rotateX: 0, opacity: 1, duration: 1.5, delay: 0.4, ease: 'power4.out' }
        );
      }

      // Stats
      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll('.stat-item');
        gsap.fromTo(statItems,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, delay: 1.6, ease: 'power3.out' }
        );
      }

      // Scroll-triggered parallax for image
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          if (imageRef.current) {
            gsap.to(imageRef.current, {
              y: self.progress * 200,
              rotate: self.progress * 15,
              duration: 0.1
            });
          }
          if (titleRef.current) {
            gsap.to(titleRef.current, {
              filter: `blur(${self.progress * 10}px)`,
              duration: 0.1
            });
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const titleText = "Comparative Financial Analysis";
  const subtitleText = "Crypto-Backed Mortgages vs. CeFi and DeFi Lending";

  const scrollToContent = () => {
    const nextSection = document.getElementById('executive-overview');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#010101] grid-bg noise-overlay"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#010101] z-0" />
      
      {/* Content container */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-20 pb-12 min-h-screen flex flex-col">
        {/* Main content grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left column - Text content */}
          <div className="flex flex-col justify-center space-y-6 lg:space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#323232] bg-[#1a1a1a]/50 w-fit">
              <span className="w-2 h-2 rounded-full bg-[#d0ff59] animate-pulse" />
              <span className="text-xs font-mono text-[#c0c0c0] uppercase tracking-wider">2026 Strategic Report</span>
            </div>

            {/* Title with character split */}
            <h1 
              ref={titleRef}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight"
            >
              <span className="overflow-hidden inline-block">
                {titleText.split('').map((char, i) => (
                  <span 
                    key={i} 
                    className="char inline-block"
                    style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            </h1>

            {/* Subtitle */}
            <p 
              ref={subtitleRef}
              className="text-xl sm:text-2xl lg:text-3xl font-light text-[#d0ff59] overflow-hidden whitespace-nowrap"
            >
              {subtitleText}
            </p>

            {/* Body text */}
            <p 
              ref={bodyRef}
              className="text-base lg:text-lg text-[#c0c0c0] max-w-xl leading-relaxed"
            >
              An institutional-grade breakdown of liquidity models, risk management, 
              and the future of onchain collateral. Bridging the gap between traditional 
              finance and decentralized systems.
            </p>

            {/* CTA Button */}
            <button
              ref={ctaRef}
              onClick={scrollToContent}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#d0ff59] text-black font-semibold rounded-lg overflow-hidden w-fit hover:shadow-[0_0_30px_rgba(208,255,89,0.4)] transition-shadow duration-300"
            >
              <span className="relative z-10">Explore the Analysis</span>
              <ChevronDown className="relative z-10 w-5 h-5 group-hover:translate-y-1 transition-transform" />
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
            </button>
          </div>

          {/* Right column - Hero image */}
          <div 
            ref={imageRef}
            className="relative flex items-center justify-center lg:justify-end"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="relative w-full max-w-lg xl:max-w-xl">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-[#d0ff59]/10 blur-3xl rounded-full scale-75" />
              
              {/* Image */}
              <img 
                src={`${import.meta.env.BASE_URL}hero-cube.jpg`}
                alt="Abstract 3D cube visualization"
                className="relative w-full h-auto rounded-lg float"
              />
              
              {/* Floating stats card */}
              <div className="absolute -bottom-4 -left-4 glass rounded-lg p-4 border border-[#323232]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#d0ff59]/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-[#d0ff59]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#c0c0c0]">Market Size</p>
                    <p className="text-lg font-mono font-bold text-white">$10B+</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom stats row */}
        <div 
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-[#323232]"
        >
          <div className="stat-item">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4 text-[#d0ff59]" />
              <span className="text-xs text-[#c0c0c0] uppercase tracking-wider">US Crypto Owners</span>
            </div>
            <p className="text-2xl lg:text-3xl font-mono font-bold text-white">52M</p>
          </div>
          
          <div className="stat-item">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-[#d0ff59]" />
              <span className="text-xs text-[#c0c0c0] uppercase tracking-wider">Fannie Mae Backed</span>
            </div>
            <p className="text-2xl lg:text-3xl font-mono font-bold text-[#d0ff59]">Yes</p>
          </div>
          
          <div className="stat-item">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-[#d0ff59]" />
              <span className="text-xs text-[#c0c0c0] uppercase tracking-wider">Ledn Loans Funded</span>
            </div>
            <p className="text-2xl lg:text-3xl font-mono font-bold text-white">$10B+</p>
          </div>
          
          <div className="stat-item">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-[#d0ff59]" />
              <span className="text-xs text-[#c0c0c0] uppercase tracking-wider">Asset Losses</span>
            </div>
            <p className="text-2xl lg:text-3xl font-mono font-bold text-[#d0ff59]">Zero</p>
          </div>
        </div>
      </div>
    </section>
  );
}
