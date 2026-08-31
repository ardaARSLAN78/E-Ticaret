import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action } = body;

    if (action === 'SAVE_HERO') {
      const { hero } = body;
      const updated = await prisma.heroSection.upsert({
        where: { id: 'default' },
        update: {
          topLabel: hero.topLabel,
          title: hero.title,
          description: hero.description,
          primaryBtnText: hero.primaryBtnText,
          primaryBtnLink: hero.primaryBtnLink,
          secondaryBtnText: hero.secondaryBtnText,
          secondaryBtnLink: hero.secondaryBtnLink,
          imageUrl: hero.imageUrl,
          isActive: Boolean(hero.isActive),
        },
        create: {
          id: 'default',
          topLabel: hero.topLabel,
          title: hero.title,
          description: hero.description,
          primaryBtnText: hero.primaryBtnText,
          primaryBtnLink: hero.primaryBtnLink,
          secondaryBtnText: hero.secondaryBtnText,
          secondaryBtnLink: hero.secondaryBtnLink,
          imageUrl: hero.imageUrl,
          isActive: Boolean(hero.isActive),
        },
      });
      return NextResponse.json({ success: true, hero: updated });
    }

    if (action === 'ADD_BADGE') {
      const { badge } = body;
      const created = await prisma.trustBadge.create({
        data: {
          title: badge.title,
          subtitle: badge.subtitle,
          icon: badge.icon || 'Truck',
          orderIndex: Number(badge.orderIndex) || 0,
          isActive: Boolean(badge.isActive),
        },
      });
      return NextResponse.json({ success: true, badge: created });
    }

    if (action === 'DELETE_BADGE') {
      const { id } = body;
      await prisma.trustBadge.delete({ where: { id } });
      return NextResponse.json({ success: true });
    }

    if (action === 'MARK_READ_MESSAGE') {
      const { id } = body;
      const msg = await prisma.contactMessage.update({
        where: { id },
        data: { isRead: true },
      });
      return NextResponse.json({ success: true, message: msg });
    }

    return NextResponse.json({ error: 'Geçersiz işlem' }, { status: 400 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'CMS işlemi başarısız.' }, { status: 500 });
  }
}
