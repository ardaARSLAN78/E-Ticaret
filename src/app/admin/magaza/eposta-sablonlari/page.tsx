'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Mail, Save } from 'lucide-react';

export default function EmailTemplatesPage() {
  const { addToast } = useStore();
  const [templates, setTemplates] = useState([
    {
      id: 'order_created',
      name: 'Sipariş Onay E-postası',
      subject: 'Siparişiniz Alındı - AlgoraQuant #{ORDER_NUMBER}',
      body: `Sayın {CUSTOMER_NAME},\n\n#{ORDER_NUMBER} numaralı siparişiniz başarıyla alınmıştır. Sipariş tutarınız {TOTAL_AMOUNT} TL'dir.\n\nTeşekkür ederiz,\nAlgoraQuant Ekibi`,
    },
    {
      id: 'order_shipped',
      name: 'Kargoya Verildi E-postası',
      subject: 'Siparişiniz Kargoya Verildi - AlgoraQuant #{ORDER_NUMBER}',
      body: `Sayın {CUSTOMER_NAME},\n\n#{ORDER_NUMBER} numaralı siparişiniz {CARGO_COMPANY} kargo firmasına teslim edilmiştir. Kargo Takip No: {TRACKING_NUMBER}\n\nİyi günlerde kullanmanız dileğiyle,\nAlgoraQuant Ekibi`,
    },
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState<any>(templates[0]);

  const handleSave = () => {
    addToast('E-posta şablonu kaydedildi!', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">E-Posta Şablonları</h1>
            <p className="text-xs text-slate-400">Müşterilere otomatik gönderilen bildirim e-postalarını düzenleyin</p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Şablonu Kaydet</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 bg-[#121E2E] rounded-3xl border border-[#1E3048] p-4 space-y-2">
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedTemplate(t)}
              className={`w-full p-3.5 rounded-2xl text-left border transition ${
                selectedTemplate?.id === t.id
                  ? 'bg-[#18283D] border-emerald-500 text-white shadow-md'
                  : 'bg-[#0B131E] border-[#1E3048] text-slate-300 hover:border-slate-600'
              }`}
            >
              <h4 className="text-xs font-bold">{t.name}</h4>
              <p className="text-[10px] text-slate-500 truncate mt-0.5">{t.subject}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">E-posta Konusu</label>
            <input
              type="text"
              value={selectedTemplate?.subject || ''}
              onChange={(e) => setSelectedTemplate({ ...selectedTemplate, subject: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-medium outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">E-posta Gövdesi (Şablon Metni)</label>
            <textarea
              rows={10}
              value={selectedTemplate?.body || ''}
              onChange={(e) => setSelectedTemplate({ ...selectedTemplate, body: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono leading-relaxed outline-none"
            />
          </div>

          <div className="p-3 bg-[#0B131E] rounded-xl text-[11px] text-slate-400">
            <strong>Kullanılabilir Değişkenler:</strong> {'{CUSTOMER_NAME}'}, {'{ORDER_NUMBER}'}, {'{TOTAL_AMOUNT}'}, {'{CARGO_COMPANY}'}, {'{TRACKING_NUMBER}'}
          </div>
        </div>
      </div>
    </div>
  );
}
