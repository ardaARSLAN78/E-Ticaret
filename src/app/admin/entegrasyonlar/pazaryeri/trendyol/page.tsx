import React from 'react';
import { prisma } from '@/lib/prisma';
import TrendyolIntegrationClient from '@/components/admin/TrendyolIntegrationClient';

export const revalidate = 0;

export default async function TrendyolPage() {
  const [integration, products, orders] = await Promise.all([
    prisma.integration.findUnique({ where: { id: 'TRENDYOL' } }),
    prisma.product.findMany({ include: { variants: true } }),
    prisma.order.findMany({ orderBy: { createdAt: 'desc' } }),
  ]);

  const config = integration ? JSON.parse(integration.configJson || '{}') : {};

  return (
    <TrendyolIntegrationClient
      initialIntegration={
        integration || {
          id: 'TRENDYOL',
          name: 'Trendyol Pazaryeri',
          category: 'MARKETPLACE',
          isActive: true,
        }
      }
      initialConfig={config}
      products={products}
      orders={orders}
    />
  );
}
