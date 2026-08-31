'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Percent, Save, Calculator, Receipt, Info, CheckCircle2 } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function TaxesSettingsPage() {
  const { addToast } = useStore();
  const [taxes, setTaxes] = useState({
    defaultRate: 20,
    textileRate: 10,
    foodRate: 1,
    pricesIncludeTax: true,
    invoiceTitle: 'AlgoraQuant Teknoloji ve E-Ticaret A.Ş.',
    taxOffice: 'Şişli Vergi Dairesi',
    taxNumber: '1234567890',
  });

  // Live simulation state
  const [simPrice, setSimPrice] = useState(1000);
  const [simRate, setSimRate] = useState(10);

  const kdvAmount = (simPrice * simRate) / 100;
  const totalPrice = simPrice + kdvAmount;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Vergi ve KDV parametreleri başarıyla kaydedildi!', 'success');
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#121E2E] to-[#18283D] p-6 rounded-3xl border border-[#1E3048] shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-950/50 shrink-0">
            <Percent className="w-6 h-6 text-emerald-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                MALİ & FATURA AYARLARI
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Vergi ve KDV Oranları Yönetimi
            </h1>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-7 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xs rounded-2xl shadow-xl shadow-emerald-950/50 hover:shadow-emerald-600/30 transition-all flex items-center gap-2 active:scale-95 cursor-pointer self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Ayarları Kaydet</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6 shadow-xl">
            <h3 className="text-base font-extrabold text-white border-b border-[#1E3048] pb-3 flex items-center gap-2">
              <Percent className="w-4 h-4 text-emerald-400" />
              <span>Kategori Bazlı KDV Oranları</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1.5">Standart KDV Oranı (%)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={taxes.defaultRate}
                    onChange={(e) => setTaxes({ ...taxes, defaultRate: parseInt(e.target.value) })}
                    className="w-full px-4 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono font-bold outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">%</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1.5">Tekstil / Hazır Giyim KDV (%)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={taxes.textileRate}
                    onChange={(e) => setTaxes({ ...taxes, textileRate: parseInt(e.target.value) })}
                    className="w-full px-4 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-emerald-400 font-mono font-bold outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-emerald-400">%</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1.5">Temel Tüketim KDV (%)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={taxes.foodRate}
                    onChange={(e) => setTaxes({ ...taxes, foodRate: parseInt(e.target.value) })}
                    className="w-full px-4 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono font-bold outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">%</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1E3048]">
              <label className="flex items-center gap-3 text-xs text-slate-300 cursor-pointer p-3.5 rounded-2xl bg-[#0B131E] border border-[#1E3048]">
                <input
                  type="checkbox"
                  checked={taxes.pricesIncludeTax}
                  onChange={(e) => setTaxes({ ...taxes, pricesIncludeTax: e.target.checked })}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <div>
                  <span className="font-bold text-white block">Ürün vitrin fiyatları KDV dahil gösterilsin</span>
                  <span className="text-[11px] text-slate-400">
                    Ödeme adımında müşteriye KDV tutarı ayrıca faturada belirtilir.
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Invoice Company Details */}
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-4 shadow-xl">
            <h3 className="text-base font-extrabold text-white border-b border-[#1E3048] pb-3 flex items-center gap-2">
              <Receipt className="w-4 h-4 text-emerald-400" />
              <span>Fatura Ünvanı & Vergi Dairesi Bilgileri</span>
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1">Şirket Resmi Ünvanı</label>
                <input
                  type="text"
                  value={taxes.invoiceTitle}
                  onChange={(e) => setTaxes({ ...taxes, invoiceTitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-200 block mb-1">Vergi Dairesi</label>
                  <input
                    type="text"
                    value={taxes.taxOffice}
                    onChange={(e) => setTaxes({ ...taxes, taxOffice: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-200 block mb-1">Vergi Kimlik Numarası (VKN / TCKN)</label>
                  <input
                    type="text"
                    value={taxes.taxNumber}
                    onChange={(e) => setTaxes({ ...taxes, taxNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Live Simulation (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-5 shadow-xl">
            <h3 className="text-base font-extrabold text-white border-b border-[#1E3048] pb-3 flex items-center gap-2">
              <Calculator className="w-4 h-4 text-emerald-400" />
              <span>Canlı KDV Hesaplayıcı</span>
            </h3>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Test Tutar (TL)</label>
              <input
                type="number"
                value={simPrice}
                onChange={(e) => setSimPrice(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono font-bold outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Uygulanan Oran (%)</label>
              <div className="flex gap-2">
                {[1, 10, 20].map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setSimRate(rate)}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition ${
                      simRate === rate
                        ? 'bg-emerald-600 text-white shadow'
                        : 'bg-[#0B131E] text-slate-400 hover:text-white'
                    }`}
                  >
                    %{rate}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B131E] border border-[#1E3048] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Net Matrah:</span>
                <strong className="text-white font-mono">{formatPrice(simPrice)}</strong>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span>Hesaplanan KDV (%{simRate}):</span>
                <strong className="font-mono">+{formatPrice(kdvAmount)}</strong>
              </div>
              <div className="flex justify-between text-sm font-black text-white border-t border-[#1E3048] pt-2">
                <span>Fatura Toplamı:</span>
                <span className="text-emerald-400 font-mono">{formatPrice(totalPrice)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
