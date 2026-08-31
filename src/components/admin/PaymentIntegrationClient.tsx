'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { CreditCard, Building2, Banknote, ShieldCheck, Save, Zap, Plus, Trash2 } from 'lucide-react';

interface PaymentIntegrationClientProps {
  type: string;
  initialIntegration: any;
}

export default function PaymentIntegrationClient({ type, initialIntegration }: PaymentIntegrationClientProps) {
  const { addToast } = useStore();
  const [isActive, setIsActive] = useState(initialIntegration.isActive ?? true);
  const [config, setConfig] = useState<any>(() => {
    try {
      return JSON.parse(initialIntegration.configJson || '{}');
    } catch {
      return {};
    }
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch('/api/admin/integrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: type,
          name: initialIntegration.name || type,
          category: 'PAYMENT',
          isActive,
          configJson: JSON.stringify(config),
        }),
      });

      if (res.ok) {
        addToast(`${type} ödeme entegrasyonu ayarları kaydedildi!`, 'success');
      } else {
        addToast('Kaydedilemedi.', 'error');
      }
    } catch {
      addToast('Bir hata oluştu.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddBankAccount = () => {
    const current = config.bankAccounts || [];
    setConfig({
      ...config,
      bankAccounts: [
        ...current,
        { bankName: 'Ziraat Bankası', accountHolder: '', iban: 'TR', branch: '' },
      ],
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
          {type === 'PAYTR' && <CreditCard className="w-5 h-5" />}
          {type === 'IYZICO' && <ShieldCheck className="w-5 h-5" />}
          {type === 'HAVALE' && <Building2 className="w-5 h-5" />}
          {type === 'KAPIDA' && <Banknote className="w-5 h-5" />}
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            {type === 'PAYTR' && 'PayTR Sanal POS Entegrasyonu'}
            {type === 'IYZICO' && 'iyzico Sanal POS Entegrasyonu'}
            {type === 'HAVALE' && 'Havale / EFT & Banka Hesapları'}
            {type === 'KAPIDA' && 'Kapıda Ödeme Ayarları'}
          </h1>
          <p className="text-xs text-slate-400">
            Ödeme yöntemi parametrelerini, API anahtarlarını ve komisyon oranlarını yönetin
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-6">
        {/* Active Toggle */}
        <div className="flex items-center justify-between border-b border-[#1E3048] pb-4">
          <div>
            <h3 className="text-sm font-bold text-white">Yöntem Durumu</h3>
            <p className="text-xs text-slate-400">Bu ödeme yöntemini ödeme sayfasında aktif/pasif yapın</p>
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

        {/* PAYTR Specific */}
        {type === 'PAYTR' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Merchant ID (Mağaza No)</label>
                <input
                  type="text"
                  value={config.merchantId || ''}
                  onChange={(e) => setConfig({ ...config, merchantId: e.target.value })}
                  placeholder="312890"
                  className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Merchant Key (Mağaza Parolası)</label>
                <input
                  type="text"
                  value={config.merchantKey || ''}
                  onChange={(e) => setConfig({ ...config, merchantKey: e.target.value })}
                  placeholder="paytr_key_..."
                  className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Merchant Salt (Mağaza Gizli Anahtar)</label>
                <input
                  type="password"
                  value={config.merchantSalt || ''}
                  onChange={(e) => setConfig({ ...config, merchantSalt: e.target.value })}
                  placeholder="••••••••••••••••"
                  className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-6 pt-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.isTest ?? true}
                  onChange={(e) => setConfig({ ...config, isTest: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>Test Modu (Sandbox) Kullan</span>
              </label>
            </div>
          </div>
        )}

        {/* IYZICO Specific */}
        {type === 'IYZICO' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">API Key</label>
                <input
                  type="text"
                  value={config.apiKey || ''}
                  onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                  placeholder="sandbox-iyzi-api-key"
                  className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Secret Key</label>
                <input
                  type="password"
                  value={config.secretKey || ''}
                  onChange={(e) => setConfig({ ...config, secretKey: e.target.value })}
                  placeholder="••••••••••••••••"
                  className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Base URL</label>
              <input
                type="text"
                value={config.baseUrl || 'https://sandbox-api.iyzipay.com'}
                onChange={(e) => setConfig({ ...config, baseUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
              />
            </div>
          </div>
        )}

        {/* HAVALE / EFT Specific */}
        {type === 'HAVALE' && (
          <div className="space-y-5">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Havale Ekstra İndirim Oranı (%)</label>
              <input
                type="number"
                value={config.discountPercent || 5}
                onChange={(e) => setConfig({ ...config, discountPercent: parseFloat(e.target.value) })}
                className="w-48 px-3.5 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Banka Hesapları Listesi</h4>
                <button
                  type="button"
                  onClick={handleAddBankAccount}
                  className="px-3 py-1.5 bg-[#0B131E] hover:bg-[#18283D] text-emerald-400 border border-emerald-500/40 rounded-xl text-xs font-bold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Hesap Ekle</span>
                </button>
              </div>

              {config.bankAccounts?.map((acc: any, idx: number) => (
                <div key={idx} className="p-4 bg-[#0B131E] rounded-2xl border border-[#1E3048] grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-0.5">Banka Adı</label>
                    <input
                      type="text"
                      value={acc.bankName}
                      onChange={(e) => {
                        const upd = [...config.bankAccounts];
                        upd[idx].bankName = e.target.value;
                        setConfig({ ...config, bankAccounts: upd });
                      }}
                      className="w-full px-2.5 py-1.5 bg-[#121E2E] border border-[#1E3048] rounded-lg text-xs text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-0.5">Alıcı / Şirket Ünvanı</label>
                    <input
                      type="text"
                      value={acc.accountHolder}
                      onChange={(e) => {
                        const upd = [...config.bankAccounts];
                        upd[idx].accountHolder = e.target.value;
                        setConfig({ ...config, bankAccounts: upd });
                      }}
                      className="w-full px-2.5 py-1.5 bg-[#121E2E] border border-[#1E3048] rounded-lg text-xs text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-0.5">IBAN</label>
                    <input
                      type="text"
                      value={acc.iban}
                      onChange={(e) => {
                        const upd = [...config.bankAccounts];
                        upd[idx].iban = e.target.value;
                        setConfig({ ...config, bankAccounts: upd });
                      }}
                      className="w-full px-2.5 py-1.5 bg-[#121E2E] border border-[#1E3048] rounded-lg text-xs text-white font-mono outline-none"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1">
                      <label className="text-[10px] text-slate-400 block mb-0.5">Şube</label>
                      <input
                        type="text"
                        value={acc.branch}
                        onChange={(e) => {
                          const upd = [...config.bankAccounts];
                          upd[idx].branch = e.target.value;
                          setConfig({ ...config, bankAccounts: upd });
                        }}
                        className="w-full px-2.5 py-1.5 bg-[#121E2E] border border-[#1E3048] rounded-lg text-xs text-white outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setConfig({
                          ...config,
                          bankAccounts: config.bankAccounts.filter((_: any, i: number) => i !== idx),
                        });
                      }}
                      className="p-1.5 rounded-lg bg-rose-950/40 text-rose-400 hover:bg-rose-900/60 mt-4"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* KAPIDA Specific */}
        {type === 'KAPIDA' && (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Kapıda Ödeme Ek Hizmet Bedeli (TL)</label>
              <input
                type="number"
                step="0.1"
                value={config.additionalFee || 29.9}
                onChange={(e) => setConfig({ ...config, additionalFee: parseFloat(e.target.value) })}
                className="w-48 px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none"
              />
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="flex items-center justify-between pt-4 border-t border-[#1E3048]">
          <span className="text-[11px] text-slate-500">Değişiklikler anında sepete ve ödeme ekranına yansır.</span>
          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Kaydediliyor...' : 'Kaydet'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
