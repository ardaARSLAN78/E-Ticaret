'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { SlidersHorizontal, Eye, Save, ArrowUp, ArrowDown, CheckCircle2 } from 'lucide-react';

export default function LayoutManagerPage() {
  const { addToast } = useStore();
  const [sections, setSections] = useState([
    { id: 'hero_slider', name: 'Ana Hero Slider (16:9 Banner)', desc: 'En üst ana kampanya slaytları', isActive: true },
    { id: 'secondary_hero', name: 'İkincil Hero (Kumaştan Yaşam Alanına)', desc: 'Çift butonlu ve görsel destekli tanıtım bölümü', isActive: true },
    { id: 'trust_badges', name: 'Güven Özellikleri (4 Kart)', desc: 'Hızlı Kargo, Kolay İade, Güvenli Ödeme, Destek', isActive: true },
    { id: 'featured_products', name: 'Öne Çıkan Ürünler Vitrini', desc: 'Sezonun seçili ve trend ürünleri ızgarası', isActive: true },
    { id: 'categories_showcase', name: 'Kategori Keşif Alanı', desc: 'Kadın, Erkek, Ev Tekstili, Aksesuar kartları', isActive: true },
    { id: 'testimonials', name: 'Müşteri Yorumları & Değerlendirmeler', desc: 'Gerçek müşteri deneyimleri ve puanları', isActive: true },
    { id: 'blog_section', name: 'Blog & Kumaş Rehberleri', desc: 'Moda ve dekorasyon makaleleri', isActive: true },
  ]);

  const moveUp = (index: number) => {
    if (index === 0) return;
    const updated = [...sections];
    const temp = updated[index - 1];
    updated[index - 1] = updated[index];
    updated[index] = temp;
    setSections(updated);
  };

  const moveDown = (index: number) => {
    if (index === sections.length - 1) return;
    const updated = [...sections];
    const temp = updated[index + 1];
    updated[index + 1] = updated[index];
    updated[index] = temp;
    setSections(updated);
  };

  const toggleSection = (id: string) => {
    setSections(
      sections.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s))
    );
  };

  const handleSave = () => {
    addToast('Ana sayfa yerleşim ve bölüm sıralaması kaydedildi!', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Ana Sayfa Yerleşimi</h1>
            <p className="text-xs text-slate-400">
              Ana sayfadaki bölümlerin gösterim sırasını ve görünürlüğünü yönetin
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Yerleşimi Kaydet</span>
        </button>
      </div>

      <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4">
        <p className="text-xs text-slate-400">
          Aşağıdaki bölümleri yukarı/aşağı butonlarıyla sıralayabilir veya yanlarındaki butondan gizleyip açabilirsiniz:
        </p>

        <div className="space-y-3">
          {sections.map((sec, idx) => (
            <div
              key={sec.id}
              className={`p-4 rounded-2xl border transition flex items-center justify-between gap-4 ${
                sec.isActive
                  ? 'bg-[#0B131E] border-[#1E3048]'
                  : 'bg-[#070E18] border-[#1E3048]/50 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-[#121E2E] text-slate-400 font-mono text-xs flex items-center justify-center font-bold">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-white truncate">{sec.name}</h4>
                  <p className="text-[11px] text-slate-400 truncate">{sec.desc}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => moveUp(idx)}
                  disabled={idx === 0}
                  className="p-1.5 rounded-lg bg-[#121E2E] hover:bg-[#18283D] text-slate-300 disabled:opacity-30"
                  title="Yukarı Taşı"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => moveDown(idx)}
                  disabled={idx === sections.length - 1}
                  className="p-1.5 rounded-lg bg-[#121E2E] hover:bg-[#18283D] text-slate-300 disabled:opacity-30"
                  title="Aşağı Taşı"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => toggleSection(sec.id)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-bold border transition ${
                    sec.isActive
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  {sec.isActive ? 'Yayında' : 'Gizli'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
