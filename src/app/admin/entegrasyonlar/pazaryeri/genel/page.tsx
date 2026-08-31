'use client';

import React from 'react';
import Link from 'next/link';
import { Store, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function PazaryeriGenelPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
          <Store className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Pazaryeri Entegrasyonları</h1>
          <p className="text-xs text-slate-400">Trendyol ve Hepsiburada pazaryeri mağaza bağlantıları</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link
          href="/admin/entegrasyonlar/pazaryeri/trendyol"
          className="p-6 rounded-3xl bg-[#121E2E] border border-[#1E3048] hover:border-emerald-500/60 transition group space-y-4 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="text-base font-extrabold text-white group-hover:text-emerald-400 transition">Trendyol Entegrasyonu</span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300">Aktif</span>
          </div>
          <p className="text-xs text-slate-400">
            Satıcı ID, API Key ve Secret Key ile tek tıkla ürün aktarımı, stok ve sipariş senkronizasyonu.
          </p>
          <div className="flex items-center gap-1 text-xs font-bold text-emerald-400 pt-2">
            <span>Ayarlara Git</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>

        <Link
          href="/admin/entegrasyonlar/pazaryeri/hepsiburada"
          className="p-6 rounded-3xl bg-[#121E2E] border border-[#1E3048] hover:border-orange-500/60 transition group space-y-4 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="text-base font-extrabold text-white group-hover:text-orange-400 transition">Hepsiburada Entegrasyonu</span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-500/20 text-orange-300">Aktif</span>
          </div>
          <p className="text-xs text-slate-400">
            Merchant ID ve API Key ile katalog eşleştirme, fiyat güncelleme ve sipariş çekme.
          </p>
          <div className="flex items-center gap-1 text-xs font-bold text-orange-400 pt-2">
            <span>Ayarlara Git</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </div>
    </div>
  );
}
