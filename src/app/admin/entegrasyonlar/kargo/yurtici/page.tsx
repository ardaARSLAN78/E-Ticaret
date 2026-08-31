import React from 'react';
import CargoIntegrationClient from '@/components/admin/CargoIntegrationClient';

export default function YurticiKargoPage() {
  return (
    <CargoIntegrationClient
      carrierKey="YURTICI"
      carrierName="Yurtiçi Kargo Web Servis (Self Servis)"
      defaultConfig={{ customerCode: 'YK-884920', apiKey: 'yurtici_api_user', isTest: true }}
    />
  );
}
