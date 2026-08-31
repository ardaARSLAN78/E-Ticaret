import React from 'react';
import CargoIntegrationClient from '@/components/admin/CargoIntegrationClient';

export default function GenelKargoPage() {
  return (
    <CargoIntegrationClient
      carrierKey="GENEL"
      carrierName="Genel Kargo & Takip Sistemi"
      defaultConfig={{ customerCode: 'GENEL-001', apiKey: 'general_cargo_key' }}
    />
  );
}
