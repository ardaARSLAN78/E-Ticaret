import React from 'react';
import { prisma } from '@/lib/prisma';
import PaymentIntegrationClient from '@/components/admin/PaymentIntegrationClient';

export const revalidate = 0;

interface PageProps {
  params: {
    odeme: string;
  };
}

export default async function PaymentGatewayPage({ params }: PageProps) {
  const { odeme } = params;
  const idMap: Record<string, string> = {
    paytr: 'PAYTR',
    iyzico: 'IYZICO',
    havale: 'HAVALE',
    kapida: 'KAPIDA',
  };

  const integrationId = idMap[odeme.toLowerCase()] || 'PAYTR';
  const integration = await prisma.integration.findUnique({
    where: { id: integrationId },
  });

  return (
    <PaymentIntegrationClient
      type={integrationId}
      initialIntegration={
        integration || {
          id: integrationId,
          name: integrationId,
          category: 'PAYMENT',
          isActive: true,
          configJson: '{}',
        }
      }
    />
  );
}
