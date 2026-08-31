import React from 'react';
import { prisma } from '@/lib/prisma';
import TopBar from '@/components/storefront/TopBar';
import Navbar from '@/components/storefront/Navbar';
import ProductCard from '@/components/storefront/ProductCard';
import Footer from '@/components/storefront/Footer';
import FloatingWidgets from '@/components/storefront/FloatingWidgets';
import Link from 'next/link';
import { Filter, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export const revalidate = 0;

interface ProductsPageProps {
  searchParams: {
    kategori?: string;
    q?: string;
    sort?: string;
    minPrice?: string;
    maxPrice?: string;
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { kategori, q, sort, minPrice, maxPrice } = searchParams;

  const [siteSetting, categories] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: 'default' } }),
    prisma.category.findMany({ orderBy: { orderIndex: 'asc' } }),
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

  // Build where filter
  const whereClause: any = { isActive: true };

  if (kategori) {
    whereClause.category = { slug: kategori };
  }

  if (q) {
    whereClause.OR = [
      { title: { contains: q } },
      { description: { contains: q } },
      { sku: { contains: q } },
    ];
  }

  if (minPrice || maxPrice) {
    whereClause.price = {};
    if (minPrice) whereClause.price.gte = parseFloat(minPrice);
    if (maxPrice) whereClause.price.lte = parseFloat(maxPrice);
  }

  // Sorting
  let orderByClause: any = { createdAt: 'desc' };
  if (sort === 'price_asc') orderByClause = { price: 'asc' };
  if (sort === 'price_desc') orderByClause = { price: 'desc' };
  if (sort === 'featured') orderByClause = { isFeatured: 'desc' };

  const products = await prisma.product.findMany({
    where: whereClause,
    include: {
      category: true,
      variants: true,
    },
    orderBy: orderByClause,
  });

  const activeCategory = categories.find((c) => c.slug === kategori);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6]">
      <TopBar settings={defaultSetting} />
      <Navbar categories={categories} siteSetting={defaultSetting} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        
        {/* Breadcrumb & Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-stone-500 mb-2">
            <Link href="/" className="hover:text-emerald-800">Ana Sayfa</Link>
            <span>/</span>
            <Link href="/urunler" className="hover:text-emerald-800">Ürünler</Link>
            {activeCategory && (
              <>
                <span>/</span>
                <span className="font-bold text-stone-900">{activeCategory.name}</span>
              </>
            )}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                {activeCategory ? activeCategory.name : q ? `"${q}" Arama Sonuçları` : 'Tüm Koleksiyon'}
              </h1>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Toplam <strong>{products.length}</strong> ürün listeleniyor
              </p>
            </div>

            {/* Sort & Filter pills */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-stone-200 shadow-sm text-xs font-semibold">
                <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" />
                <span className="text-stone-500">Sırala:</span>
                <Link
                  href={`/urunler?${new URLSearchParams({ ...searchParams, sort: 'featured' })}`}
                  className={`hover:text-emerald-800 ${sort === 'featured' || !sort ? 'text-emerald-800 font-bold' : 'text-stone-600'}`}
                >
                  Öne Çıkanlar
                </Link>
                <span className="text-stone-300">|</span>
                <Link
                  href={`/urunler?${new URLSearchParams({ ...searchParams, sort: 'price_asc' })}`}
                  className={`hover:text-emerald-800 ${sort === 'price_asc' ? 'text-emerald-800 font-bold' : 'text-stone-600'}`}
                >
                  En Düşük Fiyat
                </Link>
                <span className="text-stone-300">|</span>
                <Link
                  href={`/urunler?${new URLSearchParams({ ...searchParams, sort: 'price_desc' })}`}
                  className={`hover:text-emerald-800 ${sort === 'price_desc' ? 'text-emerald-800 font-bold' : 'text-stone-600'}`}
                >
                  En Yüksek Fiyat
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Layout: Left Sidebar Filter + Right Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Category Filter */}
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-stone-900 flex items-center gap-2">
                <Filter className="w-4 h-4 text-emerald-800" />
                <span>Kategoriler</span>
              </h3>

              <div className="space-y-1.5">
                <Link
                  href="/urunler"
                  className={`block px-3 py-2 rounded-xl text-xs font-semibold transition ${
                    !kategori
                      ? 'bg-emerald-50 text-emerald-900 font-bold'
                      : 'text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  Tüm Kategoriler
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/urunler?kategori=${cat.slug}`}
                    className={`block px-3 py-2 rounded-xl text-xs font-semibold transition ${
                      kategori === cat.slug
                        ? 'bg-emerald-50 text-emerald-900 font-bold'
                        : 'text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Quality badge banner */}
            <div className="bg-gradient-to-br from-[#143229] to-[#204e40] p-6 rounded-2xl text-white space-y-3">
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                %100 Doğal Dokular
              </span>
              <h4 className="text-base font-bold leading-snug">
                Nefes alan kumaşlarla gardırobunuzu yenileyin.
              </h4>
              <p className="text-xs text-stone-300">
                750 TL ve üzeri tüm siparişlerde aynı gün ücretsiz kargo fırsatı.
              </p>
            </div>
          </div>

          {/* Right Product Grid */}
          <div className="lg:col-span-3">
            {products.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-stone-200">
                <p className="text-stone-500 font-medium text-sm">
                  Aradığınız kriterlere uygun ürün bulunamadı.
                </p>
                <Link
                  href="/urunler"
                  className="mt-4 inline-block bg-[#143229] text-white px-6 py-2.5 rounded-xl text-xs font-bold"
                >
                  Tüm Ürünleri Göster
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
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
