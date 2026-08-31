'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { 
  ShoppingBag, 
  Heart, 
  Star, 
  Truck, 
  RefreshCw, 
  ShieldCheck, 
  MessageCircle, 
  Share2, 
  Check, 
  Plus, 
  Minus,
  Sparkles
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface ProductDetailClientProps {
  product: any;
  whatsappNumber: string;
}

export default function ProductDetailClient({ product, whatsappNumber }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, wishlist, toggleWishlist, addToast } = useStore();

  const images: string[] = (() => {
    try {
      return JSON.parse(product.images || '[]');
    } catch {
      return ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800'];
    }
  })();

  const specs: Record<string, string> = (() => {
    try {
      return JSON.parse(product.specs || '{}');
    } catch {
      return {};
    }
  })();

  const variants = product.variants || [];
  const [selectedVariantId, setSelectedVariantId] = useState<string>(variants[0]?.id || '');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews' | 'shipping'>('desc');

  // Review Form state
  const [reviewerName, setReviewerName] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [localReviews, setLocalReviews] = useState<any[]>(product.reviews || []);

  const activeVariant = variants.find((v: any) => v.id === selectedVariantId) || variants[0];
  const currentPrice = (product.discountPrice || product.price) + (activeVariant?.priceModifier || 0);
  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const isFavorited = wishlist.some((w) => w.productId === product.id);

  const handleAddToCart = () => {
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
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/odeme');
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) return;

    setIsSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          userName: reviewerName,
          comment: reviewComment,
          rating: reviewRating,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setLocalReviews([data.review, ...localReviews]);
        setReviewerName('');
        setReviewComment('');
        addToast('Yorumunuz başarıyla yayınlandı!', 'success');
      }
    } catch {
      addToast('Yorum kaydedilirken bir hata oluştu.', 'error');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const cleanWhatsapp = whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        
        {/* Left: Product Images Gallery (5 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-stone-100 border border-stone-200/80 shadow-md">
            <img
              src={images[selectedImageIndex] || images[0]}
              alt={product.title}
              className="w-full h-full object-cover object-center"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-rose-600 text-white text-xs font-extrabold rounded-xl shadow-md">
                %{discountPercent} İndirim
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-24 rounded-2xl overflow-hidden border-2 transition shrink-0 ${
                    selectedImageIndex === idx
                      ? 'border-[#143229] shadow-md scale-105'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Controls (7 Cols) */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            
            {/* Top Category & SKU */}
            <div className="flex items-center justify-between text-xs text-stone-500">
              <span className="font-bold text-emerald-800 uppercase tracking-wider">
                {product.category?.name}
              </span>
              <span className="font-mono">SKU: {activeVariant?.sku || product.sku}</span>
            </div>

            {/* Product Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
              {product.title}
            </h1>

            {/* Reviews summary */}
            <div className="flex items-center gap-3 text-xs">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-stone-500 font-medium">
                ({localReviews.length > 0 ? `${localReviews.length} değerlendirme` : 'Yeni ürün'})
              </span>
            </div>

            {/* Price Box */}
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-[#143229]">
                {formatPrice(currentPrice)}
              </span>
              {product.discountPrice && (
                <span className="text-base text-stone-400 line-through">
                  {formatPrice(product.price)}
                </span>
              )}
              <span className="ml-auto text-xs text-emerald-700 font-bold bg-emerald-100 px-2.5 py-1 rounded-lg">
                KDV Dahil
              </span>
            </div>

            {/* Short description */}
            <p className="text-stone-600 text-sm leading-relaxed">
              {product.shortDescription || product.description}
            </p>

            {/* Variant Matrix (Color & Size Selection) */}
            {variants.length > 0 && (
              <div className="space-y-3 pt-2">
                <label className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center justify-between">
                  <span>Seçenekler:</span>
                  <span className="text-stone-500 font-normal">
                    {activeVariant?.color && `Renk: ${activeVariant.color}`} {activeVariant?.size && `| Beden: ${activeVariant.size}`}
                  </span>
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {variants.map((v: any) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition ${
                        selectedVariantId === v.id
                          ? 'bg-[#143229] text-white border-[#143229] shadow-md'
                          : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {v.color && `${v.color} - `}{v.size || v.sku}
                      {v.stock <= 3 && v.stock > 0 && (
                        <span className="ml-1 text-amber-300 font-normal text-[10px]">
                          (Son {v.stock})
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock status indicator */}
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Stokta Var &bull; 24 Saatte Kargoda</span>
            </div>
          </div>

          {/* Action Buttons: Quantity, Add to Cart, Buy Now, Wishlist */}
          <div className="space-y-4 pt-4 border-t border-stone-200">
            <div className="flex items-center gap-3">
              {/* Quantity */}
              <div className="flex items-center border border-stone-200 rounded-2xl bg-white shadow-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-stone-600 hover:bg-stone-100 rounded-l-2xl transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-extrabold text-stone-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-stone-600 hover:bg-stone-100 rounded-r-2xl transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 bg-[#143229] hover:bg-[#1a4034] text-white font-bold text-sm rounded-2xl shadow-lg flex items-center justify-center gap-2 transition hover:scale-[1.01] active:scale-95"
              >
                <ShoppingBag className="w-5 h-5 text-emerald-300" />
                <span>Sepete Ekle</span>
              </button>

              {/* Buy Now Button */}
              <button
                onClick={handleBuyNow}
                className="py-3.5 px-6 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm rounded-2xl shadow-md transition hover:scale-[1.01] active:scale-95"
              >
                Hemen Al
              </button>

              {/* Wishlist Button */}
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
                className={`p-3.5 rounded-2xl border transition ${
                  isFavorited
                    ? 'bg-rose-50 border-rose-200 text-rose-500'
                    : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
                title="Favorilere Ekle"
              >
                <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Direct WhatsApp Product Inquiry */}
            <a
              href={`https://wa.me/${cleanWhatsapp}?text=Merhaba,%20"${encodeURIComponent(product.title)}"%20ürünü%20hakkında%20bilgi%20almak%20istiyorum.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl border border-emerald-300 bg-emerald-50/50 hover:bg-emerald-50 text-emerald-900 text-xs font-bold flex items-center justify-center gap-2 transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Bu Ürün Hakkında WhatsApp'tan Danışın</span>
            </a>

            {/* Trust Points */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] text-stone-500">
              <div className="flex items-center gap-1.5 p-2 rounded-xl bg-stone-50">
                <Truck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Hızlı Kargo</span>
              </div>
              <div className="flex items-center gap-1.5 p-2 rounded-xl bg-stone-50">
                <RefreshCw className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>14 Gün İade</span>
              </div>
              <div className="flex items-center gap-1.5 p-2 rounded-xl bg-stone-50">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Güvenli Ödeme</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section: Açıklama, Özellikler, Müşteri Yorumları, Kargo */}
      <div className="mt-16 bg-white rounded-3xl border border-stone-200/80 shadow-sm overflow-hidden">
        {/* Tab Headers */}
        <div className="flex border-b border-stone-200 bg-stone-50/70 overflow-x-auto no-scrollbar">
          {[
            { id: 'desc', label: 'Ürün Açıklaması' },
            { id: 'specs', label: 'Teknik Özellikler' },
            { id: 'reviews', label: `Değerlendirmeler (${localReviews.length})` },
            { id: 'shipping', label: 'Kargo ve İade Bilgileri' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-4 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors border-b-2 -mb-[2px] ${
                activeTab === tab.id
                  ? 'border-[#143229] text-[#143229] bg-white'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="p-6 sm:p-10">
          {activeTab === 'desc' && (
            <div className="prose prose-stone max-w-none text-stone-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {product.description}
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-xl">
              <table className="w-full text-xs sm:text-sm">
                <tbody>
                  {Object.entries(specs).map(([key, val], idx) => (
                    <tr key={key} className={idx % 2 === 0 ? 'bg-stone-50' : 'bg-white'}>
                      <td className="py-3 px-4 font-bold text-stone-900 w-1/3">{key}</td>
                      <td className="py-3 px-4 text-stone-600">{val}</td>
                    </tr>
                  ))}
                  {Object.keys(specs).length === 0 && (
                    <tr>
                      <td className="py-3 px-4 text-stone-500 italic">
                        Bu ürün için özel teknik özellik belirtilmemiştir.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8">
              {/* Existing Reviews List */}
              <div className="space-y-4">
                {localReviews.map((r: any) => (
                  <div key={r.id} className="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-900">{r.userName}</span>
                      <div className="flex text-amber-400">
                        {[...Array(r.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{r.comment}</p>
                  </div>
                ))}
                {localReviews.length === 0 && (
                  <p className="text-xs text-stone-500 italic">
                    Henüz değerlendirme yapılmamış. İlk yorumu siz yapın!
                  </p>
                )}
              </div>

              {/* Add Review Form */}
              <div className="pt-6 border-t border-stone-200">
                <h4 className="text-sm font-bold text-stone-900 mb-4">Ürünü Değerlendirin</h4>
                <form onSubmit={handleReviewSubmit} className="space-y-4 max-w-lg">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-stone-700 block mb-1">Adınız Soyadınız</label>
                      <input
                        type="text"
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        placeholder="Örn: Ayşe Yılmaz"
                        required
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-700 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-stone-700 block mb-1">Puanınız</label>
                      <select
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-700 outline-none bg-white"
                      >
                        <option value="5">⭐⭐⭐⭐⭐ (5 Yıldız - Mükemmel)</option>
                        <option value="4">⭐⭐⭐⭐ (4 Yıldız - Çok İyi)</option>
                        <option value="3">⭐⭐⭐ (3 Yıldız - Orta)</option>
                        <option value="2">⭐⭐ (2 Yıldız - Zayıf)</option>
                        <option value="1">⭐ (1 Yıldız - Kötü)</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-stone-700 block mb-1">Yorumunuz</label>
                    <textarea
                      rows={3}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Ürün kumaşı, kalıbı ve duruşu hakkındaki fikirlerinizi paylaşın..."
                      required
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-700 outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmittingReview}
                    className="px-6 py-2.5 bg-[#143229] hover:bg-[#1b4337] text-white text-xs font-bold rounded-xl transition"
                  >
                    {isSubmittingReview ? 'Kaydediliyor...' : 'Yorumu Gönder'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-4 text-xs sm:text-sm text-stone-600 leading-relaxed">
              <p>
                <strong>Teslimat Süresi:</strong> Hafta içi saat 15:00'e kadar verilen siparişler aynı gün anlaşmalı kargo firmalarımıza teslim edilir. Teslimat süresi ortalama 1-2 iş günüdür.
              </p>
              <p>
                <strong>Kargo Ücreti:</strong> 750 TL ve üzeri tüm alışverişlerde kargo tamamen ücretsizdir.
              </p>
              <p>
                <strong>İade ve Değişim:</strong> Ürünü teslim aldığınız tarihten itibaren 14 gün içinde faturasıyla birlikte ücretsiz olarak iade edebilirsiniz.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
