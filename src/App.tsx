import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ANCHORING_SHOWCASE,
  INDIA_NEWS_PROJECTS,
  VIDEO_EDITING_SHOWCASE,
  type ProjectCategory,
  type VideoShowcaseProject,
} from './data/portfolioData';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectFilterBar } from './components/ProjectFilterBar';
import { IndiaNewsSection } from './components/IndiaNewsSection';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { EducationSection } from './components/EducationSection';
import { CareerVisionSection } from './components/CareerVisionSection';
import { SocialScoopSection } from './components/SocialScoopSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';

const SECTION_NAV_MAP: ReadonlyArray<{ elementId: string; navId: string }> = [
  { elementId: 'home', navId: 'home' },
  { elementId: 'about', navId: 'about' },
  { elementId: 'experience', navId: 'experience' },
  { elementId: 'skills', navId: 'skills' },
  { elementId: 'works', navId: 'works' },
  { elementId: 'india-news', navId: 'works' },
  { elementId: 'anchoring', navId: 'works' },
  { elementId: 'video-editing', navId: 'works' },
  { elementId: 'education', navId: 'works' },
  { elementId: 'vision', navId: 'works' },
  { elementId: 'social-scoop', navId: 'works' },
  { elementId: 'contact', navId: 'contact' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');
  const [activeVideo, setActiveVideo] = useState<VideoShowcaseProject | null>(null);

  const filterCounts = useMemo<Record<ProjectCategory, number>>(
    () => ({
      'All Work': INDIA_NEWS_PROJECTS.length + 3,
      'India News': INDIA_NEWS_PROJECTS.length,
      'Social Media': INDIA_NEWS_PROJECTS.filter((p) =>
        p.filterCategories.includes('Social Media')
      ).length,
      Anchoring: 1,
      'Video Editing': 1,
      'Personal Projects': 1,
    }),
    []
  );

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + 140;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      let current = 'home';
      for (const { elementId, navId } of SECTION_NAV_MAP) {
        const el = document.getElementById(elementId);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (scrollMarker >= top) {
          current = navId;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [activeCategory]);

  const scrollToElement = useCallback((elementId: string) => {
    const target = document.getElementById(elementId);
    if (!target) return;
    const navOffset = 72;
    const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, []);

  const handleViewMyWork = useCallback(() => {
    if (activeCategory !== 'All Work' && activeCategory !== 'India News') {
      setActiveCategory('All Work');
      window.setTimeout(() => scrollToElement('india-news'), 60);
    } else {
      scrollToElement('india-news');
    }
  }, [activeCategory, scrollToElement]);

  const isFiltered = activeCategory !== 'All Work';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#21243D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#3185DB] focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        <IntroLoader />

        {/* 1. Navigation */}
        <Navbar activeSection={activeSection} onNavigate={scrollToElement} />

        <main id="main-content">
          {/* 2. Hero */}
          <Hero onViewWork={handleViewMyWork} />

          {/* 3. About Me */}
          <AboutSection />

          {/* 4. Professional Experience — India News first */}
          <ExperienceSection />

          {/* 5. Professional Skills */}
          <SkillsSection />

          {/* Interactive Portfolio Filter Bar */}
          <ProjectFilterBar
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            counts={filterCounts}
          />

          <AnimatePresence mode="wait">
            {!isFiltered ? (
              <motion.div
                key="all-work-flow"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* 6. Featured India News Work */}
                <IndiaNewsSection />

                {/* 7. Anchoring & Camera Presence */}
                <VideoShowcaseSection
                  project={ANCHORING_SHOWCASE}
                  onOpenVideo={setActiveVideo}
                  tintedBackground
                />

                {/* 8. Video Editing Portfolio */}
                <VideoShowcaseSection
                  project={VIDEO_EDITING_SHOWCASE}
                  onOpenVideo={setActiveVideo}
                />

                {/* 9. Education */}
                <EducationSection />

                {/* 10. Career Vision */}
                <CareerVisionSection />

                {/* 11. The Social Scoop — Last project */}
                <SocialScoopSection />
              </motion.div>
            ) : (
              <motion.div
                key={`filtered-${activeCategory}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="bg-white py-10 sm:py-12" data-testid="filtered-works-view">
                  {(activeCategory === 'India News' || activeCategory === 'Social Media') && (
                    <IndiaNewsSection compactHeader />
                  )}

                  {activeCategory === 'Anchoring' && (
                    <VideoShowcaseSection
                      project={ANCHORING_SHOWCASE}
                      onOpenVideo={setActiveVideo}
                      compactHeader
                    />
                  )}

                  {activeCategory === 'Video Editing' && (
                    <VideoShowcaseSection
                      project={VIDEO_EDITING_SHOWCASE}
                      onOpenVideo={setActiveVideo}
                      compactHeader
                    />
                  )}

                  {activeCategory === 'Personal Projects' && <SocialScoopSection compactHeader />}
                </div>

                {/* Keep Education & Career Vision accessible below filtered portfolio view */}
                <EducationSection />
                <CareerVisionSection />
              </motion.div>
            )}
          </AnimatePresence>

          {/* 12. Contact */}
          <ContactSection />
        </main>

        {/* 13. Footer */}
        <Footer />

        {/* Accessible YouTube Video Modal */}
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      </div>
    </MotionConfig>
  );
}
