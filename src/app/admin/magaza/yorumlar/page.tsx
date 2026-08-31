'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { 
  MessageSquare, 
  Star, 
  Trash2, 
  CheckCircle2, 
  X, 
  Reply, 
  ThumbsUp, 
  Search, 
  Filter, 
  Check, 
  Clock 
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function ReviewsManagerPage() {
  const { addToast } = useStore();
  const [reviews, setReviews] = useState([
    {
      id: '1',
      userName: 'Zeynep K.',
      userEmail: 'zeynep.k@gmail.com',
      productTitle: 'Keten Oversize Gömlek',
      productImage: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400',
      rating: 5,
      comment: 'Kumaş kalitesi harika, dökümü çok şık duruyor. Kargo da 24 saatte elime ulaştı. Kesinlikle tavsiye ederim.',
      isApproved: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      userName: 'Ayşe M.',
      userEmail: 'ayse.m@hotmail.com',
      productTitle: 'Balon Kol Keten Bluz',
      productImage: 'https://images.unsplash.com/photo-1551803091-e20673f15770?w=400',
      rating: 5,
      comment: 'Tam beden alabilirsiniz, paketleme de çok özenliydi ve hediye kumaş kesesiyle geldi.',
      isApproved: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      userName: 'Murat S.',
      userEmail: 'murat.s@gmail.com',
      productTitle: 'Erkek Triko Polo Yaka T-Shirt',
      productImage: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=400',
      rating: 4,
      comment: 'Kumaşı çok kaliteli ve tok duruyor. Kalıp olarak biraz dökümlü, slim fit isteyenler 1 beden küçük alabilir.',
      isApproved: false,
      createdAt: new Date().toISOString(),
    },
  ]);

  const [ratingFilter, setRatingFilter] = useState<number | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  const toggleApproval = (id: string) => {
    setReviews(
      reviews.map((r) => (r.id === id ? { ...r, isApproved: !r.isApproved } : r))
    );
    addToast('Yorum onay durumu güncellendi!', 'success');
  };

  const handleDelete = (id: string) => {
    setReviews(reviews.filter((r) => r.id !== id));
    addToast('Yorum silindi.', 'info');
  };

  const filtered = reviews.filter((r) => {
    const matchSearch =
      r.userName.toLowerCase().includes(search.toLowerCase()) ||
      r.productTitle.toLowerCase().includes(search.toLowerCase()) ||
      r.comment.toLowerCase().includes(search.toLowerCase());
    const matchRating = ratingFilter === 'ALL' || r.rating === ratingFilter;
    return matchSearch && matchRating;
  });

  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#121E2E] to-[#18283D] p-6 rounded-3xl border border-[#1E3048] shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-950/50 shrink-0">
            <MessageSquare className="w-6 h-6 text-emerald-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                MÜŞTERİ MEMNUNİYETİ
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {reviews.length} Değerlendirme &bull; Ort. {avgRating} / 5.0
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Müşteri Yorumları & Değerlendirmeler
            </h1>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Ortalama Puan</span>
            <div className="flex items-center gap-2 mt-1">
              <strong className="text-2xl font-black text-amber-400">{avgRating}</strong>
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Onaylanan Yorumlar</span>
            <strong className="text-2xl font-black text-emerald-400">
              {reviews.filter((r) => r.isApproved).length}
            </strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Onay Bekleyenler</span>
            <strong className="text-2xl font-black text-amber-400">
              {reviews.filter((r) => !r.isApproved).length}
            </strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
            <MessageSquare className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#121E2E] p-4 rounded-3xl border border-[#1E3048] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Müşteri, ürün veya yorum içeriği ara..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-2xl text-xs text-white outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 mr-1">Puan Filtresi:</span>
          {['ALL', 5, 4, 3, 2, 1].map((star) => (
            <button
              key={star.toString()}
              onClick={() => setRatingFilter(star as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                ratingFilter === star
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-[#0B131E] text-slate-400 hover:text-white'
              }`}
            >
              {star === 'ALL' ? 'Tümü' : `${star} ★`}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews Cards List */}
      <div className="space-y-4">
        {filtered.map((r) => (
          <div
            key={r.id}
            className="p-6 rounded-3xl bg-[#121E2E] border border-[#1E3048] hover:border-emerald-500/40 shadow-xl transition-all flex flex-col sm:flex-row sm:items-start justify-between gap-5 group"
          >
            <div className="flex items-start gap-4 min-w-0 flex-1">
              <img
                src={r.productImage}
                alt=""
                className="w-14 h-18 rounded-2xl object-cover border border-[#1E3048] shrink-0 bg-[#0B131E]"
              />

              <div className="space-y-2 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-extrabold text-sm text-white">{r.userName}</span>
                  <span className="text-xs text-emerald-400 font-semibold truncate">&bull; {r.productTitle}</span>
                  <div className="flex text-amber-400 ml-1">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic bg-[#0B131E] p-3.5 rounded-2xl border border-[#1E3048]">
                  "{r.comment}"
                </p>

                <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono">
                  <span>{r.userEmail}</span>
                  <span>&bull;</span>
                  <span>{formatDate(r.createdAt)}</span>
                </div>
              </div>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 justify-between">
              <button
                onClick={() => toggleApproval(r.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-1.5 shadow ${
                  r.isApproved
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                }`}
              >
                {r.isApproved ? <Check className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                <span>{r.isApproved ? 'Yayında (Onaylı)' : 'Onay Bekliyor'}</span>
              </button>

              <button
                onClick={() => handleDelete(r.id)}
                className="p-2 rounded-xl bg-[#0B131E] text-rose-400 hover:bg-rose-950/40 border border-[#1E3048] transition"
                title="Yorumu Sil"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
