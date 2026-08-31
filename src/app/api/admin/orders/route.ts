import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { action, orderId, orderStatus, trackingNumber } = await req.json();

    if (action === 'UPDATE_STATUS') {
      const order = await prisma.order.update({
        where: { id: orderId },
        data: { orderStatus },
      });
      return NextResponse.json({ success: true, order });
    }

    if (action === 'SAVE_TRACKING') {
      const order = await prisma.order.update({
        where: { id: orderId },
        data: {
          trackingNumber,
          orderStatus: 'SHIPPED',
        },
      });
      return NextResponse.json({ success: true, order });
    }

    return NextResponse.json({ error: 'Geçersiz işlem' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: 'İşlem başarısız' }, { status: 500 });
  }
}
