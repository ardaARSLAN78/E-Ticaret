'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import ProductCard from '@/components/storefront/ProductCard';
import { ArrowRight, Sparkles, Star } from 'lucide-react';

interface HomePageClientProps {
  featuredProducts: any[];
  categories: any[];
  blogPosts: any[];
}

export default function HomePageClient({
  featuredProducts,
  categories,
  blogPosts,
}: HomePageClientProps) {
  const { t, translateCategory } = useStore();

  return (
    <>
      {/* 4. Featured Products Section */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-900 text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            <span>{t('section.featured.tag')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 tracking-tight">
            {t('section.featured.title')}
          </h2>
          <p className="text-stone-500 text-sm sm:text-base">
            {t('section.featured.sub')}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Products CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/urunler"
            className="inline-flex items-center gap-2 bg-stone-900 hover:bg-[#143229] text-white font-bold px-8 py-3.5 rounded-2xl shadow-md transition-all hover:scale-105 active:scale-95 text-sm"
          >
            <span>{t('section.featured.all')} ({featuredProducts.length}+)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5. Category Showcase Grid */}
      <section className="py-16 bg-white border-y border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                {t('section.categories.tag')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-1">
                {t('section.categories.title')}
              </h2>
            </div>
            <Link
              href="/urunler"
              className="text-xs sm:text-sm font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 group"
            >
              <span>{t('section.categories.all')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/urunler?kategori=${category.slug}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-stone-100 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={category.imageUrl || 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600'}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white transition-all group-hover:bg-white/20">
                  <h3 className="text-lg font-bold">{translateCategory(category.slug || category.name)}</h3>
                  <p className="text-xs text-stone-200 line-clamp-1 mt-0.5">
                    {category.description || 'Koleksiyonu keşfet'}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Customer Testimonials Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            {t('section.reviews.tag')}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-1">
            {t('section.reviews.title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Zeynep Kaya',
              role: 'İstanbul / Doğrulanmış Müşteri',
              comment: 'Keten gömleklerin dokusu inanılmaz kaliteli! Yıkandıktan sonra hiçbir bozulma veya çekme olmadı. Kargom 24 saatte elime ulaştı.',
              rating: 5,
            },
            {
              name: 'Murat Arslan',
              role: 'İzmir / Doğrulanmış Müşteri',
              comment: 'Ev tekstili için aldığımız pamuk saten nevresim takımı lüks otel konforunu evimize getirdi. Paketleme ve koku detayları çok özenliydi.',
              rating: 5,
            },
            {
              name: 'Ebru Demir',
              role: 'Ankara / Doğrulanmış Müşteri',
              comment: 'Hem kredi kartına peşin fiyatına taksit avantajı hem de WhatsApp destek ekibinin beden seçiminde yardımcı olması harikaydı. Teşekkürler!',
              rating: 5,
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-stone-600 text-sm leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>
              <div className="pt-4 border-t border-stone-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-900">{item.name}</h4>
                  <p className="text-xs text-stone-400">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Blog Highlights */}
      {blogPosts.length > 0 && (
        <section className="py-16 bg-white border-t border-stone-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  {t('section.blog.tag')}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-1">
                  {t('section.blog.title')}
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-xs sm:text-sm font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
              >
                <span>{t('section.blog.all')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-stone-50 rounded-2xl overflow-hidden border border-stone-200/70 hover:border-emerald-700/50 hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-stone-200">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
                        {post.category}
                      </span>
                      <h3 className="text-base font-bold text-stone-900 group-hover:text-[#143229] transition-colors mt-1">
                        {post.title}
                      </h3>
                      <p className="text-xs text-stone-600 line-clamp-2 mt-2 leading-relaxed">
                        {post.summary}
                      </p>
                    </div>
                    <div className="text-xs font-bold text-emerald-800 flex items-center gap-1 pt-2">
                      <span>{t('section.blog.readMore')}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
