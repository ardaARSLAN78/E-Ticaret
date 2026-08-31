import React from 'react';
import { prisma } from '@/lib/prisma';
import TopBar from '@/components/storefront/TopBar';
import Navbar from '@/components/storefront/Navbar';
import Footer from '@/components/storefront/Footer';
import FloatingWidgets from '@/components/storefront/FloatingWidgets';
import ContactFormClient from '@/components/storefront/ContactFormClient';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const revalidate = 0;

export default async function ContactPage() {
  const [siteSetting, categories, branches] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: 'default' } }),
    prisma.category.findMany({ orderBy: { orderIndex: 'asc' } }),
    prisma.branch.findMany({ where: { isActive: true } }),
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

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6]">
      <TopBar settings={defaultSetting} />
      <Navbar categories={categories} siteSetting={defaultSetting} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Bize Ulaşın
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            İletişim & Şubelerimiz
          </h1>
          <p className="text-stone-500 text-sm">
            Her türlü soru, toptan alım veya öneriniz için bize dilediğiniz kanaldan ulaşabilirsiniz.
          </p>
        </div>

        {/* Top 3 Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-stone-900">Müşteri Destek Hattı</h3>
              <p className="text-xs text-stone-500 mt-0.5">Hafta içi 09:00 - 18:00</p>
              <a href={`tel:${defaultSetting.phone.replace(/\s+/g, '')}`} className="text-xs font-extrabold text-emerald-800 mt-2 block hover:underline">
                {defaultSetting.phone}
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-stone-900">E-Posta İletişim</h3>
              <p className="text-xs text-stone-500 mt-0.5">24 saat içinde dönüş yapılır</p>
              <a href={`mailto:${defaultSetting.email}`} className="text-xs font-extrabold text-emerald-800 mt-2 block hover:underline">
                {defaultSetting.email}
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-stone-900">Genel Merkez</h3>
              <p className="text-xs text-stone-500 mt-0.5">{defaultSetting.address}</p>
            </div>
          </div>
        </div>

        {/* Contact Form & Branches Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-stone-200/80 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold text-stone-900">Bize Mesaj Gönderin</h3>
              <p className="text-xs text-stone-500 mt-1">
                Formu doldurduğunuzda mesajınız doğrudan yönetim paneli Gelen Kutusu'na iletilir.
              </p>
            </div>
            <ContactFormClient />
          </div>

          {/* Branches */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-stone-900">Showroom ve Mağazalarımız</h3>
            {branches.map((b) => (
              <div key={b.id} className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-stone-900">{b.title}</h4>
                  <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded">
                    {b.city} / {b.district}
                  </span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">{b.address}</p>
                <div className="flex items-center gap-4 text-[11px] text-stone-500 pt-1">
                  <span>📞 {b.phone}</span>
                  <span>⏰ {b.workingHours}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <FloatingWidgets
        whatsappNumber={defaultSetting.whatsapp}
        phoneNumber={defaultSetting.phone}
      />
      <Footer siteSetting={defaultSetting} categories={categories} />
    </div>
  );
}
