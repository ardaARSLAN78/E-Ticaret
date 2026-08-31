import React from 'react';
import { prisma } from '@/lib/prisma';
import TopBar from '@/components/storefront/TopBar';
import Navbar from '@/components/storefront/Navbar';
import Footer from '@/components/storefront/Footer';
import Link from 'next/link';
import { CheckCircle2, Package, ArrowRight, Printer, ShieldCheck } from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';
import OrderConfetti from '@/components/storefront/OrderConfetti';

export const revalidate = 0;

interface OrderSuccessPageProps {
  searchParams: {
    no?: string;
  };
}

export default async function OrderSuccessPage({ searchParams }: OrderSuccessPageProps) {
  const { no } = searchParams;

  const [siteSetting, categories, order, havaleIntegration] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: 'default' } }),
    prisma.category.findMany({ orderBy: { orderIndex: 'asc' } }),
    no ? prisma.order.findUnique({ where: { orderNumber: no } }) : null,
    prisma.integration.findUnique({ where: { id: 'HAVALE' } }),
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

  const items = order ? JSON.parse(order.itemsJson || '[]') : [];
  const havaleConfig = havaleIntegration ? JSON.parse(havaleIntegration.configJson || '{}') : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6]">
      <OrderConfetti />
      <TopBar settings={defaultSetting} />
      <Navbar categories={categories} siteSetting={defaultSetting} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200/80 shadow-xl space-y-8">
          
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
              Siparişiniz Başarıyla Alındı!
            </h1>
            <p className="text-stone-600 text-sm max-w-md mx-auto">
              Teşekkür ederiz. Sipariş özetiniz ve kargo takip bilgileriniz <strong>{order?.customerEmail || 'e-posta adresinize'}</strong> gönderildi.
            </p>
          </div>

          {/* Order Info Card */}
          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-stone-400 block mb-0.5">Sipariş No</span>
              <strong className="text-stone-900 font-mono text-sm">{order?.orderNumber || no || 'KOB-2026'}</strong>
            </div>
            <div>
              <span className="text-stone-400 block mb-0.5">Tarih</span>
              <strong className="text-stone-900">{formatDate(order?.createdAt || new Date())}</strong>
            </div>
            <div>
              <span className="text-stone-400 block mb-0.5">Ödeme Yöntemi</span>
              <strong className="text-emerald-800">{order?.paymentMethod || 'Kredi Kartı'}</strong>
            </div>
            <div>
              <span className="text-stone-400 block mb-0.5">Toplam Tutar</span>
              <strong className="text-[#143229] font-extrabold text-sm">{formatPrice(order?.totalAmount || 0)}</strong>
            </div>
          </div>

          {/* Havale Warning if payment is Havale */}
          {order?.paymentMethod === 'HAVALE' && havaleConfig?.bankAccounts && (
            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-3">
              <p className="font-bold text-sm">⚠️ Havale / EFT Bilgilendirmesi:</p>
              <p>
                Lütfen <strong>{formatPrice(order.totalAmount)}</strong> tutarı aşağıdaki banka hesabımıza açıklama alanına <strong>{order.orderNumber}</strong> yazarak gönderiniz.
              </p>
              <div className="space-y-1.5 pt-2">
                {havaleConfig.bankAccounts.slice(0, 2).map((acc: any, idx: number) => (
                  <div key={idx} className="p-2.5 bg-white rounded-xl border border-amber-200 font-mono">
                    <strong>{acc.bankName}</strong> ({acc.accountHolder}) &bull; {acc.iban}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Order Items Table */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-stone-900">Sipariş Edilen Ürünler</h3>
            <div className="divide-y divide-stone-100 border border-stone-200 rounded-2xl overflow-hidden">
              {items.map((item: any, idx: number) => (
                <div key={idx} className="p-4 flex items-center gap-4 bg-white">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-14 h-16 object-cover rounded-xl bg-stone-100 border border-stone-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-stone-900 truncate">{item.title}</h4>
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

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-stone-100">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-emerald-800"
            >
              &larr; Alışverişe Devam Et
            </Link>

            <div className="flex gap-3">
              <Link
                href={`/siparis-takip?no=${order?.orderNumber || no}`}
                className="inline-flex items-center gap-2 bg-[#143229] hover:bg-[#1b4337] text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition"
              >
                <Package className="w-4 h-4" />
                <span>Siparişimi Takip Et</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer siteSetting={defaultSetting} categories={categories} />
    </div>
  );
}
