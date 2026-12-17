import { useState, type SyntheticEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Play, Video } from 'lucide-react';
import { getYouTubeThumbnailUrls } from '../utils/portfolioLogic';

interface YouTubeThumbnailProps {
  videoId: string;
  title: string;
  category: string;
  onPlay: () => void;
}

export function YouTubeThumbnail({ videoId, title, category, onPlay }: YouTubeThumbnailProps) {
  const prefersReducedMotion = useReducedMotion();
  const urls = getYouTubeThumbnailUrls(videoId);
  const [stage, setStage] = useState<'primary' | 'fallback' | 'placeholder'>('primary');

  const currentSrc = stage === 'primary' ? urls.primary : urls.fallback;

  const handleLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    // YouTube returns a 120x90 grey default image when maxresdefault does not exist
    if (stage === 'primary' && e.currentTarget.naturalWidth <= 120) {
      setStage('fallback');
    }
  };

  const handleError = () => {
    if (stage === 'primary') {
      setStage('fallback');
    } else {
      setStage('placeholder');
    }
  };

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`Play ${title}`}
      className="group relative block w-full aspect-video lg:aspect-auto lg:h-full lg:min-h-[310px] overflow-hidden bg-[#E3F2FD] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3185DB]"
    >
      {stage !== 'placeholder' ? (
        <>
          <img
            src={currentSrc}
            alt={`${title} — YouTube video thumbnail`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onLoad={handleLoad}
            onError={handleError}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#21243D]/70 via-[#21243D]/20 to-transparent transition-opacity duration-300 group-hover:from-[#21243D]/60"
            aria-hidden="true"
          />
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#E3F2FD] px-6 text-center">
          <Video className="w-10 h-10 text-[#3185DB] mb-3" aria-hidden="true" />
          <p className="text-sm font-semibold text-[#3185DB]">{category}</p>
          <p className="mt-1 text-lg font-bold text-[#21243D]">{title}</p>
        </div>
      )}

      {/* Centered magnetic-style animated Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          whileHover={prefersReducedMotion ? undefined : { scale: 1.09 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
          transition={{ duration: 0.18 }}
          className="relative flex items-center justify-center w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#3185DB] text-white shadow-[0_12px_30px_rgba(49,133,219,0.45)] ring-4 ring-white/90 group-hover:bg-[#256EB8] transition-colors"
        >
          <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-white ml-0.5" aria-hidden="true" />
        </motion.span>
      </div>

      {/* Subtle bottom caption */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs sm:text-sm font-medium text-white/95">
        <span className="truncate">{category}</span>
        <span className="shrink-0 ml-3">YouTube · Click to Play</span>
      </div>
    </button>
  );
}
