'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { X, ShoppingBag, Heart, Star, Check, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, wishlist, toggleWishlist } = useStore();
  const [selectedVariantIndex, setSelectedVariantIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const images: string[] = (() => {
    try {
      return JSON.parse(product.images || '[]');
    } catch {
      return ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600'];
    }
  })();

  const variants = product.variants || [];
  const activeVariant = variants[selectedVariantIndex];

  const currentPrice = (product.discountPrice || product.price) + (activeVariant?.priceModifier || 0);
  const isFavorited = wishlist.some((w) => w.productId === product.id);

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      variantId: activeVariant?.id,
      title: product.title,
      slug: product.slug,
      sku: activeVariant?.sku || product.sku,
      color: activeVariant?.color || undefined,
      size: activeVariant?.size || undefined,
      price: currentPrice,
      originalPrice: product.price,
      quantity,
      image: images[selectedImageIndex] || images[0],
    });
    setQuickViewProduct(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden border border-stone-200 z-10 grid grid-cols-1 md:grid-cols-2"
        >
          {/* Close button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 z-20 transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Gallery */}
          <div className="p-6 bg-stone-50 flex flex-col items-center justify-center gap-4">
            <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden bg-stone-200 shadow-inner">
              <img
                src={images[selectedImageIndex] || images[0]}
                alt={product.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition ${
                      selectedImageIndex === idx ? 'border-emerald-700 shadow-md' : 'border-transparent opacity-70'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info & Actions */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              {product.category && (
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  {product.category.name}
                </span>
              )}
              <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 leading-snug">
                {product.title}
              </h2>

              {/* Rating stars */}
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-stone-500 font-medium">(4.9/5 - 24 değerlendirme)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 pt-2">
                <span className="text-2xl font-extrabold text-[#143229]">
                  {formatPrice(currentPrice)}
                </span>
                {product.discountPrice && (
                  <span className="text-sm text-stone-400 line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-stone-600 line-clamp-3 leading-relaxed">
                {product.shortDescription || product.description}
              </p>

              {/* Variant Selector */}
              {variants.length > 0 && (
                <div className="space-y-2 pt-2">
                  <label className="text-xs font-bold text-stone-700">Seçenek / Beden:</label>
                  <div className="flex flex-wrap gap-2">
                    {variants.map((v: any, idx: number) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariantIndex(idx)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                          selectedVariantIndex === idx
                            ? 'bg-[#143229] text-white border-[#143229] shadow-sm'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        {v.color && `${v.color} - `}{v.size || v.sku}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quantity & CTA */}
            <div className="space-y-4 pt-4 border-t border-stone-100">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-stone-200 rounded-xl bg-stone-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-stone-600 hover:bg-stone-200 rounded-l-xl text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-bold text-stone-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-stone-600 hover:bg-stone-200 rounded-r-xl text-sm font-bold"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  className="flex-1 py-3 bg-[#143229] hover:bg-[#1a4034] text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition hover:scale-[1.02] active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4 text-emerald-300" />
                  <span>Sepete Ekle ({formatPrice(currentPrice * quantity)})</span>
                </button>

                <button
                  onClick={() => toggleWishlist({
                    productId: product.id,
                    title: product.title,
                    slug: product.slug,
                    price: product.price,
                    discountPrice: product.discountPrice,
                    image: images[0],
                    category: product.category?.name || 'Genel'
                  })}
                  className={`p-3 rounded-xl border transition ${
                    isFavorited
                      ? 'bg-rose-50 border-rose-200 text-rose-500'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="text-center">
                <Link
                  href={`/urun/${product.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:underline"
                >
                  <span>Tüm Detayları ve Yorumları Görüntüle</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
