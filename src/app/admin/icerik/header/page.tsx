'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { SlidersHorizontal, Save, Bell, Phone, Mail, Image as ImageIcon } from 'lucide-react';

export default function HeaderManagementPage() {
  const { addToast } = useStore();
  const [formData, setFormData] = useState({
    headerAnnouncement: '✨ Yeni Sezon İndirimleri Başladı! 750 TL Üzeri Kargo Bedava 📦',
    phone: '+90 (850) 840 25 25',
    email: 'info@algoraquant.com',
    showLanguageSelector: true,
    showOrderTracking: true,
    showWishlist: true,
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      addToast('Üst kısım (Header) ayarları başarıyla kaydedildi!', 'success');
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Üst Kısım Yönetimi (Header)</h1>
            <p className="text-xs text-slate-400">
              Duyuru çubuğu metni, üst iletişim bilgileri ve header ikonlarının görünürlüğünü düzenleyin
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Kaydediliyor...' : 'Header Ayarlarını Kaydet'}</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6">
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" />
            <span>En Üst Duyuru Çubuğu Metni (Announcement Bar)</span>
          </label>
          <input
            type="text"
            value={formData.headerAnnouncement}
            onChange={(e) => setFormData({ ...formData, headerAnnouncement: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Üst Bar Telefon Numarası</span>
            </label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none font-mono"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>Üst Bar E-posta Adresi</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none font-mono"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#1E3048] space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Görünürlük Ayarları</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer p-3 rounded-xl bg-[#0B131E] border border-[#1E3048]">
              <input
                type="checkbox"
                checked={formData.showLanguageSelector}
                onChange={(e) => setFormData({ ...formData, showLanguageSelector: e.target.checked })}
                className="rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span>Dil / Para Birimi Seçici</span>
            </label>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer p-3 rounded-xl bg-[#0B131E] border border-[#1E3048]">
              <input
                type="checkbox"
                checked={formData.showOrderTracking}
                onChange={(e) => setFormData({ ...formData, showOrderTracking: e.target.checked })}
                className="rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span>Sipariş Takibi Linki</span>
            </label>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer p-3 rounded-xl bg-[#0B131E] border border-[#1E3048]">
              <input
                type="checkbox"
                checked={formData.showWishlist}
                onChange={(e) => setFormData({ ...formData, showWishlist: e.target.checked })}
                className="rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span>Favoriler (Wishlist) İkonu</span>
            </label>
          </div>
        </div>
      </form>
    </div>
  );
}
