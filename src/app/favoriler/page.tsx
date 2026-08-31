'use client';

import React, { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import Link from 'next/link';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import TopBar from '@/components/storefront/TopBar';
import Navbar from '@/components/storefront/Navbar';
import Footer from '@/components/storefront/Footer';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const [categories, setCategories] = useState([]);
  const [siteSetting, setSiteSetting] = useState<any>({
    siteName: 'Kobi CMS',
    siteSlogan: 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.',
    phone: '+90 (850) 840 25 25',
    email: 'info@linoratextile.com',
    whatsapp: '+90 532 100 20 30',
    address: 'Merkez Mah. Ayazma Cad. No:44 Şişli / İstanbul',
    headerAnnouncement: '✨ Yeni Sezon İndirimleri Başladı! 750 TL Üzeri Kargo Bedava 📦',
    footerText: '© 2026 Kobi CMS E-Ticaret Altyapısı. Tüm hakları saklıdır.',
  });

  useEffect(() => {
    fetch('/api/categories')
      .then((r) => r.json())
      .then((data) => setCategories(data.categories || []))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6]">
      <TopBar settings={siteSetting} />
      <Navbar categories={categories} siteSetting={siteSetting} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 flex items-center gap-3">
            <Heart className="w-8 h-8 text-rose-500 fill-current" />
            <span>Favorilerim ({wishlist.length})</span>
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Beğendiğiniz ve daha sonra satın almak istediğiniz ürünler
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-sm max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-400 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-stone-900 mb-1">Favori Listeniz Boş</h3>
            <p className="text-xs text-stone-500 mb-6">
              Beğendiğiniz ürünlerin üzerindeki kalp ikonuna tıklayarak favorilerinize ekleyebilirsiniz.
            </p>
            <Link
              href="/urunler"
              className="inline-block bg-[#143229] hover:bg-[#1b4337] text-white font-bold text-xs px-6 py-3 rounded-xl transition"
            >
              Ürünleri Keşfet
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((item) => (
              <div
                key={item.productId}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div className="relative aspect-[3/4] bg-stone-100">
                  <Link href={`/urun/${item.slug}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <button
                    onClick={() => toggleWishlist(item)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-rose-500 shadow-md hover:scale-110 transition"
                    title="Favorilerden Çıkar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                      {item.category}
                    </span>
                    <Link href={`/urun/${item.slug}`} className="hover:text-emerald-800">
                      <h4 className="text-xs sm:text-sm font-bold text-stone-900 line-clamp-1 mt-0.5">
                        {item.title}
                      </h4>
                    </Link>
                    <div className="flex items-baseline gap-2 mt-1.5">
                      <span className="text-sm font-extrabold text-[#143229]">
                        {formatPrice(item.discountPrice || item.price)}
                      </span>
                      {item.discountPrice && (
                        <span className="text-[11px] text-stone-400 line-through">
                          {formatPrice(item.price)}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      addToCart({
                        productId: item.productId,
                        title: item.title,
                        slug: item.slug,
                        sku: item.slug,
                        price: item.discountPrice || item.price,
                        originalPrice: item.price,
                        quantity: 1,
                        image: item.image,
                      });
                    }}
                    className="w-full py-2 bg-[#143229] hover:bg-[#1a4034] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Sepete Ekle</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer siteSetting={siteSetting} categories={categories} />
    </div>
  );
}
