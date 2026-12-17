import { motion } from 'motion/react';
import { SectionHeading } from './SectionHeading';

const FACTUAL_HIGHLIGHTS = [
  { label: 'Current Role', value: 'Social Media Trainee, India News (iTV Network)' },
  { label: 'Education', value: 'BJMC, Shri Venkateshwara University (2023 – 2026)' },
  { label: 'Location', value: 'Delhi, India · Originally from Haryana' },
  { label: 'Ambition', value: 'Television News Anchor & Broadcast Storyteller' },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F5FAFF] py-20 sm:py-24 border-y border-[#DBEAFE]/80"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Summary Column */}
          <div className="lg:col-span-5">
            <SectionHeading
              id="about-heading"
              title="About Me"
              subtitle="A Passion for News, Media and Digital Storytelling"
            />

            <motion.dl
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 divide-y divide-[#DBEAFE] border-t border-b border-[#DBEAFE]"
            >
              {FACTUAL_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="py-3.5">
                  <dt className="text-xs font-semibold tracking-wider text-[#64748B] uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-[15px] font-medium text-[#21243D]">{item.value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right Editorial Biography Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white rounded-xl border border-[#DBEAFE] p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(49,133,219,0.05)]"
          >
            <div className="space-y-4 text-[15.5px] sm:text-base leading-[1.75] text-[#21243D]/90 max-w-[65ch]">
              <p className="text-lg font-semibold text-[#21243D]">Hello, I&apos;m Sunil Verma.</p>

              <p>
                I am a media professional from Haryana with a clear ambition to become a{' '}
                <span className="font-semibold text-[#3185DB]">television news anchor</span>. After
                completing my schooling, I moved to Delhi to pursue my journey in{' '}
                <span className="font-semibold text-[#3185DB]">
                  journalism and mass communication
                </span>{' '}
                at Shri Venkateshwara University, Gajraula.
              </p>

              <p>
                Over the past year, I have gained hands-on experience working with media channels,
                developing a practical understanding of the news industry,{' '}
                <span className="font-semibold text-[#3185DB]">digital storytelling</span> and
                audience engagement.
              </p>

              <p>
                For the past eight months, I have also been actively involved in social media
                content creation. I currently work with{' '}
                <span className="font-semibold text-[#3185DB]">India News</span>, contributing to
                social media management and creating engaging digital content for news audiences.
              </p>

              <p>
                My strengths include{' '}
                <span className="font-semibold text-[#3185DB]">camera operation</span>,{' '}
                <span className="font-semibold text-[#3185DB]">video editing</span>,{' '}
                <span className="font-semibold text-[#3185DB]">on-camera presentation</span>,{' '}
                <span className="font-semibold text-[#3185DB]">creative graphic design</span> and{' '}
                <span className="font-semibold text-[#3185DB]">
                  social media content strategy
                </span>
                . I enjoy transforming information into visually compelling stories that inform,
                engage and connect with audiences.
              </p>

              <p>
                Driven by curiosity, creativity and a passion for journalism, I am continuously
                developing my skills and working towards my goal of becoming a professional{' '}
                <span className="font-semibold text-[#3185DB]">television news anchor</span>.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
