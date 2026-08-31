import React from 'react';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Package, Plus, Edit, Trash2, Layers, Search } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import ProductsManagerClient from '@/components/admin/ProductsManagerClient';

export const revalidate = 0;

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      include: {
        category: true,
        variants: true,
      },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.category.findMany({ orderBy: { orderIndex: 'asc' } }),
  ]);

  return <ProductsManagerClient initialProducts={products} categories={categories} />;
}
