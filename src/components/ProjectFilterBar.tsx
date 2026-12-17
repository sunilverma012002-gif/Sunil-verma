import { motion } from 'motion/react';
import { FILTER_CATEGORIES, type ProjectCategory } from '../data/portfolioData';

interface ProjectFilterBarProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  counts: Record<ProjectCategory, number>;
}

export function ProjectFilterBar({
  activeCategory,
  onSelectCategory,
  counts,
}: ProjectFilterBarProps) {
  return (
    <div id="works" className="bg-white pt-16 sm:pt-20 pb-2 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#DBEAFE]">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#3185DB] uppercase">
              Portfolio Archive
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#21243D]">
              Selected Works &amp; Media Projects
            </h2>
          </div>

          {activeCategory !== 'All Work' && (
            <button
              type="button"
              onClick={() => onSelectCategory('All Work')}
              className="self-start sm:self-auto text-sm font-semibold text-[#3185DB] hover:underline cursor-pointer whitespace-nowrap"
            >
              Show All Work
            </button>
          )}
        </div>

        {/* Interactive Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter portfolio projects by category"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {FILTER_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#21243D] bg-[#F5FAFF] border border-[#DBEAFE] hover:border-[#3185DB]/60 hover:text-[#3185DB]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-project-filter-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#3185DB] shadow-[0_4px_14px_rgba(49,133,219,0.22)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{category}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      isActive ? 'text-white/85' : 'text-[#64748B]'
                    }`}
                  >
                    ({counts[category]})
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
