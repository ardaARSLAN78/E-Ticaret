'use client';

import React from 'react';
import Link from 'next/link';
import { Menu, ExternalLink, User, Bell, Sparkles } from 'lucide-react';

interface AdminHeaderProps {
  onToggleSidebar: () => void;
}

export default function AdminHeader({ onToggleSidebar }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#0B131E] border-b border-[#1E3048] px-4 sm:px-8 py-3 flex items-center justify-between text-slate-200">
      
      {/* Left: Hamburger & Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-xl bg-[#121E2E] text-slate-300 hover:text-white border border-[#1E3048]"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            YÖNETİM
          </span>
          <h2 className="text-sm sm:text-base font-bold text-white">Hoş geldiniz</h2>
        </div>
      </div>

      {/* Right: Actions, Avatar, View Store button */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* View Store Button */}
        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-2 bg-[#121E2E] hover:bg-[#18283D] text-emerald-400 hover:text-emerald-300 px-3.5 py-1.5 rounded-xl border border-[#1E3048] text-xs font-bold transition shadow-sm"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Mağazayı Gör</span>
        </Link>

        {/* User Badge */}
        <div className="flex items-center gap-2.5 pl-3 border-l border-[#1E3048]">
          <div className="w-8 h-8 rounded-xl bg-emerald-700/60 border border-emerald-500/30 flex items-center justify-center text-white font-bold text-xs">
            DK
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-white leading-tight">Demo Kullanıcı</span>
            <span className="text-[10px] text-emerald-400 font-semibold leading-tight">Yönetici (Admin)</span>
          </div>
        </div>
      </div>
    </header>
  );
}
