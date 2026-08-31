'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Truck, Save } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function ShippingMethodsPage() {
  const { addToast } = useStore();
  const [shipping, setShipping] = useState({
    flatRate: 49.90,
    freeShippingThreshold: 750,
    enableFreeShipping: true,
    estimatedDays: '1-2 İş Günü',
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Kargo ücreti ve ücretsiz kargo baremi kaydedildi!', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Kargo Yöntemleri & Ücretleri</h1>
            <p className="text-xs text-slate-400">Sabit kargo ücretini ve ücretsiz kargo barajını belirleyin</p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Kargo Ayarlarını Kaydet</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Standart Sabit Kargo Ücreti (TL)</label>
            <input
              type="number"
              step="0.1"
              value={shipping.flatRate}
              onChange={(e) => setShipping({ ...shipping, flatRate: parseFloat(e.target.value) })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-bold font-mono outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Ücretsiz Kargo Barajı (TL)</label>
            <input
              type="number"
              value={shipping.freeShippingThreshold}
              onChange={(e) => setShipping({ ...shipping, freeShippingThreshold: parseFloat(e.target.value) })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-emerald-400 font-bold font-mono outline-none"
            />
            <span className="text-[11px] text-slate-400 mt-1 block">
              Sepet tutarı {formatPrice(shipping.freeShippingThreshold)} üzerine ulaştığında kargo ücretsiz olur.
            </span>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">Ortalama Teslimat Süresi</label>
          <input
            type="text"
            value={shipping.estimatedDays}
            onChange={(e) => setShipping({ ...shipping, estimatedDays: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
          />
        </div>
      </form>
    </div>
  );
}
