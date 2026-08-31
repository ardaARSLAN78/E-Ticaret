'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Mail, Globe, Shield, Sparkles, ChevronDown, Check } from 'lucide-react';
import { useStore, CurrencyCode, LanguageCode } from '@/lib/store';

interface TopBarProps {
  settings: {
    phone: string;
    email: string;
    headerAnnouncement: string;
  };
}

const announcements: Record<LanguageCode, string[]> = {
  TR: [
    '✨ Yeni Sezon Koleksiyonu Yayında — 750 TL Üzeri Ücretsiz Kargo 📦',
    '💳 Tüm Kredi Kartlarına Peşin Fiyatına 6 Taksit Avantajı',
    '⚡ Hafta İçi 15:00\'e Kadar Verilen Siparişler Aynı Gün Kargoda',
  ],
  EN: [
    '✨ New Season Collection is Live — Free Shipping Over $50 📦',
    '💳 6-Month Installments with Zero Interest on All Cards',
    '⚡ Orders placed before 15:00 are shipped the same day',
  ],
  DE: [
    '✨ Neue Saison-Kollektion ist da — Kostenloser Versand ab 45 € 📦',
    '💳 6 Raten ohne Zinsen auf alle Kreditkarten',
    '⚡ Bestellungen bis 15:00 Uhr werden am selben Tag versandt',
  ],
  AR: [
    '✨ تشكيلة الموسم الجديد متوفرة الآن — شحن مجاني للطلبات فوق 200 ريال 📦',
    '💳 تقسيط على 6 أشهر بدون فوائد على جميع البطاقات',
    '⚡ يتم شحن الطلبات المقدمة قبل الساعة 15:00 في نفس اليوم',
  ],
};

export default function TopBar({ settings }: TopBarProps) {
  const { currency, language, setCurrency, setLanguage, t } = useStore();
  const [currentAnnounce, setCurrentAnnounce] = useState(0);
  const [langOpen, setLangOpen] = useState(false);

  // Rotating announcement ticker
  useEffect(() => {
    const list = announcements[language] || announcements.TR;
    const interval = setInterval(() => {
      setCurrentAnnounce((prev) => (prev + 1) % list.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [language]);

  const activeAnnouncements = announcements[language] || announcements.TR;

  const currencyList: Array<{ l: LanguageCode; c: CurrencyCode; label: string }> = [
    { l: 'TR', c: 'TRY', label: 'Türkçe (₺ TL)' },
    { l: 'EN', c: 'USD', label: 'English ($ USD)' },
    { l: 'DE', c: 'EUR', label: 'Deutsch (€ EUR)' },
    { l: 'AR', c: 'SAR', label: 'العربية (﷼ SAR)' },
  ];

  return (
    <div className="bg-[#0f241d] text-emerald-100/90 text-[11px] font-medium border-b border-emerald-900/40 relative z-50 select-none whitespace-nowrap">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
        
        {/* Left: Contact Info */}
        <div className="hidden lg:flex items-center gap-4 text-emerald-200/80 shrink-0 whitespace-nowrap">
          <a
            href={`tel:${settings.phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-1.5 hover:text-white transition group whitespace-nowrap"
          >
            <Phone className="w-3 h-3 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span className="font-mono">{settings.phone}</span>
          </a>
          <span className="text-emerald-800">|</span>
          <a
            href={`mailto:${settings.email}`}
            className="flex items-center gap-1.5 hover:text-white transition group whitespace-nowrap"
          >
            <Mail className="w-3 h-3 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span>{settings.email}</span>
          </a>
        </div>

        {/* Center: Dynamic Multi-Language Announcement Ticker */}
        <div className="flex-1 flex items-center justify-center text-center min-w-0">
          <div className="inline-flex items-center gap-2 py-0.5 px-3 rounded-full bg-emerald-950/60 border border-emerald-800/40 text-emerald-200 font-semibold tracking-tight transition-all duration-300 max-w-full">
            <Sparkles className="w-3 h-3 text-amber-400 animate-pulse shrink-0" />
            <span className="truncate whitespace-nowrap text-[11px]">
              {language === 'TR' && settings.headerAnnouncement
                ? settings.headerAnnouncement
                : activeAnnouncements[currentAnnounce]}
            </span>
          </div>
        </div>

        {/* Right: Order Tracking, Live Currency Switcher & Admin Direct */}
        <div className="flex items-center gap-3.5 shrink-0 whitespace-nowrap">
          <Link
            href="/siparis-takip"
            className="hidden sm:inline-block text-emerald-200/80 hover:text-white transition hover:underline underline-offset-4 whitespace-nowrap"
          >
            {t('nav.tracking')}
          </Link>
          
          <span className="hidden sm:inline-block text-emerald-800">|</span>

          {/* Dynamic Language & Currency Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 text-emerald-200 hover:text-white bg-emerald-950/60 hover:bg-emerald-950/90 px-2.5 py-1 rounded-lg border border-emerald-700/50 transition whitespace-nowrap shadow-xs"
            >
              <Globe className="w-3 h-3 text-emerald-400" />
              <span className="font-bold">{language} ({currency})</span>
              <ChevronDown className="w-2.5 h-2.5 opacity-70" />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-1.5 w-40 bg-[#0f241d] border border-emerald-700/60 rounded-xl shadow-2xl p-1 z-50 text-[11px]">
                {currencyList.map((item) => (
                  <button
                    key={item.l}
                    onClick={() => {
                      setLanguage(item.l);
                      setCurrency(item.c);
                      setLangOpen(false);
                    }}
                    className={`w-full px-2.5 py-1.5 rounded-lg text-left flex items-center justify-between transition ${
                      currency === item.c
                        ? 'bg-emerald-800 text-white font-bold'
                        : 'text-emerald-100 hover:bg-emerald-900/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    {currency === item.c && <Check className="w-3 h-3 text-emerald-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <span className="text-emerald-800">|</span>

          {/* Admin Panel Direct Badge */}
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white px-2.5 py-1 rounded-lg font-bold transition shadow-sm text-[10px] tracking-wide whitespace-nowrap"
          >
            <Shield className="w-3 h-3" />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
