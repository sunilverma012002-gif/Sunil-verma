import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, X } from 'lucide-react';
import type { VideoShowcaseProject } from '../data/portfolioData';
import { getYouTubeThumbnailUrls } from '../utils/portfolioLogic';

interface VideoModalProps {
  video: VideoShowcaseProject | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!video) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [video, onClose]);

  const embedUrl = video ? getYouTubeThumbnailUrls(video.videoId).embed : '';

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          key="video-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#21243D]/75 backdrop-blur-xs p-4 sm:p-6"
        >
          <motion.div
            key="video-modal-content"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-white rounded-xl border border-[#DBEAFE] overflow-hidden shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#DBEAFE] bg-[#F5FAFF]">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#3185DB]">{video.category}</p>
                <h3
                  id="video-modal-title"
                  className="text-base sm:text-lg font-bold text-[#21243D] truncate"
                >
                  {video.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#DBEAFE] bg-white text-xs font-semibold text-[#21243D] hover:border-[#3185DB] hover:text-[#3185DB] transition-colors whitespace-nowrap"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close video player"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DBEAFE] bg-white text-[#21243D] hover:bg-[#E3F2FD] hover:text-[#3185DB] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 16:9 Lazy-Loaded YouTube Player (No Autoplay with Sound) */}
            <div className="relative w-full aspect-video bg-[#0F172A]">
              <iframe
                src={embedUrl}
                title={video.title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3.5 bg-white border-t border-[#DBEAFE] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#64748B]">
              <p>Click play inside the video player or use fullscreen controls. Press Esc to close.</p>
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden inline-flex items-center gap-1 font-semibold text-[#3185DB] hover:underline"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
