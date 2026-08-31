'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Sliders, Plus, Trash2, Save, ArrowUp, ArrowDown } from 'lucide-react';

export default function DinamikMenuPage() {
  const { addToast } = useStore();
  const [menuItems, setMenuItems] = useState([
    { id: '1', title: 'Ana Sayfa', url: '/', isExternal: false },
    { id: '2', title: 'Tüm Ürünler', url: '/urunler', isExternal: false },
    { id: '3', title: 'Kadın', url: '/urunler?kategori=kadin', isExternal: false },
    { id: '4', title: 'Erkek', url: '/urunler?kategori=erkek', isExternal: false },
    { id: '5', title: 'Ev Tekstili', url: '/urunler?kategori=ev-tekstili', isExternal: false },
    { id: '6', title: 'Hakkımızda', url: '/sayfa/hakkimizda', isExternal: false },
    { id: '7', title: 'Blog', url: '/blog', isExternal: false },
    { id: '8', title: 'SSS', url: '/sayfa/sss', isExternal: false },
    { id: '9', title: 'İletişim', url: '/iletisim', isExternal: false },
  ]);

  const [newItem, setNewItem] = useState({ title: '', url: '' });

  const moveUp = (index: number) => {
    if (index === 0) return;
    const upd = [...menuItems];
    const temp = upd[index - 1];
    upd[index - 1] = upd[index];
    upd[index] = temp;
    setMenuItems(upd);
  };

  const moveDown = (index: number) => {
    if (index === menuItems.length - 1) return;
    const upd = [...menuItems];
    const temp = upd[index + 1];
    upd[index + 1] = upd[index];
    upd[index] = temp;
    setMenuItems(upd);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title || !newItem.url) return;
    setMenuItems([
      ...menuItems,
      { id: Math.random().toString(), title: newItem.title, url: newItem.url, isExternal: false },
    ]);
    setNewItem({ title: '', url: '' });
    addToast('Menü öğesi eklendi!', 'success');
  };

  const handleDelete = (id: string) => {
    setMenuItems(menuItems.filter((m) => m.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Dinamik Menü Yönetimi</h1>
            <p className="text-xs text-slate-400">
              Web sitesinin üst gezinti çubuğundaki (header) bağlantıları ve sıralamayı düzenleyin
            </p>
          </div>
        </div>

        <button
          onClick={() => addToast('Menü sıralaması ve linkler kaydedildi!', 'success')}
          className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Menüyü Kaydet</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left List (8 Cols) */}
        <div className="lg:col-span-8 bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-[#1E3048] pb-3">
            Aktif Menü Öğeleri ({menuItems.length})
          </h3>

          <div className="space-y-2.5">
            {menuItems.map((item, idx) => (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-[#0B131E] border border-[#1E3048] flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 h-6 rounded-lg bg-[#121E2E] text-slate-400 font-mono text-xs flex items-center justify-center font-bold">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-white truncate">{item.title}</h4>
                    <p className="text-[10px] text-slate-500 font-mono truncate">{item.url}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => moveUp(idx)}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg bg-[#121E2E] hover:bg-[#18283D] text-slate-300 disabled:opacity-30"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => moveDown(idx)}
                    disabled={idx === menuItems.length - 1}
                    className="p-1.5 rounded-lg bg-[#121E2E] hover:bg-[#18283D] text-slate-300 disabled:opacity-30"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 rounded-lg bg-rose-950/40 text-rose-400 hover:bg-rose-900/60"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Add Item Form (4 Cols) */}
        <div className="lg:col-span-4 bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-[#1E3048] pb-3">
            + Yeni Menü Bağlantısı
          </h3>

          <form onSubmit={handleAddItem} className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Bağlantı Başlığı</label>
              <input
                type="text"
                required
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                placeholder="Örn: İndirimli Ürünler"
                className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Hedef URL</label>
              <input
                type="text"
                required
                value={newItem.url}
                onChange={(e) => setNewItem({ ...newItem, url: e.target.value })}
                placeholder="/urunler?indirim=true"
                className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition"
            >
              Menüye Ekle
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
