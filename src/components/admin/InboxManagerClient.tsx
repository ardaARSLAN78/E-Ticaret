'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Inbox, Mail, CheckCircle2, Phone, Calendar, Trash2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface InboxManagerClientProps {
  initialMessages: any[];
}

export default function InboxManagerClient({ initialMessages }: InboxManagerClientProps) {
  const { addToast } = useStore();
  const [messages, setMessages] = useState(initialMessages);
  const [selectedMessage, setSelectedMessage] = useState<any | null>(initialMessages[0] || null);

  const handleMarkAsRead = async (id: string) => {
    try {
      const res = await fetch('/api/admin/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'MARK_READ_MESSAGE', id }),
      });
      if (res.ok) {
        setMessages(messages.map((m) => (m.id === id ? { ...m, isRead: true } : m)));
        if (selectedMessage?.id === id) {
          setSelectedMessage({ ...selectedMessage, isRead: true });
        }
        addToast('Mesaj okundu olarak işaretlendi.', 'info');
      }
    } catch {}
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
          <Inbox className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Gelen Kutusu (Mesajlar)</h1>
          <p className="text-xs text-slate-400">
            Web sitesi iletişim formundan gelen müşteri ve toptan teklif mesajları
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Messages List (5 Cols) */}
        <div className="lg:col-span-5 bg-[#121E2E] rounded-3xl border border-[#1E3048] p-4 space-y-2 max-h-[600px] overflow-y-auto admin-scroll">
          {messages.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-12">Henüz gelen bir mesaj bulunmuyor.</p>
          ) : (
            messages.map((msg) => (
              <button
                key={msg.id}
                onClick={() => {
                  setSelectedMessage(msg);
                  if (!msg.isRead) handleMarkAsRead(msg.id);
                }}
                className={`w-full p-4 rounded-2xl text-left border transition ${
                  selectedMessage?.id === msg.id
                    ? 'bg-[#18283D] border-emerald-500 shadow-md'
                    : 'bg-[#0B131E] border-[#1E3048] hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs text-white truncate">{msg.fullName}</span>
                  {!msg.isRead && (
                    <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                  )}
                </div>
                <h4 className="text-xs font-semibold text-emerald-400 truncate">{msg.subject || 'Konu Yok'}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-1 mt-1">{msg.message}</p>
                <span className="text-[10px] text-slate-500 mt-2 block">{formatDate(msg.createdAt)}</span>
              </button>
            ))
          )}
        </div>

        {/* Selected Message Detail (7 Cols) */}
        <div className="lg:col-span-7 bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6">
          {selectedMessage ? (
            <div className="space-y-6">
              <div className="border-b border-[#1E3048] pb-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">{selectedMessage.subject}</h3>
                  <span className="text-xs text-slate-400">{formatDate(selectedMessage.createdAt)}</span>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-300">
                  <span><strong>Gönderen:</strong> {selectedMessage.fullName}</span>
                  <span><strong>E-posta:</strong> {selectedMessage.email}</span>
                  {selectedMessage.phone && <span><strong>Telefon:</strong> {selectedMessage.phone}</span>}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0B131E] border border-[#1E3048] text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                {selectedMessage.message}
              </div>

              <div className="flex gap-3">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition inline-flex items-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>E-posta ile Yanıtla</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-slate-500 text-xs">
              Görüntülemek için soldan bir mesaj seçin.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
