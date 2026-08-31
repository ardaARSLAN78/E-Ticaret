'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { 
  Users, 
  Search, 
  Mail, 
  Phone, 
  ShoppingBag, 
  Eye, 
  Crown, 
  TrendingUp, 
  UserCheck, 
  MapPin,
  Calendar,
  X
} from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';

const mockCustomers = [
  { id: '1', name: 'Melis Yılmaz', email: 'melis.yilmaz@example.com', phone: '+90 533 111 22 33', city: 'İstanbul / Kadıköy', orderCount: 4, totalSpent: 4890.00, lastOrder: '2026-08-31', isVip: true },
  { id: '2', name: 'Caner Şahin', email: 'caner.sahin@example.com', phone: '+90 544 555 66 77', city: 'İzmir / Karşıyaka', orderCount: 2, totalSpent: 1698.00, lastOrder: '2026-08-30', isVip: false },
  { id: '3', name: 'Selin Doğan', email: 'selin.d@example.com', phone: '+90 532 999 88 77', city: 'Ankara / Çankaya', orderCount: 3, totalSpent: 3450.00, lastOrder: '2026-08-28', isVip: true },
  { id: '4', name: 'Ahmet Karaca', email: 'ahmet.k@example.com', phone: '+90 535 222 33 44', city: 'Bursa / Nilüfer', orderCount: 1, totalSpent: 899.00, lastOrder: '2026-08-25', isVip: false },
];

export default function CustomersPage() {
  const { addToast } = useStore();
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);

  const filtered = mockCustomers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase())
  );

  const totalSpentAll = mockCustomers.reduce((sum, c) => sum + c.totalSpent, 0);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#121E2E] to-[#18283D] p-6 rounded-3xl border border-[#1E3048] shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-950/50 shrink-0">
            <Users className="w-6 h-6 text-emerald-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                CRM & MÜŞTERİ VERİTABANI
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {mockCustomers.length} Kayıtlı Müşteri
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Müşteri & Harcama Analizi
            </h1>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Toplam Müşteri Harcaması</span>
            <strong className="text-2xl font-black text-emerald-400 font-mono">{formatPrice(totalSpentAll)}</strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">VIP / Sadık Müşteriler</span>
            <strong className="text-2xl font-black text-amber-400">
              {mockCustomers.filter((c) => c.isVip).length} Müşteri
            </strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
            <Crown className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Ortalama Sepet / Müşteri</span>
            <strong className="text-2xl font-black text-white font-mono">
              {formatPrice(totalSpentAll / mockCustomers.length)}
            </strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-[#121E2E] p-4 rounded-3xl border border-[#1E3048] shadow-lg">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Müşteri adı, e-posta veya şehir ara..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-2xl text-xs text-white outline-none shadow-inner transition"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-slate-400 uppercase text-[10px] tracking-wider border-b border-[#1E3048]">
              <tr>
                <th className="pb-3.5">Müşteri</th>
                <th className="pb-3.5">İletişim</th>
                <th className="pb-3.5">Şehir / Konum</th>
                <th className="pb-3.5">Sipariş Sayısı</th>
                <th className="pb-3.5">Toplam Ciro</th>
                <th className="pb-3.5">Segment</th>
                <th className="pb-3.5 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E3048] text-slate-300">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-[#18283D]/60 transition group">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow">
                        {c.name.charAt(0)}
                      </div>
                      <div>
                        <strong className="text-white text-sm block group-hover:text-emerald-400 transition">{c.name}</strong>
                        <span className="text-[10px] text-slate-400">Son sipariş: {c.lastOrder}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="text-slate-300 block">{c.email}</span>
                    <span className="text-[11px] text-slate-500 font-mono">{c.phone}</span>
                  </td>
                  <td className="py-4 text-slate-300">{c.city}</td>
                  <td className="py-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#0B131E] border border-[#1E3048] text-white">
                      {c.orderCount} Sipariş
                    </span>
                  </td>
                  <td className="py-4 font-black text-white font-mono text-sm">{formatPrice(c.totalSpent)}</td>
                  <td className="py-4">
                    {c.isVip ? (
                      <span className="px-3 py-1 rounded-full text-[10px] font-black bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1 w-max">
                        <Crown className="w-3 h-3" />
                        <span>VIP MÜŞTERİ</span>
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400">
                        Standart
                      </span>
                    )}
                  </td>
                  <td className="py-4 text-right">
                    <button
                      onClick={() => setSelectedCustomer(c)}
                      className="px-3 py-1.5 rounded-xl bg-[#0B131E] hover:bg-emerald-600 hover:text-white border border-[#1E3048] text-slate-300 font-bold text-xs transition inline-flex items-center gap-1 shadow"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>İncele</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail Drawer / Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#121E2E] border border-[#1E3048] rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-6 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-[#1E3048] pb-4">
              <h3 className="text-base font-black text-white">Müşteri Profili</h3>
              <button onClick={() => setSelectedCustomer(null)} className="p-1.5 rounded-xl bg-[#0B131E] text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#0B131E] border border-[#1E3048]">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-bold text-lg flex items-center justify-center shrink-0">
                  {selectedCustomer.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-black text-white">{selectedCustomer.name}</h4>
                  <p className="text-slate-400">{selectedCustomer.email}</p>
                </div>
              </div>

              <div className="space-y-2 p-4 rounded-2xl bg-[#0B131E] border border-[#1E3048]">
                <div className="flex justify-between">
                  <span className="text-slate-400">Telefon:</span>
                  <strong className="text-white font-mono">{selectedCustomer.phone}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Konum:</span>
                  <strong className="text-white">{selectedCustomer.city}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Toplam Sipariş:</span>
                  <strong className="text-white">{selectedCustomer.orderCount} adet</strong>
                </div>
                <div className="flex justify-between border-t border-[#1E3048] pt-2">
                  <span className="text-slate-400">Toplam Ciro:</span>
                  <strong className="text-emerald-400 font-mono text-sm">{formatPrice(selectedCustomer.totalSpent)}</strong>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <a
                href={`mailto:${selectedCustomer.email}`}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow text-center flex items-center justify-center gap-2"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>E-posta Gönder</span>
              </a>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="px-4 py-2.5 bg-[#0B131E] text-slate-300 text-xs font-bold rounded-xl"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
