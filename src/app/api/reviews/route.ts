import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { productId, userName, userEmail, comment, rating } = await req.json();

    let targetProductId = productId;
    if (!targetProductId) {
      const firstProduct = await prisma.product.findFirst();
      if (firstProduct) targetProductId = firstProduct.id;
    }

    if (!targetProductId) {
      return NextResponse.json({ error: 'Ürün bulunamadı.' }, { status: 400 });
    }

    const review = await prisma.productReview.create({
      data: {
        productId: targetProductId,
        userName: userName || 'Anonim Müşteri',
        userEmail: userEmail || 'musteri@example.com',
        comment: comment || '',
        rating: Number(rating) || 5,
        isApproved: true,
      },
    });

    return NextResponse.json({ success: true, review });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Yorum kaydedilemedi.' }, { status: 500 });
  }
}
