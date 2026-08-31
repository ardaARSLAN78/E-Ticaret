import React from 'react';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import TopBar from '@/components/storefront/TopBar';
import Navbar from '@/components/storefront/Navbar';
import Footer from '@/components/storefront/Footer';
import FloatingWidgets from '@/components/storefront/FloatingWidgets';
import Link from 'next/link';
import { HelpCircle, ChevronDown } from 'lucide-react';

export const revalidate = 0;

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function CMSPage({ params }: PageProps) {
  const { slug } = params;

  const [siteSetting, categories, page, faqs] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: 'default' } }),
    prisma.category.findMany({ orderBy: { orderIndex: 'asc' } }),
    prisma.page.findUnique({ where: { slug } }),
    slug === 'sss' ? prisma.faq.findMany({ where: { isActive: true }, orderBy: { orderIndex: 'asc' } }) : [],
  ]);

  if (!page && slug !== 'sss') {
    notFound();
  }

  const defaultSetting = siteSetting || {
    siteName: 'Kobi CMS',
    siteSlogan: 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.',
    phone: '+90 (850) 840 25 25',
    email: 'info@linoratextile.com',
    whatsapp: '+90 532 100 20 30',
    address: 'Merkez Mah. Ayazma Cad. No:44 Şişli / İstanbul',
    headerAnnouncement: '✨ Yeni Sezon İndirimleri Başladı! 750 TL Üzeri Kargo Bedava 📦',
    footerText: '© 2026 Kobi CMS E-Ticaret Altyapısı. Tüm hakları saklıdır.',
  };

  const title = slug === 'sss' ? 'Sıkça Sorulan Sorular' : page?.title;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6]">
      <TopBar settings={defaultSetting} />
      <Navbar categories={categories} siteSetting={defaultSetting} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-stone-500 mb-6">
          <Link href="/" className="hover:text-emerald-800">Ana Sayfa</Link>
          <span>/</span>
          <span className="font-bold text-stone-900">{title}</span>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-stone-200/80 shadow-sm space-y-8">
          <div className="border-b border-stone-100 pb-6">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              {title}
            </h1>
          </div>

          {/* SSS Accordion View */}
          {slug === 'sss' ? (
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.id}
                  className="group bg-stone-50 rounded-2xl p-5 border border-stone-200/70 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex items-center justify-between cursor-pointer font-bold text-sm sm:text-base text-stone-900 select-none">
                    <span className="flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-emerald-800 shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronDown className="w-4 h-4 text-stone-400 group-open:rotate-180 transition-transform shrink-0" />
                  </summary>
                  <p className="text-xs sm:text-sm text-stone-600 mt-3 pt-3 border-t border-stone-200/60 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          ) : (
            <div className="prose prose-stone max-w-none text-stone-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {page?.content}
            </div>
          )}
        </div>
      </main>

      <FloatingWidgets
        whatsappNumber={defaultSetting.whatsapp}
        phoneNumber={defaultSetting.phone}
      />
      <Footer siteSetting={defaultSetting} categories={categories} />
    </div>
  );
}
