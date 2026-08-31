import React from 'react';
import { prisma } from '@/lib/prisma';
import TopBar from '@/components/storefront/TopBar';
import Navbar from '@/components/storefront/Navbar';
import Footer from '@/components/storefront/Footer';
import { Package, Search, Truck, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';

export const revalidate = 0;

interface OrderTrackingPageProps {
  searchParams: {
    no?: string;
  };
}

export default async function OrderTrackingPage({ searchParams }: OrderTrackingPageProps) {
  const { no } = searchParams;

  const [siteSetting, categories, order] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: 'default' } }),
    prisma.category.findMany({ orderBy: { orderIndex: 'asc' } }),
    no ? prisma.order.findUnique({ where: { orderNumber: no.trim() } }) : null,
  ]);

  const defaultSetting = siteSetting || {
    siteName: 'Kobi CMS',
    siteSlogan: 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.',
    phone: '+90 (850) 840 25 25',
    email: 'info@linoratextile.com',
    whatsapp: '+90 532 100 20 30',
    address: 'Merkez Mah. Ayazma Cad. No:44 Şişli / İstanbul',
    headerAnnouncement: '✨ Yeni Sezon İndirimleri Başladı! 750 TL Üzeri Kargo Bedava 📦',
    footerText: '© 2026 Kobi CMS E-Ticaret Altyapısı. Tüm hakları saklıdır.',
  };

  const statusMap: Record<string, { label: string; color: string; desc: string }> = {
    PENDING: { label: 'Sipariş Alındı', color: 'bg-amber-100 text-amber-800', desc: 'Ödeme ve sipariş teyidi bekleniyor.' },
    PREPARING: { label: 'Hazırlanıyor', color: 'bg-sky-100 text-sky-800', desc: 'Ürünleriniz özenle paketleniyor.' },
    SHIPPED: { label: 'Kargoya Verildi', color: 'bg-indigo-100 text-indigo-800', desc: 'Kargonuz yola çıktı, takip edebilirsiniz.' },
    DELIVERED: { label: 'Teslim Edildi', color: 'bg-emerald-100 text-emerald-800', desc: 'Siparişiniz başarıyla teslim edilmiştir.' },
    CANCELLED: { label: 'İptal Edildi', color: 'bg-rose-100 text-rose-800', desc: 'Siparişiniz iptal edilmiştir.' },
  };

  const items = order ? JSON.parse(order.itemsJson || '[]') : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6]">
      <TopBar settings={defaultSetting} />
      <Navbar categories={categories} siteSetting={defaultSetting} />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-8">
        
        {/* Search Header */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-sm">
            <Package className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
            Sipariş ve Kargo Takibi
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm max-w-md mx-auto">
            Sipariş numaranızı girerek kargo durumunuzu anlık olarak sorgulayabilirsiniz.
          </p>

          <form action="/siparis-takip" method="GET" className="max-w-md mx-auto pt-2 flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                name="no"
                defaultValue={no || ''}
                placeholder="Örn: KOB-2026-10492"
                required
                className="w-full pl-10 pr-4 py-3 bg-white border border-stone-200 rounded-2xl text-xs sm:text-sm font-mono focus:ring-2 focus:ring-emerald-700 outline-none shadow-sm"
              />
            </div>
            <button
              type="submit"
              className="bg-[#143229] hover:bg-[#1b4337] text-white font-bold px-6 py-3 rounded-2xl text-xs sm:text-sm transition shadow-md"
            >
              Sorgula
            </button>
          </form>
        </div>

        {/* Order Details View */}
        {no && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xl space-y-6">
            {!order ? (
              <div className="text-center py-8 space-y-2">
                <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
                <h3 className="font-bold text-stone-900 text-sm">Sipariş Bulunamadı</h3>
                <p className="text-xs text-stone-500">
                  <strong>"{no}"</strong> numaralı bir sipariş sistemimizde kayıtlı değil. Lütfen numarayı kontrol ediniz.
                </p>
              </div>
            ) : (
              <>
                {/* Status Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-stone-50 border border-stone-200">
                  <div>
                    <span className="text-[11px] text-stone-400 font-medium">Sipariş Numarası</span>
                    <h3 className="text-base font-bold font-mono text-stone-900">{order.orderNumber}</h3>
                    <p className="text-xs text-stone-500">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="flex flex-col sm:items-end">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusMap[order.orderStatus]?.color || 'bg-stone-100'}`}>
                      {statusMap[order.orderStatus]?.label || order.orderStatus}
                    </span>
                    <span className="text-[11px] text-stone-500 mt-1">
                      {statusMap[order.orderStatus]?.desc}
                    </span>
                  </div>
                </div>

                {/* Cargo Tracking Number if Shipped */}
                {order.trackingNumber && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Truck className="w-6 h-6 text-emerald-800" />
                      <div>
                        <h4 className="text-xs font-bold text-emerald-950">
                          {order.cargoCompany} Kargo Takip Kodu
                        </h4>
                        <p className="text-xs font-mono text-emerald-800 font-bold">{order.trackingNumber}</p>
                      </div>
                    </div>
                    <span className="text-xs bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-xl">
                      Kargoda
                    </span>
                  </div>
                )}

                {/* Items */}
                <div className="space-y-3">
                  <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider">
                    Sipariş İçeriği ({items.length} Ürün)
                  </h4>
                  <div className="divide-y divide-stone-100 border border-stone-200 rounded-2xl overflow-hidden">
                    {items.map((item: any, idx: number) => (
                      <div key={idx} className="p-3.5 flex items-center gap-3 bg-white">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-12 h-14 object-cover rounded-xl bg-stone-100 border border-stone-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-xs font-bold text-stone-900 truncate">{item.title}</h5>
                          {item.variant && <p className="text-[11px] text-stone-500">{item.variant}</p>}
                          <p className="text-[11px] text-stone-500">{item.quantity} Adet</p>
                        </div>
                        <span className="text-xs font-bold text-stone-900">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery Address & Totals */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-100 text-xs">
                  <div>
                    <h5 className="font-bold text-stone-900 mb-1">Teslimat Adresi</h5>
                    <p className="text-stone-600 font-medium">{order.customerName}</p>
                    <p className="text-stone-500 mt-0.5">{order.fullAddress}</p>
                    <p className="text-stone-500">{order.district} / {order.city}</p>
                    <p className="text-stone-500">{order.customerPhone}</p>
                  </div>
                  <div className="space-y-1 sm:text-right">
                    <h5 className="font-bold text-stone-900 mb-1">Ödeme Bilgisi</h5>
                    <p className="text-stone-600">Yöntem: <strong>{order.paymentMethod}</strong></p>
                    <p className="text-stone-600">Durum: <strong className="text-emerald-700">{order.paymentStatus}</strong></p>
                    <p className="text-base font-extrabold text-[#143229] pt-2">
                      Toplam: {formatPrice(order.totalAmount)}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </main>

      <Footer siteSetting={defaultSetting} categories={categories} />
    </div>
  );
}
