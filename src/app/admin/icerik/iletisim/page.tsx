'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { MapPin, Plus, Trash2, Save, Phone, Mail, Clock } from 'lucide-react';

export default function ContactBranchesPage() {
  const { addToast } = useStore();
  const [branches, setBranches] = useState([
    {
      id: '1',
      title: 'Şişli Showroom & Merkez Mağaza',
      city: 'İstanbul',
      district: 'Şişli',
      address: 'Merkez Mah. Ayazma Cad. No:44 Şişli / İstanbul',
      phone: '+90 (212) 444 01 23',
      workingHours: 'Pzt - Cts: 09:30 - 20:00',
    },
    {
      id: '2',
      title: 'Alsancak Konsept Mağaza',
      city: 'İzmir',
      district: 'Konak',
      address: 'Alsancak Mah. Plevne Bulvarı No:12 Konak / İzmir',
      phone: '+90 (232) 333 44 55',
      workingHours: 'Pzt - Cts: 10:00 - 20:30',
    },
  ]);

  const [newBranch, setNewBranch] = useState({
    title: '',
    city: 'Ankara',
    district: 'Çankaya',
    address: '',
    phone: '',
    workingHours: '09:00 - 19:00',
  });

  const [showModal, setShowModal] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setBranches([...branches, { ...newBranch, id: Math.random().toString() }]);
    setShowModal(false);
    setNewBranch({ title: '', city: 'Ankara', district: 'Çankaya', address: '', phone: '', workingHours: '09:00 - 19:00' });
    addToast('Yeni mağaza/şube eklendi!', 'success');
  };

  const handleDelete = (id: string) => {
    setBranches(branches.filter((b) => b.id !== id));
    addToast('Şube silindi.', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">İletişim & Şubeler</h1>
            <p className="text-xs text-slate-400">Fiziki showroom ve mağaza adreslerinizi yönetin</p>
          </div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Yeni Şube Ekle</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {branches.map((b) => (
          <div
            key={b.id}
            className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4 shadow-md flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">{b.title}</h3>
                <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">
                  {b.city} / {b.district}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{b.address}</p>
              <div className="space-y-1 text-xs text-slate-400 pt-2">
                <p>📞 {b.phone}</p>
                <p>⏰ {b.workingHours}</p>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-[#1E3048]">
              <button
                onClick={() => handleDelete(b.id)}
                className="p-1.5 rounded-lg bg-rose-950/40 text-rose-400 hover:bg-rose-900/60"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#121E2E] border border-[#1E3048] rounded-3xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-base font-bold text-white">Yeni Şube / Showroom</h3>
            <form onSubmit={handleAdd} className="space-y-3">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Şube Adı</label>
                <input
                  type="text"
                  required
                  value={newBranch.title}
                  onChange={(e) => setNewBranch({ ...newBranch, title: e.target.value })}
                  placeholder="Örn: Tunalı Konsept Mağaza"
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">İl</label>
                  <input
                    type="text"
                    required
                    value={newBranch.city}
                    onChange={(e) => setNewBranch({ ...newBranch, city: e.target.value })}
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1">İlçe</label>
                  <input
                    type="text"
                    required
                    value={newBranch.district}
                    onChange={(e) => setNewBranch({ ...newBranch, district: e.target.value })}
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Açık Adres</label>
                <textarea
                  rows={2}
                  required
                  value={newBranch.address}
                  onChange={(e) => setNewBranch({ ...newBranch, address: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Telefon</label>
                  <input
                    type="text"
                    value={newBranch.phone}
                    onChange={(e) => setNewBranch({ ...newBranch, phone: e.target.value })}
                    placeholder="0212..."
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Çalışma Saatleri</label>
                  <input
                    type="text"
                    value={newBranch.workingHours}
                    onChange={(e) => setNewBranch({ ...newBranch, workingHours: e.target.value })}
                    className="w-full px-3 py-2 bg-[#0B131E] border border-[#1E3048] rounded-xl text-xs text-white outline-none"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-[#0B131E] text-slate-300 text-xs rounded-xl"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl"
                >
                  Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
