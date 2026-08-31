'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Store, Save, Zap, RefreshCw, ShoppingCart, ArrowRight } from 'lucide-react';

export default function HepsiburadaIntegrationPage() {
  const { addToast } = useStore();
  const [isActive, setIsActive] = useState(true);
  const [activeTab, setActiveTab] = useState<'settings' | 'sync' | 'orders'>('settings');
  const [config, setConfig] = useState({
    merchantId: 'hb-merchant-984210',
    apiKey: 'hb_api_key_live_demo',
    secretKey: '••••••••••••••••',
    isTest: false,
    autoPriceSync: true,
    autoStockSync: true,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      addToast('Hepsiburada API entegrasyon ayarları kaydedildi!', 'success');
    }, 600);
  };

  const handleTestConnection = () => {
    setIsTesting(true);
    setTimeout(() => {
      setIsTesting(false);
      addToast('Hepsiburada Merchant Portal bağlantısı başarılı! (200 OK)', 'success');
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Hepsiburada Entegrasyonu</h1>
            <p className="text-xs text-slate-400">
              Hepsiburada mağazanızı bağlayın, ürünlerinizi otomatik listeleyin ve siparişleri panele çekin
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleTestConnection}
            disabled={isTesting}
            className="px-4 py-2.5 bg-[#0B131E] hover:bg-[#18283D] text-emerald-400 border border-emerald-500/40 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Zap className="w-4 h-4" />
            <span>{isTesting ? 'Test Ediliyor...' : 'Bağlantıyı Test Et'}</span>
          </button>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Kaydediliyor...' : 'Kaydet'}</span>
          </button>
        </div>
      </div>

      <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Merchant ID (Mağaza No)</label>
            <input
              type="text"
              value={config.merchantId}
              onChange={(e) => setConfig({ ...config, merchantId: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">API Key</label>
            <input
              type="text"
              value={config.apiKey}
              onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Secret Key</label>
            <input
              type="password"
              value={config.secretKey}
              onChange={(e) => setConfig({ ...config, secretKey: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#1E3048] space-y-3">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.autoStockSync}
              onChange={(e) => setConfig({ ...config, autoStockSync: e.target.checked })}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            <span>Sitedeki stok değiştiğinde Hepsiburada stoğunu anlık senkronize et</span>
          </label>

          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.autoPriceSync}
              onChange={(e) => setConfig({ ...config, autoPriceSync: e.target.checked })}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            <span>Fiyat değişikliklerini otomatik aktar</span>
          </label>
        </div>
      </div>
    </div>
  );
}
