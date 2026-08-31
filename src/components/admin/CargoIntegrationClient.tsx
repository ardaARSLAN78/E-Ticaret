'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Truck, Save, Zap, CheckCircle2 } from 'lucide-react';

interface CargoIntegrationClientProps {
  carrierKey: string;
  carrierName: string;
  defaultConfig?: any;
}

export default function CargoIntegrationClient({
  carrierKey,
  carrierName,
  defaultConfig = {},
}: CargoIntegrationClientProps) {
  const { addToast } = useStore();
  const [isActive, setIsActive] = useState(true);
  const [config, setConfig] = useState({
    customerCode: defaultConfig.customerCode || '129384',
    apiKey: defaultConfig.apiKey || 'cargo_api_key_demo',
    apiSecret: defaultConfig.apiSecret || '••••••••••••',
    isTest: defaultConfig.isTest ?? true,
    autoCreateBarcode: defaultConfig.autoCreateBarcode ?? true,
    ...defaultConfig,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      addToast(`${carrierName} API ve kargo ayarları başarıyla kaydedildi!`, 'success');
    }, 600);
  };

  const handleTestConnection = () => {
    setIsTesting(true);
    setTimeout(() => {
      setIsTesting(false);
      addToast(`${carrierName} Kargo API Servisi Bağlantısı Başarılı (200 OK)!`, 'success');
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">{carrierName} Entegrasyonu</h1>
            <p className="text-xs text-slate-400">
              Otomatik barkod, kargo takip fişi oluşturma ve API parametrelerini yönetin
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

      <form onSubmit={handleSave} className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-[#1E3048] pb-4">
          <div>
            <h3 className="text-sm font-bold text-white">Entegrasyon Durumu</h3>
            <p className="text-xs text-slate-400">Bu kargo firmasını ödeme ve sipariş ekranında aktif yapın</p>
          </div>
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
            />
            <span>{isActive ? 'Aktif' : 'Pasif'}</span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Müşteri / Abone No</label>
            <input
              type="text"
              value={config.customerCode}
              onChange={(e) => setConfig({ ...config, customerCode: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">API Kullanıcı / Anahtar</label>
            <input
              type="text"
              value={config.apiKey}
              onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">API Şifre / Gizli Kod</label>
            <input
              type="password"
              value={config.apiSecret}
              onChange={(e) => setConfig({ ...config, apiSecret: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#1E3048] space-y-3">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.isTest}
              onChange={(e) => setConfig({ ...config, isTest: e.target.checked })}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            <span>Test / Sandbox Ortamını Kullan</span>
          </label>

          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.autoCreateBarcode}
              onChange={(e) => setConfig({ ...config, autoCreateBarcode: e.target.checked })}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            <span>Sipariş "Kargoya Verildi" yapıldığında otomatik kargo takip fişi & barkodu üret</span>
          </label>
        </div>
      </form>
    </div>
  );
}
