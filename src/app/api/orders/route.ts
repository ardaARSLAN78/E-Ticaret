import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      city,
      district,
      fullAddress,
      subTotal,
      shippingCost,
      discountAmount,
      totalAmount,
      paymentMethod,
      cargoCompany,
      notes,
      items,
    } = body;

    // Generate unique order number: AGQ-YYYY-RANDOM
    const randNum = Math.floor(10000 + Math.random() * 90000);
    const orderNumber = `AGQ-2026-${randNum}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerName: customerName || 'Misafir Müşteri',
        customerEmail: customerEmail || 'musteri@example.com',
        customerPhone: customerPhone || '+90 555 000 00 00',
        city: city || 'İstanbul',
        district: district || 'Merkez',
        fullAddress: fullAddress || 'Teslimat Adresi',
        subTotal: Number(subTotal) || 0,
        shippingCost: Number(shippingCost) || 0,
        discountAmount: Number(discountAmount) || 0,
        totalAmount: Number(totalAmount) || 0,
        paymentMethod: paymentMethod || 'HAVALE',
        paymentStatus: paymentMethod === 'PAYTR' || paymentMethod === 'IYZICO' ? 'PAID' : 'PENDING',
        orderStatus: paymentMethod === 'PAYTR' || paymentMethod === 'IYZICO' ? 'PREPARING' : 'PENDING',
        cargoCompany: cargoCompany || 'Yurtiçi Kargo',
        notes: notes || null,
        itemsJson: typeof items === 'string' ? items : JSON.stringify(items || []),
      },
    });

    return NextResponse.json({
      success: true,
      order,
      orderNumber: order.orderNumber,
      orderId: order.id,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Sipariş kaydedilirken bir hata oluştu.' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    return NextResponse.json({ orders });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Siparişler yüklenemedi.' }, { status: 500 });
  }
}
