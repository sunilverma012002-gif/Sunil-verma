import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Clapperboard, Facebook, Film, Image as ImageIcon, Newspaper, PlayCircle } from 'lucide-react';
import { CONTACT_INFO, INDIA_NEWS_PROJECTS, type IndiaNewsProject } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

interface IndiaNewsSectionProps {
  projects?: IndiaNewsProject[];
  compactHeader?: boolean;
}

function getPreviewIcon(mediaType: IndiaNewsProject['mediaType']) {
  switch (mediaType) {
    case 'graphic':
      return ImageIcon;
    case 'reel':
      return Film;
    case 'video':
      return PlayCircle;
    default:
      return Clapperboard;
  }
}

export function IndiaNewsSection({
  projects = INDIA_NEWS_PROJECTS,
  compactHeader = false,
}: IndiaNewsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="india-news"
      aria-labelledby="india-news-heading"
      className={compactHeader ? 'py-6' : 'bg-white py-16 sm:py-20'}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        {!compactHeader && (
          <SectionHeading
            id="india-news-heading"
            kicker="FEATURED PROFESSIONAL WORK"
            title="My Work at India News"
            subtitle="A selection of my professional contributions to India News, including social media content, creative news graphics, digital storytelling and short-form video content."
          />
        )}

        {/* Premium Featured Brand Panel for India News */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className={`${compactHeader ? 'mt-2' : 'mt-10'} rounded-xl bg-[#E3F2FD] border border-[#DBEAFE] p-6 sm:p-8`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#3185DB] text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_rgba(49,133,219,0.25)]">
                <Newspaper className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#3185DB] uppercase">
                  iTV Network · Primary Media Association
                </p>
                <h3 className="mt-1 text-2xl font-bold text-[#21243D] tracking-tight">
                  India News
                </h3>
                <p className="mt-1 text-sm sm:text-[15px] text-[#21243D]/85">
                  Social Media Trainee · Social media management, creative news graphics, reels &amp;
                  digital news storytelling
                </p>
              </div>
            </div>

            <motion.a
              href={CONTACT_INFO.indiaNewsFacebook}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.16 }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#3185DB] text-white text-sm font-semibold shadow-[0_6px_16px_rgba(49,133,219,0.24)] hover:bg-[#256EB8] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
            >
              <Facebook className="w-4 h-4" aria-hidden="true" />
              <span>Visit Official Facebook Page</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <div
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-testid="india-news-projects-grid"
        >
          {projects.map((project, index) => {
            const MediaIcon = getPreviewIcon(project.mediaType);
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard className="h-full">
                  <article className="group h-full flex flex-col bg-white rounded-xl border border-[#DBEAFE] overflow-hidden shadow-[0_2px_12px_rgba(49,133,219,0.04)] transition-all duration-200 hover:border-[#3185DB]/60 hover:shadow-[0_14px_32px_rgba(49,133,219,0.11)]">
                    {/* Clean Branded Media Preview Surface (Graceful Facebook Placeholder) */}
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on Facebook`}
                      className="relative block aspect-[16/10] bg-[#F5FAFF] overflow-hidden border-b border-[#DBEAFE]"
                    >
                      <div className="w-full h-full p-5 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-105 bg-[radial-gradient(circle_at_top_right,#E3F2FD_0%,#F5FAFF_68%,#FFFFFF_100%)]">
                        <div className="flex items-center justify-between text-xs font-semibold text-[#3185DB]">
                          <span>India News · {project.number}</span>
                          <Facebook className="w-4 h-4 text-[#3185DB]" aria-hidden="true" />
                        </div>

                        <div className="my-auto flex flex-col items-center justify-center py-2 text-center">
                          <div className="w-12 h-12 rounded-xl bg-white border border-[#DBEAFE] text-[#3185DB] flex items-center justify-center shadow-[0_4px_12px_rgba(49,133,219,0.08)] group-hover:bg-[#3185DB] group-hover:text-white transition-colors duration-200">
                            <MediaIcon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <p className="mt-3 text-sm font-bold text-[#21243D]">
                            {project.shortTitle}
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B]">{project.formatLabel}</p>
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-medium text-[#64748B]">
                          <span>iTV Network</span>
                          <span>facebook.com</span>
                        </div>
                      </div>
                    </a>

                    {/* Card Details */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold text-[#3185DB]">
                          {project.category}
                          <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#64748B] font-medium">Facebook</span>
                        </p>

                        <h4 className="mt-2 text-[17px] font-bold text-[#21243D] leading-snug group-hover:text-[#3185DB] transition-colors">
                          {project.title}
                        </h4>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#DBEAFE]/80">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#21243D] hover:text-[#3185DB] transition-colors"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Facebook className="w-4 h-4 text-[#3185DB]" aria-hidden="true" />
                            <span>View on Facebook</span>
                          </span>
                          <ArrowUpRight
                            className="w-4 h-4 text-[#3185DB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
