'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { MapPin, Plus, Trash2, Save } from 'lucide-react';

export default function ShippingZonesPage() {
  const { addToast } = useStore();
  const [zones, setZones] = useState([
    { id: '1', name: 'Tüm Türkiye (81 İl)', fee: 49.90, isDefault: true },
    { id: '2', name: 'İstanbul İçi Aynı Gün Kurye', fee: 120.00, isDefault: false },
    { id: '3', name: 'Kıbrıs (KKTC) Teslimat', fee: 250.00, isDefault: false },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Kargo Teslimat Bölgeleri</h1>
            <p className="text-xs text-slate-400">Şehir ve bölge bazlı teslimat ücretlendirmeleri</p>
          </div>
        </div>
      </div>

      <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-slate-400 uppercase text-[10px] tracking-wider border-b border-[#1E3048]">
              <tr>
                <th className="pb-3">Bölge Adı</th>
                <th className="pb-3">Kargo Ücreti</th>
                <th className="pb-3">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E3048] text-slate-300">
              {zones.map((z) => (
                <tr key={z.id} className="hover:bg-[#18283D]/60 transition">
                  <td className="py-3.5 font-bold text-white">{z.name}</td>
                  <td className="py-3.5 font-mono text-emerald-400 font-bold">{z.fee} TL</td>
                  <td className="py-3.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                      {z.isDefault ? 'Varsayılan Bölge' : 'Özel Bölge'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
