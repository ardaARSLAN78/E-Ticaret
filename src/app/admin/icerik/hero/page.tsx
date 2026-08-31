import React from 'react';
import { prisma } from '@/lib/prisma';
import HeroManagerClient from '@/components/admin/HeroManagerClient';

export const revalidate = 0;

export default async function AdminHeroPage() {
  const [heroSection, trustBadges] = await Promise.all([
    prisma.heroSection.findUnique({ where: { id: 'default' } }),
    prisma.trustBadge.findMany({ orderBy: { orderIndex: 'asc' } }),
  ]);

  return (
    <HeroManagerClient
      initialHero={
        heroSection || {
          topLabel: 'Linora Tekstil',
          title: 'Kumaştan yaşam alanına',
          description: 'Hazır giyim ve ev tekstili ürünlerimizi keşfedin. Görseller yakında; içerik ve stok hazır.',
          primaryBtnText: 'Alışverişe Başla',
          primaryBtnLink: '/urunler',
          secondaryBtnText: 'Hakkımızda',
          secondaryBtnLink: '/sayfa/hakkimizda',
          imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
          isActive: true,
        }
      }
      initialBadges={trustBadges}
    />
  );
}
