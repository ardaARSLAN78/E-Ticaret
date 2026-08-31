import React from 'react';
import { prisma } from '@/lib/prisma';
import OrdersManagerClient from '@/components/admin/OrdersManagerClient';

export const revalidate = 0;

export default async function AdminOrdersPage() {
  const [orders, siteSetting] = await Promise.all([
    prisma.order.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.siteSetting.findUnique({ where: { id: 'default' } }),
  ]);

  return (
    <OrdersManagerClient
      initialOrders={orders}
      siteSetting={
        siteSetting || {
          siteName: 'Kobi CMS E-Ticaret',
          taxOffice: 'Şişli Vergi Dairesi',
          taxNumber: '1234567890',
          address: 'Merkez Mah. Ayazma Cad. No:44 Şişli / İstanbul',
          phone: '+90 (850) 840 25 25',
          email: 'info@linoratextile.com',
        }
      }
    />
  );
}
