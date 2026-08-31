import React from 'react';
import { prisma } from '@/lib/prisma';
import CategoriesManagerClient from '@/components/admin/CategoriesManagerClient';

export const revalidate = 0;

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { orderIndex: 'asc' },
  });

  return <CategoriesManagerClient initialCategories={categories} />;
}
