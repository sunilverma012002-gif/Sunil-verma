import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="bg-[#F5FAFF] py-20 sm:py-24 border-y border-[#DBEAFE]/80"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading id="education-heading" title="Education" />

        <div className="mt-12 relative">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
            className="hidden sm:block absolute left-5 top-4 bottom-4 w-[2px] bg-[#DBEAFE]"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {EDUCATION_ITEMS.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative sm:pl-16"
              >
                <div
                  className="hidden sm:flex absolute left-0 top-6 w-10 h-10 rounded-full bg-white border-2 border-[#DBEAFE] text-[#3185DB] items-center justify-center"
                  aria-hidden="true"
                >
                  <GraduationCap className="w-5 h-5" />
                </div>

                <div className="bg-white rounded-xl border border-[#DBEAFE] p-6 sm:p-7 shadow-[0_2px_12px_rgba(49,133,219,0.04)] hover:border-[#3185DB]/50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                    <h3 className="text-xl font-bold text-[#21243D] tracking-tight">
                      {edu.institution}
                    </h3>
                    <span className="text-sm font-semibold text-[#3185DB] tabular-nums whitespace-nowrap shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-2 text-base font-medium text-[#21243D]/90">{edu.degree}</p>
                  <p className="mt-1 text-sm text-[#64748B]">{edu.location}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
