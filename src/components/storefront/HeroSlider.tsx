'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/lib/store';

interface Slide {
  id: string;
  title: string;
  subtitle?: string | null;
  btnText?: string | null;
  btnLink: string;
  imageUrl: string;
}

interface HeroSliderProps {
  slides: Slide[];
}

export default function HeroSlider({ slides }: HeroSliderProps) {
  const { t, language } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [slides.length]);

  if (!slides || slides.length === 0) return null;

  const currentSlide = slides[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  // Translated Title & Subtitle fallback based on active language
  const displayTitle = language === 'TR' ? currentSlide.title : t('hero.title1');
  const displaySubtitle = language === 'TR' ? currentSlide.subtitle : t('hero.subtitle1');
  const displayBtn = language === 'TR' ? (currentSlide.btnText || 'Ürünleri İncele') : t('hero.btn1');

  return (
    <div className="relative w-full h-[460px] sm:h-[540px] md:h-[620px] lg:h-[680px] overflow-hidden bg-stone-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex + language}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div
            className="w-full h-full bg-cover bg-center transition-transform duration-1000"
            style={{ backgroundImage: `url(${currentSlide.imageUrl})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-950/50 to-stone-950/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
          </div>

          {/* Slide Content Box */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
              <div className="max-w-2xl text-left space-y-4 sm:space-y-6">
                
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs sm:text-sm font-semibold backdrop-blur-md"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>{t('hero.badge')}</span>
                </motion.div>

                {/* Main Slide Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]"
                >
                  {displayTitle}
                </motion.h1>

                {/* Subtitle */}
                {displaySubtitle && (
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-stone-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-xl"
                  >
                    {displaySubtitle}
                  </motion.p>
                )}

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="flex flex-wrap items-center gap-3 pt-2"
                >
                  <Link
                    href={currentSlide.btnLink || '/urunler'}
                    className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-3.5 rounded-2xl shadow-xl shadow-emerald-950/40 hover:shadow-2xl transition-all duration-200 group text-sm sm:text-base hover:scale-105 active:scale-95"
                  >
                    <span>{displayBtn}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    href="/sayfa/hakkimizda"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-2xl backdrop-blur-md border border-white/20 transition text-sm sm:text-base"
                  >
                    {t('hero.btn2')}
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-stone-900/60 hover:bg-stone-900/90 text-white border border-white/15 flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 active:scale-95 shadow-lg z-10"
            aria-label="Önceki Slayt"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-stone-900/60 hover:bg-stone-900/90 text-white border border-white/15 flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 active:scale-95 shadow-lg z-10"
            aria-label="Sonraki Slayt"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Indicators / Dots */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-10">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === idx ? 'w-9 bg-emerald-400' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Slayt ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
