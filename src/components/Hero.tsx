import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, Download, Facebook, Instagram, Mail, Youtube } from 'lucide-react';
import { ASSETS, CONTACT_INFO, ROTATING_ROLES, SOCIAL_SCOOP_PLATFORMS } from '../data/portfolioData';

interface HeroProps {
  onViewWork: () => void;
}

const HEADING_LINES = [
  ['Hi,', 'I', 'am', 'Sunil', 'Verma,'],
  ['Media', 'Professional', '&'],
  ['Aspiring', 'News', 'Anchor.'],
];

export function Hero({ onViewWork }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const youtubeSocial = SOCIAL_SCOOP_PLATFORMS.find((p) => p.name === 'YouTube');
  const instagramSocial = SOCIAL_SCOOP_PLATFORMS.find((p) => p.name === 'Instagram');

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="bg-white pt-20 pb-14 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse md:flex-row items-center md:items-center justify-between gap-7 sm:gap-10 md:gap-12 lg:gap-16">
          {/* Left Column: Introduction & CTAs */}
          <div className="w-full md:max-w-[540px] text-center md:text-left">
            {/* Minimal professional status label */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-semibold tracking-wide text-[#3185DB] mb-3 sm:mb-4"
            >
              Currently working with India News
            </motion.p>

            {/* Staggered word-by-word heading reveal */}
            <h1 className="text-[30px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.2] tracking-[-0.02em] text-[#21243D]">
              {HEADING_LINES.map((line, lineIdx) => (
                <span key={lineIdx} className="block">
                  {line.map((word, wordIdx) => {
                    const order = lineIdx * 4 + wordIdx;
                    return (
                      <motion.span
                        key={`${lineIdx}-${wordIdx}`}
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.36,
                          delay: prefersReducedMotion ? 0 : 0.05 + order * 0.035,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="inline-block mr-[0.26em] last:mr-0"
                      >
                        {word}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </h1>

            {/* Animated rotating professional roles */}
            <div
              className="mt-3 sm:mt-4 h-7 sm:h-8 flex items-center justify-center md:justify-start overflow-hidden"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={ROTATING_ROLES[roleIndex]}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[17px] sm:text-[19px] font-semibold text-[#3185DB]"
                >
                  {ROTATING_ROLES[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Supporting introduction */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 sm:mt-5 text-[15px] sm:text-base text-[#64748B] leading-[1.68] max-w-xl mx-auto md:mx-0"
            >
              I am a passionate media professional with hands-on experience in news media, digital
              storytelling, video editing and social media content creation. Currently working with{' '}
              <span className="font-semibold text-[#21243D]">India News</span>, I create engaging
              visual content that connects with digital audiences.
            </motion.p>

            {/* Primary & Secondary Call-to-Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-3.5"
            >
              <motion.button
                type="button"
                onClick={onViewWork}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-md bg-[#3185DB] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(49,133,219,0.24)] hover:bg-[#256EB8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>View My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>

              <motion.a
                href={ASSETS.resumePdf}
                download={ASSETS.resumeFilename}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-md bg-white text-[#21243D] font-semibold text-[15px] border border-[#DBEAFE] hover:border-[#3185DB] hover:bg-[#F5FAFF] hover:text-[#3185DB] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </motion.a>
            </motion.div>

            {/* Subtle animated social and contact icons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-8 flex items-center justify-center md:justify-start gap-3"
              aria-label="Contact and social profiles"
            >
              <a
                href={CONTACT_INFO.indiaNewsFacebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="India News Official Facebook Page"
                title="India News Official Facebook Page"
                className="w-10 h-10 rounded-lg border border-[#DBEAFE] bg-white text-[#64748B] flex items-center justify-center hover:text-[#3185DB] hover:border-[#3185DB] hover:bg-[#F5FAFF] hover:-translate-y-0.5 transition-all duration-200"
              >
                <Facebook className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label={`Email Sunil Verma at ${CONTACT_INFO.email}`}
                title={CONTACT_INFO.email}
                className="w-10 h-10 rounded-lg border border-[#DBEAFE] bg-white text-[#64748B] flex items-center justify-center hover:text-[#3185DB] hover:border-[#3185DB] hover:bg-[#F5FAFF] hover:-translate-y-0.5 transition-all duration-200"
              >
                <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
              {youtubeSocial && (
                <a
                  href={youtubeSocial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube Channel"
                  title="YouTube"
                  className="w-10 h-10 rounded-lg border border-[#DBEAFE] bg-white text-[#64748B] flex items-center justify-center hover:text-[#3185DB] hover:border-[#3185DB] hover:bg-[#F5FAFF] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Youtube className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>
              )}
              {instagramSocial && (
                <a
                  href={instagramSocial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Profile"
                  title="Instagram"
                  className="w-10 h-10 rounded-lg border border-[#DBEAFE] bg-white text-[#64748B] flex items-center justify-center hover:text-[#3185DB] hover:border-[#3185DB] hover:bg-[#F5FAFF] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Instagram className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>
              )}
            </motion.div>
          </div>

          {/* Right Column (Top on mobile): Circular Profile Photo with Soft Light Blue Offset Circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative shrink-0"
          >
            <div className="relative w-44 h-44 sm:w-64 sm:h-64 lg:w-[276px] lg:h-[276px]">
              {/* Signature light-blue offset circle matching the reference template */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: [0, -3, 0],
                        y: [0, 4, 0],
                      }
                }
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-2.5 top-3.5 w-full h-full rounded-full bg-[#E3F2FD]"
                aria-hidden="true"
              />

              {/* Subtle floating profile photograph */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-white shadow-[0_14px_34px_rgba(49,133,219,0.14)] bg-[#F5FAFF]"
              >
                {!imgError ? (
                  <img
                    src={ASSETS.profilePhoto}
                    alt="Sunil Verma — Media Professional, Social Media Content Creator and Aspiring Television News Anchor"
                    onError={() => setImgError(true)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                    width={276}
                    height={276}
                    fetchPriority="high"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center bg-[#E3F2FD] text-[#3185DB] font-bold text-6xl tracking-tight"
                    aria-label="Sunil Verma initials placeholder"
                  >
                    SV
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
