'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Settings, Save, Mail, Zap, Globe } from 'lucide-react';

export default function TechnicalSettingsPage() {
  const { addToast } = useStore();
  const [settings, setSettings] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUser: 'bildirim@algoraquant.com',
    smtpPass: '••••••••••••••••',
    senderName: 'AlgoraQuant E-Ticaret',
    googleAnalyticsId: 'G-XXXXXXXXXX',
    metaTitle: 'AlgoraQuant | Hazır Giyim & Ev Tekstili',
    metaDescription: 'Kaliteli kumaş, zamansız tasarımlar ve net fiyatlar ile online alışveriş.',
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      addToast('Teknik ayarlar ve SMTP parametreleri kaydedildi!', 'success');
    }, 600);
  };

  const handleTestEmail = () => {
    setIsTesting(true);
    setTimeout(() => {
      setIsTesting(false);
      addToast('Test e-postası başarıyla gönderildi!', 'success');
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Teknik Ayarlar & SMTP</h1>
            <p className="text-xs text-slate-400">
              E-posta sunucusu (SMTP), Google Analytics ve SEO meta ayarları
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleTestEmail}
            disabled={isTesting}
            className="px-4 py-2.5 bg-[#0B131E] hover:bg-[#18283D] text-emerald-400 border border-emerald-500/40 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Zap className="w-4 h-4" />
            <span>{isTesting ? 'Gönderiliyor...' : 'Test E-postası Gönder'}</span>
          </button>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Kaydediliyor...' : 'Ayarları Kaydet'}</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* SMTP Box */}
        <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-[#1E3048] pb-3 flex items-center gap-2">
            <Mail className="w-4 h-4 text-emerald-400" />
            <span>SMTP E-Posta Sunucu Ayarları</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">SMTP Host</label>
              <input
                type="text"
                value={settings.smtpHost}
                onChange={(e) => setSettings({ ...settings, smtpHost: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">SMTP Port</label>
              <input
                type="text"
                value={settings.smtpPort}
                onChange={(e) => setSettings({ ...settings, smtpPort: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">SMTP Kullanıcı (E-posta)</label>
              <input
                type="text"
                value={settings.smtpUser}
                onChange={(e) => setSettings({ ...settings, smtpUser: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">SMTP Şifre / App Password</label>
              <input
                type="password"
                value={settings.smtpPass}
                onChange={(e) => setSettings({ ...settings, smtpPass: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
              />
            </div>
          </div>
        </div>

        {/* SEO Box */}
        <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-[#1E3048] pb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>SEO & Analytics</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Ana Sayfa Meta Başlığı</label>
              <input
                type="text"
                value={settings.metaTitle}
                onChange={(e) => setSettings({ ...settings, metaTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Ana Sayfa Meta Açıklaması</label>
              <input
                type="text"
                value={settings.metaDescription}
                onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Google Analytics (GA4) ID</label>
              <input
                type="text"
                value={settings.googleAnalyticsId}
                onChange={(e) => setSettings({ ...settings, googleAnalyticsId: e.target.value })}
                placeholder="G-..."
                className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
