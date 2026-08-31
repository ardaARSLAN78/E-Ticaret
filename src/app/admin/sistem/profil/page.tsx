'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { User, Save, Lock, ShieldCheck } from 'lucide-react';

export default function AdminProfilePage() {
  const { addToast } = useStore();
  const [profile, setProfile] = useState({
    name: 'AlgoraQuant Demo Yönetici',
    email: 'admin@algoraquant.com',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Yönetici profil bilgileri ve şifre güncellendi!', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Yönetici Profilim & Güvenlik</h1>
            <p className="text-xs text-slate-400">Yönetici adını, giriş e-postasını ve şifresini değiştirin</p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Profili Güncelle</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Profile Info (6 Cols) */}
        <div className="lg:col-span-6 bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-[#1E3048] pb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-emerald-400" />
            <span>Hesap Bilgileri</span>
          </h3>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Ad Soyad</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Giriş E-Posta Adresi</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none font-mono"
            />
          </div>
        </div>

        {/* Password (6 Cols) */}
        <div className="lg:col-span-6 bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 sm:p-8 space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-[#1E3048] pb-3 flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-400" />
            <span>Şifre Değiştir</span>
          </h3>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Mevcut Şifre</label>
            <input
              type="password"
              placeholder="••••••••"
              value={profile.currentPassword}
              onChange={(e) => setProfile({ ...profile, currentPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Yeni Şifre</label>
            <input
              type="password"
              placeholder="••••••••"
              value={profile.newPassword}
              onChange={(e) => setProfile({ ...profile, newPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Yeni Şifre (Tekrar)</label>
            <input
              type="password"
              placeholder="••••••••"
              value={profile.confirmPassword}
              onChange={(e) => setProfile({ ...profile, confirmPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
            />
          </div>
        </div>
      </form>
    </div>
  );
}
