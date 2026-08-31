'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { HelpCircle, Plus, Trash2, Save, X } from 'lucide-react';

export default function FaqManagerPage() {
  const { addToast } = useStore();
  const [faqs, setFaqs] = useState([
    {
      id: '1',
      question: 'Sipariş ettiğim ürün ne zaman kargoya verilir?',
      answer: 'Hafta içi saat 15:00\'e kadar verilen tüm siparişler aynı gün kargoya teslim edilir.',
      category: 'Kargo ve Teslimat',
    },
    {
      id: '2',
      question: 'Ürünü nasıl iade edebilirim?',
      answer: 'Teslimattan sonraki 14 gün içinde ücretsiz iade kargo kodumuz ile iade gönderebilirsiniz.',
      category: 'İade ve Değişim',
    },
    {
      id: '3',
      question: 'Ödeme seçenekleriniz nelerdir?',
      answer: 'Kredi Kartı (PayTR, iyzico), Havale/EFT ve Kapıda Ödeme yöntemlerini kullanabilirsiniz.',
      category: 'Ödeme ve Güvenlik',
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newFaq, setNewFaq] = useState({ question: '', answer: '', category: 'Genel' });

  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaq.question || !newFaq.answer) return;
    setFaqs([...faqs, { ...newFaq, id: Math.random().toString() }]);
    setShowModal(false);
    setNewFaq({ question: '', answer: '', category: 'Genel' });
    addToast('Yeni soru & cevap eklendi!', 'success');
  };

  const handleDelete = (id: string) => {
    setFaqs(faqs.filter((f) => f.id !== id));
    addToast('Soru silindi.', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Sıkça Sorulan Sorular (SSS)</h1>
            <p className="text-xs text-slate-400">
              Müşterilerinize hazır cevaplar sunmak için soru ve cevapları düzenleyin
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Yeni Soru Ekle</span>
        </button>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="p-5 rounded-2xl bg-[#121E2E] border border-[#1E3048] space-y-2 flex items-start justify-between gap-4"
          >
            <div className="space-y-1 min-w-0">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                {faq.category}
              </span>
              <h3 className="text-xs font-bold text-white pt-1">{faq.question}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{faq.answer}</p>
            </div>
            <button
              onClick={() => handleDelete(faq.id)}
              className="p-1.5 rounded-lg bg-rose-950/40 text-rose-400 hover:bg-rose-900/60 shrink-0"
              title="Sil"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#121E2E] border border-[#1E3048] rounded-3xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Yeni Soru & Cevap</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddFaq} className="space-y-3">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Kategori</label>
                <input
                  type="text"
                  value={newFaq.category}
                  onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })}
                  placeholder="Kargo / Ödeme / İade"
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Soru *</label>
                <input
                  type="text"
                  required
                  value={newFaq.question}
                  onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                  placeholder="Örn: Siparişim kaç günde gelir?"
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Cevap *</label>
                <textarea
                  rows={4}
                  required
                  value={newFaq.answer}
                  onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                  placeholder="Müşteriye gösterilecek detaylı yanıt..."
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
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
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
