import { motion } from 'motion/react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  id?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  id,
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}>
      {kicker && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-semibold tracking-[0.14em] text-[#3185DB] mb-2"
        >
          {kicker}
        </motion.p>
      )}
      <motion.h2
        id={id}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="text-3xl sm:text-4xl font-bold tracking-tight text-[#21243D]"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: isCentered ? 0.5 : 0 }}
        className={`h-[3px] w-12 bg-[#3185DB] rounded-full mt-3.5 ${isCentered ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-base sm:text-[17px] text-[#64748B] leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
