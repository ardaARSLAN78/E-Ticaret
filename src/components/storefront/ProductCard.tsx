'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { Heart, ShoppingBag, Eye, Check } from 'lucide-react';

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    slug: string;
    sku: string;
    price: number;
    discountPrice?: number | null;
    stock: number;
    isFeatured: boolean;
    isNew: boolean;
    images: string;
    category?: { name: string; slug: string };
    variants?: Array<{
      id: string;
      sku: string;
      color?: string | null;
      size?: string | null;
      stock: number;
    }>;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, wishlist, toggleWishlist, setQuickViewProduct, formatMoney, t } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const images: string[] = (() => {
    try {
      return JSON.parse(product.images || '[]');
    } catch {
      return [];
    }
  })();

  const primaryImage = images[0] || 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600';
  const secondaryImage = images[1] || primaryImage;

  const isFavorited = wishlist.some((w) => w.productId === product.id);
  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const currentPrice = product.discountPrice || product.price;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const firstVariant = product.variants?.[0];

    addToCart({
      productId: product.id,
      variantId: firstVariant?.id,
      title: product.title,
      slug: product.slug,
      sku: firstVariant?.sku || product.sku,
      color: firstVariant?.color || undefined,
      size: firstVariant?.size || undefined,
      price: currentPrice,
      originalPrice: product.price,
      quantity: 1,
      image: primaryImage,
    });

    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({
      productId: product.id,
      title: product.title,
      slug: product.slug,
      price: product.price,
      discountPrice: product.discountPrice,
      image: primaryImage,
      category: product.category?.name || 'Genel',
    });
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-white rounded-2xl overflow-hidden border border-stone-200/80 hover:border-emerald-700/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
    >
      {/* Product Image Area */}
      <div className="relative aspect-[3/4] bg-stone-100 overflow-hidden">
        <Link href={`/urun/${product.slug}`} className="block w-full h-full">
          <img
            src={isHovered ? secondaryImage : primaryImage}
            alt={product.title}
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isFeatured && (
            <span className="px-2.5 py-1 bg-[#143229] text-white text-[11px] font-bold rounded-lg shadow-sm">
              {t('product.featured')}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="px-2.5 py-1 bg-rose-600 text-white text-[11px] font-extrabold rounded-lg shadow-sm">
              %{discountPercent} {t('product.discount')}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all z-10 shadow-md ${
            isFavorited
              ? 'bg-rose-50 text-rose-500 hover:bg-rose-100'
              : 'bg-white/90 text-stone-600 hover:text-rose-500 hover:bg-white backdrop-blur-sm'
          }`}
          title="Favorilere Ekle"
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Button */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <button
            onClick={handleQuickView}
            className="w-full py-2.5 bg-white/95 hover:bg-white text-stone-900 font-semibold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 backdrop-blur-md transition hover:scale-[1.02]"
          >
            <Eye className="w-4 h-4 text-emerald-800" />
            <span>{t('product.quickView')}</span>
          </button>
        </div>
      </div>

      {/* Product Information Area */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {product.category && (
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800/80 mb-1 block">
              {product.category.name}
            </span>
          )}
          <Link href={`/urun/${product.slug}`} className="block group-hover:text-[#143229] transition-colors">
            <h3 className="text-sm sm:text-base font-bold text-stone-900 line-clamp-1">
              {product.title}
            </h3>
          </Link>

          {product.variants && product.variants.length > 0 && (
            <div className="flex items-center gap-1 mt-1.5 text-[11px] text-stone-500">
              <span>{product.variants.length} seçenek:</span>
              <div className="flex items-center gap-1 font-medium text-stone-700">
                {Array.from(new Set(product.variants.map((v) => v.color).filter(Boolean))).slice(0, 3).map((color, idx) => (
                  <span key={idx} className="bg-stone-100 px-1.5 py-0.5 rounded text-[10px]">
                    {color}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Price & Add to Cart Button */}
        <div className="mt-4 pt-3 border-t border-stone-100 flex flex-col gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base sm:text-lg font-extrabold text-[#143229]">
              {formatMoney(currentPrice)}
            </span>
            {product.discountPrice && (
              <span className="text-xs text-stone-400 line-through">
                {formatMoney(product.price)}
              </span>
            )}
          </div>

          <button
            onClick={handleQuickAdd}
            disabled={product.stock <= 0}
            className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
              product.stock <= 0
                ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                : addedAnimation
                ? 'bg-emerald-600 text-white'
                : 'bg-[#143229] hover:bg-[#1b4337] text-white shadow-sm hover:shadow-md active:scale-95'
            }`}
          >
            {addedAnimation ? (
              <>
                <Check className="w-4 h-4" />
                <span>{t('cart.added')}</span>
              </>
            ) : product.stock <= 0 ? (
              <span>{t('cart.outOfStock')}</span>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 text-emerald-300" />
                <span>{t('cart.add')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
