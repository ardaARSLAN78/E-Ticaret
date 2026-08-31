'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Tag, 
  Check, 
  Truck 
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const FREE_SHIPPING_THRESHOLD = 750;

export default function CartDrawer() {
  const { 
    cart, 
    isCartOpen, 
    setCartOpen, 
    updateQuantity, 
    removeFromCart, 
    appliedCoupon, 
    applyCoupon,
    formatMoney,
    t
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  const subTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'PERCENT') {
      discountAmount = (subTotal * appliedCoupon.discountValue) / 100;
    } else {
      discountAmount = appliedCoupon.discountValue;
    }
  }

  const shippingCost = subTotal >= FREE_SHIPPING_THRESHOLD || subTotal === 0 ? 0 : 49.90;
  const finalTotal = Math.max(0, subTotal - discountAmount + shippingCost);

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subTotal);
  const progressPercent = Math.min(100, (subTotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (!couponInput.trim()) return;

    setIsApplyingCoupon(true);
    try {
      const res = await fetch(`/api/coupon?code=${encodeURIComponent(couponInput.trim())}`);
      const data = await res.json();
      if (res.ok && data.coupon) {
        if (subTotal < data.coupon.minOrderAmount) {
          setCouponError(`Bu kupon için minimum sepet tutarı ${formatMoney(data.coupon.minOrderAmount)} olmalıdır.`);
        } else {
          applyCoupon(data.coupon);
          setCouponInput('');
        }
      } else {
        setCouponError(data.error || 'Geçersiz veya süresi dolmuş kupon kodu.');
      }
    } catch {
      setCouponError('Kupon sorgulanırken bir hata oluştu.');
    } finally {
      setIsApplyingCoupon(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-stone-900">Alışveriş Sepeti</h2>
                    <p className="text-xs text-stone-500">{cart.length} farklı ürün</p>
                  </div>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress Bar */}
              <div className="bg-emerald-50/60 px-6 py-3 border-b border-emerald-100/80">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900 mb-1.5">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  {remainingForFreeShipping > 0 ? (
                    <span>
                      Ücretsiz kargo için <strong className="text-emerald-700">{formatMoney(remainingForFreeShipping)}</strong> daha ürün ekleyin!
                    </span>
                  ) : (
                    <span className="text-emerald-700 font-bold">
                      🎉 Tebrikler! Ücretsiz kargo hakkı kazandınız.
                    </span>
                  )}
                </div>
                <div className="w-full bg-emerald-200/60 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 divide-y divide-stone-100 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-20 h-20 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-4">
                      <ShoppingBag className="w-10 h-10" />
                    </div>
                    <h3 className="text-base font-bold text-stone-800 mb-1">Sepetiniz Boş</h3>
                    <p className="text-xs text-stone-500 max-w-xs mb-6">
                      Henüz sepetinize bir ürün eklemediniz. Hemen alışverişe başlayın!
                    </p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="bg-[#143229] hover:bg-[#1b4337] text-white font-bold text-xs px-6 py-3 rounded-xl transition"
                    >
                      Ürünleri Keşfet
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={`${item.productId}-${item.variantId}`} className="pt-4 first:pt-0 flex gap-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-20 h-24 object-cover rounded-xl bg-stone-100 border border-stone-200 shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-bold text-stone-900 line-clamp-1">{item.title}</h4>
                            <button
                              onClick={() => removeFromCart(item.productId, item.variantId)}
                              className="text-stone-400 hover:text-rose-600 transition p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          {(item.color || item.size) && (
                            <p className="text-xs text-stone-500 mt-0.5">
                              {item.color && <span>Renk: {item.color} </span>}
                              {item.size && <span>&bull; Beden: {item.size}</span>}
                            </p>
                          )}
                          <p className="text-xs font-bold text-emerald-800 mt-1">
                            {formatMoney(item.price)}
                          </p>
                        </div>

                        {/* Quantity controls */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50 overflow-hidden">
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
                              className="p-1.5 text-stone-600 hover:bg-stone-200 transition"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-bold text-stone-800">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
                              className="p-1.5 text-stone-600 hover:bg-stone-200 transition"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-extrabold text-stone-900">
                            {formatMoney(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer (Summary & Checkout CTA) */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-stone-200 bg-stone-50/80 space-y-4">
                  {/* Coupon Input */}
                  <div>
                    {appliedCoupon ? (
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-100/80 border border-emerald-200 text-emerald-900 text-xs">
                        <div className="flex items-center gap-2">
                          <Tag className="w-4 h-4 text-emerald-700" />
                          <span>
                            <strong>{appliedCoupon.code}</strong> kuponu uygulandı (-{formatMoney(discountAmount)})
                          </span>
                        </div>
                        <button
                          onClick={() => applyCoupon(null)}
                          className="font-bold text-rose-600 hover:underline"
                        >
                          Kaldır
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyCoupon} className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                          <input
                            type="text"
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                            placeholder="Kupon Kodu (Örn: HOSGELDIN10)"
                            className="w-full pl-9 pr-3 py-2 bg-white border border-stone-200 rounded-xl text-xs uppercase font-medium focus:outline-none focus:ring-2 focus:ring-emerald-700"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={isApplyingCoupon || !couponInput.trim()}
                          className="bg-stone-800 hover:bg-stone-900 disabled:opacity-50 text-white font-bold text-xs px-4 py-2 rounded-xl transition"
                        >
                          {isApplyingCoupon ? '...' : 'Uygula'}
                        </button>
                      </form>
                    )}
                    {couponError && (
                      <p className="text-[11px] text-rose-600 mt-1 font-medium">{couponError}</p>
                    )}
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="space-y-1.5 text-xs text-stone-600">
                    <div className="flex justify-between">
                      <span>Ara Toplam</span>
                      <span className="font-semibold text-stone-900">{formatMoney(subTotal)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-700 font-semibold">
                        <span>Kupon İndirimi</span>
                        <span>-{formatMoney(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Kargo Ücreti</span>
                      <span className="font-semibold text-stone-900">
                        {shippingCost === 0 ? (
                          <span className="text-emerald-700 font-bold">Ücretsiz</span>
                        ) : (
                          formatMoney(shippingCost)
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-extrabold text-stone-900 pt-2 border-t border-stone-200">
                      <span>Toplam Tutar</span>
                      <span className="text-[#143229]">{formatMoney(finalTotal)}</span>
                    </div>
                  </div>

                  {/* Checkout CTA */}
                  <Link
                    href="/odeme"
                    onClick={() => setCartOpen(false)}
                    className="w-full py-3.5 bg-[#143229] hover:bg-[#1a4034] text-white font-bold text-sm rounded-2xl shadow-lg flex items-center justify-center gap-2 transition hover:scale-[1.02] active:scale-95"
                  >
                    <span>Siparişi Tamamla</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
