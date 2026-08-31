'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, CouponData, WishlistItem } from '@/types';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

export type CurrencyCode = 'TRY' | 'USD' | 'EUR' | 'SAR';
export type LanguageCode = 'TR' | 'EN' | 'DE' | 'AR';

// Live Exchange rates based on TRY
export const EXCHANGE_RATES: Record<CurrencyCode, { rate: number; symbol: string; prefix: boolean }> = {
  TRY: { rate: 1, symbol: ' TL', prefix: false },
  USD: { rate: 0.029, symbol: '$', prefix: true },
  EUR: { rate: 0.027, symbol: '€', prefix: true },
  SAR: { rate: 0.11, symbol: ' ﷼', prefix: false },
};

// Comprehensive UI Translations dictionary
export const I18N_DICTIONARY: Record<string, Record<LanguageCode, string>> = {
  // Navigation & Header
  'nav.home': { TR: 'Ana Sayfa', EN: 'Home', DE: 'Startseite', AR: 'الرئيسية' },
  'nav.all': { TR: 'Tüm Koleksiyon', EN: 'All Collection', DE: 'Alle Kollektionen', AR: 'جميع المجموعات' },
  'nav.about': { TR: 'Hakkımızda', EN: 'About Us', DE: 'Über uns', AR: 'من نحن' },
  'nav.blog': { TR: 'Blog', EN: 'Blog', DE: 'Blog', AR: 'المدونة' },
  'nav.contact': { TR: 'İletişim', EN: 'Contact', DE: 'Kontakt', AR: 'اتصل بنا' },
  'nav.tracking': { TR: 'Sipariş Takibi', EN: 'Order Tracking', DE: 'Sendungsverfolgung', AR: 'تتبع الطلب' },
  
  // Categories dynamic translations
  'cat.kadin': { TR: 'Kadın', EN: 'Women', DE: 'Damen', AR: 'نساء' },
  'cat.erkek': { TR: 'Erkek', EN: 'Men', DE: 'Herren', AR: 'رجال' },
  'cat.ev-tekstili': { TR: 'Ev Tekstili', EN: 'Home Living', DE: 'Heimtextilien', AR: 'منسوجات منزلية' },
  'cat.aksesuar': { TR: 'Aksesuar', EN: 'Accessories', DE: 'Accessoires', AR: 'إكسسوارات' },
  'cat.ayakkabi-canta': { TR: 'Ayakkabı & Çanta', EN: 'Shoes & Bags', DE: 'Schuhe & Taschen', AR: 'أحذية وحقائب' },
  'cat.dogal-kumaslar': { TR: 'Doğal Kumaşlar', EN: 'Natural Fabrics', DE: 'Naturstoffe', AR: 'أقمشة طبيعية' },

  // Hero Slider
  'hero.badge': { TR: '2026 Yeni Koleksiyon • %100 Doğal Dokular', EN: '2026 New Collection • 100% Natural Textures', DE: 'Kollektion 2026 • 100% Natürliche Stoffe', AR: 'تشكيلة 2026 الجديدة • أقمشة طبيعية 100%' },
  'hero.title1': { TR: 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.', EN: 'Women, men & home textile — premium fabric, fair price.', DE: 'Damen-, Herren- & Heimtextilien — Premium-Stoffe, faire Preise.', AR: 'منسوجات نسائية ورجالية ومنزلية — أقمشة فاخرة بأسعار عادلة.' },
  'hero.subtitle1': { TR: 'Yeni sezon doğal keten ve pamuk koleksiyonu mağazamızda.', EN: 'New season natural linen and cotton collection in our store.', DE: 'Entdecken Sie unsere neue Leinen- und Baumwollkollektion.', AR: 'اكتشف مجموعتنا الجديدة من الكتان والقطن الطبيعي.' },
  'hero.btn1': { TR: 'Ürünleri İncele', EN: 'Explore Products', DE: 'Produkte ansehen', AR: 'تصفح المنتجات' },
  'hero.btn2': { TR: 'Kumaş Kalitemiz', EN: 'Our Fabric Quality', DE: 'Unsere Stoffqualität', AR: 'جودة أقمشتنا' },

  // Secondary Hero
  'secHero.badge': { TR: 'AlgoraQuant', EN: 'AlgoraQuant', DE: 'AlgoraQuant', AR: 'ألغورا كوانت' },
  'secHero.title': { TR: 'Kumaştan yaşam alanına', EN: 'From fabric to your living space', DE: 'Vom Stoff zum Lebensraum', AR: 'من القماش إلى مساحة معيشتك' },
  'secHero.desc': { TR: 'Hazır giyim ve ev tekstili ürünlerimizi keşfedin.', EN: 'Discover our ready-to-wear apparel and luxury home textile products.', DE: 'Entdecken Sie unsere Konfektions- und Luxus-Heimtextilien.', AR: 'اكتشف ملابسنا الجاهزة ومنسوجاتنا المنزلية الراقية.' },
  'secHero.btn1': { TR: 'Alışverişe Başla', EN: 'Start Shopping', DE: 'Jetzt Einkaufen', AR: 'ابدأ التسوق' },
  'secHero.btn2': { TR: 'Koleksiyonu Gör', EN: 'View Collection', DE: 'Kollektion ansehen', AR: 'عرض التشكيلة' },

  // Trust Badges
  'badge.shipping.title': { TR: 'Aynı Gün Kargo', EN: 'Same Day Shipping', DE: 'Versand am selben Tag', AR: 'شحن في نفس اليوم' },
  'badge.shipping.sub': { TR: '15:00\'e kadar verilen siparişler', EN: 'For orders placed before 15:00', DE: 'Für Bestellungen bis 15:00 Uhr', AR: 'للطلبات قبل الساعة 15:00' },
  'badge.payment.title': { TR: 'Güvenli Ödeme', EN: 'Secure Payment', DE: 'Sichere Bezahlung', AR: 'دفع آمن 100%' },
  'badge.payment.sub': { TR: '256-Bit SSL & 3D Secure', EN: '256-Bit SSL & 3D Secure', DE: '256-Bit SSL & 3D Secure', AR: 'تشفير 256-Bit SSL' },
  'badge.fabric.title': { TR: 'Orijinal Kumaş', EN: '100% Natural Fabric', DE: '100% Naturstoffe', AR: 'أقمشة أصلية وطبيعية' },
  'badge.fabric.sub': { TR: 'Saf keten ve pamuk dokuma', EN: 'Pure linen and cotton weave', DE: 'Reines Leinen und Baumwolle', AR: 'كتان وقطن نقي فاخر' },
  'badge.satisfaction.title': { TR: 'Müşteri Memnuniyeti', EN: 'Customer Satisfaction', DE: 'Kundenzufriedenheit', AR: 'رضا العملاء' },
  'badge.satisfaction.sub': { TR: '14 gün kolay iade garantisi', EN: '14-day easy return guarantee', DE: '14 Tage einfaches Rückgaberecht', AR: 'ضمان إرجاع سهل لمدة 14 يوماً' },

  // Section Titles
  'section.featured.tag': { TR: 'Yeni Sezon', EN: 'New Season', DE: 'Neue Saison', AR: 'الموسم الجديد' },
  'section.featured.title': { TR: 'Öne Çıkan Ürünler', EN: 'Featured Products', DE: 'Ausgewählte Produkte', AR: 'المنتجات المميزة' },
  'section.featured.sub': { TR: 'Sezonun en çok tercih edilen seçili parçaları', EN: 'Most preferred selected pieces of the season', DE: 'Die beliebtesten Stücke der Saison', AR: 'أكثر القطع المفضلة والمختارة لهذا الموسم' },
  'section.featured.all': { TR: 'Tüm Ürünleri Gör', EN: 'View All Products', DE: 'Alle Produkte ansehen', AR: 'عرض جميع المنتجات' },
  
  'section.categories.tag': { TR: 'Koleksiyonlar', EN: 'Collections', DE: 'Kollektionen', AR: 'المجموعات' },
  'section.categories.title': { TR: 'Kategorilere Göz Atın', EN: 'Browse Categories', DE: 'Kategorien durchsuchen', AR: 'تصفح الفئات' },
  'section.categories.all': { TR: 'Tüm Kategoriler', EN: 'All Categories', DE: 'Alle Kategorien', AR: 'جميع الفئات' },
  
  'section.reviews.tag': { TR: 'Müşteri Memnuniyeti', EN: 'Customer Satisfaction', DE: 'Kundenerfahrungen', AR: 'آراء وتقييمات العملاء' },
  'section.reviews.title': { TR: 'Bizi Tercih Edenler Ne Diyor?', EN: 'What Our Customers Say', DE: 'Was unsere Kunden sagen', AR: 'ماذا يقول عملاؤنا عنا؟' },

  'section.blog.tag': { TR: 'Moda & Rehber', EN: 'Fashion & Guide', DE: 'Mode & Ratgeber', AR: 'أزياء ودليل' },
  'section.blog.title': { TR: 'Blog & Kumaş Rehberi', EN: 'Blog & Fabric Guide', DE: 'Blog & Stoff-Ratgeber', AR: 'المدونة ودليل الأقمشة' },
  'section.blog.all': { TR: 'Tüm Yazılar', EN: 'All Articles', DE: 'Alle Artikel', AR: 'جميع المقالات' },
  'section.blog.readMore': { TR: 'Devamını Oku', EN: 'Read More', DE: 'Weiterlesen', AR: 'اقرأ المزيد' },

  // Cart & Search
  'cart.title': { TR: 'Sepetim', EN: 'My Cart', DE: 'Warenkorb', AR: 'سلتي' },
  'cart.add': { TR: 'Sepete Ekle', EN: 'Add to Cart', DE: 'In den Warenkorb', AR: 'أضف إلى السلة' },
  'cart.added': { TR: 'Eklendi!', EN: 'Added!', DE: 'Hinzugefügt!', AR: 'تمت الإضافة!' },
  'cart.outOfStock': { TR: 'Tükendi', EN: 'Out of Stock', DE: 'Ausverkauft', AR: 'نفد المخزون' },
  'cart.checkout': { TR: 'Siparişi Tamamla', EN: 'Checkout', DE: 'Zur Kasse', AR: 'إتمام الطلب' },
  'cart.empty': { TR: 'Sepetiniz boş', EN: 'Your cart is empty', DE: 'Ihr Warenkorb ist leer', AR: 'سلتك فارغة' },
  'search.placeholder': { TR: 'Ürün ara...', EN: 'Search products...', DE: 'Produkte suchen...', AR: 'ابحث عن المنتجات...' },
  'search.popular': { TR: 'Popüler Aramalar', EN: 'Popular Searches', DE: 'Beliebte Suchen', AR: 'عمليات البحث الشائعة' },
  'product.quickView': { TR: 'Hızlı İncele', EN: 'Quick View', DE: 'Schnellansicht', AR: 'نظرة سريعة' },
  'product.featured': { TR: 'Öne Çıkan', EN: 'Featured', DE: 'Empfohlen', AR: 'مميز' },
  'product.discount': { TR: 'İndirim', EN: 'Discount', DE: 'Rabatt', AR: 'خصم' },
};

interface StoreState {
  // Currency & Language
  currency: CurrencyCode;
  language: LanguageCode;
  setCurrency: (currency: CurrencyCode) => void;
  setLanguage: (language: LanguageCode) => void;
  formatMoney: (tryAmount: number | string | null | undefined) => string;
  t: (key: string) => string;
  translateCategory: (slugOrName: string) => string;

  // Cart
  cart: CartItem[];
  appliedCoupon: CouponData | null;
  isCartOpen: boolean;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  applyCoupon: (coupon: CouponData | null) => void;

  // Wishlist
  wishlist: WishlistItem[];
  toggleWishlist: (item: WishlistItem) => void;
  isInWishlist: (productId: string) => boolean;

  // Quick View Modal
  quickViewProduct: any | null;
  setQuickViewProduct: (product: any | null) => void;

  // Toasts
  toasts: Toast[];
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      currency: 'TRY',
      language: 'TR',

      setCurrency: (newCurrency) => {
        set({ currency: newCurrency });
        get().addToast(`Para birimi ${newCurrency} olarak değiştirildi.`, 'info');
      },

      setLanguage: (newLanguage) => {
        set({ language: newLanguage });
        get().addToast(`Dil "${newLanguage}" olarak güncellendi.`, 'info');
      },

      formatMoney: (tryAmount) => {
        const num = Number(tryAmount) || 0;
        const cur = get().currency || 'TRY';
        const info = EXCHANGE_RATES[cur] || EXCHANGE_RATES.TRY;
        const converted = num * info.rate;

        const formatted = new Intl.NumberFormat(
          cur === 'TRY' ? 'tr-TR' : cur === 'DE' ? 'de-DE' : cur === 'AR' ? 'ar-SA' : 'en-US',
          {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }
        ).format(converted);

        return info.prefix ? `${info.symbol}${formatted}` : `${formatted}${info.symbol}`;
      },

      t: (key) => {
        const lang = get().language || 'TR';
        const dict = I18N_DICTIONARY[key];
        if (!dict) return key;
        return dict[lang] || dict.TR || key;
      },

      translateCategory: (slugOrName) => {
        const lang = get().language || 'TR';
        const slug = slugOrName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const key = `cat.${slug}`;
        const dict = I18N_DICTIONARY[key];
        if (dict && dict[lang]) return dict[lang];
        return slugOrName;
      },

      // Cart
      cart: [],
      appliedCoupon: null,
      isCartOpen: false,

      addToCart: (item) => {
        const currentCart = get().cart;
        const existingIndex = currentCart.findIndex(
          (c) => c.productId === item.productId && c.variantId === item.variantId
        );

        if (existingIndex > -1) {
          const updated = [...currentCart];
          updated[existingIndex].quantity += item.quantity;
          set({ cart: updated, isCartOpen: true });
        } else {
          set({ cart: [...currentCart, item], isCartOpen: true });
        }
        get().addToast(`"${item.title}" sepete eklendi!`, 'success');
      },

      removeFromCart: (productId, variantId) => {
        set({
          cart: get().cart.filter(
            (c) => !(c.productId === productId && c.variantId === variantId)
          ),
        });
        get().addToast('Ürün sepetten çıkarıldı.', 'info');
      },

      updateQuantity: (productId, quantity, variantId) => {
        if (quantity <= 0) {
          get().removeFromCart(productId, variantId);
          return;
        }
        set({
          cart: get().cart.map((c) =>
            c.productId === productId && c.variantId === variantId
              ? { ...c, quantity }
              : c
          ),
        });
      },

      clearCart: () => set({ cart: [], appliedCoupon: null }),
      setCartOpen: (open) => set({ isCartOpen: open }),
      applyCoupon: (coupon) => {
        set({ appliedCoupon: coupon });
        if (coupon) {
          get().addToast(`"${coupon.code}" kuponu uygulandı!`, 'success');
        } else {
          get().addToast('Kupon kaldırıldı.', 'info');
        }
      },

      // Wishlist
      wishlist: [],
      toggleWishlist: (item) => {
        const current = get().wishlist;
        const exists = current.some((w) => w.productId === item.productId);
        if (exists) {
          set({ wishlist: current.filter((w) => w.productId !== item.productId) });
          get().addToast(`"${item.title}" favorilerden çıkarıldı.`, 'info');
        } else {
          set({ wishlist: [...current, item] });
          get().addToast(`"${item.title}" favorilere eklendi!`, 'success');
        }
      },
      isInWishlist: (productId) => {
        return get().wishlist.some((w) => w.productId === productId);
      },

      // Quick View
      quickViewProduct: null,
      setQuickViewProduct: (product) => set({ quickViewProduct: product }),

      // Toasts
      toasts: [],
      addToast: (message, type = 'success') => {
        const id = Math.random().toString(36).substring(2, 9);
        set((state) => ({
          toasts: [...state.toasts, { id, message, type }],
        }));
        setTimeout(() => {
          get().removeToast(id);
        }, 3500);
      },
      removeToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      },
    }),
    {
      name: 'algoraquant-store-storage',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        appliedCoupon: state.appliedCoupon,
        currency: state.currency,
        language: state.language,
      }),
    }
  )
);
