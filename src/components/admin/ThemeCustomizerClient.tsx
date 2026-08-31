'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Palette, Save, Check, RefreshCw, Eye } from 'lucide-react';
import Link from 'next/link';

interface ThemeCustomizerClientProps {
  initialSetting: any;
}

const colorPresets = [
  { name: 'Kobi Orman Yeşili (Klasik)', primary: '#1e4b3e', accent: '#2a6955' },
  { name: 'Lüks Gece Laciverti', primary: '#0f172a', accent: '#1e293b' },
  { name: 'Sıcak Terakota & Kiremit', primary: '#881337', accent: '#9f1239' },
  { name: 'Modern Kömür & Antrasit', primary: '#18181b', accent: '#27272a' },
  { name: 'Kraliyet Moru & Mürdüm', primary: '#4c1d95', accent: '#5b21b6' },
  { name: 'Doğal Toprak & Haki', primary: '#365314', accent: '#3f6212' },
];

export default function ThemeCustomizerClient({ initialSetting }: ThemeCustomizerClientProps) {
  const { addToast } = useStore();
  const [primaryColor, setPrimaryColor] = useState(initialSetting.primaryColor || '#1e4b3e');
  const [accentColor, setAccentColor] = useState(initialSetting.accentColor || '#2a6955');
  const [siteName, setSiteName] = useState(initialSetting.siteName || 'Kobi CMS');
  const [siteSlogan, setSiteSlogan] = useState(initialSetting.siteSlogan || '');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'SAVE_THEME',
          primaryColor,
          accentColor,
          siteName,
          siteSlogan,
        }),
      });

      if (res.ok) {
        addToast('Tema renkleri ve marka ayarları kaydedildi! Yenilendiğinde vitrine yansır.', 'success');
      } else {
        addToast('Kaydedilemedi.', 'error');
      }
    } catch {
      addToast('Bir hata oluştu.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Tema & Renk Özelleştirici</h1>
            <p className="text-xs text-slate-400">
              Mağazanızın ana kurumsal renklerini ve marka kimliğini panelden dilediğiniz gibi değiştirin
            </p>
          </div>
        </div>

        <Link
          href="/"
          target="_blank"
          className="px-4 py-2 bg-[#121E2E] hover:bg-[#18283D] text-slate-200 border border-[#1E3048] rounded-xl text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Eye className="w-4 h-4 text-emerald-400" />
          <span>Vitrinde Gör</span>
        </Link>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6">
            <h3 className="text-sm font-bold text-white border-b border-[#1E3048] pb-3">
              Marka & Renk Paleti
            </h3>

            {/* Presets */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 block">Hazır Renk Paletleri</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {colorPresets.map((preset, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => {
                      setPrimaryColor(preset.primary);
                      setAccentColor(preset.accent);
                    }}
                    className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition ${
                      primaryColor === preset.primary
                        ? 'bg-[#0B131E] border-emerald-500 shadow-md'
                        : 'bg-[#0B131E] border-[#1E3048] hover:border-slate-600'
                    }`}
                  >
                    <div
                      className="w-7 h-7 rounded-xl shadow-inner shrink-0 border border-white/20"
                      style={{ backgroundColor: preset.primary }}
                    />
                    <span className="text-xs font-bold text-slate-200 truncate">{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Color Pickers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#1E3048]">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Ana Renk (Primary)</label>
                <div className="flex items-center gap-3 p-2 bg-[#0B131E] border border-[#1E3048] rounded-xl">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"
                  />
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="flex-1 bg-transparent text-xs text-white font-mono outline-none uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Vurgu Rengi (Accent)</label>
                <div className="flex items-center gap-3 p-2 bg-[#0B131E] border border-[#1E3048] rounded-xl">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"
                  />
                  <input
                    type="text"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="flex-1 bg-transparent text-xs text-white font-mono outline-none uppercase"
                  />
                </div>
              </div>
            </div>

            {/* Site Name & Slogan */}
            <div className="space-y-4 pt-4 border-t border-[#1E3048]">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Mağaza / Ajans Başlığı</label>
                <input
                  type="text"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-bold outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Slogan / Alt Başlık</label>
                <input
                  type="text"
                  value={siteSlogan}
                  onChange={(e) => setSiteSlogan(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                />
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-4 border-t border-[#1E3048]">
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Kaydediliyor...' : 'Temayı Kaydet'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Live Preview Box (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-[#1E3048] pb-3">
              Canlı Önizleme
            </h3>

            {/* Mock Header Card */}
            <div className="p-4 rounded-2xl bg-white text-stone-900 shadow-md space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                    style={{ backgroundColor: primaryColor }}
                  >
                    K
                  </div>
                  <span className="font-bold text-sm text-stone-900">{siteName}</span>
                </div>
                <span className="text-[11px] text-stone-400">Sepet (0)</span>
              </div>

              {/* Mock Hero Banner */}
              <div
                className="p-5 rounded-xl text-white space-y-2"
                style={{ backgroundColor: primaryColor }}
              >
                <h4 className="font-extrabold text-sm leading-tight">2026 Yeni Koleksiyon</h4>
                <p className="text-[11px] opacity-90">{siteSlogan || 'Kaliteli kumaş, net fiyat.'}</p>
                <button
                  type="button"
                  className="px-3 py-1.5 rounded-lg text-white font-bold text-xs shadow"
                  style={{ backgroundColor: accentColor }}
                >
                  Alışverişe Başla
                </button>
              </div>

              {/* Mock Product Card */}
              <div className="p-3 rounded-xl border border-stone-200 flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-xs">Keten Oversize Gömlek</h5>
                  <span className="text-xs font-extrabold" style={{ color: primaryColor }}>
                    799,00 TL
                  </span>
                </div>
                <button
                  type="button"
                  className="px-3 py-1.5 rounded-lg text-white font-bold text-[11px]"
                  style={{ backgroundColor: primaryColor }}
                >
                  Sepete Ekle
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
