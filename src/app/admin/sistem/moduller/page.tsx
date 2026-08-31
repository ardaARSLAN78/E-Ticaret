import React from 'react';
import { prisma } from '@/lib/prisma';
import ModulesManagerClient from '@/components/admin/ModulesManagerClient';

export const revalidate = 0;

export default async function AdminModulesPage() {
  const modules = await prisma.moduleSetting.findMany({ orderBy: { id: 'asc' } });
  return <ModulesManagerClient initialModules={modules} />;
}
