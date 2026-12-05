import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="About Phalak"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/45 p-4 backdrop-blur-[2px] sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="paper-sheet relative max-h-[90vh] w-full max-w-[820px] overflow-y-auto rounded-[6px] border border-[#DDD5C7] bg-[#FBF9F5] p-6 shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close About Me"
              className="absolute top-4 right-4 inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-[4px] text-[#6C655D] transition-colors hover:bg-[#EFE9DF] hover:text-[#1C1917] sm:top-5 sm:right-5"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-[248px_1fr] md:gap-10">
              {/* Cropped Upper-Body Portrait in Matted Archival Frame */}
              <figure className="mx-auto w-full max-w-[230px] sm:max-w-[248px] md:mx-0">
                <div className="relative rounded-[3px] border border-[#D8CEBE] bg-[#FBF9F5] p-2.5 shadow-[0_12px_28px_-14px_rgba(28,25,23,0.18)]">
                  {/* Subtle Masking Tape Detail */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 left-1/2 z-10 h-3.5 w-10 -translate-x-1/2 -rotate-1 bg-[#E5D8BF]/90 shadow-[0_1px_2px_rgba(28,25,23,0.08)]"
                  />
                  {/* Upper-Body Crop Window (x: 27%..86%, y: 28%..72.25% of 1200x1600 photo) */}
                  <div className="relative aspect-square w-full overflow-hidden rounded-[2px] border border-[#E6DDD0] bg-[#EFE9DF]">
                    <img
                      src="./assets/aistudio/WhatsApp_Image_2026-11-17_at_22.33.55_3368cf2b.jpeg"
                      alt="Portrait of Phalak smiling outdoors in a striped shirt"
                      className="pointer-events-none absolute -top-[63.3%] -left-[45.76%] h-[226%] w-[169.5%] max-w-none select-none contrast-[1.01] saturate-[0.96]"
                    />
                  </div>
                </div>
              </figure>

              {/* Editorial Bio */}
              <div className="text-left">
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#8C4A27] uppercase">
                  About Me
                </p>
                <h2 className="font-signature mt-1.5 text-3xl font-normal text-[#1C1917] sm:text-4xl">
                  Phalak
                </h2>

                <div
                  aria-hidden="true"
                  className="my-4 flex items-center gap-3 text-[9px] text-[#8C4A27]/65"
                >
                  <span className="h-px w-10 bg-[#D6CCB9]" />
                  <span>✦</span>
                  <span className="h-px w-5 bg-[#D6CCB9]" />
                </div>

                <div className="font-display space-y-3.5 text-[18.5px] leading-[1.66] font-normal text-[#2D2823] sm:text-[20px]">
                  <p>
                    Phalak loves to write and pen down her thoughts quite often. Over the past five
                    years—while also completing her MA in Arts—poems, shayari, and candid
                    reflections filled her notebooks and loose pages, many of which slipped away
                    simply because she couldn’t find them again.
                  </p>
                  <p>
                    This is her quiet digital shelf: a place to gather and preserve all of her
                    writings in one home, so nothing else is lost and you can read her words to get
                    to know her.
                  </p>
                </div>

                <p className="font-epigraph mt-4 text-[15px] italic text-[#8C4A27]">
                  ~ apoeticmess
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
