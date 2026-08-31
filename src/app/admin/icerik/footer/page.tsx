'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { SlidersHorizontal, Save, Instagram, Facebook, Twitter, ShieldCheck } from 'lucide-react';

export default function FooterManagementPage() {
  const { addToast } = useStore();
  const [formData, setFormData] = useState({
    footerText: '© 2026 AlgoraQuant E-Ticaret Altyapısı. Tüm hakları saklıdır.',
    address: 'Merkez Mah. Ayazma Cad. No:44 Şişli / İstanbul',
    phone: '+90 (850) 840 25 25',
    email: 'info@algoraquant.com',
    instagramUrl: 'https://instagram.com/algoraquant',
    facebookUrl: 'https://facebook.com/algoraquant',
    twitterUrl: 'https://x.com/algoraquant',
    showPaymentLogos: true,
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      addToast('Alt kısım (Footer) ayarları başarıyla kaydedildi!', 'success');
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
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Alt Kısım Yönetimi (Footer)</h1>
            <p className="text-xs text-slate-400">
              Telif yazısı, sosyal medya bağlantıları ve alt kısım iletişim bilgilerini yönetin
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Kaydediliyor...' : 'Footer Ayarlarını Kaydet'}</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6">
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">Telif ve Haklar Metni (Copyright)</label>
          <input
            type="text"
            value={formData.footerText}
            onChange={(e) => setFormData({ ...formData, footerText: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <Instagram className="w-4 h-4 text-rose-400" />
              <span>Instagram Linki</span>
            </label>
            <input
              type="text"
              value={formData.instagramUrl}
              onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none font-mono"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <Facebook className="w-4 h-4 text-sky-400" />
              <span>Facebook Linki</span>
            </label>
            <input
              type="text"
              value={formData.facebookUrl}
              onChange={(e) => setFormData({ ...formData, facebookUrl: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none font-mono"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <Twitter className="w-4 h-4 text-slate-300" />
              <span>X (Twitter) Linki</span>
            </label>
            <input
              type="text"
              value={formData.twitterUrl}
              onChange={(e) => setFormData({ ...formData, twitterUrl: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none font-mono"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#1E3048]">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.showPaymentLogos}
              onChange={(e) => setFormData({ ...formData, showPaymentLogos: e.target.checked })}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            <span>Banka ve 256-Bit SSL Güvenlik Logolarını Göster</span>
          </label>
        </div>
      </form>
    </div>
  );
}
