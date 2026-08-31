'use client';

import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, X, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

interface FloatingWidgetsProps {
  whatsappNumber: string;
  phoneNumber: string;
}

export default function FloatingWidgets({ whatsappNumber, phoneNumber }: FloatingWidgetsProps) {
  const [showCookie, setShowCookie] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('kobi_cookie_accepted');
    if (!accepted) {
      setShowCookie(true);
    }
  }, []);

  const handleAcceptCookie = () => {
    localStorage.setItem('kobi_cookie_accepted', 'true');
    setShowCookie(false);
  };

  const cleanWhatsapp = whatsappNumber.replace(/[^0-9]/g, '');
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');

  return (
    <>
      {/* Bottom Right Floating Contact Buttons (Image 1 style) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${cleanWhatsapp}?text=Merhaba,%20ürünleriniz%20hakkında%20bilgi%20almak%20istiyorum.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-2.5 rounded-full shadow-xl shadow-emerald-950/20 font-bold text-xs transition-all hover:scale-105 active:scale-95 group"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span>WhatsApp</span>
        </a>

        {/* Call Button */}
        <a
          href={`tel:${cleanPhone}`}
          className="flex items-center gap-2 bg-[#143229] hover:bg-[#1a4034] text-white px-4 py-2 rounded-full shadow-lg font-semibold text-xs transition-all hover:scale-105 active:scale-95"
        >
          <Phone className="w-4 h-4 text-emerald-400" />
          <span>Hemen Ara</span>
        </a>
      </div>

      {/* Bottom Left Cookie Consent Popup (Image 1 style) */}
      {showCookie && (
        <div className="fixed bottom-6 left-6 z-40 max-w-sm bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-stone-200 p-4 animate-in slide-in-from-bottom-5 duration-300">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="flex-1 text-xs text-stone-600">
              <p className="font-bold text-stone-900 mb-0.5">Çerezler</p>
              <p className="leading-relaxed">
                Alışveriş deneyiminizi iyileştirmek için çerezleri kullanıyoruz.{' '}
                <Link href="/sayfa/cerez-politikasi" className="underline hover:text-emerald-800">
                  Çerez politikamız
                </Link>
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-end gap-2">
            <button
              onClick={() => setShowCookie(false)}
              className="px-3 py-1.5 text-xs text-stone-500 hover:text-stone-800"
            >
              Kapat
            </button>
            <button
              onClick={handleAcceptCookie}
              className="px-4 py-1.5 bg-[#143229] hover:bg-[#1a4034] text-white text-xs font-bold rounded-lg shadow-sm"
            >
              Kabul Et
            </button>
          </div>
        </div>
      )}
    </>
  );
}
