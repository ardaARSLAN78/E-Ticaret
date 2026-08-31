'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '@/lib/store';

interface SecondaryHeroProps {
  hero: {
    topLabel: string;
    title: string;
    description: string;
    primaryBtnText: string;
    primaryBtnLink: string;
    secondaryBtnText: string;
    secondaryBtnLink: string;
    imageUrl: string;
    isActive: boolean;
  };
}

export default function SecondaryHero({ hero }: SecondaryHeroProps) {
  const { t, language } = useStore();
  if (!hero || !hero.isActive) return null;

  const displayTitle = language === 'TR' ? hero.title : t('secHero.title');
  const displayDesc = language === 'TR' ? hero.description : t('secHero.desc');
  const displayPrimaryBtn = language === 'TR' ? (hero.primaryBtnText || 'Alışverişe Başla') : t('secHero.btn1');
  const displaySecondaryBtn = language === 'TR' ? hero.secondaryBtnText : t('secHero.btn2');
  const displayBadge = language === 'TR' ? hero.topLabel : t('secHero.badge');

  return (
    <section className="py-12 sm:py-16 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-14 shadow-xl shadow-stone-200/60 border border-stone-200/80 flex flex-col lg:flex-row items-center justify-between gap-10">
          
          {/* Left Text Column */}
          <div className="flex-1 space-y-5 text-center lg:text-left">
            {displayBadge && (
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold tracking-wide border border-emerald-200/60">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>{displayBadge}</span>
              </div>
            )}

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 tracking-tight leading-snug">
              {displayTitle}
            </h2>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              {displayDesc}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <Link
                href={hero.primaryBtnLink || '/urunler'}
                className="inline-flex items-center gap-2 bg-[#143229] hover:bg-[#1b4337] text-white font-bold px-6 py-3 rounded-xl shadow-md transition-all hover:scale-105 active:scale-95 text-sm"
              >
                <span>{displayPrimaryBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {displaySecondaryBtn && (
                <Link
                  href={hero.secondaryBtnLink || '/sayfa/hakkimizda'}
                  className="inline-flex items-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold px-5 py-3 rounded-xl transition text-sm"
                >
                  <span>{displaySecondaryBtn}</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right Image Column */}
          <div className="flex-1 w-full max-w-md lg:max-w-lg">
            <div className="relative group overflow-hidden rounded-2xl shadow-lg border border-stone-100 aspect-[16/10]">
              <img
                src={hero.imageUrl || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800'}
                alt={displayTitle}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
