import React from 'react';
import CargoIntegrationClient from '@/components/admin/CargoIntegrationClient';

export default function ArasKargoPage() {
  return (
    <CargoIntegrationClient
      carrierKey="ARAS"
      carrierName="Aras Kargo API"
      defaultConfig={{ customerCode: '21093847', apiKey: 'aras_ws_user', isTest: true }}
    />
  );
}
