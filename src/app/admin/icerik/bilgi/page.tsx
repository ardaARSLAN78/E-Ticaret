'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { FileText, Save, ShieldCheck } from 'lucide-react';

export default function BilgiSayfalariPage() {
  const { addToast } = useStore();
  const [pages, setPages] = useState<any[]>([
    {
      id: '1',
      title: 'Gizlilik ve Güvenlik Politikası',
      slug: 'gizlilik-politikasi',
      content: `Müşterilerimizin kişisel verilerinin korunması en temel önceliğimizdir. 6698 sayılı KVKK mevzuatına uygun olarak toplanan verileriniz hiçbir üçüncü partiyle paylaşılmaz. Kredi kartı bilgileriniz sistemlerimizde kesinlikle saklanmaz ve 256-bit SSL şifrelemeyle doğrudan banka POS sistemlerine iletilir.`,
    },
    {
      id: '2',
      title: 'İptal ve İade Koşulları',
      slug: 'iptal-ve-iade',
      content: `Sipariş ettiğiniz ürünleri teslim aldığınız tarihten itibaren 14 gün içerisinde herhangi bir gerekçe göstermeksizin iade edebilirsiniz. İade edilecek ürünlerin kullanılmamış, etiketleri sökülmemiş ve tekrar satılabilir özelliğini kaybetmemiş olması gerekmektedir. Anlaşmalı kargo kodumuz ile ücretsiz iade gönderebilirsiniz.`,
    },
    {
      id: '3',
      title: 'Mesafeli Satış Sözleşmesi',
      slug: 'mesafeli-satis-sozlesmesi',
      content: `İşbu sözleşme 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümleri uyarınca ALICI ve SATICI arasındaki satış ve teslimat şartlarını düzenler.`,
    },
    {
      id: '4',
      title: 'Çerez Politikası (Cookie Policy)',
      slug: 'cerez-politikasi',
      content: `Sitemizde alışveriş deneyiminizi zenginleştirmek, sepetinizi hatırlamak ve site performansını ölçümlemek amacıyla çerezler (cookies) kullanılmaktadır. Tarayıcı ayarlarınızdan çerez tercihlerinizi dilediğiniz zaman değiştirebilirsiniz.`,
    },
  ]);

  const [selectedPage, setSelectedPage] = useState<any>(pages[0]);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      addToast(`"${selectedPage.title}" bilgi sayfası kaydedildi!`, 'success');
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Bilgi & Hukuki Sayfalar</h1>
            <p className="text-xs text-slate-400">
              KVKK, Gizlilik, İptal/İade, Mesafeli Satış ve Çerez politikalarını düzenleyin
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Kaydediliyor...' : 'Metni Kaydet'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left List (4 Cols) */}
        <div className="lg:col-span-4 bg-[#121E2E] rounded-3xl border border-[#1E3048] p-4 space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 py-1">Yasal Sözleşmeler</h3>
          {pages.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPage(p)}
              className={`w-full p-3.5 rounded-2xl text-left border transition ${
                selectedPage?.id === p.id
                  ? 'bg-[#18283D] border-emerald-500 text-white shadow-md'
                  : 'bg-[#0B131E] border-[#1E3048] text-slate-300 hover:border-slate-600'
              }`}
            >
              <h4 className="text-xs font-bold">{p.title}</h4>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5">/sayfa/{p.slug}</p>
            </button>
          ))}
        </div>

        {/* Right Editor (8 Cols) */}
        <div className="lg:col-span-8 bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Sözleşme / Politika Başlığı</label>
            <input
              type="text"
              value={selectedPage?.title || ''}
              onChange={(e) => setSelectedPage({ ...selectedPage, title: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-bold outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Yasal Metin & Maddeler</label>
            <textarea
              rows={12}
              value={selectedPage?.content || ''}
              onChange={(e) => setSelectedPage({ ...selectedPage, content: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white leading-relaxed outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
