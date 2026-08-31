'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Film, Plus, Trash2, Save, Image as ImageIcon, X } from 'lucide-react';

export default function SliderManagerPage() {
  const { addToast } = useStore();
  const [slides, setSlides] = useState([
    {
      id: '1',
      title: 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.',
      subtitle: 'Yeni sezon doğal keten ve pamuk koleksiyonu mağazamızda.',
      btnText: 'Ürünleri İncele',
      btnLink: '/urunler',
      imageUrl: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1920&q=85',
      isActive: true,
    },
    {
      id: '2',
      title: 'Ev Tekstilinde İpeksi Dokunuşlar',
      subtitle: '%100 Pamuk Saten nevresim ve nevresim takımlarında %30 indirim.',
      btnText: 'Koleksiyonu Keşfet',
      btnLink: '/urunler?kategori=ev-tekstili',
      imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1920&q=85',
      isActive: true,
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newSlide, setNewSlide] = useState({
    title: '',
    subtitle: '',
    btnText: 'Ürünleri İncele',
    btnLink: '/urunler',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200',
    isActive: true,
  });

  const handleAddSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSlide.title || !newSlide.imageUrl) return;
    setSlides([...slides, { ...newSlide, id: Math.random().toString() }]);
    setShowModal(false);
    setNewSlide({ title: '', subtitle: '', btnText: 'Ürünleri İncele', btnLink: '/urunler', imageUrl: '', isActive: true });
    addToast('Yeni slayt başarıyla eklendi!', 'success');
  };

  const handleDelete = (id: string) => {
    setSlides(slides.filter((s) => s.id !== id));
    addToast('Slayt silindi.', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Slayt Yönetimi (Ana Banner)</h1>
            <p className="text-xs text-slate-400">
              Ana sayfadaki büyük kayar banner slaytlarını ve buton bağlantılarını düzenleyin
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Yeni Slayt Ekle</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {slides.map((s) => (
          <div
            key={s.id}
            className="bg-[#121E2E] rounded-3xl border border-[#1E3048] overflow-hidden shadow-md flex flex-col justify-between"
          >
            <div className="aspect-[16/9] bg-[#0B131E] relative overflow-hidden">
              <img src={s.imageUrl} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                <span className="text-xs font-bold text-white bg-black/60 px-3 py-1 rounded-xl backdrop-blur-md">
                  Buton: {s.btnText} ({s.btnLink})
                </span>
              </div>
            </div>

            <div className="p-5 space-y-3">
              <h3 className="text-sm font-bold text-white">{s.title}</h3>
              {s.subtitle && <p className="text-xs text-slate-400">{s.subtitle}</p>}

              <div className="flex items-center justify-between pt-3 border-t border-[#1E3048]">
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  {s.isActive ? 'Yayında' : 'Pasif'}
                </span>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="p-1.5 rounded-lg bg-rose-950/40 text-rose-400 hover:bg-rose-900/60 transition"
                  title="Sil"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#121E2E] border border-[#1E3048] rounded-3xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Yeni Slayt Ekle</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSlide} className="space-y-3">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Slayt Başlığı *</label>
                <input
                  type="text"
                  required
                  value={newSlide.title}
                  onChange={(e) => setNewSlide({ ...newSlide, title: e.target.value })}
                  placeholder="Örn: 2026 Yeni Koleksiyon"
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Alt Açıklama</label>
                <input
                  type="text"
                  value={newSlide.subtitle}
                  onChange={(e) => setNewSlide({ ...newSlide, subtitle: e.target.value })}
                  placeholder="Örn: Tüm keten ürünlerde %20 indirim"
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Görsel URL (16:9) *</label>
                <input
                  type="text"
                  required
                  value={newSlide.imageUrl}
                  onChange={(e) => setNewSlide({ ...newSlide, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Buton Metni</label>
                  <input
                    type="text"
                    value={newSlide.btnText}
                    onChange={(e) => setNewSlide({ ...newSlide, btnText: e.target.value })}
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Buton Linki</label>
                  <input
                    type="text"
                    value={newSlide.btnLink}
                    onChange={(e) => setNewSlide({ ...newSlide, btnLink: e.target.value })}
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-[#0B131E] text-slate-300 text-xs rounded-xl"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl"
                >
                  Slaytı Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
