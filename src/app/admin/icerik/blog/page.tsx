'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Newspaper, Plus, Trash2, Edit, Save, X } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function BlogManagerPage() {
  const { addToast } = useStore();
  const [posts, setPosts] = useState([
    {
      id: '1',
      title: 'Keten Kumaşın 5 Eşsiz Özelliği ve Bakım Rehberi',
      slug: 'keten-kumasin-5-essiz-ozelligi-ve-bakim-rehberi',
      category: 'Kumaş Rehberi',
      summary: 'Sıcak havaların kurtarıcısı keten kumaş nasıl yıkanmalı, nasıl ütülenmeli?',
      imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600',
      isPublished: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: '2026 Ev Tekstili Trendleri: Doğal Tonlar ve Dokular',
      slug: '2026-ev-tekstili-trendleri-dogal-tonlar',
      category: 'Dekorasyon',
      summary: 'Bu yıl yatak odalarında ve oturma alanlarında dinginlik, toprak tonları ön plana çıkıyor.',
      imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600',
      isPublished: true,
      createdAt: new Date().toISOString(),
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    slug: '',
    category: 'Moda & Stil',
    summary: '',
    content: '',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800',
    tags: 'moda,kumaş,stil',
  });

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
    setNewPost((prev) => ({ ...prev, title: val, slug }));
  };

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title || !newPost.summary) return;
    setPosts([
      { ...newPost, id: Math.random().toString(), isPublished: true, createdAt: new Date().toISOString() },
      ...posts,
    ]);
    setShowModal(false);
    setNewPost({ title: '', slug: '', category: 'Moda & Stil', summary: '', content: '', imageUrl: '', tags: '' });
    addToast('Yeni blog yazısı yayınlandı!', 'success');
  };

  const handleDelete = (id: string) => {
    setPosts(posts.filter((p) => p.id !== id));
    addToast('Yazı silindi.', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Newspaper className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Blog & Makale Yönetimi</h1>
            <p className="text-xs text-slate-400">
              Web sitenizde moda, kumaş ve ürün rehberleri yayınlayın
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Yeni Blog Yazısı</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-[#121E2E] rounded-3xl border border-[#1E3048] overflow-hidden shadow-md flex flex-col justify-between"
          >
            <div className="aspect-[16/10] bg-[#0B131E]">
              <img src={post.imageUrl} alt="" className="w-full h-full object-cover" />
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {post.category}
                </span>
                <h3 className="text-sm font-bold text-white mt-1.5 leading-snug">{post.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 mt-1">{post.summary}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#1E3048] text-xs">
                <span className="text-[11px] text-slate-500">{formatDate(post.createdAt)}</span>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="p-1.5 rounded-lg bg-rose-950/40 text-rose-400 hover:bg-rose-900/60 transition"
                  title="Sil"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#121E2E] border border-[#1E3048] rounded-3xl p-6 max-w-lg w-full space-y-4 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Yeni Blog Yazısı Oluştur</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddPost} className="space-y-3">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Yazı Başlığı *</label>
                <input
                  type="text"
                  required
                  value={newPost.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Örn: 2026 Keten Modası"
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-bold outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">URL Slug</label>
                  <input
                    type="text"
                    value={newPost.slug}
                    onChange={(e) => setNewPost({ ...newPost, slug: e.target.value })}
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Kategori</label>
                  <input
                    type="text"
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Kapak Görsel URL</label>
                <input
                  type="text"
                  value={newPost.imageUrl}
                  onChange={(e) => setNewPost({ ...newPost, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Özet (Kısa Açıklama) *</label>
                <textarea
                  rows={2}
                  required
                  value={newPost.summary}
                  onChange={(e) => setNewPost({ ...newPost, summary: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Makale İçeriği</label>
                <textarea
                  rows={6}
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  placeholder="Detaylı makale paragrafları..."
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none leading-relaxed"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-[#0B131E] text-slate-300 text-xs rounded-xl"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl"
                >
                  Yayınla
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
