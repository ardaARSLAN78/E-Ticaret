import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      title,
      slug,
      shortDescription,
      description,
      sku,
      barcode,
      price,
      discountPrice,
      stock,
      categoryId,
      images,
      specs,
      variants,
      isFeatured,
      isNew,
    } = body;

    let targetCategoryId = categoryId;
    if (targetCategoryId) {
      const catExists = await prisma.category.findUnique({ where: { id: targetCategoryId } });
      if (!catExists) {
        const firstCat = await prisma.category.findFirst();
        targetCategoryId = firstCat?.id;
      }
    } else {
      const firstCat = await prisma.category.findFirst();
      targetCategoryId = firstCat?.id;
    }

    if (!targetCategoryId) {
      const newCat = await prisma.category.create({
        data: {
          id: 'genel',
          name: 'Genel',
          slug: 'genel',
          imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',
        },
      });
      targetCategoryId = newCat.id;
    }

    const product = await prisma.product.create({
      data: {
        title,
        slug: slug || `urun-${Date.now()}`,
        shortDescription: shortDescription || null,
        description: description || null,
        sku: sku || null,
        barcode: barcode || null,
        price: Number(price),
        discountPrice: discountPrice ? Number(discountPrice) : null,
        stock: Number(stock) || 0,
        categoryId: targetCategoryId,
        images: typeof images === 'string' ? images : JSON.stringify(images || []),
        specs: typeof specs === 'string' ? specs : JSON.stringify(specs || {}),
        isFeatured: Boolean(isFeatured),
        isNew: Boolean(isNew),
        variants: {
          create: (variants || []).map((v: any) => ({
            sku: v.sku,
            color: v.color || null,
            size: v.size || null,
            stock: Number(v.stock) || 0,
            priceModifier: Number(v.priceModifier) || 0,
          })),
        },
      },
    });

    return NextResponse.json({ success: true, product });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message || 'Ürün oluşturulamadı.' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'ID gerekli' }, { status: 400 });

  try {
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Silinemedi' }, { status: 500 });
  }
}
