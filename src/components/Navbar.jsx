import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EDITORIAL_EASE } from '../animations/variants';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollY + window.innerHeight >= docHeight - 60) {
        setActiveId('contact');
        return;
      }

      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto mx-auto max-w-6xl border transition-colors duration-300 ${
          mobileOpen
            ? 'rounded-3xl bg-[#0B1221]/95 border-[#D8B77C]/40 shadow-[0_18px_50px_rgba(5,9,18,0.8)] backdrop-blur-lg'
            : scrolled
            ? 'rounded-full bg-[#0B1221]/90 border-[#D8B77C]/35 shadow-[0_14px_44px_rgba(5,9,18,0.5)] backdrop-blur-md'
            : 'rounded-full bg-[#0B1221]/65 border-[#D8B77C]/20 backdrop-blur-md'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5">
          {/* Brand Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B77C] rounded-full pr-2"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8B77C]/45 bg-[#11241F]/80 text-[#D8B77C] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="leading-none">
              <span className="font-editorial text-lg sm:text-xl tracking-wide text-[#F7F3EC] font-medium">
                Sriya Reddy
              </span>
              <span className="hidden md:block text-[10px] uppercase tracking-[0.22em] text-[#D8B77C]/85 mt-0.5">
                AI/ML &amp; Vision Research
              </span>
            </div>
          </a>

          {/* Desktop Links with Animated Underline Indicator */}
          <ul className="hidden lg:flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group relative px-3 py-2 text-xs uppercase tracking-[0.16em] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B77C] rounded-md ${
                      isActive
                        ? 'text-[#EBD2A3]'
                        : 'text-[#F7F3EC]/80 hover:text-[#D8B77C]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#D8B77C] via-[#EBD2A3] to-[#B8A9C9]"
                      />
                    ) : (
                      <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-[#D8B77C]/60 transition-transform duration-300 group-hover:scale-x-100" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Quick Resume + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <motion.a
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.97 }}
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#D8B77C]/40 bg-[#D8B77C]/12 px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase text-[#EBD2A3] hover:bg-[#D8B77C]/22 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B77C]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume PDF</span>
            </motion.a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D8B77C]/35 text-[#F7F3EC] hover:bg-[#D8B77C]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B77C]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="lg:hidden overflow-hidden border-t border-[#D8B77C]/20 px-4 pb-4 pt-2"
            >
              <ul className="grid grid-cols-2 gap-1.5 py-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`block rounded-xl px-3.5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors ${
                          isActive
                            ? 'bg-[#D8B77C] text-[#0B1221]'
                            : 'text-[#F7F3EC]/85 hover:bg-white/5'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-2 pt-2 border-t border-[#D8B77C]/15 flex flex-wrap gap-2">
                <a
                  href="#research-ropar"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('research-ropar');
                  }}
                  className="text-[11px] uppercase tracking-[0.14em] text-[#B8A9C9] border border-[#B8A9C9]/30 rounded-full px-3 py-1"
                >
                  IIT Ropar
                </a>
                <a
                  href="#research-icvgip"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('research-icvgip');
                  }}
                  className="text-[11px] uppercase tracking-[0.14em] text-[#EBD2A3] border border-[#D8B77C]/30 rounded-full px-3 py-1"
                >
                  ICVGIP 2025
                </a>
                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] uppercase tracking-[0.14em] text-[#F7F3EC] border border-white/20 rounded-full px-3 py-1"
                >
                  Resume PDF
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
