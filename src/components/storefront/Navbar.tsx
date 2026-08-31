'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  Sparkles,
  Command,
  Flame,
  ArrowUpRight
} from 'lucide-react';

interface NavbarProps {
  categories: Array<{ id: string; name: string; slug: string; imageUrl?: string | null }>;
  siteSetting: {
    siteName: string;
    logoUrl?: string | null;
  };
}

const POPULAR_SEARCH_TAGS = ['Keten Gömlek', 'Oversize', 'Nevresim Takımı', 'Palazzo Pantolon', 'Polo Triko'];

export default function Navbar({ categories, siteSetting }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, wishlist, setCartOpen, formatMoney, t, language, translateCategory } = useStore();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Global Keyboard Shortcut (⌘K / Ctrl+K) to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchModalOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus search input when modal opens
  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [isSearchModalOpen]);

  // Live search effect
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        setSearchResults(data.products || []);
      } catch (err) {
        console.error(err);
      } finally {
        setIsSearching(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchModalOpen(false);
      router.push(`/urunler?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.all'), href: '/urunler' },
    ...categories.slice(0, 3).map((cat) => ({
      label: translateCategory(cat.slug || cat.name),
      href: `/urunler?kategori=${cat.slug}`,
    })),
    { label: t('nav.about'), href: '/sayfa/hakkimizda' },
    { label: t('nav.blog'), href: '/blog' },
    { label: t('nav.contact'), href: '/iletisim' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-stone-200/80 shadow-xs transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4 lg:gap-8">
            
            {/* Mobile Menu Button */}
            <div className="flex lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 rounded-2xl text-stone-800 hover:bg-stone-100 transition"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Luxury Brand Logo */}
            <Link href="/" className="flex items-center gap-3 group shrink-0 select-none">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#143229] to-[#245848] flex items-center justify-center text-white font-bold text-xl shadow-md shadow-emerald-950/20 group-hover:scale-105 transition-all">
                <ShoppingBag className="w-5 h-5 text-emerald-300" />
              </div>
              <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="text-xl font-black tracking-tight text-stone-900 group-hover:text-[#143229] transition-colors whitespace-nowrap">
                  {siteSetting.siteName || 'AlgoraQuant'}
                </span>
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-emerald-800 hidden sm:inline whitespace-nowrap">
                  E-TİCARET
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 shrink-0">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`whitespace-nowrap px-3 py-2 text-[13px] font-semibold tracking-tight transition-all duration-200 rounded-xl relative ${
                      isActive
                        ? 'text-[#143229] font-black'
                        : 'text-stone-600 hover:text-stone-950 hover:bg-stone-100/70'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-[#143229] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Icons */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0 whitespace-nowrap">
              
              {/* Search Trigger Bar */}
              <button
                onClick={() => setIsSearchModalOpen(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-stone-100/80 hover:bg-stone-200/70 border border-stone-200/80 text-stone-500 hover:text-stone-800 transition-all text-xs shadow-2xs group whitespace-nowrap"
                title="Hızlı Ürün Arama (Ctrl + K)"
              >
                <Search className="w-3.5 h-3.5 text-stone-400 group-hover:text-emerald-800 transition-colors" />
                <span className="hidden xl:inline font-medium text-stone-500 whitespace-nowrap">
                  {t('search.placeholder')}
                </span>
                <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[9px] font-mono font-bold bg-white text-stone-500 rounded border border-stone-200">
                  <Command className="w-2.5 h-2.5" /> K
                </kbd>
              </button>

              {/* Wishlist Button */}
              <Link
                href="/favoriler"
                className="p-2.5 rounded-2xl text-stone-700 hover:bg-stone-100 hover:text-[#143229] transition relative shrink-0"
                title="Favorilerim"
              >
                <Heart className="w-5 h-5 transition-transform hover:scale-110" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-md animate-pulse">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Account Direct */}
              <Link
                href="/siparis-takip"
                className="p-2.5 rounded-2xl text-stone-700 hover:bg-stone-100 hover:text-[#143229] transition hidden sm:flex shrink-0"
                title="Hesabım & Siparişlerim"
              >
                <User className="w-5 h-5 transition-transform hover:scale-110" />
              </Link>

              {/* Dynamic Luxury Cart Button with live currency */}
              <button
                onClick={() => setCartOpen(true)}
                className="flex items-center gap-2.5 bg-[#143229] hover:bg-[#1c473a] text-white px-4 py-2.5 rounded-2xl shadow-lg shadow-emerald-950/20 hover:shadow-xl transition-all duration-300 active:scale-95 group cursor-pointer border border-emerald-800/30 whitespace-nowrap shrink-0"
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 text-emerald-300 group-hover:scale-110 transition-transform" />
                  {totalCartCount > 0 && (
                    <span className="absolute -top-2 -right-2.5 w-4 h-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-300 text-stone-900 text-[9px] font-black flex items-center justify-center shadow-md">
                      {totalCartCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span className="text-xs font-bold text-emerald-200">{t('cart.title')}</span>
                  <span className="text-xs font-black font-mono tracking-tight">
                    {formatMoney(totalCartPrice)}
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-200 bg-white px-5 pt-4 pb-8 space-y-2 shadow-2xl animate-in slide-in-from-top-4 duration-200">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-stone-800 hover:text-[#143229] hover:bg-emerald-50 rounded-2xl transition whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-stone-100 flex gap-2">
              <Link
                href="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 text-center py-3 bg-[#143229] hover:bg-[#1c473a] text-white font-bold rounded-2xl text-xs shadow-md transition"
              >
                Yönetim Paneli
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Spotlight Search Modal */}
      {isSearchModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 md:p-20 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 max-w-2xl w-full overflow-hidden animate-in zoom-in-95 duration-150">
            <form onSubmit={handleSearchSubmit} className="p-4 sm:p-5 border-b border-stone-100 flex items-center gap-3">
              <Search className="w-5 h-5 text-emerald-800 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search.placeholder')}
                className="flex-1 text-base font-semibold text-stone-900 placeholder:text-stone-400 outline-none bg-transparent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 rounded-lg text-stone-400 hover:text-stone-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsSearchModalOpen(false)}
                className="px-2.5 py-1 text-xs font-bold text-stone-500 hover:text-stone-900 bg-stone-100 rounded-lg"
              >
                ESC
              </button>
            </form>

            {!searchQuery && (
              <div className="p-5 space-y-3 bg-stone-50/60">
                <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-amber-500" />
                  <span>{t('search.popular')}</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCH_TAGS.map((tag, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSearchQuery(tag)}
                      className="px-3 py-1.5 bg-white hover:bg-emerald-50 hover:text-[#143229] border border-stone-200/80 rounded-xl text-xs font-semibold text-stone-700 transition shadow-2xs whitespace-nowrap"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {searchQuery && (
              <div className="max-h-96 overflow-y-auto p-3 space-y-1.5">
                {isSearching ? (
                  <div className="py-12 text-center text-xs text-stone-400">Aranıyor...</div>
                ) : searchResults.length > 0 ? (
                  searchResults.map((p) => {
                    const imgList = JSON.parse(p.images || '[]');
                    return (
                      <Link
                        key={p.id}
                        href={`/urun/${p.slug}`}
                        onClick={() => setIsSearchModalOpen(false)}
                        className="flex items-center gap-4 p-3 rounded-2xl hover:bg-emerald-50/70 transition group"
                      >
                        <img
                          src={imgList[0] || 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=120'}
                          alt={p.title}
                          className="w-14 h-16 rounded-xl object-cover bg-stone-100 shrink-0 border border-stone-200"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-stone-900 truncate group-hover:text-[#143229]">
                            {p.title}
                          </h4>
                          <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">{p.shortDescription}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-extrabold text-emerald-800 font-mono">
                              {formatMoney(p.discountPrice || p.price)}
                            </span>
                            {p.discountPrice && (
                              <span className="text-[11px] text-stone-400 line-through font-mono">
                                {formatMoney(p.price)}
                              </span>
                            )}
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-stone-300 group-hover:text-[#143229] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                      </Link>
                    );
                  })
                ) : (
                  <div className="py-12 text-center text-xs text-stone-500">
                    "{searchQuery}" için sonuç bulunamadı.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
