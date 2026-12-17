import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-[#DBEAFE] shadow-[0_2px_14px_rgba(49,133,219,0.06)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Reading progress indicator */}
      <motion.div
        style={{ scaleX, originX: 0 }}
        className="h-[2.5px] bg-[#3185DB] w-full fixed top-0 left-0 right-0 z-50"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        {/* Left: Personal brand identity */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-2.5 group whitespace-nowrap shrink-0"
          aria-label="Sunil Verma — Back to top"
        >
          <span className="w-9 h-9 rounded-lg bg-[#3185DB] text-white flex items-center justify-center font-bold text-sm tracking-tight transition-transform duration-200 group-hover:scale-105">
            SV
          </span>
          <span className="text-[17px] font-bold tracking-tight text-[#21243D] group-hover:text-[#3185DB] transition-colors">
            Sunil Verma
          </span>
        </a>

        {/* Right: Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 group ${
                  isActive ? 'text-[#3185DB]' : 'text-[#21243D] hover:text-[#3185DB]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#3185DB] rounded-full"
                  />
                ) : (
                  <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#3185DB] rounded-full scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#21243D] hover:bg-[#F5FAFF] hover:text-[#3185DB] transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-white border-b border-[#DBEAFE] shadow-[0_12px_28px_rgba(33,36,61,0.08)]"
          >
            <div className="max-w-5xl mx-auto px-5 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E3F2FD] text-[#3185DB] font-semibold'
                        : 'text-[#21243D] hover:bg-[#F5FAFF] hover:text-[#3185DB]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
