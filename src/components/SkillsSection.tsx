import { motion, useReducedMotion } from 'motion/react';
import {
  Camera,
  Compass,
  Image,
  Languages,
  Layers,
  LayoutGrid,
  Mic,
  Palette,
  Scissors,
  Search,
  Share2,
  type LucideIcon,
} from 'lucide-react';
import { SKILL_ITEMS, type SkillItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillItem['iconName'], LucideIcon> = {
  Mic,
  Camera,
  Scissors,
  Share2,
  LayoutGrid,
  Palette,
  Compass,
  Search,
  Languages,
  Image,
  Layers,
};

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[#F5FAFF] py-20 sm:py-24 border-y border-[#DBEAFE]/80"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          id="skills-heading"
          title="My Professional Skills"
          subtitle="Combining journalism, creativity and digital media expertise."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_ITEMS.map((skill, index) => {
            const Icon = ICON_MAP[skill.iconName];
            return (
              <motion.article
                key={skill.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.35),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group bg-white rounded-xl border border-[#DBEAFE] p-6 transition-all duration-200 hover:border-[#3185DB]/60 hover:shadow-[0_10px_26px_rgba(49,133,219,0.09)] hover:bg-[#FFFFFF]"
              >
                <div className="w-11 h-11 rounded-lg bg-[#E3F2FD] text-[#3185DB] flex items-center justify-center transition-all duration-200 group-hover:bg-[#3185DB] group-hover:text-white group-hover:-translate-y-0.5">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>

                <h3 className="mt-4 text-[17px] font-bold text-[#21243D] leading-snug group-hover:text-[#3185DB] transition-colors">
                  {skill.name}
                </h3>

                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{skill.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
