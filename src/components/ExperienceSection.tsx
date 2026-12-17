import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Briefcase, CheckCircle2, Radio } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-white py-20 sm:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          title="Professional Experience"
          subtitle="Building experience in the fast-paced world of news and digital media."
        />

        <div className="mt-12 relative">
          {/* Animated vertical timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
            className="hidden sm:block absolute left-5 top-4 bottom-4 w-[2px] bg-[#DBEAFE]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="relative sm:pl-16"
              >
                {/* Timeline node */}
                <div
                  className={`hidden sm:flex absolute left-0 top-7 w-10 h-10 rounded-full items-center justify-center border-2 transition-colors ${
                    item.isPrimary
                      ? 'bg-[#3185DB] border-[#E3F2FD] text-white shadow-[0_4px_14px_rgba(49,133,219,0.28)]'
                      : 'bg-white border-[#DBEAFE] text-[#3185DB]'
                  }`}
                  aria-hidden="true"
                >
                  {item.isPrimary ? (
                    <Radio className="w-4 h-4" />
                  ) : (
                    <Briefcase className="w-4 h-4" />
                  )}
                </div>

                {/* Experience Card */}
                <div
                  className={`rounded-xl p-6 sm:p-8 transition-shadow duration-200 ${
                    item.isPrimary
                      ? 'bg-[#F5FAFF] border border-[#3185DB]/35 shadow-[0_8px_28px_rgba(49,133,219,0.09)]'
                      : 'bg-white border border-[#DBEAFE] shadow-[0_2px_12px_rgba(33,36,61,0.03)]'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3
                          className={`font-bold tracking-tight text-[#21243D] ${
                            item.isPrimary ? 'text-2xl sm:text-[26px]' : 'text-xl sm:text-2xl'
                          }`}
                        >
                          {item.organization}
                        </h3>

                        {item.isCurrent && (
                          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#3185DB]">
                            <span
                              className="inline-flex items-end gap-[2px] h-3"
                              aria-hidden="true"
                            >
                              {[0, 1, 2].map((bar) => (
                                <motion.span
                                  key={bar}
                                  animate={
                                    prefersReducedMotion
                                      ? undefined
                                      : { scaleY: [0.4, 1, 0.45] }
                                  }
                                  transition={{
                                    duration: 1.2,
                                    repeat: Infinity,
                                    delay: bar * 0.2,
                                    ease: 'easeInOut',
                                  }}
                                  style={{ originY: 1 }}
                                  className="w-[2.5px] h-full bg-[#3185DB] rounded-full"
                                />
                              ))}
                            </span>
                            <span>Currently Working</span>
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-[15px]">
                        <span className="font-semibold text-[#3185DB]">{item.role}</span>
                        <span className="text-[#CBD5E1]" aria-hidden="true">
                          |
                        </span>
                        <span className="text-[#64748B] tabular-nums">
                          {item.durationLabel}: <strong className="font-medium text-[#21243D]">{item.durationValue}</strong>
                        </span>
                      </div>
                    </div>

                    {item.externalLink && (
                      <motion.a
                        href={item.externalLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#3185DB] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(49,133,219,0.22)] hover:bg-[#256EB8] transition-colors whitespace-nowrap shrink-0 self-start"
                      >
                        <span>{item.externalLink.label}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </motion.a>
                    )}
                  </div>

                  {/* Responsibilities */}
                  <div className="mt-6 pt-5 border-t border-[#DBEAFE]">
                    <p className="text-xs font-semibold tracking-wider text-[#64748B] uppercase mb-3.5">
                      Key Responsibilities
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
                      {item.responsibilities.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[15px] text-[#21243D]/90 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#3185DB] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
