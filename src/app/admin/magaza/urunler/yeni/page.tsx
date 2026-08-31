import React from 'react';
import { prisma } from '@/lib/prisma';
import ProductCreateClient from '@/components/admin/ProductCreateClient';

export const revalidate = 0;

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { orderIndex: 'asc' } });
  return <ProductCreateClient categories={categories} />;
}
