import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { fullName, email, phone, subject, message } = await req.json();

    const contact = await prisma.contactMessage.create({
      data: {
        fullName,
        email,
        phone,
        subject: subject || 'Genel İletişim',
        message,
        isRead: false,
      },
    });

    return NextResponse.json({ success: true, contact });
  } catch (error) {
    return NextResponse.json({ error: 'Mesaj kaydedilemedi.' }, { status: 500 });
  }
}
