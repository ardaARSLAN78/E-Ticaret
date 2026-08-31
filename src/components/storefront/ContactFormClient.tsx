'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Send, CheckCircle2 } from 'lucide-react';

export default function ContactFormClient() {
  const { addToast } = useStore();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        addToast('Mesajınız başarıyla iletildi!', 'success');
      } else {
        addToast('Mesaj gönderilirken hata oluştu.', 'error');
      }
    } catch {
      addToast('Bir hata meydana geldi.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <h4 className="text-base font-bold text-emerald-950">Mesajınız Alındı!</h4>
        <p className="text-xs text-emerald-800 max-w-sm mx-auto">
          Müşteri temsilcimiz en kısa süre içerisinde e-posta veya telefon üzerinden sizinle iletişime geçecektir.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
          }}
          className="text-xs font-bold text-emerald-900 underline mt-2"
        >
          Yeni bir mesaj gönder &rarr;
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-stone-700 block mb-1">Adınız Soyadınız *</label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="Örn: Mehmet Öz"
            className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 outline-none"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-stone-700 block mb-1">E-posta Adresiniz *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="ornek@domain.com"
            className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-stone-700 block mb-1">Telefon Numaranız</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="05xx xxx xx xx"
            className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 outline-none"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-stone-700 block mb-1">Konu</label>
          <input
            type="text"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            placeholder="Örn: Toptan Sipariş veya Ürün Bilgisi"
            className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 outline-none"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold text-stone-700 block mb-1">Mesajınız *</label>
        <textarea
          rows={4}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="İletmek istediğiniz tüm detayları buraya yazabilirsiniz..."
          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-700 outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-3 bg-[#143229] hover:bg-[#1b4337] text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition hover:scale-105 active:scale-95"
      >
        <Send className="w-4 h-4 text-emerald-300" />
        <span>{isSubmitting ? 'Gönderiliyor...' : 'Mesajı Gönder'}</span>
      </button>
    </form>
  );
}
