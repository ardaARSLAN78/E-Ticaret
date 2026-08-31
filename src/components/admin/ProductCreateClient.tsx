'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Save, 
  Plus, 
  Trash2, 
  Sparkles, 
  UploadCloud, 
  Link as LinkIcon, 
  Image as ImageIcon, 
  Check, 
  Star, 
  Eye, 
  Layers, 
  DollarSign, 
  TrendingUp, 
  BarChart2, 
  Info,
  X,
  Palette,
  CheckCircle2,
  RefreshCw,
  Globe,
  Sliders
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';

interface ProductCreateClientProps {
  categories: any[];
}

const PRESET_COLORS = [
  { name: 'Ekru / Bej', hex: '#f5f5dc', bg: 'bg-[#f5f5dc]' },
  { name: 'Kuzgun Siyah', hex: '#18181b', bg: 'bg-[#18181b]' },
  { name: 'Saf Beyaz', hex: '#ffffff', bg: 'bg-white' },
  { name: 'Zeytin Yeşili', hex: '#556b2f', bg: 'bg-[#556b2f]' },
  { name: 'Gece Mavisi', hex: '#1e293b', bg: 'bg-[#1e293b]' },
  { name: 'Terakota / Kiremit', hex: '#b91c1c', bg: 'bg-[#b91c1c]' },
  { name: 'Kum Vizonu', hex: '#d2b48c', bg: 'bg-[#d2b48c]' },
  { name: 'Pudra Pembe', hex: '#fbcfe8', bg: 'bg-[#fbcfe8]' },
];

const PRESET_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '36', '38', '40', '42', 'Standart'];

