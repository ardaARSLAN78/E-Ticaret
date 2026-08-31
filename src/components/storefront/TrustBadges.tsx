'use client';

import React from 'react';
import { Truck, RefreshCw, ShieldCheck, Headphones, Sparkles, LucideIcon } from 'lucide-react';
import { useStore } from '@/lib/store';

interface Badge {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  isActive: boolean;
}

interface TrustBadgesProps {
  badges: Badge[];
}

const iconMap: Record<string, LucideIcon> = {
  Truck,
  RefreshCw,
  ShieldCheck,
  Headphones,
  Sparkles,
};

export default function TrustBadges({ badges }: TrustBadgesProps) {
  const { t, language } = useStore();
  const activeBadges = badges.filter((b) => b.isActive);
  if (activeBadges.length === 0) return null;

  // Translation mapping for standard badges
  const getTranslatedBadge = (badge: Badge, index: number) => {
    if (language === 'TR') {
      return { title: badge.title, subtitle: badge.subtitle };
    }

    if (index === 0) {
      return { title: t('badge.shipping.title'), subtitle: t('badge.shipping.sub') };
    }
    if (index === 1) {
      return { title: t('badge.payment.title'), subtitle: t('badge.payment.sub') };
    }
    if (index === 2) {
      return { title: t('badge.fabric.title'), subtitle: t('badge.fabric.sub') };
    }
    return { title: t('badge.satisfaction.title'), subtitle: t('badge.satisfaction.sub') };
  };

  return (
    <section className="py-6 sm:py-8 bg-white border-y border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {activeBadges.map((badge, idx) => {
            const IconComponent = iconMap[badge.icon] || Truck;
            const item = getTranslatedBadge(badge, idx);

            return (
              <div
                key={badge.id}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-stone-50/80 border border-stone-200/60 hover:bg-emerald-50/50 hover:border-emerald-200 transition-all duration-200 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-emerald-800 shadow-sm border border-stone-200/80 group-hover:bg-[#143229] group-hover:text-emerald-300 transition-colors shrink-0">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="flex flex-col min-w-0">
                  <h4 className="text-sm font-bold text-stone-900 group-hover:text-[#143229] transition-colors truncate">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone-500 truncate">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
