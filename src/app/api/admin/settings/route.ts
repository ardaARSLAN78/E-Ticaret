import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action } = body;

    if (action === 'TOGGLE_MODULE') {
      const { id, isActive } = body;
      const mod = await prisma.moduleSetting.update({
        where: { id },
        data: { isActive: Boolean(isActive) },
      });
      return NextResponse.json({ success: true, module: mod });
    }

    if (action === 'SAVE_THEME') {
      const { primaryColor, accentColor, siteName, siteSlogan } = body;
      const setting = await prisma.siteSetting.upsert({
        where: { id: 'default' },
        update: {
          primaryColor,
          accentColor,
          siteName,
          siteSlogan,
        },
        create: {
          id: 'default',
          primaryColor,
          accentColor,
          siteName,
          siteSlogan,
        },
      });
      return NextResponse.json({ success: true, setting });
    }

    return NextResponse.json({ error: 'Geçersiz işlem' }, { status: 400 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Ayarlar güncellenemedi.' }, { status: 500 });
  }
}
