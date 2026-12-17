import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Play, Youtube } from 'lucide-react';
import type { VideoShowcaseProject } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';
import { YouTubeThumbnail } from './YouTubeThumbnail';

interface VideoShowcaseSectionProps {
  project: VideoShowcaseProject;
  onOpenVideo: (project: VideoShowcaseProject) => void;
  tintedBackground?: boolean;
  compactHeader?: boolean;
}

export function VideoShowcaseSection({
  project,
  onOpenVideo,
  tintedBackground = false,
  compactHeader = false,
}: VideoShowcaseSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id={project.sectionId}
      aria-labelledby={`${project.sectionId}-heading`}
      className={
        compactHeader
          ? 'py-6'
          : `${tintedBackground ? 'bg-[#F5FAFF] border-y border-[#DBEAFE]/80' : 'bg-white'} py-16 sm:py-20`
      }
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        {!compactHeader && (
          <SectionHeading
            id={`${project.sectionId}-heading`}
            title={project.sectionTitle}
            subtitle={project.sectionSubtitle}
          />
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className={compactHeader ? 'mt-2' : 'mt-10'}
        >
          <TiltCard>
            <article className="bg-white rounded-xl border border-[#DBEAFE] overflow-hidden shadow-[0_6px_26px_rgba(49,133,219,0.07)] transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(49,133,219,0.12)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* 16:9 Featured YouTube Thumbnail */}
                <div className="lg:col-span-7">
                  <YouTubeThumbnail
                    videoId={project.videoId}
                    title={project.title}
                    category={project.category}
                    onPlay={() => onOpenVideo(project)}
                  />
                </div>

                {/* Details & Watch Action */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#3185DB]">
                      <Youtube className="w-4 h-4" aria-hidden="true" />
                      <span>{project.category}</span>
                      <span className="text-[#CBD5E1]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#64748B]">YouTube</span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold text-[#21243D] tracking-tight leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-[15px] text-[#64748B] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#DBEAFE] flex flex-wrap items-center gap-3">
                    <motion.button
                      type="button"
                      onClick={() => onOpenVideo(project)}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#3185DB] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(49,133,219,0.22)] hover:bg-[#256EB8] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-4 h-4 fill-white" aria-hidden="true" />
                      <span>{project.ctaLabel}</span>
                    </motion.button>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#DBEAFE] text-sm font-medium text-[#21243D] hover:border-[#3185DB] hover:text-[#3185DB] hover:bg-[#F5FAFF] transition-colors whitespace-nowrap"
                    >
                      <span>YouTube Link</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
