import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q');

  if (!q || q.trim().length < 2) {
    return NextResponse.json({ products: [] });
  }

  try {
    const products = await prisma.product.findMany({
      where: {
        isActive: true,
        OR: [
          { title: { contains: q } },
          { sku: { contains: q } },
          { description: { contains: q } },
        ],
      },
      take: 6,
      select: {
        id: true,
        title: true,
        slug: true,
        price: true,
        discountPrice: true,
        images: true,
      },
    });

    return NextResponse.json({ products });
  } catch (error) {
    return NextResponse.json({ products: [] });
  }
}
