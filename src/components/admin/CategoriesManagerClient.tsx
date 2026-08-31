'use client';

import React, { useState, useRef } from 'react';
import { useStore } from '@/lib/store';
import { 
  Layers, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  UploadCloud, 
  Link as LinkIcon, 
  Sparkles, 
  Search, 
  LayoutGrid, 
  List, 
  Check, 
  Eye, 
  ArrowUp, 
  ArrowDown, 
  Package, 
  FolderPlus,
  RefreshCw
} from 'lucide-react';

interface CategoriesManagerClientProps {
  initialCategories: any[];
}

const CATEGORY_STOCK_IMAGES = [
  { label: 'Kadın Giyim', url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80' },
  { label: 'Erkek Giyim', url: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=800&q=80' },
  { label: 'Ev & Yaşam', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80' },
  { label: 'Aksesuar & Takı', url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80' },
  { label: 'Ayakkabı & Çanta', url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80' },
  { label: 'Doğal Kumaşlar', url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80' },
];

export default function CategoriesManagerClient({ initialCategories }: CategoriesManagerClientProps) {
  const { addToast } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any | null>(null);
  
  // Form state
  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
    isActive: true,
  });

  const [imageSourceTab, setImageSourceTab] = useState<'upload' | 'url' | 'stock'>('upload');
  const [urlInput, setUrlInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto generate slug
  const handleNameChange = (val: string) => {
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

    setForm((prev) => ({
      ...prev,
      name: val,
      slug: prev.slug === '' || prev.slug.startsWith(val.slice(0, -1).toLowerCase().replace(/[^a-z0-9]+/g, '-')) ? slug : prev.slug,
    }));
  };

  // Open modal for new category
  const handleOpenNew = () => {
    setEditingCategory(null);
    setForm({
      name: '',
      slug: '',
      description: '',
      imageUrl: CATEGORY_STOCK_IMAGES[0].url,
      isActive: true,
    });
    setUrlInput('');
    setIsModalOpen(true);
  };

  // Open modal for editing
  const handleOpenEdit = (cat: any) => {
    setEditingCategory(cat);
    setForm({
      name: cat.name,
      slug: cat.slug,
      description: cat.description || '',
      imageUrl: cat.imageUrl || CATEGORY_STOCK_IMAGES[0].url,
      isActive: cat.isActive ?? true,
    });
    setUrlInput(cat.imageUrl || '');
    setIsModalOpen(true);
  };

  // File Upload Handler (Computer)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      addToast('Lütfen geçerli bir resim dosyası seçin.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setForm((prev) => ({ ...prev, imageUrl: event.target!.result as string }));
        addToast(`${file.name} görseli başarıyla yüklendi!`, 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.slug) {
      addToast('Lütfen kategori adı ve slug alanlarını doldurun.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      if (editingCategory) {
        // Edit existing
        setCategories(
          categories.map((c) => (c.id === editingCategory.id ? { ...c, ...form } : c))
        );
        addToast('Kategori başarıyla güncellendi!', 'success');
      } else {
        // Create new
        const newCat = {
          id: Math.random().toString(),
          ...form,
          _count: { products: 0 },
          orderIndex: categories.length + 1,
        };
        setCategories([...categories, newCat]);
        addToast('Yeni kategori başarıyla oluşturuldu!', 'success');
      }
      setIsModalOpen(false);
    } catch {
      addToast('İşlem başarısız oldu.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = (id: string) => {
    setCategories(categories.filter((c) => c.id !== id));
    addToast('Kategori silindi.', 'info');
  };

  // Filtered categories
  const filtered = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.slug.toLowerCase().includes(search.toLowerCase())
  );

  const totalProducts = categories.reduce((sum, c) => sum + (c._count?.products || 0), 0);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="image/*"
        className="hidden"
      />

      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#121E2E] to-[#18283D] p-6 rounded-3xl border border-[#1E3048] shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-950/50 shrink-0">
            <Layers className="w-6 h-6 text-emerald-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                KATALOG AĞACI
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {categories.length} Kategori &bull; {totalProducts} Ürün
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Ürün Kategorileri Yönetimi
            </h1>
          </div>
        </div>

        <button
          onClick={handleOpenNew}
          className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xs rounded-2xl shadow-xl shadow-emerald-950/50 hover:shadow-emerald-600/30 transition-all flex items-center gap-2 active:scale-95 cursor-pointer self-start sm:self-auto"
        >
          <FolderPlus className="w-4 h-4" />
          <span>+ Yeni Kategori Ekle</span>
        </button>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] flex items-center justify-between shadow-lg">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Toplam Kategori</span>
            <strong className="text-2xl font-black text-white">{categories.length}</strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] flex items-center justify-between shadow-lg">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Katalogdaki Ürünler</span>
            <strong className="text-2xl font-black text-emerald-400">{totalProducts}</strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold">
            <Package className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] flex items-center justify-between shadow-lg">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Vitrin Durumu</span>
            <strong className="text-sm font-bold text-white flex items-center gap-1.5 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Tüm Kategoriler Yayında
            </strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold">
            <Eye className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter & View Switcher Bar */}
      <div className="bg-[#121E2E] p-4 rounded-3xl border border-[#1E3048] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Kategori adı veya /slug ara..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-2xl text-xs text-white outline-none shadow-inner transition"
          />
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2.5 rounded-xl border transition ${
              viewMode === 'grid'
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                : 'bg-[#0B131E] text-slate-400 border-[#1E3048] hover:text-white'
            }`}
            title="Kart Görünümü"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`p-2.5 rounded-xl border transition ${
              viewMode === 'table'
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                : 'bg-[#0B131E] text-slate-400 border-[#1E3048] hover:text-white'
            }`}
            title="Tablo Görünümü"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((cat) => (
            <div
              key={cat.id}
              className="bg-[#121E2E] rounded-3xl border border-[#1E3048] hover:border-emerald-500/60 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] bg-[#0B131E] overflow-hidden">
                <img
                  src={cat.imageUrl || CATEGORY_STOCK_IMAGES[0].url}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121E2E] via-transparent to-black/30" />

                {/* Badges on Image */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-xl text-[10px] font-black bg-black/60 text-white backdrop-blur-md border border-white/10 shadow">
                    {cat._count?.products || 0} ÜRÜN
                  </span>
                </div>

                <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleOpenEdit(cat)}
                    className="p-2 rounded-xl bg-black/70 hover:bg-emerald-600 text-white backdrop-blur-md shadow transition"
                    title="Düzenle"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(cat.id)}
                    className="p-2 rounded-xl bg-black/70 hover:bg-rose-600 text-white backdrop-blur-md shadow transition"
                    title="Sil"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-white tracking-tight">{cat.name}</h3>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      Aktif
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-mono mt-1">/{cat.slug}</p>
                  {cat.description && (
                    <p className="text-xs text-slate-300 line-clamp-2 mt-2 leading-relaxed">
                      {cat.description}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-[#1E3048] flex items-center justify-between">
                  <a
                    href={`/urunler?kategori=${cat.slug}`}
                    target="_blank"
                    className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Vitrinde Gör</span>
                  </a>

                  <button
                    onClick={() => handleOpenEdit(cat)}
                    className="px-3 py-1.5 rounded-xl bg-[#0B131E] hover:bg-[#18283D] text-slate-200 border border-[#1E3048] text-xs font-bold transition"
                  >
                    Düzenle
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-400 uppercase text-[10px] tracking-wider border-b border-[#1E3048]">
                <tr>
                  <th className="pb-3">Görsel</th>
                  <th className="pb-3">Kategori Adı</th>
                  <th className="pb-3">Slug (Bağlantı)</th>
                  <th className="pb-3">Ürün Sayısı</th>
                  <th className="pb-3">Açıklama</th>
                  <th className="pb-3 text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E3048] text-slate-300">
                {filtered.map((cat) => (
                  <tr key={cat.id} className="hover:bg-[#18283D]/60 transition">
                    <td className="py-3">
                      <img
                        src={cat.imageUrl || CATEGORY_STOCK_IMAGES[0].url}
                        alt=""
                        className="w-12 h-10 rounded-xl object-cover border border-[#1E3048]"
                      />
                    </td>
                    <td className="py-3 font-bold text-white">{cat.name}</td>
                    <td className="py-3 font-mono text-emerald-400">/{cat.slug}</td>
                    <td className="py-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                        {cat._count?.products || 0} Ürün
                      </span>
                    </td>
                    <td className="py-3 text-slate-400 max-w-xs truncate">{cat.description || '-'}</td>
                    <td className="py-3 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(cat)}
                        className="p-1.5 rounded-lg bg-[#18283D] hover:bg-emerald-600 hover:text-white transition text-slate-300"
                        title="Düzenle"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
                        className="p-1.5 rounded-lg bg-rose-950/40 text-rose-400 hover:bg-rose-900/60 transition"
                        title="Sil"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ULTRA MODERN CATEGORY CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-[#121E2E] border border-[#1E3048] rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl my-8 relative">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#1E3048] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                  {editingCategory ? <Edit3 className="w-5 h-5" /> : <FolderPlus className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">
                    {editingCategory ? 'Kategoriyi Düzenle' : 'Yeni Kategori Oluştur'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Kategori adı, kalıcı bağlantı ve görselini tanımlayın
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-[#0B131E] text-slate-400 hover:text-white border border-[#1E3048]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Category Name & Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-200 block mb-1.5">Kategori Adı *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="Örn: Ayakkabı & Çanta"
                    className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-xl text-xs font-bold text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-200 block mb-1.5">URL Slug (Bağlantı) *</label>
                  <input
                    type="text"
                    required
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="ayakkabi-canta"
                    className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-xl text-xs text-emerald-400 font-mono outline-none"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Kategori Açıklaması (Opsiyonel)</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Sezonun en trend ayakkabı ve çanta modelleri..."
                  className="w-full px-3.5 py-2 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-xl text-xs text-white outline-none"
                />
              </div>

              {/* Multi-source Image Uploader Area */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-200">Kategori Kapak Görseli</label>
                  
                  {/* Source Tabs */}
                  <div className="flex items-center gap-1 bg-[#0B131E] p-1 rounded-xl border border-[#1E3048]">
                    <button
                      type="button"
                      onClick={() => setImageSourceTab('upload')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                        imageSourceTab === 'upload'
                          ? 'bg-emerald-600 text-white shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Bilgisayardan
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageSourceTab('url')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                        imageSourceTab === 'url'
                          ? 'bg-emerald-600 text-white shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Web Linki
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageSourceTab('stock')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                        imageSourceTab === 'stock'
                          ? 'bg-emerald-600 text-white shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Hazır Galeri
                    </button>
                  </div>
                </div>

                {/* Tab 1: Computer Upload Dropzone */}
                {imageSourceTab === 'upload' && (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-[#1E3048] hover:border-emerald-500 bg-[#0B131E] rounded-2xl p-6 text-center cursor-pointer transition space-y-2"
                  >
                    <UploadCloud className="w-8 h-8 text-emerald-400 mx-auto" />
                    <p className="text-xs font-bold text-white">
                      Bilgisayarınızdan görsel seçmek için tıklayın
                    </p>
                    <p className="text-[10px] text-slate-500">PNG, JPG, WEBP formatları desteklenir</p>
                  </div>
                )}

                {/* Tab 2: Web URL */}
                {imageSourceTab === 'url' && (
                  <div className="space-y-2">
                    <input
                      type="url"
                      value={urlInput}
                      onChange={(e) => {
                        setUrlInput(e.target.value);
                        setForm({ ...form, imageUrl: e.target.value });
                      }}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-xl text-xs text-white font-mono outline-none"
                    />
                  </div>
                )}

                {/* Tab 3: Stock Gallery */}
                {imageSourceTab === 'stock' && (
                  <div className="grid grid-cols-3 gap-2.5 max-h-48 overflow-y-auto admin-scroll p-1">
                    {CATEGORY_STOCK_IMAGES.map((stk, idx) => (
                      <div
                        key={idx}
                        onClick={() => setForm({ ...form, imageUrl: stk.url })}
                        className={`relative rounded-xl overflow-hidden aspect-[16/10] border-2 cursor-pointer transition ${
                          form.imageUrl === stk.url ? 'border-emerald-500' : 'border-[#1E3048] hover:border-slate-500'
                        }`}
                      >
                        <img src={stk.url} alt="" className="w-full h-full object-cover" />
                        <span className="absolute bottom-1 left-1 bg-black/70 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                          {stk.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Selected Image Live Preview */}
                {form.imageUrl && (
                  <div className="p-3 bg-[#0B131E] rounded-2xl border border-[#1E3048] flex items-center gap-3">
                    <img
                      src={form.imageUrl}
                      alt=""
                      className="w-16 h-12 rounded-xl object-cover border border-[#1E3048]"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-emerald-400 block uppercase">
                        SEÇİLİ KAPAK GÖRSELİ
                      </span>
                      <p className="text-xs text-slate-300 font-mono truncate">{form.imageUrl}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#1E3048]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-[#0B131E] hover:bg-[#18283D] text-slate-300 border border-[#1E3048] rounded-xl text-xs font-bold transition"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xs rounded-xl shadow-lg transition flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSubmitting ? 'Kaydediliyor...' : 'Kategoriyi Kaydet'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
