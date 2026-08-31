'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  ShoppingBag,
  Zap,
  Settings,
  ChevronDown,
  ChevronRight,
  LogOut,
  Sparkles,
  Package,
  Layers,
  MessageSquare,
  ClipboardList,
  Users,
  Ticket,
  Percent,
  Mail,
  MapPin,
  Truck,
  Building2,
  Banknote,
  CreditCard,
  ShieldCheck,
  Store,
  Sliders,
  SlidersHorizontal,
  FolderOpen,
  Image as ImageIcon,
  HelpCircle,
  Film,
  Newspaper,
  Inbox,
  Palette,
  User,
  SlidersVertical
} from 'lucide-react';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose?: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  // Accordion open states
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    content: true,
    store: true,
    integrations: true,
    cargo: false,
    payment: false,
    marketplace: true,
    system: true,
  });

  const toggleGroup = (key: string) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isLinkActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#070E18] text-slate-300 flex flex-col border-r border-[#1E3048] transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Brand Header */}
      <div className="p-5 border-b border-[#1E3048] flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white font-bold shadow-md shadow-emerald-950/40 shrink-0">
          <ShoppingBag className="w-5 h-5 text-emerald-950" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-extrabold text-white tracking-tight truncate">
            AlgoraQuant
          </span>
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
            YÖNETİM PANELİ
          </span>
        </div>
      </div>

      {/* Navigation Links Scrollable Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 admin-scroll">
        
        {/* Gösterge Paneli */}
        <Link
          href="/admin"
          onClick={onClose}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
            pathname === '/admin'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/50'
              : 'hover:bg-[#121E2E] text-slate-300 hover:text-white'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 text-emerald-400" />
          <span>Gösterge Paneli</span>
        </Link>

        {/* 1. İÇERİK (CMS) GROUP */}
        <div className="pt-2">
          <button
            onClick={() => toggleGroup('content')}
            className="w-full flex items-center justify-between px-3.5 py-2 text-xs font-extrabold text-emerald-400 uppercase tracking-wider hover:bg-[#121E2E] rounded-xl transition"
          >
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4" />
              <span>İçerik</span>
            </div>
            {openGroups.content ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {openGroups.content && (
            <div className="mt-1 pl-3 space-y-0.5 border-l border-[#1E3048] ml-3.5">
              {[
                { label: 'Ana Sayfa Yerleşimi', href: '/admin/icerik/yerlesim', icon: SlidersHorizontal },
                { label: 'Ana Sayfa Hero', href: '/admin/icerik/hero', icon: Sparkles },
                { label: 'Kurumsal Sayfalar', href: '/admin/icerik/kurumsal', icon: FileText },
                { label: 'Bilgi Sayfaları', href: '/admin/icerik/bilgi', icon: FileText },
                { label: 'Dinamik Menü', href: '/admin/icerik/menu', icon: Sliders },
                { label: 'Üst Kısım Yönetimi', href: '/admin/icerik/header', icon: SlidersHorizontal },
                { label: 'Alt Kısım Yönetimi', href: '/admin/icerik/footer', icon: SlidersHorizontal },
                { label: 'İletişim & Şubeler', href: '/admin/icerik/iletisim', icon: MapPin },
                { label: 'Gelen Kutusu', href: '/admin/icerik/gelen-kutusu', icon: Inbox },
                { label: 'Sıkça Sorulan Sorular', href: '/admin/icerik/sss', icon: HelpCircle },
                { label: 'Slayt Yönetimi', href: '/admin/icerik/slaytlar', icon: Film },
                { label: 'Blog', href: '/admin/icerik/blog', icon: Newspaper },
                { label: 'Medya Merkezi (Galeri)', href: '/admin/icerik/medya', icon: ImageIcon },
              ].map((item) => {
                const Icon = item.icon;
                const active = isLinkActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                      active
                        ? 'bg-emerald-500/20 text-emerald-300 font-bold border-l-2 border-emerald-400'
                        : 'text-slate-400 hover:bg-[#121E2E] hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* 2. MAĞAZA (STORE) GROUP */}
        <div className="pt-2">
          <button
            onClick={() => toggleGroup('store')}
            className="w-full flex items-center justify-between px-3.5 py-2 text-xs font-extrabold text-emerald-400 uppercase tracking-wider hover:bg-[#121E2E] rounded-xl transition"
          >
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-4 h-4" />
              <span>Mağaza</span>
            </div>
            {openGroups.store ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {openGroups.store && (
            <div className="mt-1 pl-3 space-y-0.5 border-l border-[#1E3048] ml-3.5">
              {[
                { label: 'Ürünler', href: '/admin/magaza/urunler', icon: Package },
                { label: 'Ürün Kategorileri', href: '/admin/magaza/kategoriler', icon: Layers },
                { label: 'Ürün Yorumları', href: '/admin/magaza/yorumlar', icon: MessageSquare },
                { label: 'Siparişler', href: '/admin/magaza/siparisler', icon: ClipboardList },
                { label: 'Müşteriler', href: '/admin/magaza/musteriler', icon: Users },
                { label: 'Kuponlar', href: '/admin/magaza/kuponlar', icon: Ticket },
                { label: 'Vergiler', href: '/admin/magaza/vergiler', icon: Percent },
                { label: 'E-posta Şablonları', href: '/admin/magaza/eposta-sablonlari', icon: Mail },
                { label: 'Kargo Yöntemleri & Ücretler', href: '/admin/magaza/kargo-yontemleri', icon: Truck },
              ].map((item) => {
                const Icon = item.icon;
                const active = isLinkActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                      active
                        ? 'bg-emerald-500/20 text-emerald-300 font-bold border-l-2 border-emerald-400'
                        : 'text-slate-400 hover:bg-[#121E2E] hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* 3. ENTEGRASYONLAR GROUP */}
        <div className="pt-2">
          <button
            onClick={() => toggleGroup('integrations')}
            className="w-full flex items-center justify-between px-3.5 py-2 text-xs font-extrabold text-emerald-400 uppercase tracking-wider hover:bg-[#121E2E] rounded-xl transition"
          >
            <div className="flex items-center gap-2.5">
              <Zap className="w-4 h-4" />
              <span>Entegrasyonlar</span>
            </div>
            {openGroups.integrations ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {openGroups.integrations && (
            <div className="mt-1 pl-3 space-y-2 border-l border-[#1E3048] ml-3.5">
              {/* Kargo Sub-group */}
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block px-2 py-1">
                  🚚 Kargo
                </span>
                <div className="space-y-0.5">
                  <Link href="/admin/entegrasyonlar/kargo/genel" onClick={onClose} className={`block px-3 py-1.5 rounded-lg text-xs ${isLinkActive('/admin/entegrasyonlar/kargo/genel') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                    Genel Kargo Ayarları
                  </Link>
                  <Link href="/admin/entegrasyonlar/kargo/aras" onClick={onClose} className={`block px-3 py-1.5 rounded-lg text-xs ${isLinkActive('/admin/entegrasyonlar/kargo/aras') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                    Aras Kargo
                  </Link>
                  <Link href="/admin/entegrasyonlar/kargo/yurtici" onClick={onClose} className={`block px-3 py-1.5 rounded-lg text-xs ${isLinkActive('/admin/entegrasyonlar/kargo/yurtici') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                    Yurtiçi Kargo
                  </Link>
                  <Link href="/admin/entegrasyonlar/kargo/surat" onClick={onClose} className={`block px-3 py-1.5 rounded-lg text-xs ${isLinkActive('/admin/entegrasyonlar/kargo/surat') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                    Sürat Kargo
                  </Link>
                  <Link href="/admin/entegrasyonlar/kargo/dhl" onClick={onClose} className={`block px-3 py-1.5 rounded-lg text-xs ${isLinkActive('/admin/entegrasyonlar/kargo/dhl') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                    DHL eCommerce
                  </Link>
                </div>
              </div>

              {/* Ödeme Sub-group */}
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block px-2 py-1">
                  💳 Ödeme
                </span>
                <div className="space-y-0.5">
                  <Link href="/admin/entegrasyonlar/odeme/havale" onClick={onClose} className={`block px-3 py-1.5 rounded-lg text-xs ${isLinkActive('/admin/entegrasyonlar/odeme/havale') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                    Havale / EFT
                  </Link>
                  <Link href="/admin/entegrasyonlar/odeme/kapida" onClick={onClose} className={`block px-3 py-1.5 rounded-lg text-xs ${isLinkActive('/admin/entegrasyonlar/odeme/kapida') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                    Kapıda Ödeme
                  </Link>
                  <Link href="/admin/entegrasyonlar/odeme/paytr" onClick={onClose} className={`block px-3 py-1.5 rounded-lg text-xs ${isLinkActive('/admin/entegrasyonlar/odeme/paytr') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                    PayTR
                  </Link>
                  <Link href="/admin/entegrasyonlar/odeme/iyzico" onClick={onClose} className={`block px-3 py-1.5 rounded-lg text-xs ${isLinkActive('/admin/entegrasyonlar/odeme/iyzico') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                    iyzico
                  </Link>
                </div>
              </div>

              {/* Pazaryeri Sub-group */}
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block px-2 py-1">
                  🏬 Pazaryeri
                </span>
                <div className="space-y-0.5">
                  <Link href="/admin/entegrasyonlar/pazaryeri/trendyol" onClick={onClose} className={`block px-3 py-1.5 rounded-lg text-xs ${isLinkActive('/admin/entegrasyonlar/pazaryeri/trendyol') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                    Trendyol (Satıcı API)
                  </Link>
                  <Link href="/admin/entegrasyonlar/pazaryeri/hepsiburada" onClick={onClose} className={`block px-3 py-1.5 rounded-lg text-xs ${isLinkActive('/admin/entegrasyonlar/pazaryeri/hepsiburada') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                    Hepsiburada
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4. SİSTEM & AYARLAR GROUP */}
        <div className="pt-2">
          <button
            onClick={() => toggleGroup('system')}
            className="w-full flex items-center justify-between px-3.5 py-2 text-xs font-extrabold text-emerald-400 uppercase tracking-wider hover:bg-[#121E2E] rounded-xl transition"
          >
            <div className="flex items-center gap-2.5">
              <Settings className="w-4 h-4" />
              <span>Sistem</span>
            </div>
            {openGroups.system ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {openGroups.system && (
            <div className="mt-1 pl-3 space-y-0.5 border-l border-[#1E3048] ml-3.5">
              <Link href="/admin/sistem/teknik-ayarlar" onClick={onClose} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${isLinkActive('/admin/sistem/teknik-ayarlar') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                <Settings className="w-3.5 h-3.5" />
                <span>Teknik Ayarlar</span>
              </Link>
              <Link href="/admin/sistem/moduller" onClick={onClose} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${isLinkActive('/admin/sistem/moduller') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                <Layers className="w-3.5 h-3.5" />
                <span>Modüller (Aç/Kapat)</span>
              </Link>
              <Link href="/admin/sistem/tema" onClick={onClose} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${isLinkActive('/admin/sistem/tema') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                <Palette className="w-3.5 h-3.5" />
                <span>Tema & Renkler</span>
              </Link>
              <Link href="/admin/sistem/profil" onClick={onClose} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${isLinkActive('/admin/sistem/profil') ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'}`}>
                <User className="w-3.5 h-3.5" />
                <span>Profilim</span>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Logout Button */}
      <div className="p-4 border-t border-[#1E3048]">
        <Link
          href="/"
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#121E2E] hover:bg-rose-950/40 text-slate-300 hover:text-rose-400 border border-[#1E3048] hover:border-rose-900/50 text-xs font-bold transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Vitrine Dön / Çıkış Yap</span>
        </Link>
      </div>
    </aside>
  );
}
