import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { prisma } from '@/lib/prisma';
import ToastContainer from '@/components/ui/ToastContainer';
import CartDrawer from '@/components/storefront/CartDrawer';
import QuickViewModal from '@/components/storefront/QuickViewModal';

// Next.js Google Font Token Configuration with full Turkish character support
const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const setting = await prisma.siteSetting.findUnique({ where: { id: 'default' } });
    return {
      title: setting ? `${setting.siteName} | ${setting.siteSlogan}` : 'AlgoraQuant E-Ticaret',
      description: setting?.siteSlogan || 'Profesyonel Hazır E-Ticaret ve İçerik Yönetim Sistemi',
    };
  } catch {
    return {
      title: 'AlgoraQuant E-Ticaret',
      description: 'Profesyonel Hazır E-Ticaret ve İçerik Yönetim Sistemi',
    };
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let siteSetting = null;
  try {
    siteSetting = await prisma.siteSetting.findUnique({ where: { id: 'default' } });
  } catch (e) {
    console.error(e);
  }

  const primaryColor = siteSetting?.primaryColor || '#1e4b3e';
  const accentColor = siteSetting?.accentColor || '#2a6955';

  return (
    <html lang="tr" className={`${inter.variable} font-sans`}>
      <head>
        <style dangerouslySetInnerHTML={{
          __html: `
            :root {
              --brand-primary: ${primaryColor};
              --brand-accent: ${accentColor};
              --font-sans: ${inter.style.fontFamily}, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              --font-heading: var(--font-sans);
            }
          `
        }} />
      </head>
      <body className="min-h-screen bg-[#fafaf9] text-stone-900 flex flex-col font-sans antialiased selection:bg-emerald-100 selection:text-emerald-900">
        {children}
        <CartDrawer />
        <QuickViewModal />
        <ToastContainer />
      </body>
    </html>
  );
}
