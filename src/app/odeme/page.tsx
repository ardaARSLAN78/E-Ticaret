import React from 'react';
import { prisma } from '@/lib/prisma';
import TopBar from '@/components/storefront/TopBar';
import Navbar from '@/components/storefront/Navbar';
import CheckoutClient from '@/components/storefront/CheckoutClient';
import Footer from '@/components/storefront/Footer';

export const revalidate = 0;

export default async function CheckoutPage() {
  const [siteSetting, categories, integrations] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: 'default' } }),
    prisma.category.findMany({ orderBy: { orderIndex: 'asc' } }),
    prisma.integration.findMany({ where: { isActive: true } }),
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

  // Extract payment configs
  const havaleIntegration = integrations.find((i) => i.id === 'HAVALE');
  const kapidaIntegration = integrations.find((i) => i.id === 'KAPIDA');
  const paytrIntegration = integrations.find((i) => i.id === 'PAYTR');
  const iyzicoIntegration = integrations.find((i) => i.id === 'IYZICO');

  const paymentMethods = {
    havale: havaleIntegration ? JSON.parse(havaleIntegration.configJson || '{}') : null,
    kapida: kapidaIntegration ? JSON.parse(kapidaIntegration.configJson || '{}') : null,
    paytr: paytrIntegration ? JSON.parse(paytrIntegration.configJson || '{}') : null,
    iyzico: iyzicoIntegration ? JSON.parse(iyzicoIntegration.configJson || '{}') : null,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6]">
      <TopBar settings={defaultSetting} />
      <Navbar categories={categories} siteSetting={defaultSetting} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        <CheckoutClient paymentMethods={paymentMethods} />
      </main>

      <Footer siteSetting={defaultSetting} categories={categories} />
    </div>
  );
}
