'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { 
  Ticket, 
  Plus, 
  Trash2, 
  Copy, 
  Check, 
  Percent, 
  DollarSign, 
  Clock, 
  X,
  Sparkles,
  TrendingUp,
  Tag
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function CouponsManagerPage() {
  const { addToast } = useStore();
  const [coupons, setCoupons] = useState([
    { id: '1', code: 'HOSGELDIN10', discountType: 'PERCENT', discountValue: 10, minOrderAmount: 500, usedCount: 38, maxUsage: 500, isActive: true, expiresAt: '2026-12-31' },
    { id: '2', code: 'YAZ100', discountType: 'FIXED', discountValue: 100, minOrderAmount: 1000, usedCount: 14, maxUsage: 200, isActive: true, expiresAt: '2026-09-30' },
    { id: '3', code: 'VIP20', discountType: 'PERCENT', discountValue: 20, minOrderAmount: 1500, usedCount: 8, maxUsage: 50, isActive: true, expiresAt: '2026-11-15' },
  ]);

  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [newCoupon, setNewCoupon] = useState({
    code: '',
    discountType: 'PERCENT',
    discountValue: 10,
    minOrderAmount: 500,
    maxUsage: 100,
    expiresAt: '2026-12-31',
  });

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    addToast(`"${code}" kupon kodu kopyalandı!`, 'success');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCoupon.code) return;
    setCoupons([
      ...coupons,
      {
        ...newCoupon,
        id: Math.random().toString(),
        code: newCoupon.code.toUpperCase(),
        usedCount: 0,
        isActive: true,
      },
    ]);
    setShowModal(false);
    setNewCoupon({ code: '', discountType: 'PERCENT', discountValue: 10, minOrderAmount: 500, maxUsage: 100, expiresAt: '2026-12-31' });
    addToast('Yeni indirim kuponu oluşturuldu!', 'success');
  };

  const handleDelete = (id: string) => {
    setCoupons(coupons.filter((c) => c.id !== id));
    addToast('Kupon silindi.', 'info');
  };

  const totalUsed = coupons.reduce((sum, c) => sum + c.usedCount, 0);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#121E2E] to-[#18283D] p-6 rounded-3xl border border-[#1E3048] shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-950/50 shrink-0">
            <Ticket className="w-6 h-6 text-emerald-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                PROMOSYON MOTORU
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {coupons.length} Aktif Kupon &bull; {totalUsed} Toplam Kullanım
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Kupon & İndirim Motoru
            </h1>
          </div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xs rounded-2xl shadow-xl shadow-emerald-950/50 hover:shadow-emerald-600/30 transition-all flex items-center gap-2 active:scale-95 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Yeni Kupon Oluştur</span>
        </button>
      </div>

      {/* Coupons Ticket Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map((c) => {
          const usagePercent = Math.round((c.usedCount / c.maxUsage) * 100);
          return (
            <div
              key={c.id}
              className="bg-[#121E2E] rounded-3xl border border-[#1E3048] hover:border-emerald-500/50 p-6 space-y-5 shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group flex flex-col justify-between"
            >
              {/* Ticket Cutout Accent on top right */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-emerald-600/20 via-transparent to-transparent rounded-bl-3xl pointer-events-none" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black font-mono text-emerald-400 tracking-wider">
                    {c.code}
                  </span>
                  <button
                    onClick={() => handleCopy(c.code)}
                    className="p-2 rounded-xl bg-[#0B131E] hover:bg-[#18283D] text-slate-300 border border-[#1E3048] transition flex items-center gap-1.5 text-xs font-bold"
                    title="Kodu Kopyala"
                  >
                    {copiedCode === c.code ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode === c.code ? 'Kopyalandı' : 'Kopyala'}</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#0B131E] border border-[#1E3048] space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">İndirim Oranı:</span>
                    <strong className="text-emerald-400 font-extrabold text-sm">
                      {c.discountType === 'PERCENT' ? `%${c.discountValue} İndirim` : `${c.discountValue} TL Sabit İndirim`}
                    </strong>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Min. Sepet Tutarı:</span>
                    <strong className="text-white font-mono">{formatPrice(c.minOrderAmount)}</strong>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Son Geçerlilik:</span>
                    <span className="text-slate-300 font-mono">{c.expiresAt}</span>
                  </div>
                </div>

                {/* Usage Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400 font-semibold">Kullanım Sayısı</span>
                    <strong className="text-white font-mono">{c.usedCount} / {c.maxUsage} adet</strong>
                  </div>
                  <div className="w-full h-2 bg-[#0B131E] rounded-full overflow-hidden border border-[#1E3048]">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(usagePercent, 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#1E3048]">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                  {c.isActive ? 'Aktif' : 'Pasif'}
                </span>

                <button
                  onClick={() => handleDelete(c.id)}
                  className="p-1.5 rounded-xl bg-rose-950/40 text-rose-400 hover:bg-rose-900/60 transition"
                  title="Kuponu Sil"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* CREATE MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#121E2E] border border-[#1E3048] rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-[#1E3048] pb-4">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Ticket className="w-4 h-4 text-emerald-400" />
                <span>Yeni İndirim Kuponu Oluştur</span>
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1.5">Kupon Kodu *</label>
                <input
                  type="text"
                  required
                  value={newCoupon.code}
                  onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })}
                  placeholder="Örn: YAZ20"
                  className="w-full px-4 py-2.5 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-xl text-xs text-emerald-400 font-mono font-black uppercase outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">İndirim Türü</label>
                  <select
                    value={newCoupon.discountType}
                    onChange={(e) => setNewCoupon({ ...newCoupon, discountType: e.target.value })}
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                  >
                    <option value="PERCENT">Yüzdelik (%)</option>
                    <option value="FIXED">Sabit Tutar (TL)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">İndirim Değeri</label>
                  <input
                    type="number"
                    required
                    value={newCoupon.discountValue}
                    onChange={(e) => setNewCoupon({ ...newCoupon, discountValue: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Min. Sepet Tutarı (TL)</label>
                  <input
                    type="number"
                    value={newCoupon.minOrderAmount}
                    onChange={(e) => setNewCoupon({ ...newCoupon, minOrderAmount: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Kullanım Limiti</label>
                  <input
                    type="number"
                    value={newCoupon.maxUsage}
                    onChange={(e) => setNewCoupon({ ...newCoupon, maxUsage: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#1E3048]">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-[#0B131E] text-slate-300 text-xs rounded-xl"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow"
                >
                  Kuponu Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
