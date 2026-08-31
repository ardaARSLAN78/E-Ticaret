import React from 'react';
import { prisma } from '@/lib/prisma';
import ThemeCustomizerClient from '@/components/admin/ThemeCustomizerClient';

export const revalidate = 0;

export default async function AdminThemePage() {
  const setting = await prisma.siteSetting.findUnique({ where: { id: 'default' } });

  return (
    <ThemeCustomizerClient
      initialSetting={
        setting || {
          primaryColor: '#1e4b3e',
          accentColor: '#2a6955',
          siteName: 'Kobi CMS',
          siteSlogan: 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.',
        }
      }
    />
  );
}