const STOCK_IMAGE_LIBRARY = [
  { label: 'Keten Gömlek', url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80' },
  { label: 'Balon Kol Bluz', url: 'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=800&q=80' },
  { label: 'Midi Elbise', url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80' },
  { label: 'Palazzo Pantolon', url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80' },
  { label: 'Erkek Triko Polo', url: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80' },
  { label: 'Pamuk Nevresim', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80' },
];

export default function ProductCreateClient({ categories }: ProductCreateClientProps) {
  const router = useRouter();
  const { addToast } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    shortDescription: '',
    description: '',
    sku: '',
    barcode: '',
    price: '',
    discountPrice: '',
    costPrice: '',
    stock: '25',
    categoryId: categories[0]?.id || '',
    isFeatured: true,
    isNew: true,
  });

  // Images state: each has url, isCover, source ('upload' | 'url' | 'stock')
  const [images, setImages] = useState<Array<{ url: string; isCover: boolean }>>([
    { url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80', isCover: true },
  ]);

  const [urlModalOpen, setUrlModalOpen] = useState(false);
  const [inputUrl, setInputUrl] = useState('');
  const [stockModalOpen, setStockModalOpen] = useState(false);

  // Variants state
  const [variants, setVariants] = useState<any[]>([
    { sku: '', color: 'Ekru / Bej', size: 'S', stock: 10, priceModifier: 0 },
    { sku: '', color: 'Ekru / Bej', size: 'M', stock: 15, priceModifier: 0 },
  ]);

  // Specs state
  const [specs, setSpecs] = useState<Array<{ key: string; value: string }>>([
    { key: 'Materyal', value: '%100 Doğal Keten' },
    { key: 'Kalıp', value: 'Rahat / Oversize' },
    { key: 'Yaka Tipi', value: 'Düğmeli Klasik Yaka' },
    { key: 'Bakım', value: '30°C Hassas Yıkama' },
  ]);

  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto-generate slug & SKU
  const handleTitleChange = (val: string) => {
    const slug = val
      .toLowerCase()
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const autoSku = `AGQ-${slug.substring(0, 8).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    setFormData((prev) => ({
      ...prev,
      title: val,
      slug: prev.slug || slug,
      sku: prev.sku || autoSku,
    }));
  };

  // Computer File Upload handler (converts to data URL instantly)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        addToast('Lütfen geçerli bir resim dosyası seçin.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages((prev) => [
            ...prev,
            { url: event.target!.result as string, isCover: prev.length === 0 },
          ]);
          addToast(`${file.name} başarıyla yüklendi!`, 'success');
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // Add from URL
  const handleAddUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    setImages((prev) => [
      ...prev,
      { url: inputUrl.trim(), isCover: prev.length === 0 },
    ]);
    setInputUrl('');
    setUrlModalOpen(false);
    addToast('Görsel bağlantısı eklendi!', 'success');
  };

  // Add from Stock Library
  const handleAddStock = (url: string) => {
    setImages((prev) => [
      ...prev,
      { url, isCover: prev.length === 0 },
    ]);
    setStockModalOpen(false);
    addToast('Hazır kütüphaneden görsel eklendi!', 'success');
  };

  // Make cover
  const handleSetCover = (index: number) => {
    setImages(
      images.map((img, i) => ({ ...img, isCover: i === index }))
    );
    addToast('Kapak görseli olarak ayarlandı.', 'info');
  };

  // Remove image
  const handleRemoveImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    if (updated.length > 0 && !updated.some((img) => img.isCover)) {
      updated[0].isCover = true;
    }
    setImages(updated);
  };

  // AI Copywriting generator simulation
  const handleGenerateAiDescription = () => {
    if (!formData.title) {
      addToast('AI için lütfen önce bir ürün başlığı yazın.', 'error');
      return;
    }

    setIsAiGenerating(true);
    setTimeout(() => {
      const generatedShort = `${formData.title}, doğal dokusu ve nefes alan özel kumaş yapısıyla hem günlük stilinizde hem de özel anlarınızda üstün konfor sunar.`;
      const generatedDetail = `${formData.title}\n\nDoğallığı ve zarafeti bir araya getiren özel koleksiyonumuzun nadide parçası.\n\nÖne Çıkan Özellikler:\n- Yüksek kaliteli, terletmeyen ve nefes alabilen kumaş dokusu\n- Vücuda kusursuz oturan modern dökümlü kesim\n- Dayanıklı dikiş yapısı ve uzun ömürlü kullanım\n- Hem klasik hem spor kombinlerle mükemmel uyum\n\nKombin Önerisi: Doğal keten pantolonlar veya şık eteklerle tamamlayarak zahmetsiz şıklığı yakalayın.`;

      setFormData((prev) => ({
        ...prev,
        shortDescription: generatedShort,
        description: generatedDetail,
      }));
      setIsAiGenerating(false);
      addToast('✨ AlgoraQuant AI ürün açıklamasını başarıyla üretti!', 'success');
    }, 900);
  };

  // Quick variant generator
  const handleAddVariant = (colorName: string = 'Ekru / Bej', sizeName: string = 'M') => {
    setVariants([
      ...variants,
      {
        sku: `${formData.sku || 'AGQ'}-${colorName.substring(0, 3).toUpperCase()}-${sizeName}`,
        color: colorName,
        size: sizeName,
        stock: 10,
        priceModifier: 0,
      },
    ]);
  };

  // Profit calculation
  const salePrice = parseFloat(formData.discountPrice || formData.price) || 0;
  const cost = parseFloat(formData.costPrice) || 0;
  const profit = salePrice - cost;
  const profitMargin = salePrice > 0 && cost > 0 ? Math.round((profit / salePrice) * 100) : null;

  // Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.price || !formData.categoryId) {
      addToast('Lütfen başlık, fiyat ve kategori alanlarını doldurun.', 'error');
      return;
    }

    if (images.length === 0) {
      addToast('Lütfen en az 1 ürün görseli ekleyin.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const specsObj = specs.reduce((acc, curr) => {
        if (curr.key.trim()) acc[curr.key.trim()] = curr.value.trim();
        return acc;
      }, {} as Record<string, string>);

      // Sorted so cover is first
      const sortedImageUrls = [...images]
        .sort((a, b) => (b.isCover ? 1 : 0) - (a.isCover ? 1 : 0))
        .map((img) => img.url);

      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        discountPrice: formData.discountPrice ? parseFloat(formData.discountPrice) : null,
        stock: parseInt(formData.stock) || 0,
        images: JSON.stringify(sortedImageUrls),
        specs: JSON.stringify(specsObj),
        variants: variants.map((v, i) => ({
          ...v,
          sku: v.sku || `${formData.sku}-${v.color || 'V'}-${v.size || i + 1}`,
          stock: parseInt(v.stock) || 0,
          priceModifier: parseFloat(v.priceModifier) || 0,
        })),
      };

      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        addToast('🎉 Ürün başarıyla yayınlandı ve vitrine eklendi!', 'success');
        router.push('/admin/magaza/urunler');
      } else {
        addToast('Ürün kaydedilemedi.', 'error');
      }
    } catch {
      addToast('Bir hata oluştu.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        multiple
        accept="image/*"
        className="hidden"
      />

      {/* Top Floating Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#121E2E] to-[#18283D] p-5 rounded-3xl border border-[#1E3048] shadow-2xl backdrop-blur-md sticky top-4 z-40">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/magaza/urunler"
            className="p-2.5 rounded-2xl bg-[#0B131E] text-slate-400 hover:text-white border border-[#1E3048] hover:border-slate-500 transition shadow-inner"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                YENİ KATALOG GİRİŞİ
              </span>
              {formData.title && (
                <span className="text-xs text-slate-400 hidden sm:inline font-mono truncate max-w-xs">
                  &bull; {formData.title}
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Kusursuz Ürün Oluşturucu
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-7 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xs rounded-2xl shadow-xl shadow-emerald-950/50 hover:shadow-emerald-600/30 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            {isSubmitting ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{isSubmitting ? 'Vitrine Ekleniyor...' : 'Ürünü Yayınla & Vitrine Gönder'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: 8 Cols Left (Content, Media, Variants) | 4 Cols Right (Pricing, SEO, Category) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN (8 COLS) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* 1. ULTRA MODERN MEDIA HUB (Drag & Drop + Computer Upload + URL + Stock Library) */}
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1E3048] pb-4">
              <div>
                <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-emerald-400" />
                  <span>Ürün Medya Galerisi & Kapak</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Bilgisayarınızdan yükleyin, URL yapıştırın veya hazır stüdyo kütüphanesinden seçin
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/40 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <UploadCloud className="w-3.5 h-3.5" />
                  <span>Bilgisayardan Yükle</span>
                </button>

                <button
                  type="button"
                  onClick={() => setUrlModalOpen(true)}
                  className="px-3 py-2 bg-[#0B131E] hover:bg-[#18283D] text-slate-300 border border-[#1E3048] rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <LinkIcon className="w-3.5 h-3.5 text-sky-400" />
                  <span>Linkle Ekle</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStockModalOpen(true)}
                  className="px-3 py-2 bg-[#0B131E] hover:bg-[#18283D] text-slate-300 border border-[#1E3048] rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Stüdyo Galerisi</span>
                </button>
              </div>
            </div>

            {/* Drag and Drop Zone */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#1E3048] hover:border-emerald-500/60 bg-[#0B131E]/60 hover:bg-[#0B131E] rounded-3xl p-8 text-center cursor-pointer transition-all group space-y-3"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 group-hover:bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto transition-transform group-hover:scale-110 shadow-lg">
                <UploadCloud className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Görselleri buraya sürükleyip bırakın veya <span className="text-emerald-400 underline">gözatın</span>
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  PNG, JPG, WEBP formatları desteklenir. (İlk görsel ana vitrin kapağı olur)
                </p>
              </div>
            </div>

            {/* Uploaded Images Grid */}
            {images.length > 0 && (
              <div className="space-y-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Yüklü Görseller ({images.length})
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {images.map((img, idx) => (
                    <div
                      key={idx}
                      className={`relative rounded-2xl overflow-hidden border-2 group transition-all shadow-lg aspect-[3/4] bg-[#0B131E] ${
                        img.isCover
                          ? 'border-emerald-500 ring-2 ring-emerald-500/30'
                          : 'border-[#1E3048] hover:border-slate-500'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt=""
                        className="w-full h-full object-cover"
                      />

                      {/* Cover Badge */}
                      {img.isCover && (
                        <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-black px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md">
                          <Star className="w-3 h-3 fill-current" />
                          <span>KAPAK</span>
                        </div>
                      )}

                      {/* Hover Overlay Actions */}
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveImage(idx);
                            }}
                            className="p-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white transition shadow"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {!img.isCover && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSetCover(idx);
                            }}
                            className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold rounded-lg shadow transition"
                          >
                            Kapak Yap
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 2. BASIC PRODUCT DETAILS & AI COPYWRITING */}
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#1E3048] pb-4">
              <div>
                <h3 className="text-base font-extrabold text-white">Temel Ürün Bilgileri</h3>
                <p className="text-xs text-slate-400">Ürünün başlığını, özetini ve zengin açıklamasını belirleyin</p>
              </div>

              <button
                type="button"
                onClick={handleGenerateAiDescription}
                disabled={isAiGenerating}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-1.5 shrink-0"
              >
                {isAiGenerating ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                )}
                <span>{isAiGenerating ? 'AI Üretiyor...' : '✨ AI İle Açıklama Yaz'}</span>
              </button>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-200 block mb-2">Ürün Başlığı *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Örn: %100 Saf Keten Rahat Kalıp Gömlek"
                className="w-full px-4 py-3 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-2xl text-sm font-bold text-white outline-none focus:ring-2 focus:ring-emerald-500/20 transition shadow-inner"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Kısa Vitrin Özeti (1-2 Cümle)</label>
                <input
                  type="text"
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  placeholder="Doğal keten dokusuyla gün boyu ferahlık ve zarafet."
                  className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-xl text-xs text-white outline-none transition"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">URL Kalıcı Bağlantı (Slug)</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="saf-keten-rahat-kalip-gomlek"
                  className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-xl text-xs text-white font-mono outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Detaylı Açıklama & Stil İpuçları</label>
              <textarea
                rows={6}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Kumaşın dokusu, nerede üretildiği, yıkama ve bakım talimatları, kombin önerileri..."
                className="w-full px-4 py-3 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-2xl text-xs text-white leading-relaxed outline-none focus:ring-2 focus:ring-emerald-500/20 transition"
              />
            </div>
          </div>

          {/* 3. ULTRA MODERN VARIANT MATRIX (Color Badges + Size Chips + Stock per SKU) */}
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1E3048] pb-4">
              <div>
                <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-emerald-400" />
                  <span>Varyant Matrisi (Beden, Renk & Stok)</span>
                </h3>
                <p className="text-xs text-slate-400">Tek tıkla renk ve beden kombinasyonları oluşturun</p>
              </div>

              <button
                type="button"
                onClick={() => handleAddVariant('Ekru / Bej', 'M')}
                className="px-4 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/40 rounded-xl text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Boş Varyant Ekle</span>
              </button>
            </div>

            {/* Quick Presets Swatches */}
            <div className="p-4 bg-[#0B131E] rounded-2xl border border-[#1E3048] space-y-3">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Hızlı Renk & Beden Şablonları İle Otomatik Ekle:
              </span>
              
              {/* Color Swatches */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400 mr-1">Renkler:</span>
                {PRESET_COLORS.map((c, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => handleAddVariant(c.name, 'M')}
                    className="px-2.5 py-1 rounded-xl bg-[#121E2E] hover:bg-[#18283D] border border-[#1E3048] flex items-center gap-2 text-xs text-slate-200 transition"
                  >
                    <span className={`w-3 h-3 rounded-full border border-white/20 ${c.bg}`} />
                    <span>+ {c.name}</span>
                  </button>
                ))}
              </div>

              {/* Size Chips */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#1E3048]/60">
                <span className="text-xs text-slate-400 mr-1">Bedenler:</span>
                {PRESET_SIZES.map((sz, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => handleAddVariant('Ekru / Bej', sz)}
                    className="px-2.5 py-1 rounded-lg bg-[#121E2E] hover:bg-emerald-600 hover:text-white border border-[#1E3048] text-xs font-mono font-bold text-slate-300 transition"
                  >
                    + {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Variant Rows Table */}
            <div className="space-y-3">
              {variants.map((v, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#0B131E] rounded-2xl border border-[#1E3048] grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                >
                  <div className="sm:col-span-3">
                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Renk Seçeneği</label>
                    <input
                      type="text"
                      value={v.color}
                      onChange={(e) => {
                        const upd = [...variants];
                        upd[idx].color = e.target.value;
                        setVariants(upd);
                      }}
                      placeholder="Ekru / Siyah"
                      className="w-full px-3 py-2 bg-[#121E2E] border border-[#1E3048] rounded-xl text-xs text-white outline-none focus:border-emerald-500 font-medium"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Beden / Ölçü</label>
                    <input
                      type="text"
                      value={v.size}
                      onChange={(e) => {
                        const upd = [...variants];
                        upd[idx].size = e.target.value;
                        setVariants(upd);
                      }}
                      placeholder="S / M / 42"
                      className="w-full px-3 py-2 bg-[#121E2E] border border-[#1E3048] rounded-xl text-xs text-white outline-none focus:border-emerald-500 font-bold font-mono"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Stok Miktarı</label>
                    <input
                      type="number"
                      value={v.stock}
                      onChange={(e) => {
                        const upd = [...variants];
                        upd[idx].stock = e.target.value;
                        setVariants(upd);
                      }}
                      className="w-full px-3 py-2 bg-[#121E2E] border border-[#1E3048] rounded-xl text-xs text-emerald-400 font-bold font-mono outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Fiyat Farkı (+TL)</label>
                    <input
                      type="number"
                      value={v.priceModifier}
                      onChange={(e) => {
                        const upd = [...variants];
                        upd[idx].priceModifier = e.target.value;
                        setVariants(upd);
                      }}
                      placeholder="0"
                      className="w-full px-3 py-2 bg-[#121E2E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 block mb-1">Varyant SKU</label>
                    <input
                      type="text"
                      value={v.sku}
                      onChange={(e) => {
                        const upd = [...variants];
                        upd[idx].sku = e.target.value;
                        setVariants(upd);
                      }}
                      placeholder="Otomatik"
                      className="w-full px-2.5 py-2 bg-[#121E2E] border border-[#1E3048] rounded-xl text-[11px] text-slate-300 font-mono outline-none"
                    />
                  </div>

                  <div className="sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setVariants(variants.filter((_, i) => i !== idx))}
                      className="p-2 rounded-xl bg-rose-950/40 text-rose-400 hover:bg-rose-900/60 transition"
                      title="Varyantı Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. TECHNICAL SPECS (Özellik Tablosu) */}
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#1E3048] pb-4">
              <div>
                <h3 className="text-base font-extrabold text-white">Teknik Özellikler & Detaylar</h3>
                <p className="text-xs text-slate-400">Ürün sayfasında özellik sekmesinde görünecek bilgiler</p>
              </div>

              <button
                type="button"
                onClick={() => setSpecs([...specs, { key: '', value: '' }])}
                className="px-3.5 py-2 bg-[#0B131E] hover:bg-[#18283D] text-slate-300 border border-[#1E3048] rounded-xl text-xs font-bold flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Satır Ekle</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {specs.map((spec, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <input
                    type="text"
                    value={spec.key}
                    onChange={(e) => {
                      const upd = [...specs];
                      upd[idx].key = e.target.value;
                      setSpecs(upd);
                    }}
                    placeholder="Özellik (Örn: Materyal)"
                    className="w-1/3 px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs font-bold text-white outline-none"
                  />
                  <input
                    type="text"
                    value={spec.value}
                    onChange={(e) => {
                      const upd = [...specs];
                      upd[idx].value = e.target.value;
                      setSpecs(upd);
                    }}
                    placeholder="Değer (Örn: %100 Doğal Keten)"
                    className="flex-1 px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-slate-200 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setSpecs(specs.filter((_, i) => i !== idx))}
                    className="p-2 text-rose-400 hover:bg-rose-950/40 rounded-xl transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (4 COLS: Pricing, Profit Margin, Category, Badges, Google SEO) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* 1. PRICING & PROFIT MARGIN CARD */}
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-5 shadow-xl">
            <h3 className="text-base font-extrabold text-white border-b border-[#1E3048] pb-3 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              <span>Fiyatlandırma & Kâr Marjı</span>
            </h3>

            <div>
              <label className="text-xs font-bold text-slate-200 block mb-1.5">Satış Fiyatı (TL) *</label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="899.00"
                  className="w-full pl-4 pr-12 py-3 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-2xl text-lg font-black text-white font-mono outline-none shadow-inner"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                  TL
                </span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-200 block mb-1.5">İndirimli Kampanya Fiyatı (TL)</label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={formData.discountPrice}
                  onChange={(e) => setFormData({ ...formData, discountPrice: e.target.value })}
                  placeholder="799.00"
                  className="w-full pl-4 pr-12 py-3 bg-[#0B131E] border border-emerald-500/50 rounded-2xl text-lg font-black text-emerald-400 font-mono outline-none shadow-inner"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-emerald-400">
                  TL
                </span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Maliyet Fiyatı (Opsiyonel)</label>
              <input
                type="number"
                step="0.01"
                value={formData.costPrice}
                onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                placeholder="450.00"
                className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-slate-300 font-mono outline-none"
              />
            </div>

            {/* Profit Margin Analyzer */}
            {profitMargin !== null && (
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0B131E] to-[#18283D] border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span>Tahmini Kâr:</span>
                  </span>
                  <strong className="text-emerald-400 font-bold font-mono">+{formatPrice(profit)}</strong>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Brüt Kâr Marjı:</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-extrabold text-[11px]">
                    %{profitMargin}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 2. CATEGORY & INVENTORY */}
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-5 shadow-xl">
            <h3 className="text-base font-extrabold text-white border-b border-[#1E3048] pb-3">
              Kategori & Envanter
            </h3>

            <div>
              <label className="text-xs font-bold text-slate-200 block mb-1.5">Ana Kategori *</label>
              <select
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                className="w-full px-3.5 py-3 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs font-bold text-white outline-none"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Stok Kodu (SKU)</label>
                <input
                  type="text"
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  placeholder="AGQ-KDN-001"
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Barkod (EAN13)</label>
                <input
                  type="text"
                  value={formData.barcode}
                  onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                  placeholder="8680001001"
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-[#1E3048] space-y-3">
              <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer p-3 rounded-xl bg-[#0B131E] border border-[#1E3048]">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="font-semibold">Vitrin Öne Çıkan Ürün</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer p-3 rounded-xl bg-[#0B131E] border border-[#1E3048]">
                <input
                  type="checkbox"
                  checked={formData.isNew}
                  onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="font-semibold">"Yeni Sezon" Rozeti Göster</span>
              </label>
            </div>
          </div>

          {/* 3. GOOGLE SERP PREVIEW */}
          <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4 shadow-xl">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Globe className="w-4 h-4 text-sky-400" />
              <span>Google Arama Önizlemesi</span>
            </h3>

            <div className="p-4 rounded-2xl bg-[#0B131E] border border-[#1E3048] space-y-1">
              <span className="text-[11px] text-slate-500 font-mono block">
                https://algoraquant.com/urun/{formData.slug || 'ornek-urun'}
              </span>
              <h4 className="text-xs font-bold text-sky-400 line-clamp-1 hover:underline cursor-pointer">
                {formData.title || 'Ürün Başlığı'} | AlgoraQuant
              </h4>
              <p className="text-[11px] text-slate-400 line-clamp-2">
                {formData.shortDescription || 'Kaliteli kumaş, zamansız tasarımlar ve net fiyatlar ile online alışveriş.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: ADD IMAGE VIA URL */}
      {urlModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="bg-[#121E2E] border border-[#1E3048] rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <LinkIcon className="w-4 h-4 text-emerald-400" />
                <span>Web Bağlantısıyla Görsel Ekle</span>
              </h3>
              <button onClick={() => setUrlModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddUrl} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Doğrudan Görsel URL Linki (HTTP/HTTPS)
                </label>
                <input
                  type="url"
                  required
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                />
              </div>

              {inputUrl && (
                <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#0B131E] border border-[#1E3048]">
                  <img src={inputUrl} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setUrlModalOpen(false)}
                  className="px-4 py-2 bg-[#0B131E] text-slate-300 text-xs rounded-xl"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow"
                >
                  Görseli Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: SELECT FROM STOCK LIBRARY */}
      {stockModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="bg-[#121E2E] border border-[#1E3048] rounded-3xl p-6 max-w-2xl w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Hazır Stüdyo Çekimleri Galerisi</span>
              </h3>
              <button onClick={() => setStockModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-96 overflow-y-auto admin-scroll p-1">
              {STOCK_IMAGE_LIBRARY.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => handleAddStock(item.url)}
                  className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-[#0B131E] border border-[#1E3048] hover:border-emerald-500 cursor-pointer shadow transition"
                >
                  <img src={item.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2.5">
                    <span className="text-[11px] font-bold text-white">{item.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
