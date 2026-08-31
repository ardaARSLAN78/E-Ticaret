import React from 'react';
import CargoIntegrationClient from '@/components/admin/CargoIntegrationClient';

export default function DHLKargoPage() {
  return (
    <CargoIntegrationClient
      carrierKey="DHL"
      carrierName="DHL Express & eCommerce API"
      defaultConfig={{ customerCode: 'DHL-GLOBAL-102', apiKey: 'dhl_api_key', isTest: true }}
    />
  );
}
