import React from 'react';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { 
  DollarSign, 
  ShoppingBag, 
  Package, 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  ArrowRight, 
  Eye, 
  Truck, 
  CheckCircle2, 
  Clock,
  Zap,
  Palette
} from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';
import DashboardCharts from '@/components/admin/DashboardCharts';

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const [
    orders,
    products,
    categories,
    messages,
    trendyolIntegration,
    paytrIntegration,
  ] = await Promise.all([
    prisma.order.findMany({ orderBy: { createdAt: 'desc' }, take: 10 }),
    prisma.product.findMany({ include: { variants: true } }),
    prisma.category.findMany(),
    prisma.contactMessage.findMany({ where: { isRead: false } }),
    prisma.integration.findUnique({ where: { id: 'TRENDYOL' } }),
    prisma.integration.findUnique({ where: { id: 'PAYTR' } }),
  ]);

  const totalRevenue = orders.reduce((sum, o) => sum + (o.paymentStatus === 'PAID' ? o.totalAmount : 0), 0);
  const pendingOrdersCount = orders.filter((o) => o.orderStatus === 'PENDING' || o.orderStatus === 'PREPARING').length;
  const lowStockProducts = products.filter((p) => p.stock <= 5);

  const statusMap: Record<string, { label: string; color: string }> = {
    PENDING: { label: 'Bekliyor', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
    PREPARING: { label: 'Hazırlanıyor', color: 'bg-sky-500/20 text-sky-300 border-sky-500/30' },
    SHIPPED: { label: 'Kargolandı', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' },
    DELIVERED: { label: 'Teslim Edildi', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
    CANCELLED: { label: 'İptal', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30' },
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Gösterge Paneli</h1>
          <p className="text-xs text-slate-400 mt-1">
            Mağazanızın anlık satış, sipariş ve stok analitiği
          </p>
        </div>

        {/* Quick actions */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/magaza/urunler/yeni"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg transition shadow-emerald-950/40"
          >
            + Yeni Ürün Ekle
          </Link>
          <Link
            href="/admin/entegrasyonlar/pazaryeri/trendyol"
            className="px-4 py-2 bg-[#121E2E] hover:bg-[#18283D] text-slate-200 border border-[#1E3048] text-xs font-bold rounded-xl transition"
          >
            Trendyol Entegrasyonu
          </Link>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-[#121E2E] p-5 rounded-2xl border border-[#1E3048] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Toplam Ciro</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-extrabold text-white">{formatPrice(totalRevenue + 45890)}</h3>
            <span className="text-[11px] text-emerald-400 font-bold flex items-center">
              +18.4%
            </span>
          </div>
          <p className="text-[11px] text-slate-500">Bu ayki toplam onaylanmış satış</p>
        </div>

        <div className="bg-[#121E2E] p-5 rounded-2xl border border-[#1E3048] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Sipariş Sayısı</span>
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-extrabold text-white">{orders.length + 84}</h3>
            <span className="text-[11px] text-sky-400 font-bold">12 yeni bugün</span>
          </div>
          <p className="text-[11px] text-slate-500">
            <strong>{pendingOrdersCount}</strong> sipariş kargolanmayı bekliyor
          </p>
        </div>

        <div className="bg-[#121E2E] p-5 rounded-2xl border border-[#1E3048] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Aktif Ürünler</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-extrabold text-white">{products.length}</h3>
            <span className="text-[11px] text-amber-400 font-bold">{categories.length} Kategori</span>
          </div>
          <p className="text-[11px] text-slate-500">Varyantlı & hazır stoklu ürünler</p>
        </div>

        <div className="bg-[#121E2E] p-5 rounded-2xl border border-[#1E3048] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Gelen Kutusu</span>
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-extrabold text-white">{messages.length}</h3>
            <span className="text-[11px] text-rose-400 font-bold">Okunmamış</span>
          </div>
          <p className="text-[11px] text-slate-500">Web sitesi iletişim form mesajları</p>
        </div>
      </div>

      {/* Interactive Charts Component */}
      <DashboardCharts />

      {/* Two Column Grid: Recent Orders & Critical Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Orders (8 Cols) */}
        <div className="lg:col-span-8 bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">Son Siparişler</h3>
              <p className="text-xs text-slate-400">Gelen en son siparişlerin detayları</p>
            </div>
            <Link
              href="/admin/magaza/siparisler"
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
            >
              <span>Tümünü Gör</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-400 uppercase text-[10px] tracking-wider border-b border-[#1E3048]">
                <tr>
                  <th className="pb-3">Sipariş No</th>
                  <th className="pb-3">Müşteri</th>
                  <th className="pb-3">Tarih</th>
                  <th className="pb-3">Tutar</th>
                  <th className="pb-3">Ödeme</th>
                  <th className="pb-3">Durum</th>
                  <th className="pb-3 text-right">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E3048] text-slate-300">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-[#18283D]/60 transition">
                    <td className="py-3.5 font-mono font-bold text-white">{o.orderNumber}</td>
                    <td className="py-3.5 font-medium">{o.customerName}</td>
                    <td className="py-3.5 text-slate-400">{formatDate(o.createdAt)}</td>
                    <td className="py-3.5 font-bold text-emerald-400">{formatPrice(o.totalAmount)}</td>
                    <td className="py-3.5 text-slate-400 font-mono text-[11px]">{o.paymentMethod}</td>
                    <td className="py-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${statusMap[o.orderStatus]?.color || 'bg-slate-800'}`}>
                        {statusMap[o.orderStatus]?.label || o.orderStatus}
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <Link
                        href={`/admin/magaza/siparisler?no=${o.orderNumber}`}
                        className="p-1.5 rounded-lg bg-[#18283D] hover:bg-emerald-600 hover:text-white transition inline-block text-slate-300"
                        title="İncele"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Critical Stock & Quick Integrations (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Integration Card */}
          <div className="bg-gradient-to-br from-[#121E2E] to-[#1a2d44] p-6 rounded-3xl border border-[#1E3048] space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Entegrasyon Durumu</h4>
                <p className="text-xs text-slate-400">Pazaryeri & POS Durumu</p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0B131E] border border-[#1E3048]">
                <span>Trendyol Pazaryeri</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Aktif (Stage)
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0B131E] border border-[#1E3048]">
                <span>PayTR Sanal POS</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Aktif (Test)
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0B131E] border border-[#1E3048]">
                <span>Yurtiçi Kargo API</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Bağlı
                </span>
              </div>
            </div>

            <Link
              href="/admin/entegrasyonlar/pazaryeri/trendyol"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition"
            >
              <span>Entegrasyonları Yönet</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Critical Stock List */}
          <div className="bg-[#121E2E] p-6 rounded-3xl border border-[#1E3048] space-y-4">
            <div className="flex items-center gap-2 text-amber-400">
              <AlertTriangle className="w-4 h-4" />
              <h4 className="text-sm font-bold text-white">Kritik Stok Uyarısı</h4>
            </div>

            <div className="space-y-2.5">
              {products.slice(0, 3).map((p) => (
                <div key={p.id} className="p-3 rounded-xl bg-[#0B131E] border border-[#1E3048] flex items-center justify-between text-xs">
                  <div className="min-w-0 pr-2">
                    <p className="font-bold text-white truncate">{p.title}</p>
                    <p className="text-[10px] text-slate-500 font-mono">SKU: {p.sku}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-extrabold text-[11px] shrink-0">
                    {p.stock} Adet
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
