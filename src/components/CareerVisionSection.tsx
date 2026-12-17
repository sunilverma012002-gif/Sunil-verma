import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export function CareerVisionSection() {
  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="bg-[#E3F2FD] py-16 sm:py-20 border-b border-[#DBEAFE]"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white text-[#3185DB] shadow-[0_4px_14px_rgba(49,133,219,0.12)] mb-5"
          aria-hidden="true"
        >
          <Quote className="w-5 h-5" />
        </motion.div>

        <motion.h2
          id="vision-heading"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-semibold tracking-[0.16em] text-[#3185DB] uppercase"
        >
          My Vision
        </motion.h2>

        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-2xl sm:text-[28px] lg:text-[31px] font-bold leading-[1.35] tracking-tight text-[#21243D]"
        >
          &ldquo;My ambition is to become a television news anchor who informs, engages and
          connects with audiences through credible journalism and impactful storytelling.&rdquo;
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.48, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-[15.5px] sm:text-base text-[#21243D]/80 leading-relaxed max-w-2xl mx-auto"
        >
          I am committed to continuously improving my anchoring, communication, camera presence and
          digital media skills while building a meaningful career in journalism and broadcast
          media.
        </motion.p>
      </div>
    </section>
  );
}
