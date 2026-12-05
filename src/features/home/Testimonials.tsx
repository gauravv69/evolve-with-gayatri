import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';

interface TestimonialItem {
  quote: string;
  name: string;
  context: string;
  rating?: number;
}

export function Testimonials() {
  const { t } = useTranslation();
  const rawItems = t('testimonials.items', { returnObjects: true });
  const items: TestimonialItem[] = Array.isArray(rawItems) ? rawItems : [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const length = items.length;

  const nextSlide = useCallback(() => {
    if (length === 0) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % length);
  }, [length]);

  const prevSlide = useCallback(() => {
    if (length === 0) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + length) % length);
  }, [length]);

  const goToSlide = (idx: number) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  // Auto-advance slides every 5 seconds if not paused
  useEffect(() => {
    if (isPaused || length <= 1) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, length, nextSlide]);

  if (length === 0) return null;

  const activeItem = items[currentIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.35, ease: 'easeOut' },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -120 : 120,
      opacity: 0,
      scale: 0.98,
      transition: { duration: 0.25, ease: 'easeIn' },
    }),
  };

  return (
    <section className="section overflow-hidden bg-rose-soft/20 py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          title={t('testimonials.title')}
          text={t('testimonials.text')}
        />

        <div
          className="relative mx-auto mt-12 max-w-4xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Main Card Carousel View */}
          <div className="relative min-h-[300px] sm:min-h-[260px] flex items-center justify-center">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full card relative overflow-hidden rounded-3xl border border-burgundy/10 bg-ivory p-8 shadow-sm sm:p-12"
              >
                {/* Decorative background quote icon */}
                <div className="pointer-events-none absolute right-6 top-6 text-burgundy/10">
                  <Quote size={88} strokeWidth={1.2} />
                </div>

                <div className="relative z-10 flex flex-col justify-between">
                  {/* Top rating stars & badge */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 stars">
                      {[...Array(activeItem.rating || 5)].map((_, i) => (
                        <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-burgundy/10 px-3 py-1 text-xs font-medium text-burgundy">
                      <ShieldCheck size={14} />
                      {t('testimonials.badge')}
                    </span>
                  </div>

                  {/* Review Text */}
                  <blockquote className="mt-6 font-display text-xl sm:text-2xl leading-relaxed text-ink">
                    “{activeItem.quote}”
                  </blockquote>

                  {/* Author / Client Details */}
                  <div className="mt-8 flex items-center gap-4 border-t border-burgundy/10 pt-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-burgundy text-lg font-bold text-ivory">
                      {activeItem.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-medium text-ink sm:text-lg">{activeItem.name}</h4>
                      <p className="text-sm text-muted">{activeItem.context}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="mt-8 flex items-center justify-between px-2">
            {/* Prev button */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous review slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-burgundy/20 bg-ivory text-burgundy shadow-sm transition-all hover:bg-burgundy hover:text-ivory focus:outline-none focus:ring-2 focus:ring-burgundy/30"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Dots navigation */}
            <div className="flex items-center gap-2">
              {items.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? 'w-8 bg-burgundy'
                      : 'w-2.5 bg-burgundy/20 hover:bg-burgundy/40'
                  }`}
                />
              ))}
            </div>

            {/* Next button */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next review slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-burgundy/20 bg-ivory text-burgundy shadow-sm transition-all hover:bg-burgundy hover:text-ivory focus:outline-none focus:ring-2 focus:ring-burgundy/30"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}