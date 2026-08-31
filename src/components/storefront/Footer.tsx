'use client';

import React from 'react';
import Link from 'next/link';
import { 
  ShoppingBag, 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Facebook, 
  Twitter, 
  CreditCard, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { useStore } from '@/lib/store';

interface FooterProps {
  siteSetting: {
    siteName: string;
    siteSlogan: string;
    phone: string;
    email: string;
    address: string;
    footerText: string;
    instagramUrl?: string | null;
    facebookUrl?: string | null;
    twitterUrl?: string | null;
  };
  categories: Array<{ id: string; name: string; slug: string }>;
}

export default function Footer({ siteSetting, categories }: FooterProps) {
  const { t, translateCategory, language } = useStore();

  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-stone-800">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-white font-bold">
                <ShoppingBag className="w-5 h-5 text-emerald-950" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                {siteSetting.siteName || 'AlgoraQuant'}
              </span>
            </Link>

            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              {siteSetting.siteSlogan || 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.'}
            </p>

            <div className="space-y-2 text-xs text-stone-400 pt-2">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{siteSetting.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{siteSetting.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{siteSetting.email}</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {siteSetting.instagramUrl && (
                <a
                  href={siteSetting.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-stone-800 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors text-stone-400"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {siteSetting.facebookUrl && (
                <a
                  href={siteSetting.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-stone-800 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors text-stone-400"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {siteSetting.twitterUrl && (
                <a
                  href={siteSetting.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-stone-800 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors text-stone-400"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Col 2: Categories */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">
              {t('section.categories.tag')}
            </h4>
            <ul className="space-y-2 text-xs">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/urunler?kategori=${cat.slug}`}
                    className="hover:text-emerald-400 transition"
                  >
                    {translateCategory(cat.slug || cat.name)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/urunler" className="hover:text-emerald-400 transition font-medium">
                  {t('nav.all')} &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Corporate */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">
              {language === 'TR' ? 'Kurumsal' : language === 'DE' ? 'Unternehmen' : language === 'AR' ? 'عن الشركة' : 'Corporate'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/sayfa/hakkimizda" className="hover:text-emerald-400 transition">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/sayfa/neden-biz" className="hover:text-emerald-400 transition">
                  {language === 'TR' ? 'Neden Biz?' : language === 'DE' ? 'Warum wir?' : language === 'AR' ? 'لماذا نحن؟' : 'Why Us?'}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-emerald-400 transition">
                  {t('nav.blog')}
                </Link>
              </li>
              <li>
                <Link href="/sayfa/sss" className="hover:text-emerald-400 transition">
                  {language === 'TR' ? 'Sıkça Sorulan Sorular' : language === 'DE' ? 'Häufig gestellte Fragen' : language === 'AR' ? 'الأسئلة الشائعة' : 'FAQ'}
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:text-emerald-400 transition">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Customer Relations & Policies */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">
              {language === 'TR' ? 'Müşteri Hizmetleri' : language === 'DE' ? 'Kundenservice' : language === 'AR' ? 'خدمة العملاء' : 'Customer Service'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/siparis-takip" className="hover:text-emerald-400 transition font-semibold text-emerald-400">
                  {t('nav.tracking')}
                </Link>
              </li>
              <li>
                <Link href="/sayfa/iptal-ve-iade" className="hover:text-emerald-400 transition">
                  {language === 'TR' ? 'İade ve Değişim Şartları' : language === 'DE' ? 'Rückgabe & Umtausch' : language === 'AR' ? 'شروط الإرجاع والاستبدال' : 'Return & Exchange'}
                </Link>
              </li>
              <li>
                <Link href="/sayfa/gizlilik-politikasi" className="hover:text-emerald-400 transition">
                  {language === 'TR' ? 'Gizlilik & Güvenlik' : language === 'DE' ? 'Datenschutz & Sicherheit' : language === 'AR' ? 'الخصوصية والأمان' : 'Privacy & Security'}
                </Link>
              </li>
              <li>
                <Link href="/sayfa/mesafeli-satis-sozlesmesi" className="hover:text-emerald-400 transition">
                  {language === 'TR' ? 'Mesafeli Satış Sözleşmesi' : language === 'DE' ? 'Fernabsatzvertrag' : language === 'AR' ? 'عقد البيع عن بعد' : 'Distance Selling Agreement'}
                </Link>
              </li>
              <li>
                <Link href="/sayfa/cerez-politikasi" className="hover:text-emerald-400 transition">
                  {language === 'TR' ? 'Çerez Politikası' : language === 'DE' ? 'Cookie-Richtlinie' : language === 'AR' ? 'سياسة ملفات تعريف الارتباط' : 'Cookie Policy'}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>{siteSetting.footerText || '© 2026 AlgoraQuant. Tüm hakları saklıdır.'}</p>

          {/* Payment & Security Logos */}
          <div className="flex items-center gap-4 text-stone-400">
            <span className="flex items-center gap-1 font-semibold text-stone-300">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              256-Bit SSL
            </span>
            <span className="bg-stone-800 px-2 py-0.5 rounded text-[11px] font-bold text-stone-300">PayTR</span>
            <span className="bg-stone-800 px-2 py-0.5 rounded text-[11px] font-bold text-stone-300">iyzico</span>
            <span className="bg-stone-800 px-2 py-0.5 rounded text-[11px] font-bold text-stone-300">MasterCard / Visa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
