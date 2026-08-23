import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageLightboxProps {
  images: string[];
  index: number;
  title: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function ImageLightbox({ images, index, title, onClose, onChangeIndex }: ImageLightboxProps) {
  const goPrev = useCallback(() => {
    onChangeIndex((index - 1 + images.length) % images.length);
  }, [index, images.length, onChangeIndex]);

  const goNext = useCallback(() => {
    onChangeIndex((index + 1) % images.length);
  }, [index, images.length, onChangeIndex]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, goPrev, goNext]);

  if (!images || images.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        id="image-lightbox-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10"
      >
        {/* Title / counter */}
        <div className="absolute top-5 left-5 px-3 py-1.5 rounded-lg bg-brand-card border border-brand-border text-xs font-mono text-zinc-300 max-w-[70%] truncate">
          {title} <span className="text-zinc-500">— {index + 1}/{images.length}</span>
        </div>

        {/* Close */}
        <button
          id="lightbox-close-btn"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="absolute top-5 right-5 w-10 h-10 rounded-lg bg-brand-card border border-brand-border flex items-center justify-center text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors cursor-pointer"
          aria-label="Close gallery"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Prev */}
        {images.length > 1 && (
          <button
            id="lightbox-prev-btn"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-brand-card/90 border border-brand-border flex items-center justify-center text-zinc-300 hover:text-white hover:border-brand-accent/40 transition-colors cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Image */}
        <motion.img
          key={images[index]}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          src={encodeURI(images[index])}
          alt={`${title} screenshot ${index + 1}`}
          onClick={(e) => e.stopPropagation()}
          className="max-w-full max-h-[85vh] rounded-xl border border-brand-border shadow-2xl object-contain"
        />

        {/* Next */}
        {images.length > 1 && (
          <button
            id="lightbox-next-btn"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-brand-card/90 border border-brand-border flex items-center justify-center text-zinc-300 hover:text-white hover:border-brand-accent/40 transition-colors cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div
            id="lightbox-thumb-strip"
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 px-2 py-2 bg-brand-card/90 border border-brand-border rounded-xl max-w-[92vw] overflow-x-auto"
          >
            {images.map((img, i) => (
              <button
                key={img}
                id={`lightbox-thumb-${i}`}
                onClick={() => onChangeIndex(i)}
                className={`w-12 h-9 sm:w-14 sm:h-10 rounded-md overflow-hidden border shrink-0 transition-all cursor-pointer ${
                  i === index ? 'border-brand-accent opacity-100' : 'border-brand-border opacity-50 hover:opacity-80'
                }`}
              >
                <img src={encodeURI(img)} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
