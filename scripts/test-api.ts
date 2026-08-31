/**
 * Comprehensive Backend API Test Suite for AlgoraQuant E-Commerce
 */

async function runApiTests() {
  const baseUrl = 'http://localhost:3000';
  console.log('🧪 AlgoraQuant API Test Paketi Başlatılıyor...\n');

  let passed = 0;
  let failed = 0;

  async function test(name: string, fn: () => Promise<boolean>) {
    process.stdout.write(`⏳ [TEST] ${name}... `);
    try {
      const result = await fn();
      if (result) {
        console.log('✅ BAŞARILI (200 OK)');
        passed++;
      } else {
        console.log('❌ BAŞARISIZ');
        failed++;
      }
    } catch (err: any) {
      console.log(`❌ HATA: ${err.message}`);
      failed++;
    }
  }

  // 1. Categories API
  await test('GET /api/categories - Kategori Listeleme', async () => {
    const res = await fetch(`${baseUrl}/api/categories`);
    const data = await res.json();
    return res.status === 200 && Array.isArray(data.categories) && data.categories.length > 0;
  });

  // 2. Search Autocomplete API
  await test('GET /api/search?q=keten - Akıllı Arama', async () => {
    const res = await fetch(`${baseUrl}/api/search?q=keten`);
    const data = await res.json();
    return res.status === 200 && Array.isArray(data.products);
  });

  // 3. Coupon Validation API
  await test('GET /api/coupon?code=HOSGELDIN10&amount=1000 - Kupon Doğrulama', async () => {
    const res = await fetch(`${baseUrl}/api/coupon?code=HOSGELDIN10&amount=1000`);
    const data = await res.json();
    return res.status === 200 && data.valid === true && data.discountAmount > 0;
  });

  // 4. Contact Form Submission API
  await test('POST /api/contact - İletişim Mesajı Gönderme', async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Test Kullanıcı',
        email: 'test@algoraquant.com',
        phone: '+90 555 111 22 33',
        subject: 'API Test Mesajı',
        message: 'Bu bir otomatik test mesajıdır.',
      }),
    });
    const data = await res.json();
    return res.status === 200 && data.success === true;
  });

  // 5. Product Review Submission API
  await test('POST /api/reviews - Ürün Yorumu Gönderme', async () => {
    const res = await fetch(`${baseUrl}/api/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userName: 'Zeynep Test',
        userEmail: 'zeynep@test.com',
        rating: 5,
        comment: 'Harika bir ürün, kumaşı çok kaliteli.',
      }),
    });
    const data = await res.json();
    return res.status === 200 && data.success === true;
  });

  // 6. Order Placement API
  let createdOrderId = '';
  await test('POST /api/orders - Yeni Sipariş Oluşturma', async () => {
    const res = await fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: 'Ahmet Test Müşteri',
        customerEmail: 'ahmet.test@example.com',
        customerPhone: '+90 532 999 88 77',
        city: 'İstanbul',
        district: 'Kadıköy',
        fullAddress: 'Caferağa Mah. Moda Cad. No: 12',
        subTotal: 899.00,
        shippingCost: 0,
        discountAmount: 89.90,
        totalAmount: 809.10,
        paymentMethod: 'PAYTR',
        cargoCompany: 'Yurtiçi Kargo',
        items: [
          {
            id: '1',
            title: 'Keten Oversize Gömlek',
            price: 899.00,
            quantity: 1,
            variant: 'Ekru / M',
            image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400',
          },
        ],
      }),
    });
    const data = await res.json();
    if (data.order?.id) createdOrderId = data.order.id;
    return res.status === 200 && data.success === true && !!data.order?.orderNumber;
  });

  // 7. Admin Orders API (Status Update & Tracking Code)
  if (createdOrderId) {
    await test('POST /api/admin/orders - Kargo Kodu ve Durum Güncelleme', async () => {
      const res = await fetch(`${baseUrl}/api/admin/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'SAVE_TRACKING',
          orderId: createdOrderId,
          trackingNumber: 'YK-API-TEST-998822',
        }),
      });
      const data = await res.json();
      return res.status === 200 && data.success === true && data.order?.trackingNumber === 'YK-API-TEST-998822';
    });
  }

  // 8. Admin Products API
  await test('POST /api/admin/products - Varyantlı Ürün Ekleme', async () => {
    const res = await fetch(`${baseUrl}/api/admin/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'API Test İpek Gömlek',
        slug: `api-test-ipek-gomlek-${Date.now()}`,
        shortDescription: 'Doğal ipek kumaş test ürünü.',
        description: 'Test detaylı açıklama...',
        sku: `AGQ-TEST-${Date.now()}`,
        barcode: `868000${Math.floor(1000 + Math.random() * 9000)}`,
        price: 1299.00,
        discountPrice: 1099.00,
        stock: 50,
        categoryId: 'kadin',
        images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600'],
        specs: { Materyal: '%100 İpek', Kalıp: 'Slim Fit' },
        variants: [
          { sku: `AGQ-TEST-S-${Date.now()}`, color: 'Beyaz', size: 'S', stock: 20, priceModifier: 0 },
          { sku: `AGQ-TEST-M-${Date.now()}`, color: 'Beyaz', size: 'M', stock: 30, priceModifier: 0 },
        ],
      }),
    });
    const data = await res.json();
    return res.status === 200 && data.success === true && !!data.product?.id;
  });

  // 9. Admin Settings API (Theme & Modules)
  await test('POST /api/admin/settings - Tema ve Modül Ayarlarını Kaydetme', async () => {
    const res = await fetch(`${baseUrl}/api/admin/settings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'SAVE_THEME',
        primaryColor: '#1e4b3e',
        accentColor: '#2a6955',
        siteName: 'AlgoraQuant',
        siteSlogan: 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.',
      }),
    });
    const data = await res.json();
    return res.status === 200 && data.success === true;
  });

  // 10. Admin Integrations API (PayTR / Trendyol)
  await test('POST /api/admin/integrations - Entegrasyon Yapılandırması Kaydetme', async () => {
    const res = await fetch(`${baseUrl}/api/admin/integrations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: 'PAYTR',
        name: 'PayTR Sanal POS',
        category: 'PAYMENT',
        isActive: true,
        configJson: { merchantId: '312890', isTest: true },
      }),
    });
    const data = await res.json();
    return res.status === 200 && data.success === true;
  });

  // 11. Admin CMS API
  await test('POST /api/admin/cms - Hero ve CMS Yönetimi', async () => {
    const res = await fetch(`${baseUrl}/api/admin/cms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'SAVE_HERO',
        hero: {
          topLabel: 'AlgoraQuant',
          title: 'Kumaştan yaşam alanına',
          description: 'Hazır giyim ve ev tekstili ürünlerimizi keşfedin.',
          primaryBtnText: 'Alışverişe Başla',
          primaryBtnLink: '/urunler',
          secondaryBtnText: 'Koleksiyonu Gör',
          secondaryBtnLink: '/urunler',
          imageUrl: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600',
          isActive: true,
        },
      }),
    });
    const data = await res.json();
    return res.status === 200 && data.success === true;
  });

  console.log('\n==========================================');
  console.log(`📊 Test Sonuçları: Toplam: ${passed + failed} | Başarılı: ${passed} | Başarısız: ${failed}`);
  console.log('==========================================');
}

runApiTests();
