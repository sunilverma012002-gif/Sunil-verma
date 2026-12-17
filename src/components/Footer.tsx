import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp, Facebook, Instagram, Mail, Youtube } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_SCOOP_PLATFORMS } from '../data/portfolioData';

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const currentYear = new Date().getFullYear();

  const youtubeUrl = SOCIAL_SCOOP_PLATFORMS.find((p) => p.name === 'YouTube')?.url;
  const instagramUrl = SOCIAL_SCOOP_PLATFORMS.find((p) => p.name === 'Instagram')?.url;

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <footer className="bg-white border-t border-[#DBEAFE] py-14">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          {/* Social & Email Icons */}
          <div className="flex items-center justify-center gap-4" aria-label="Footer social links">
            <a
              href={CONTACT_INFO.indiaNewsFacebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="India News Facebook"
              className="w-10 h-10 rounded-lg border border-[#DBEAFE] text-[#21243D] flex items-center justify-center hover:border-[#3185DB] hover:text-[#3185DB] hover:bg-[#F5FAFF] transition-colors"
            >
              <Facebook className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              aria-label="Email Sunil Verma"
              className="w-10 h-10 rounded-lg border border-[#DBEAFE] text-[#21243D] flex items-center justify-center hover:border-[#3185DB] hover:text-[#3185DB] hover:bg-[#F5FAFF] transition-colors"
            >
              <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>
            {youtubeUrl && (
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-lg border border-[#DBEAFE] text-[#21243D] flex items-center justify-center hover:border-[#3185DB] hover:text-[#3185DB] hover:bg-[#F5FAFF] transition-colors"
              >
                <Youtube className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
            )}
            {instagramUrl && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg border border-[#DBEAFE] text-[#21243D] flex items-center justify-center hover:border-[#3185DB] hover:text-[#3185DB] hover:bg-[#F5FAFF] transition-colors"
              >
                <Instagram className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
            )}
          </div>

          <p className="mt-6 text-lg font-bold text-[#21243D]">Sunil Verma</p>
          <p className="mt-1 text-sm text-[#64748B]">
            Media Professional | Digital Storyteller | Aspiring News Anchor
          </p>

          <p className="mt-5 text-xs sm:text-sm text-[#64748B]">
            &copy; {currentYear} Sunil Verma. All rights reserved.
          </p>
          <p className="mt-1.5 text-xs font-medium text-[#3185DB]">
            Designed with creativity. Driven by journalism.
          </p>
        </div>
      </footer>

      {/* Smooth Back-to-Top Floating Action */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-40 w-11 h-11 rounded-full bg-[#3185DB] text-white shadow-[0_8px_22px_rgba(49,133,219,0.34)] hover:bg-[#256EB8] flex items-center justify-center cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
