'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import Link from 'next/link';
import { Package, Plus, Trash2, Edit, Search, Layers, Eye, Sparkles } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

interface ProductsManagerClientProps {
  initialProducts: any[];
  categories: any[];
}

export default function ProductsManagerClient({
  initialProducts,
  categories,
}: ProductsManagerClientProps) {
  const { addToast } = useStore();
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const filteredProducts = products.filter((p) => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory ? p.categoryId === selectedCategory : true;
    return matchSearch && matchCat;
  });

  const handleDelete = async (id: string) => {
    if (!confirm('Bu ürünü silmek istediğinize emin misiniz?')) return;

    try {
      const res = await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts(products.filter((p) => p.id !== id));
        addToast('Ürün başarıyla silindi.', 'info');
      }
    } catch {
      addToast('Ürün silinemedi.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Ürün Yönetimi</h1>
            <p className="text-xs text-slate-400">
              Katalogdaki tüm ürünleri, varyantları ve stok durumlarını yönetin
            </p>
          </div>
        </div>

        <Link
          href="/admin/magaza/urunler/yeni"
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Ürün Ekle</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-[#121E2E] p-4 rounded-2xl border border-[#1E3048] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Ürün adı veya SKU ile ara..."
            className="w-full pl-9 pr-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#0B131E] border border-[#1E3048] text-xs text-white px-3 py-2 rounded-xl outline-none"
          >
            <option value="">Tüm Kategoriler</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-slate-400 uppercase text-[10px] tracking-wider border-b border-[#1E3048]">
              <tr>
                <th className="pb-3 w-16">Görsel</th>
                <th className="pb-3">Ürün Adı</th>
                <th className="pb-3">SKU</th>
                <th className="pb-3">Kategori</th>
                <th className="pb-3">Fiyat</th>
                <th className="pb-3">Varyant</th>
                <th className="pb-3">Stok</th>
                <th className="pb-3 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E3048] text-slate-300">
              {filteredProducts.map((p) => {
                const images = JSON.parse(p.images || '[]');
                return (
                  <tr key={p.id} className="hover:bg-[#18283D]/60 transition">
                    <td className="py-3">
                      <img
                        src={images[0] || 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100'}
                        alt=""
                        className="w-12 h-14 object-cover rounded-xl bg-slate-800 border border-[#1E3048]"
                      />
                    </td>
                    <td className="py-3">
                      <span className="font-bold text-white block">{p.title}</span>
                      {p.isFeatured && (
                        <span className="text-[10px] text-emerald-400 font-semibold">★ Öne Çıkan</span>
                      )}
                    </td>
                    <td className="py-3 font-mono text-slate-400">{p.sku}</td>
                    <td className="py-3 font-medium text-emerald-400">{p.category?.name || '-'}</td>
                    <td className="py-3">
                      <span className="font-bold text-white block">{formatPrice(p.discountPrice || p.price)}</span>
                      {p.discountPrice && (
                        <span className="text-[10px] text-slate-500 line-through">{formatPrice(p.price)}</span>
                      )}
                    </td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-lg bg-[#0B131E] text-slate-300 text-[11px] font-mono border border-[#1E3048]">
                        {p.variants?.length || 0} Varyant
                      </span>
                    </td>
                    <td className="py-3">
                      <span className={`font-bold ${p.stock <= 5 ? 'text-amber-400' : 'text-emerald-400'}`}>
                        {p.stock} Adet
                      </span>
                    </td>
                    <td className="py-3 text-right space-x-2">
                      <Link
                        href={`/urun/${p.slug}`}
                        target="_blank"
                        className="p-1.5 rounded-lg bg-[#18283D] text-slate-300 hover:text-white transition inline-block"
                        title="Vitrinde Gör"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-1.5 rounded-lg bg-rose-950/40 text-rose-400 hover:bg-rose-900/60 transition inline-block"
                        title="Sil"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
