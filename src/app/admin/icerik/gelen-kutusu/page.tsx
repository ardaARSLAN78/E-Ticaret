import React from 'react';
import { prisma } from '@/lib/prisma';
import InboxManagerClient from '@/components/admin/InboxManagerClient';

export const revalidate = 0;

export default async function AdminInboxPage() {
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } });
  return <InboxManagerClient initialMessages={messages} />;
}
