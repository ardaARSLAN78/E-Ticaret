import React from 'react';
import CargoIntegrationClient from '@/components/admin/CargoIntegrationClient';

export default function SuratKargoPage() {
  return (
    <CargoIntegrationClient
      carrierKey="SURAT"
      carrierName="Sürat Kargo Entegrasyonu"
      defaultConfig={{ customerCode: 'SURAT-99120', apiKey: 'surat_api_key', isTest: true }}
    />
  );
}
