import React from 'react';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import TopBar from '@/components/storefront/TopBar';
import Navbar from '@/components/storefront/Navbar';
import Footer from '@/components/storefront/Footer';
import FloatingWidgets from '@/components/storefront/FloatingWidgets';
import Link from 'next/link';
import { Calendar, Tag, ArrowLeft } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export const revalidate = 0;

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = params;

  const [siteSetting, categories, post] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: 'default' } }),
    prisma.category.findMany({ orderBy: { orderIndex: 'asc' } }),
    prisma.blogPost.findUnique({ where: { slug } }),
  ]);

  if (!post) {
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

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6]">
      <TopBar settings={defaultSetting} />
      <Navbar categories={categories} siteSetting={defaultSetting} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-bold text-stone-500 hover:text-emerald-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Tüm Blog Yazılarına Dön</span>
        </Link>

        <article className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm space-y-8 pb-12">
          <div className="aspect-[21/9] w-full bg-stone-100">
            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <div className="px-6 sm:px-12 space-y-6">
            <div className="flex items-center gap-3 text-xs text-stone-500">
              <span className="font-bold text-emerald-800 uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-lg">
                {post.category}
              </span>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(post.createdAt)}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 leading-tight">
              {post.title}
            </h1>

            <div className="p-4 rounded-2xl bg-stone-50 border-l-4 border-emerald-800 text-stone-700 italic text-sm leading-relaxed">
              {post.summary}
            </div>

            <div className="prose prose-stone max-w-none text-stone-700 text-sm sm:text-base leading-relaxed whitespace-pre-line pt-4">
              {post.content}
            </div>

            {/* Tags */}
            {post.tags && (
              <div className="flex items-center gap-2 pt-6 border-t border-stone-100 flex-wrap">
                <Tag className="w-4 h-4 text-stone-400" />
                {post.tags.split(',').map((tag, idx) => (
                  <span key={idx} className="bg-stone-100 text-stone-600 text-xs px-2.5 py-1 rounded-lg">
                    #{tag.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        </article>
      </main>

      <FloatingWidgets
        whatsappNumber={defaultSetting.whatsapp}
        phoneNumber={defaultSetting.phone}
      />
      <Footer siteSetting={defaultSetting} categories={categories} />
    </div>
  );
}
