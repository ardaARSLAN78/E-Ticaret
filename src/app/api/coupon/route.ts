import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get('code');
  const amountStr = searchParams.get('amount');
  const amount = amountStr ? parseFloat(amountStr) : 0;

  if (!code) {
    return NextResponse.json({ valid: false, error: 'Kupon kodu belirtilmedi.' }, { status: 400 });
  }

  try {
    const coupon = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase().trim() },
    });

    if (!coupon || !coupon.isActive) {
      return NextResponse.json({ valid: false, error: 'Geçersiz veya süresi dolmuş kupon kodu.' }, { status: 404 });
    }

    if (coupon.usedCount >= coupon.maxUsage) {
      return NextResponse.json({ valid: false, error: 'Bu kuponun kullanım limiti dolmuştur.' }, { status: 400 });
    }

    if (amount > 0 && amount < coupon.minOrderAmount) {
      return NextResponse.json({
        valid: false,
        error: `Bu kupon minimum ${coupon.minOrderAmount} TL sepet tutarında geçerlidir.`,
      }, { status: 400 });
    }

    let discountAmount = 0;
    if (coupon.discountType === 'PERCENT') {
      discountAmount = (amount * coupon.discountValue) / 100;
    } else {
      discountAmount = coupon.discountValue;
    }

    return NextResponse.json({ valid: true, coupon, discountAmount });
  } catch (error) {
    return NextResponse.json({ valid: false, error: 'Kupon sorgulanamadı.' }, { status: 500 });
  }
}
