import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { id, name, category, isActive, configJson } = await req.json();

    const integration = await prisma.integration.upsert({
      where: { id },
      update: {
        name,
        category,
        isActive: Boolean(isActive),
        configJson: typeof configJson === 'string' ? configJson : JSON.stringify(configJson),
      },
      create: {
        id,
        name,
        category,
        isActive: Boolean(isActive),
        configJson: typeof configJson === 'string' ? configJson : JSON.stringify(configJson),
      },
    });

    return NextResponse.json({ success: true, integration });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Entegrasyon kaydedilemedi.' }, { status: 500 });
  }
}
