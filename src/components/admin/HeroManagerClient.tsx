'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { 
  Sparkles, 
  Save, 
  Plus, 
  Edit, 
  Trash2, 
  Image as ImageIcon, 
  Check, 
  Truck, 
  RefreshCw, 
  ShieldCheck, 
  Headphones,
  CheckCircle2
} from 'lucide-react';

interface HeroManagerClientProps {
  initialHero: any;
  initialBadges: any[];
}

export default function HeroManagerClient({ initialHero, initialBadges }: HeroManagerClientProps) {
  const { addToast } = useStore();
  const [hero, setHero] = useState(initialHero);
  const [badges, setBadges] = useState(initialBadges);
  const [isSavingHero, setIsSavingHero] = useState(false);
  const [newBadgeModal, setNewBadgeModal] = useState(false);
  const [badgeForm, setBadgeForm] = useState({
    title: '',
    subtitle: '',
    icon: 'Truck',
    orderIndex: badges.length,
    isActive: true,
  });

  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingHero(true);
    try {
      const res = await fetch('/api/admin/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'SAVE_HERO',
          hero,
        }),
      });

      if (res.ok) {
        addToast('Ana sayfa hero banner bilgileri kaydedildi!', 'success');
      } else {
        addToast('Kaydedilirken hata oluştu.', 'error');
      }
    } catch {
      addToast('Bir hata oluştu.', 'error');
    } finally {
      setIsSavingHero(false);
    }
  };

  const handleAddBadge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!badgeForm.title || !badgeForm.subtitle) return;

    try {
      const res = await fetch('/api/admin/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'ADD_BADGE',
          badge: badgeForm,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setBadges([...badges, data.badge]);
        setNewBadgeModal(false);
        setBadgeForm({ title: '', subtitle: '', icon: 'Truck', orderIndex: badges.length + 1, isActive: true });
        addToast('Güven özelliği kartı eklendi!', 'success');
      }
    } catch {
      addToast('Kart eklenemedi.', 'error');
    }
  };

  const handleDeleteBadge = async (id: string) => {
    try {
      const res = await fetch('/api/admin/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'DELETE_BADGE', id }),
      });
      if (res.ok) {
        setBadges(badges.filter((b) => b.id !== id));
        addToast('Kart silindi.', 'info');
      }
    } catch {
      addToast('Silme başarısız.', 'error');
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header (Matching Image 2) */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Ana Sayfa Hero</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Ana sayfanın üst banner alanı ve güven özellikleri kartları.
          </p>
        </div>
      </div>

      {/* Hero Form Box (Matching Image 2 form fields) */}
      <form onSubmit={handleSaveHero} className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6">
        
        {/* Top Tag & Active Toggle */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Üst etiket</label>
            <input
              type="text"
              value={hero.topLabel || ''}
              onChange={(e) => setHero({ ...hero, topLabel: e.target.value })}
              placeholder="Örn: Linora Tekstil"
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div className="flex items-center pt-6">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={hero.isActive}
                onChange={(e) => setHero({ ...hero, isActive: e.target.checked })}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span>Banner yayında</span>
            </label>
          </div>
        </div>

        {/* Ana Başlık */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">
            Ana başlık <span className="text-emerald-400">*</span>
          </label>
          <input
            type="text"
            required
            value={hero.title || ''}
            onChange={(e) => setHero({ ...hero, title: e.target.value })}
            placeholder="Örn: Kumaştan yaşam alanına"
            className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white focus:ring-2 focus:ring-emerald-500 outline-none font-bold"
          />
        </div>

        {/* Kısa Açıklama */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">Kısa açıklama</label>
          <textarea
            rows={3}
            value={hero.description || ''}
            onChange={(e) => setHero({ ...hero, description: e.target.value })}
            placeholder="Hazır giyim ve ev tekstili ürünlerimizi keşfedin..."
            className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white focus:ring-2 focus:ring-emerald-500 outline-none leading-relaxed"
          />
        </div>

        {/* Buttons Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Birincil buton metni</label>
            <input
              type="text"
              value={hero.primaryBtnText || ''}
              onChange={(e) => setHero({ ...hero, primaryBtnText: e.target.value })}
              placeholder="Alışverişe Başla"
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Birincil buton linki</label>
            <input
              type="text"
              value={hero.primaryBtnLink || ''}
              onChange={(e) => setHero({ ...hero, primaryBtnLink: e.target.value })}
              placeholder="/urunler"
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white focus:ring-2 focus:ring-emerald-500 outline-none font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">İkincil buton metni</label>
            <input
              type="text"
              value={hero.secondaryBtnText || ''}
              onChange={(e) => setHero({ ...hero, secondaryBtnText: e.target.value })}
              placeholder="Hakkımızda"
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">İkincil buton linki</label>
            <input
              type="text"
              value={hero.secondaryBtnLink || ''}
              onChange={(e) => setHero({ ...hero, secondaryBtnLink: e.target.value })}
              placeholder="/sayfa/hakkimizda"
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white focus:ring-2 focus:ring-emerald-500 outline-none font-mono"
            />
          </div>
        </div>

        {/* Görsel Yükleme & Önizleme (Image 2 style) */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">Görsel URL veya Yükleme</label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-28 h-20 rounded-xl overflow-hidden bg-[#0B131E] border border-[#1E3048] shrink-0">
              <img
                src={hero.imageUrl || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300'}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 w-full space-y-2">
              <input
                type="text"
                value={hero.imageUrl || ''}
                onChange={(e) => setHero({ ...hero, imageUrl: e.target.value })}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3.5 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <p className="text-[11px] text-slate-500">
                Önerilen: Yatay 16:9 görsel, en fazla 5 MB.
              </p>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-between pt-4 border-t border-[#1E3048]">
          <span className="text-[11px] text-slate-500">Kaydetmeden değişiklikler uygulanmaz.</span>
          <button
            type="submit"
            disabled={isSavingHero}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{isSavingHero ? 'Kaydediliyor...' : 'Banner Kaydet'}</span>
          </button>
        </div>
      </form>

      {/* Güven Özellikleri Tablosu (Matching Image 2 bottom table) */}
      <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Güven Özellikleri</h3>
            <p className="text-xs text-slate-400">Hero alanının altında yer alan 4'lü kartlar</p>
          </div>
          <button
            onClick={() => setNewBadgeModal(true)}
            className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Yeni Kart</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-slate-400 uppercase text-[10px] tracking-wider border-b border-[#1E3048]">
              <tr>
                <th className="pb-3 w-16">Sıra</th>
                <th className="pb-3">Başlık</th>
                <th className="pb-3">Açıklama</th>
                <th className="pb-3">İkon</th>
                <th className="pb-3">Durum</th>
                <th className="pb-3 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E3048] text-slate-300">
              {badges.map((b, idx) => (
                <tr key={b.id || idx} className="hover:bg-[#18283D]/60 transition">
                  <td className="py-3.5 font-mono text-slate-400">{b.orderIndex ?? idx}</td>
                  <td className="py-3.5 font-bold text-white">{b.title}</td>
                  <td className="py-3.5 text-slate-400">{b.subtitle}</td>
                  <td className="py-3.5 font-mono text-emerald-400">{b.icon}</td>
                  <td className="py-3.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {b.isActive ? 'Aktif' : 'Pasif'}
                    </span>
                  </td>
                  <td className="py-3.5 text-right space-x-2">
                    <button
                      onClick={() => handleDeleteBadge(b.id)}
                      className="p-1.5 rounded-lg bg-rose-950/40 text-rose-400 hover:bg-rose-900/60 transition inline-block"
                      title="Sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Badge Modal */}
      {newBadgeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#121E2E] border border-[#1E3048] rounded-3xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-base font-bold text-white">Yeni Güven Özelliği Kartı</h3>
            <form onSubmit={handleAddBadge} className="space-y-3">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Kart Başlığı</label>
                <input
                  type="text"
                  required
                  value={badgeForm.title}
                  onChange={(e) => setBadgeForm({ ...badgeForm, title: e.target.value })}
                  placeholder="Örn: Hızlı Kargo"
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Alt Açıklama</label>
                <input
                  type="text"
                  required
                  value={badgeForm.subtitle}
                  onChange={(e) => setBadgeForm({ ...badgeForm, subtitle: e.target.value })}
                  placeholder="Örn: 48 saatte kapınızda teslimat"
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">İkon</label>
                <select
                  value={badgeForm.icon}
                  onChange={(e) => setBadgeForm({ ...badgeForm, icon: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                >
                  <option value="Truck">Truck (Kargo)</option>
                  <option value="RefreshCw">RefreshCw (İade)</option>
                  <option value="ShieldCheck">ShieldCheck (Güvenli Ödeme)</option>
                  <option value="Headphones">Headphones (Destek)</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setNewBadgeModal(false)}
                  className="px-4 py-2 bg-[#0B131E] text-slate-300 text-xs rounded-xl"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl"
                >
                  Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
