import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Facebook, Instagram, Youtube } from 'lucide-react';
import { ASSETS, SOCIAL_SCOOP_PLATFORMS, type SocialScoopPlatform } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

interface SocialScoopSectionProps {
  compactHeader?: boolean;
}

function getPlatformIcon(name: SocialScoopPlatform['name']) {
  switch (name) {
    case 'YouTube':
      return Youtube;
    case 'Facebook':
      return Facebook;
    case 'Instagram':
      return Instagram;
  }
}

export function SocialScoopSection({ compactHeader = false }: SocialScoopSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="social-scoop"
      aria-labelledby="social-scoop-heading"
      className={compactHeader ? 'py-6' : 'bg-white py-20 sm:py-24'}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        {!compactHeader && (
          <SectionHeading
            id="social-scoop-heading"
            kicker="INDEPENDENT PROJECT"
            title="The Social Scoop"
            subtitle="Founder & Manager · Independent Digital Media Initiative"
          />
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className={`${compactHeader ? 'mt-2' : 'mt-10'} rounded-xl bg-[#F5FAFF] border border-[#DBEAFE] p-6 sm:p-8`}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Official Social Scoop Logo */}
            <div className="w-16 h-16 rounded-full overflow-hidden border border-[#DBEAFE] bg-white shrink-0 flex items-center justify-center">
              {!logoError ? (
                <img
                  src={ASSETS.socialScoopLogo}
                  alt="The Social Scoop logo"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-cover"
                  width={64}
                  height={64}
                />
              ) : (
                <span className="text-sm font-bold text-[#3185DB]">TSS</span>
              )}
            </div>

            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-[#3185DB]">
                The Social Scoop
                <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#64748B] font-medium">Role: Founder &amp; Manager</span>
              </p>
              <p className="mt-2 text-[15px] sm:text-base text-[#64748B] leading-relaxed">
                The Social Scoop is my independent digital media initiative, created to explore
                content creation, social media storytelling and digital publishing. Through this
                personal project, I continue to develop my creative skills and experiment with
                engaging content formats across multiple platforms.
              </p>
            </div>
          </div>

          {/* Three Platform Cards */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
            {SOCIAL_SCOOP_PLATFORMS.map((platform, idx) => {
              const Icon = getPlatformIcon(platform.name);
              return (
                <motion.a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReducedMotion ? 0 : idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  className="group flex flex-col justify-between bg-white rounded-xl border border-[#DBEAFE] p-5 transition-all duration-200 hover:border-[#3185DB]/60 hover:shadow-[0_10px_24px_rgba(49,133,219,0.09)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-lg bg-[#E3F2FD] text-[#3185DB] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#3185DB] group-hover:text-white">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#64748B] group-hover:text-[#3185DB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 text-base font-bold text-[#21243D] group-hover:text-[#3185DB] transition-colors">
                      {platform.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#3185DB]">{platform.handle}</p>
                    <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                      {platform.description}
                    </p>
                  </div>

                  <span className="mt-4 pt-3 border-t border-[#DBEAFE]/70 text-xs font-semibold text-[#21243D] group-hover:text-[#3185DB] transition-colors">
                    Visit {platform.name}
                  </span>
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
