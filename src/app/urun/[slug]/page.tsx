import React from 'react';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import TopBar from '@/components/storefront/TopBar';
import Navbar from '@/components/storefront/Navbar';
import ProductDetailClient from '@/components/storefront/ProductDetailClient';
import ProductCard from '@/components/storefront/ProductCard';
import Footer from '@/components/storefront/Footer';
import FloatingWidgets from '@/components/storefront/FloatingWidgets';
import Link from 'next/link';

export const revalidate = 0;

interface ProductDetailPageProps {
  params: {
    slug: string;
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = params;

  const [siteSetting, categories, product] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: 'default' } }),
    prisma.category.findMany({ orderBy: { orderIndex: 'asc' } }),
    prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        variants: true,
        reviews: {
          where: { isApproved: true },
          orderBy: { createdAt: 'desc' },
        },
      },
    }),
  ]);

  if (!product) {
    notFound();
  }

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

  // Related products
  const relatedProducts = await prisma.product.findMany({
    where: {
      categoryId: product.categoryId,
      id: { not: product.id },
      isActive: true,
    },
    take: 4,
    include: {
      category: true,
      variants: true,
    },
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6]">
      <TopBar settings={defaultSetting} />
      <Navbar categories={categories} siteSetting={defaultSetting} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-stone-500 mb-6">
          <Link href="/" className="hover:text-emerald-800">Ana Sayfa</Link>
          <span>/</span>
          <Link href="/urunler" className="hover:text-emerald-800">Ürünler</Link>
          <span>/</span>
          {product.category && (
            <>
              <Link href={`/urunler?kategori=${product.category.slug}`} className="hover:text-emerald-800">
                {product.category.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="font-bold text-stone-900 truncate max-w-xs">{product.title}</span>
        </div>

        {/* Product Interactive Detail View */}
        <ProductDetailClient product={product} whatsappNumber={defaultSetting.whatsapp} />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 pt-12 border-t border-stone-200">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Tamamlayıcı Parçalar
              </span>
              <h2 className="text-2xl font-extrabold text-stone-900 mt-1">
                İlginizi Çekebilecek Benzer Ürünler
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>

      <FloatingWidgets
        whatsappNumber={defaultSetting.whatsapp}
        phoneNumber={defaultSetting.phone}
      />
      <Footer siteSetting={defaultSetting} categories={categories} />
    </div>
  );
}
