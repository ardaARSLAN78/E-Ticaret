import React from 'react';
import { prisma } from '@/lib/prisma';
import TopBar from '@/components/storefront/TopBar';
import Navbar from '@/components/storefront/Navbar';
import HeroSlider from '@/components/storefront/HeroSlider';
import SecondaryHero from '@/components/storefront/SecondaryHero';
import TrustBadges from '@/components/storefront/TrustBadges';
import HomePageClient from '@/components/storefront/HomePageClient';
import Footer from '@/components/storefront/Footer';
import FloatingWidgets from '@/components/storefront/FloatingWidgets';

export const revalidate = 0; // Dynamic SSR

export default async function HomePage() {
  const [
    siteSetting,
    heroSection,
    mainSliders,
    trustBadges,
    categories,
    featuredProducts,
    blogPosts,
  ] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: 'default' } }),
    prisma.heroSection.findUnique({ where: { id: 'default' } }),
    prisma.mainSlider.findMany({ where: { isActive: true }, orderBy: { orderIndex: 'asc' } }),
    prisma.trustBadge.findMany({ where: { isActive: true }, orderBy: { orderIndex: 'asc' } }),
    prisma.category.findMany({ orderBy: { orderIndex: 'asc' } }),
    prisma.product.findMany({
      where: { isActive: true },
      include: {
        category: true,
        variants: true,
      },
      take: 8,
      orderBy: { isFeatured: 'desc' },
    }),
    prisma.blogPost.findMany({
      where: { isPublished: true },
      take: 3,
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  const defaultSetting = siteSetting || {
    siteName: 'AlgoraQuant',
    siteSlogan: 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.',
    phone: '+90 (850) 840 25 25',
    email: 'info@algoraquant.com',
    whatsapp: '+90 532 100 20 30',
    address: 'Merkez Mah. Ayazma Cad. No:44 Şişli / İstanbul',
    headerAnnouncement: '✨ Yeni Sezon İndirimleri Başladı! 750 TL Üzeri Kargo Bedava 📦',
    footerText: '© 2026 AlgoraQuant E-Ticaret Altyapısı. Tüm hakları saklıdır.',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6]">
      {/* Top Announcement Bar */}
      <TopBar settings={defaultSetting} />

      {/* Main Sticky Navbar */}
      <Navbar categories={categories} siteSetting={defaultSetting} />

      <main className="flex-1">
        {/* 1. Main Hero Slider */}
        <HeroSlider slides={mainSliders} />

        {/* 2. Split Secondary Hero ("Kumaştan yaşam alanına") */}
        {heroSection && <SecondaryHero hero={heroSection} />}

        {/* 3. 4-Card Trust Badges */}
        <TrustBadges badges={trustBadges} />

        {/* 4-7. Reactive Multi-Lingual Sections (Products, Categories, Reviews, Blog) */}
        <HomePageClient
          featuredProducts={featuredProducts}
          categories={categories}
          blogPosts={blogPosts}
        />
      </main>

      {/* Floating WhatsApp, Call & Cookie Consent */}
      <FloatingWidgets
        whatsappNumber={defaultSetting.whatsapp}
        phoneNumber={defaultSetting.phone}
      />

      {/* Footer */}
      <Footer siteSetting={defaultSetting} categories={categories} />
    </div>
  );
}
