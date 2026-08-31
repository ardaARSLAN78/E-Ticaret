'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { ImageIcon, Plus, Copy, Check, Trash2 } from 'lucide-react';

const mediaLibrary = [
  { id: '1', name: 'keten-oversize.jpg', url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80', size: '1.2 MB' },
  { id: '2', name: 'balon-kol-bluz.jpg', url: 'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=800&q=80', size: '980 KB' },
  { id: '3', name: 'midi-elbise.jpg', url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80', size: '1.4 MB' },
  { id: '4', name: 'palazzo-pantolon.jpg', url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80', size: '850 KB' },
  { id: '5', name: 'erkek-polo-triko.jpg', url: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80', size: '1.1 MB' },
  { id: '6', name: 'pamuk-nevresim.jpg', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80', size: '1.6 MB' },
];

export default function MediaCenterPage() {
  const { addToast } = useStore();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    addToast('Görsel URL panoya kopyalandı!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Medya Merkezi (Galeri)</h1>
            <p className="text-xs text-slate-400">Ürün ve banner görsellerini yönetin ve URL kopyalayın</p>
          </div>
        </div>

        <button
          onClick={() => addToast('Görsel yükleyici hazır!', 'info')}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Yeni Görsel Yükle</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {mediaLibrary.map((item) => (
          <div
            key={item.id}
            className="bg-[#121E2E] rounded-3xl border border-[#1E3048] overflow-hidden shadow-md space-y-2 flex flex-col justify-between"
          >
            <div className="aspect-[4/3] bg-[#0B131E] overflow-hidden">
              <img src={item.url} alt="" className="w-full h-full object-cover hover:scale-105 transition" />
            </div>

            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white truncate max-w-[120px]">{item.name}</span>
                <span className="text-[10px] text-slate-400">{item.size}</span>
              </div>

              <button
                onClick={() => handleCopy(item.url, item.id)}
                className="w-full py-1.5 bg-[#0B131E] hover:bg-[#18283D] text-emerald-400 border border-[#1E3048] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                {copiedId === item.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === item.id ? 'Kopyalandı' : 'URL Kopyala'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
