'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { 
  ShieldCheck, 
  CreditCard, 
  Building2, 
  Truck, 
  Banknote, 
  Copy, 
  Check, 
  ArrowRight, 
  Lock,
  ShoppingBag
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';

interface CheckoutClientProps {
  paymentMethods: {
    havale: any;
    kapida: any;
    paytr: any;
    iyzico: any;
  };
}

export default function CheckoutClient({ paymentMethods }: CheckoutClientProps) {
  const router = useRouter();
  const { cart, appliedCoupon, clearCart, addToast } = useStore();

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: 'İstanbul',
    district: 'Kadıköy',
    address: '',
    notes: '',
    cargoCompany: 'YURTICI',
    paymentMethod: 'PAYTR', // PAYTR, IYZICO, HAVALE, KAPIDA
    termsAccepted: true,
  });

  // Mock Card State
  const [cardData, setCardData] = useState({
    cardNumber: '4543 **** **** 9012',
    cardHolder: '',
    expiry: '12/28',
    cvv: '849',
  });

  const [copiedIban, setCopiedIban] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'PERCENT') {
      discountAmount = (subTotal * appliedCoupon.discountValue) / 100;
    } else {
      discountAmount = appliedCoupon.discountValue;
    }
  }

  // Havale extra 5% discount if active
  if (formData.paymentMethod === 'HAVALE' && paymentMethods.havale?.discountPercent) {
    discountAmount += (subTotal * paymentMethods.havale.discountPercent) / 100;
  }

  const shippingCost = subTotal >= 750 || subTotal === 0 ? 0 : 49.90;
  const kapidaFee = formData.paymentMethod === 'KAPIDA' ? (paymentMethods.kapida?.additionalFee || 29.90) : 0;
  const totalAmount = Math.max(0, subTotal - discountAmount + shippingCost + kapidaFee);

  const handleCopyIban = (iban: string) => {
    navigator.clipboard.writeText(iban.replace(/\s+/g, ''));
    setCopiedIban(iban);
    addToast('IBAN panoya kopyalandı!', 'success');
    setTimeout(() => setCopiedIban(null), 2000);
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      addToast('Sepetiniz boş!', 'error');
      return;
    }

    if (!formData.fullName || !formData.email || !formData.phone || !formData.address) {
      addToast('Lütfen teslimat ve iletişim alanlarını eksiksiz doldurun.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const orderPayload = {
        customerName: formData.fullName,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        city: formData.city,
        district: formData.district,
        fullAddress: formData.address,
        subTotal,
        shippingCost,
        discountAmount,
        totalAmount,
        paymentMethod: formData.paymentMethod,
        cargoCompany: formData.cargoCompany,
        notes: formData.notes,
        items: cart.map((c) => ({
          productId: c.productId,
          title: c.title,
          variant: [c.color, c.size].filter(Boolean).join(' / '),
          price: c.price,
          quantity: c.quantity,
          image: c.image,
        })),
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();
      if (res.ok && data.orderNumber) {
        clearCart();
        addToast('Siparişiniz başarıyla alındı!', 'success');
        router.push(`/siparis-tamamlandi?no=${data.orderNumber}`);
      } else {
        addToast(data.error || 'Sipariş oluşturulamadı.', 'error');
      }
    } catch {
      addToast('Bir hata meydana geldi.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-sm max-w-lg mx-auto">
        <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mx-auto mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-stone-900 mb-2">Sepetiniz Boş</h2>
        <p className="text-xs text-stone-500 mb-6">
          Ödeme sayfasına geçebilmek için sepetinize en az bir ürün eklemelisiniz.
        </p>
        <Link
          href="/urunler"
          className="inline-block bg-[#143229] hover:bg-[#1b4337] text-white font-bold text-xs px-6 py-3 rounded-xl transition"
        >
          Alışverişe Başla
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Left 7 Columns: Delivery, Shipping & Payment Selection */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Step 1: Delivery & Contact Details */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-5">
          <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-xs">
              1
            </div>
            <h3 className="text-base font-bold text-stone-900">Teslimat ve İletişim Bilgileri</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-stone-700 block mb-1">Ad Soyad *</label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Örn: Ayşe Yılmaz"
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 focus:bg-white outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700 block mb-1">E-posta Adresi *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="ornek@domain.com"
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 focus:bg-white outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-semibold text-stone-700 block mb-1">Telefon *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="0532 123 45 67"
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 focus:bg-white outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700 block mb-1">İl *</label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="İstanbul"
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 focus:bg-white outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700 block mb-1">İlçe *</label>
              <input
                type="text"
                required
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                placeholder="Kadıköy"
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 focus:bg-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-stone-700 block mb-1">Açık Adres *</label>
            <textarea
              rows={2}
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Mahalle, cadde, sokak, bina ve daire numarası..."
              className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 focus:bg-white outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-stone-700 block mb-1">Sipariş Notu (Opsiyonel)</label>
            <input
              type="text"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Kargocuya veya pakete özel notunuz..."
              className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 focus:bg-white outline-none"
            />
          </div>
        </div>

        {/* Step 2: Shipping Method Selection */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-xs">
              2
            </div>
            <h3 className="text-base font-bold text-stone-900">Kargo Firması Seçimi</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'YURTICI', name: 'Yurtiçi Kargo', desc: '48 Saatte Hızlı Teslimat' },
              { id: 'ARAS', name: 'Aras Kargo', desc: 'Standart Teslimat' },
              { id: 'SURAT', name: 'Sürat Kargo', desc: 'Ekonomik Gönderi' },
            ].map((cargo) => (
              <label
                key={cargo.id}
                className={`p-3.5 rounded-2xl border cursor-pointer flex flex-col justify-between transition ${
                  formData.cargoCompany === cargo.id
                    ? 'bg-emerald-50/70 border-emerald-700 shadow-sm'
                    : 'bg-white border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-emerald-800" />
                    <span className="text-xs font-bold text-stone-900">{cargo.name}</span>
                  </div>
                  <input
                    type="radio"
                    name="cargoCompany"
                    checked={formData.cargoCompany === cargo.id}
                    onChange={() => setFormData({ ...formData, cargoCompany: cargo.id })}
                    className="text-emerald-700 focus:ring-emerald-700"
                  />
                </div>
                <span className="text-[11px] text-stone-500">{cargo.desc}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Step 3: Payment Method Selection (PayTR, iyzico, Havale, Kapıda) */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-xs">
              3
            </div>
            <h3 className="text-base font-bold text-stone-900">Ödeme Yöntemi Seçimi</h3>
          </div>

          {/* Payment Method Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { id: 'PAYTR', label: 'PayTR (Kredi Kartı)', icon: CreditCard, badge: 'Taksitli' },
              { id: 'IYZICO', label: 'iyzico 3D Secure', icon: ShieldCheck, badge: 'Güvenli' },
              { id: 'HAVALE', label: 'Havale / EFT', icon: Building2, badge: '%5 İndirim' },
              { id: 'KAPIDA', label: 'Kapıda Ödeme', icon: Banknote, badge: '+29.90 TL' },
            ].map((method) => {
              const Icon = method.icon;
              const isSelected = formData.paymentMethod === method.id;
              return (
                <button
                  type="button"
                  key={method.id}
                  onClick={() => setFormData({ ...formData, paymentMethod: method.id })}
                  className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between gap-2 transition ${
                    isSelected
                      ? 'bg-[#143229] text-white border-[#143229] shadow-md'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-emerald-300' : 'text-emerald-700'}`} />
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      isSelected ? 'bg-emerald-950 text-emerald-300' : 'bg-emerald-100 text-emerald-900'
                    }`}>
                      {method.badge}
                    </span>
                  </div>
                  <span className="text-xs font-bold leading-tight">{method.label}</span>
                </button>
              );
            })}
          </div>

          {/* Payment Method Details View */}
          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200">
            {/* PayTR / iyzico Card Inputs Simulation */}
            {(formData.paymentMethod === 'PAYTR' || formData.paymentMethod === 'IYZICO') && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-stone-800">
                    <Lock className="w-4 h-4 text-emerald-700" />
                    <span>256-Bit SSL Korumalı {formData.paymentMethod === 'PAYTR' ? 'PayTR' : 'iyzico'} Sanal POS</span>
                  </div>
                  <div className="flex gap-1 text-[11px] font-bold text-stone-500">
                    <span className="bg-white px-2 py-0.5 rounded border border-stone-200">Bonus</span>
                    <span className="bg-white px-2 py-0.5 rounded border border-stone-200">World</span>
                    <span className="bg-white px-2 py-0.5 rounded border border-stone-200">Maximum</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-semibold text-stone-700 block mb-1">Kart Üzerindeki İsim</label>
                    <input
                      type="text"
                      placeholder="AD SOYAD"
                      value={cardData.cardHolder}
                      onChange={(e) => setCardData({ ...cardData, cardHolder: e.target.value.toUpperCase() })}
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs uppercase"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-semibold text-stone-700 block mb-1">Kart Numarası</label>
                    <input
                      type="text"
                      placeholder="4543 **** **** 9012"
                      value={cardData.cardNumber}
                      onChange={(e) => setCardData({ ...cardData, cardNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-stone-700 block mb-1">Son Kullanma Tarihi</label>
                    <input
                      type="text"
                      placeholder="AA/YY"
                      value={cardData.expiry}
                      onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-stone-700 block mb-1">CVV / Güvenlik Kodu</label>
                    <input
                      type="text"
                      placeholder="123"
                      value={cardData.cvv}
                      onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Havale / EFT Bank Accounts Details */}
            {formData.paymentMethod === 'HAVALE' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-stone-900">Anlaşmalı Banka Hesaplarımız</span>
                  <span className="text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
                    %5 Ekstra İndirim Uygulandı!
                  </span>
                </div>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Siparişinizi onayladıktan sonra aşağıdaki banka hesaplarımızdan birine <strong>Sipariş Numaranızı</strong> açıklama kısmına yazarak havale/EFT yapabilirsiniz.
                </p>

                <div className="space-y-2.5">
                  {paymentMethods.havale?.bankAccounts?.map((acc: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-3 bg-white rounded-xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-stone-900">{acc.bankName}</span>
                          <span className="text-[11px] text-stone-500">({acc.branch})</span>
                        </div>
                        <p className="text-[11px] text-stone-600 font-mono mt-0.5">{acc.iban}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyIban(acc.iban)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 hover:text-emerald-950 bg-emerald-50 px-2.5 py-1.5 rounded-lg shrink-0 self-start sm:self-auto"
                      >
                        {copiedIban === acc.iban ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedIban === acc.iban ? 'Kopyalandı' : 'IBAN Kopyala'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Kapıda Ödeme Info */}
            {formData.paymentMethod === 'KAPIDA' && (
              <div className="space-y-2 text-xs text-stone-600 leading-relaxed">
                <p className="font-bold text-stone-900">Kapıda Nakit veya Kredi Kartı ile Ödeme</p>
                <p>
                  Siparişiniz kargo görevlisi tarafından adresinize getirildiğinde kapıda nakit veya kredi kartınızla ödeyebilirsiniz. Kargo şirketi tahsilat hizmet bedeli olarak <strong>+{formatPrice(kapidaFee)}</strong> sepete eklenmiştir.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right 5 Columns: Order Summary & Complete Button */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-6 sticky top-28">
          <h3 className="text-base font-bold text-stone-900 border-b border-stone-100 pb-4">
            Sipariş Özeti ({cart.length} Ürün)
          </h3>

          {/* Cart Items Preview */}
          <div className="max-h-60 overflow-y-auto divide-y divide-stone-100 space-y-3">
            {cart.map((item) => (
              <div key={`${item.productId}-${item.variantId}`} className="pt-3 first:pt-0 flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-14 h-16 rounded-xl object-cover bg-stone-100 border border-stone-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-stone-900 truncate">{item.title}</h4>
                  {(item.color || item.size) && (
                    <p className="text-[11px] text-stone-500">
                      {item.color} {item.size && `• ${item.size}`}
                    </p>
                  )}
                  <p className="text-[11px] text-stone-500">{item.quantity} Adet</p>
                </div>
                <span className="text-xs font-bold text-stone-900 shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing Totals */}
          <div className="space-y-2 pt-4 border-t border-stone-100 text-xs text-stone-600">
            <div className="flex justify-between">
              <span>Ara Toplam</span>
              <span className="font-semibold text-stone-900">{formatPrice(subTotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>İndirim Tutarı</span>
                <span>-{formatPrice(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Kargo Ücreti ({formData.cargoCompany})</span>
              <span className="font-semibold text-stone-900">
                {shippingCost === 0 ? <span className="text-emerald-700 font-bold">Ücretsiz</span> : formatPrice(shippingCost)}
              </span>
            </div>
            {kapidaFee > 0 && (
              <div className="flex justify-between text-amber-800">
                <span>Kapıda Tahsilat Bedeli</span>
                <span>+{formatPrice(kapidaFee)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-extrabold text-stone-900 pt-3 border-t border-stone-200">
              <span>Ödenecek Tutar</span>
              <span className="text-[#143229]">{formatPrice(totalAmount)}</span>
            </div>
          </div>

          {/* Terms checkbox */}
          <label className="flex items-start gap-2.5 text-xs text-stone-600 cursor-pointer pt-2">
            <input
              type="checkbox"
              required
              checked={formData.termsAccepted}
              onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
              className="mt-0.5 rounded text-emerald-700 focus:ring-emerald-700"
            />
            <span>
              <Link href="/sayfa/mesafeli-satis-sozlesmesi" target="_blank" className="underline hover:text-emerald-800 font-medium">
                Mesafeli Satış Sözleşmesi
              </Link>
              'ni ve Ön Bilgilendirme Formu'nu okudum, kabul ediyorum.
            </span>
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-[#143229] hover:bg-[#1a4034] disabled:opacity-50 text-white font-extrabold text-sm rounded-2xl shadow-xl flex items-center justify-center gap-2 transition hover:scale-[1.01] active:scale-95"
          >
            <ShieldCheck className="w-5 h-5 text-emerald-300" />
            <span>{isSubmitting ? 'Sipariş İşleniyor...' : `Siparişi Onayla & Öde (${formatPrice(totalAmount)})`}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
