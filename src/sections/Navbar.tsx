import { useState, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    'GAME INFO',
    'MEDIA',
    'NEWS',
    'LEADERBOARDS',
    'SUPPORT',
    'OUR SOCIALS',
    'ESPORTS',
    'MERCH',
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0f1923]/95 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 lg:px-10 h-[72px]">
        {/* Left: Logo */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              className="text-white"
            >
              <path
                d="M4 4L14 14L4 24V4Z"
                fill="currentColor"
              />
              <path
                d="M24 4L14 14L24 24V4Z"
                fill="currentColor"
                opacity="0.6"
              />
            </svg>
            <span className="text-white font-oswald font-bold text-sm tracking-wider hidden sm:block">
              RIOT GAMES
            </span>
            <ChevronDown className="w-3 h-3 text-white/70" />
          </div>
          <div className="w-[1px] h-5 bg-white/20 hidden lg:block" />
          <span className="text-[#ff4655] font-oswald font-bold text-lg tracking-wider hidden lg:block">
            V
          </span>
        </div>

        {/* Center: Nav Items */}
        <div className="hidden xl:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="text-white/80 hover:text-white text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right: Search + CTA */}
        <div className="flex items-center gap-4">
          <button className="text-white/80 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <a
            href="#"
            className="hidden sm:inline-block bg-[#ff4655] hover:bg-[#e03e4c] text-white text-xs font-semibold uppercase tracking-[0.08em] px-6 py-3 transition-all duration-200 hover:scale-[1.02]"
          >
            PLAY NOW
          </a>
          {/* Mobile menu button */}
          <button
            className="xl:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#0f1923]/98 backdrop-blur-md border-t border-white/10">
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="block text-white/80 hover:text-white text-sm font-medium uppercase tracking-[0.08em] py-2 transition-colors"
              >
                {item}
              </a>
            ))}
            <a
              href="#"
              className="block sm:hidden bg-[#ff4655] text-white text-xs font-semibold uppercase tracking-[0.08em] px-6 py-3 text-center mt-4"
            >
              PLAY NOW
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
