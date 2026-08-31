'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Layers, CheckCircle2, Shield, Sparkles } from 'lucide-react';

interface ModulesManagerClientProps {
  initialModules: any[];
}

export default function ModulesManagerClient({ initialModules }: ModulesManagerClientProps) {
  const { addToast } = useStore();
  const [modules, setModules] = useState(initialModules);

  const toggleModule = async (id: string, currentActive: boolean) => {
    const newActive = !currentActive;
    setModules(modules.map((m) => (m.id === id ? { ...m, isActive: newActive } : m)));

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'TOGGLE_MODULE',
          id,
          isActive: newActive,
        }),
      });

      if (res.ok) {
        addToast(`Modül durumu ${newActive ? 'Açık' : 'Kapalı'} olarak güncellendi!`, 'success');
      }
    } catch {
      addToast('Modül güncellenemedi.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
          <Layers className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Modül Yönetimi (Aç / Kapat)</h1>
          <p className="text-xs text-slate-400">
            Sitenizde kullanmak istemediğiniz özellikleri tek tıkla kapatabilir veya aktifleştirebilirsiniz
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {modules.map((mod) => (
          <div
            key={mod.id}
            className={`p-6 rounded-3xl border transition-all flex items-start justify-between gap-4 ${
              mod.isActive
                ? 'bg-[#121E2E] border-emerald-800/40 shadow-lg'
                : 'bg-[#0B131E] border-[#1E3048] opacity-75'
            }`}
          >
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">{mod.name}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    mod.isActive
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {mod.isActive ? 'Aktif' : 'Kapalı'}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{mod.description}</p>
            </div>

            <button
              onClick={() => toggleModule(mod.id, mod.isActive)}
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 mt-1 ${
                mod.isActive ? 'bg-emerald-600' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                  mod.isActive ? 'right-1' : 'left-1'
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
