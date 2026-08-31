import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 AlgoraQuant E-Ticaret Başlangıç Verileri Yükleniyor...');

  // 1. Site Ayarları
  await prisma.siteSetting.upsert({
    where: { id: 'default' },
    update: {
      siteName: 'AlgoraQuant',
      siteSlogan: 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.',
      email: 'info@algoraquant.com',
      footerText: '© 2026 AlgoraQuant E-Ticaret Altyapısı. Tüm hakları saklıdır.',
      instagramUrl: 'https://instagram.com/algoraquant',
      facebookUrl: 'https://facebook.com/algoraquant',
      twitterUrl: 'https://x.com/algoraquant',
    },
    create: {
      id: 'default',
      siteName: 'AlgoraQuant',
      siteSlogan: 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.',
      primaryColor: '#1e4b3e',
      accentColor: '#2a6955',
      phone: '+90 (850) 840 25 25',
      email: 'info@algoraquant.com',
      whatsapp: '+90 532 100 20 30',
      address: 'Merkez Mah. Ayazma Cad. No:44 Şişli / İstanbul',
      headerAnnouncement: '✨ Yeni Sezon İndirimleri Başladı! 750 TL Üzeri Kargo Bedava 📦',
      footerText: '© 2026 AlgoraQuant E-Ticaret Altyapısı. Tüm hakları saklıdır.',
      taxNumber: '1234567890',
      taxOffice: 'Şişli Vergi Dairesi',
      instagramUrl: 'https://instagram.com/algoraquant',
      facebookUrl: 'https://facebook.com/algoraquant',
      twitterUrl: 'https://x.com/algoraquant',
    },
  });

  // 2. Ana Sayfa Hero Bölümü
  await prisma.heroSection.upsert({
    where: { id: 'default' },
    update: {
      topLabel: 'AlgoraQuant',
    },
    create: {
      id: 'default',
      topLabel: 'AlgoraQuant',
      title: 'Kumaştan yaşam alanına',
      description: 'Hazır giyim ve ev tekstili ürünlerimizi keşfedin. Doğal kumaşlar, özenli dikiş ve zamansız tasarımlar.',
      primaryBtnText: 'Alışverişe Başla',
      primaryBtnLink: '/urunler',
      secondaryBtnText: 'Hakkımızda',
      secondaryBtnLink: '/sayfa/hakkimizda',
      imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
      isActive: true,
    },
  });

  // 3. Ana Slaytlar
  await prisma.mainSlider.deleteMany();
  await prisma.mainSlider.createMany({
    data: [
      {
        title: 'Kadın, erkek ve ev tekstili — kaliteli kumaş, net fiyat.',
        subtitle: 'Yeni sezon doğal keten ve pamuk koleksiyonu mağazamızda.',
        btnText: 'Ürünleri İncele',
        btnLink: '/urunler',
        imageUrl: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1920&q=85',
        orderIndex: 0,
        isActive: true,
      },
      {
        title: 'Ev Tekstilinde İpeksi Dokunuşlar',
        subtitle: '%100 Pamuk Saten nevresim ve nevresim takımlarında %30 indirim.',
        btnText: 'Koleksiyonu Keşfet',
        btnLink: '/urunler?kategori=ev-tekstili',
        imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1920&q=85',
        orderIndex: 1,
        isActive: true,
      },
    ],
  });

  // 4. Güven Özellikleri Kartları (Görsel 1 ve 2'ye uygun)
  await prisma.trustBadge.deleteMany();
  await prisma.trustBadge.createMany({
    data: [
      {
        title: 'Hızlı Kargo',
        subtitle: '48 saatte kapınızda teslimat',
        icon: 'Truck',
        orderIndex: 0,
        isActive: true,
      },
      {
        title: 'Kolay İade',
        subtitle: '14 gün koşulsuz iade hakkı',
        icon: 'RefreshCw',
        orderIndex: 1,
        isActive: true,
      },
      {
        title: 'Güvenli Ödeme',
        subtitle: 'PayTR & iyzico 256-bit SSL',
        icon: 'ShieldCheck',
        orderIndex: 2,
        isActive: true,
      },
      {
        title: 'Destek',
        subtitle: 'WhatsApp ve canlı destek',
        icon: 'Headphones',
        orderIndex: 3,
        isActive: true,
      },
    ],
  });

  // 5. Kategoriler
  await prisma.category.deleteMany();
  const katKadin = await prisma.category.create({
    data: {
      name: 'Kadın',
      slug: 'kadin',
      description: 'Zarif, rahat ve modern kadın giyim koleksiyonu',
      imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80',
      orderIndex: 0,
    },
  });

  const katErkek = await prisma.category.create({
    data: {
      name: 'Erkek',
      slug: 'erkek',
      description: 'Kaliteli kumaş ve şık kesim erkek giyim modelleri',
      imageUrl: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=600&q=80',
      orderIndex: 1,
    },
  });

  const katEvTekstili = await prisma.category.create({
    data: {
      name: 'Ev Tekstili',
      slug: 'ev-tekstili',
      description: 'Nevresim, pike, havlu ve ev dekorasyon tekstili',
      imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
      orderIndex: 2,
    },
  });

  const katAksesuar = await prisma.category.create({
    data: {
      name: 'Aksesuar',
      slug: 'aksesuar',
      description: 'Kombininizi tamamlayan şık aksesuarlar',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      orderIndex: 3,
    },
  });

  // 6. Ürünler ve Varyantlar (Görsel 1'deki ürünler)
  await prisma.product.deleteMany();
  const urun1 = await prisma.product.create({
    data: {
      title: 'Keten Oversize Gömlek',
      slug: 'keten-oversize-gomlek',
      shortDescription: 'Doğal keten kumaş, dökümlü ve rahat kalıp.',
      description: 'Nefes alan %100 saf keten ipliğinden üretilmiştir. Günlük ve ofis şıklığı için mükemmel bir tamamlayıcıdır. Geniş kalıp tasarımı gün boyu konfor sağlar.',
      sku: 'LNR-KADIN-001',
      barcode: '868000100101',
      price: 899.00,
      discountPrice: 799.00,
      stock: 45,
      isFeatured: true,
      isNew: true,
      categoryId: katKadin.id,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=800&q=80'
      ]),
      specs: JSON.stringify({
        "Materyal": "%100 Saf Keten",
        "Kalıp": "Oversize / Rahat Kesim",
        "Yaka": "Klasik Gömlek Yaka",
        "Menşei": "Türkiye"
      }),
      variants: {
        create: [
          { sku: 'LNR-KADIN-001-BEJ-S', color: 'Bej', size: 'S', stock: 12, priceModifier: 0 },
          { sku: 'LNR-KADIN-001-BEJ-M', color: 'Bej', size: 'M', stock: 15, priceModifier: 0 },
          { sku: 'LNR-KADIN-001-BEJ-L', color: 'Bej', size: 'L', stock: 10, priceModifier: 0 },
          { sku: 'LNR-KADIN-001-BEYAZ-S', color: 'Beyaz', size: 'S', stock: 8, priceModifier: 0 },
          { sku: 'LNR-KADIN-001-BEYAZ-M', color: 'Beyaz', size: 'M', stock: 14, priceModifier: 0 },
        ]
      },
      reviews: {
        create: [
          { userName: 'Zeynep K.', rating: 5, comment: 'Kumaş kalitesi harika, dökümü çok şık duruyor. Kesinlikle tavsiye ederim.' },
          { userName: 'Ayşe M.', rating: 5, comment: 'Tam beden alabilirsiniz, paketleme de çok özenliydi.' }
        ]
      }
    }
  });

  const urun2 = await prisma.product.create({
    data: {
      title: 'Balon Kol Bluz',
      slug: 'balon-kol-bluz',
      shortDescription: 'Zarif yaka detaylı, dökümlü vual kumaş şık bluz.',
      description: 'Zarif drape detayları ve balon kollarıyla feminen bir silüet yaratır. Yumuşak tuşesi ve hafif yapısıyla yaz/bahar aylarında vazgeçilmeziniz olacak.',
      sku: 'LNR-KADIN-002',
      barcode: '868000100102',
      price: 749.00,
      discountPrice: 649.00,
      stock: 30,
      isFeatured: true,
      isNew: true,
      categoryId: katKadin.id,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80'
      ]),
      specs: JSON.stringify({
        "Materyal": "%80 Viskon, %20 İpek",
        "Kalıp": "Regular Fit",
        "Kol Tipi": "Balon Kol",
        "Menşei": "Türkiye"
      }),
      variants: {
        create: [
          { sku: 'LNR-KADIN-002-EKRU-S', color: 'Ekru', size: 'S', stock: 10, priceModifier: 0 },
          { sku: 'LNR-KADIN-002-EKRU-M', color: 'Ekru', size: 'M', stock: 12, priceModifier: 0 },
          { sku: 'LNR-KADIN-002-HAKI-M', color: 'Haki', size: 'M', stock: 8, priceModifier: 0 }
        ]
      }
    }
  });

  const urun3 = await prisma.product.create({
    data: {
      title: 'Midi Örme Elbise',
      slug: 'midi-orme-elbise',
      shortDescription: 'Esnek pamuklu triko dokusuyla vücuda oturan midi boy elbise.',
      description: 'Özel örgü dokusu ile vücudu saran ancak sıkmayan rahat kesim. Terletmeyen pamuk ipliği sayesinde 4 mevsim giyilebilir.',
      sku: 'LNR-KADIN-003',
      barcode: '868000100103',
      price: 1199.00,
      discountPrice: 999.00,
      stock: 22,
      isFeatured: true,
      isNew: true,
      categoryId: katKadin.id,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80'
      ]),
      specs: JSON.stringify({
        "Materyal": "%95 Pamuk, %5 Likra",
        "Boy": "Midi",
        "Kalıp": "Slim Fit",
        "Menşei": "Türkiye"
      }),
      variants: {
        create: [
          { sku: 'LNR-KADIN-003-TERAKOTA-S', color: 'Kiremit', size: 'S', stock: 8, priceModifier: 0 },
          { sku: 'LNR-KADIN-003-TERAKOTA-M', color: 'Kiremit', size: 'M', stock: 9, priceModifier: 0 },
          { sku: 'LNR-KADIN-003-SIYAH-M', color: 'Siyah', size: 'M', stock: 5, priceModifier: 0 }
        ]
      }
    }
  });

  const urun4 = await prisma.product.create({
    data: {
      title: 'Yüksek Bel Palazzo Pantolon',
      slug: 'yuksek-bel-palazzo-pantolon',
      shortDescription: 'Geniş paça, dökümlü kumaş ve yüksek bel konforlu pantolon.',
      description: 'Zarif ve modern görünümüyle gün boyu konfor vadeden dökümlü palazzo pantolon. Beli lastikli ve cepli tasarımıyla pratik kullanım.',
      sku: 'LNR-KADIN-004',
      barcode: '868000100104',
      price: 949.00,
      discountPrice: 799.00,
      stock: 18,
      isFeatured: true,
      isNew: false,
      categoryId: katKadin.id,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80'
      ]),
      specs: JSON.stringify({
        "Materyal": "%70 Pamuk, %30 Keten",
        "Kesim": "Palazzo / Geniş Paça",
        "Bel": "Yüksek Bel",
        "Menşei": "Türkiye"
      }),
      variants: {
        create: [
          { sku: 'LNR-KADIN-004-DESEN-S', color: 'Desenli Bej', size: 'S', stock: 6, priceModifier: 0 },
          { sku: 'LNR-KADIN-004-DESEN-M', color: 'Desenli Bej', size: 'M', stock: 7, priceModifier: 0 },
          { sku: 'LNR-KADIN-004-DESEN-L', color: 'Desenli Bej', size: 'L', stock: 5, priceModifier: 0 }
        ]
      }
    }
  });

  const urun5 = await prisma.product.create({
    data: {
      title: 'Erkek Pamuklu Polo Yaka Triko',
      slug: 'erkek-pamuklu-polo-yaka-triko',
      shortDescription: 'İnce dokuma pamuk triko, polo yaka klasik tasarım.',
      description: 'Günlük kullanım ve şık kombinler için tasarlanan polo triko, nefes alan pamuk yapısıyla terletmez ve formunu uzun süre korur.',
      sku: 'LNR-ERKEK-001',
      barcode: '868000100201',
      price: 849.00,
      discountPrice: 699.00,
      stock: 35,
      isFeatured: true,
      isNew: true,
      categoryId: katErkek.id,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80'
      ]),
      specs: JSON.stringify({
        "Materyal": "%100 Taranmış Pamuk",
        "Yaka": "Düğmesiz Polo",
        "Kalıp": "Modern Regular",
        "Menşei": "Türkiye"
      }),
      variants: {
        create: [
          { sku: 'LNR-ERKEK-001-KAHVE-M', color: 'Kahverengi', size: 'M', stock: 12, priceModifier: 0 },
          { sku: 'LNR-ERKEK-001-KAHVE-L', color: 'Kahverengi', size: 'L', stock: 15, priceModifier: 0 },
          { sku: 'LNR-ERKEK-001-LACIVERT-L', color: 'Lacivert', size: 'L', stock: 8, priceModifier: 0 }
        ]
      }
    }
  });

  const urun6 = await prisma.product.create({
    data: {
      title: '%100 Pamuk Çift Kişilik Nevresim Takımı',
      slug: 'pamuk-cift-kisilik-nevresim-takimi',
      shortDescription: 'Doğal taş yıkama keten dokulu, nefes alan nevresim seti.',
      description: 'Yumuşak dokusu ve nefes alan yapısıyla deliksiz bir uyku deneyimi. 1 adet nevresim (200x220cm), 1 adet çarşaf (240x260cm) ve 2 adet yastık kılıfı (50x70cm) içerir.',
      sku: 'LNR-EV-001',
      barcode: '868000100301',
      price: 1499.00,
      discountPrice: 1249.00,
      stock: 25,
      isFeatured: true,
      isNew: true,
      categoryId: katEvTekstili.id,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80'
      ]),
      specs: JSON.stringify({
        "İçerik": "1 Nevresim + 1 Çarşaf + 2 Yastık Kılıfı",
        "Kumaş": "%100 Pamuk Ranforce (57 Tel)",
        "Yıkama": "30 Derecede Makinede Yıkanabilir",
        "Menşei": "Türkiye / Denizli"
      }),
      variants: {
        create: [
          { sku: 'LNR-EV-001-TAS-CIFT', color: 'Taş / Bej', size: 'Çift Kişilik', stock: 15, priceModifier: 0 },
          { sku: 'LNR-EV-001-YESIL-CIFT', color: 'Adaçayı Yeşili', size: 'Çift Kişilik', stock: 10, priceModifier: 0 }
        ]
      }
    }
  });

  // 7. Entegrasyonlar (Görsel 3, 4, 5 ile tam uyumlu)
  await prisma.integration.deleteMany();
  
  // Trendyol (Görsel 5'teki tüm alanlar)
  await prisma.integration.create({
    data: {
      id: 'TRENDYOL',
      name: 'Trendyol Pazaryeri',
      category: 'MARKETPLACE',
      isActive: true,
      configJson: JSON.stringify({
        supplierId: '108421',
        apiKey: 'ty_live_k8912jas8d9asj123',
        apiSecret: 'ty_sec_991823jas8d12039',
        integratorName: 'SelfIntegration',
        isStage: true,
        brandId: '102938',
        cargoCompanyId: '10',
        shipmentAddressId: '49201',
        returnAddressId: '49201',
        syncStock: true,
        syncOrders: true,
        lastSync: new Date().toISOString()
      }),
    },
  });

  // Hepsiburada
  await prisma.integration.create({
    data: {
      id: 'HEPSIBURADA',
      name: 'Hepsiburada Pazaryeri',
      category: 'MARKETPLACE',
      isActive: false,
      configJson: JSON.stringify({
        merchantId: 'hb-m-902183',
        secretKey: 'hb_sec_key_123',
        serviceKey: 'hb_srv_key_456',
        isStage: true,
        syncStock: true,
      }),
    },
  });

  // PayTR
  await prisma.integration.create({
    data: {
      id: 'PAYTR',
      name: 'PayTR Sanal POS',
      category: 'PAYMENT',
      isActive: true,
      configJson: JSON.stringify({
        merchantId: '312890',
        merchantKey: 'paytr_key_sample123',
        merchantSalt: 'paytr_salt_sample456',
        isTest: true,
        installmentMax: 12,
      }),
    },
  });

  // iyzico
  await prisma.integration.create({
    data: {
      id: 'IYZICO',
      name: 'iyzico Sanal POS',
      category: 'PAYMENT',
      isActive: true,
      configJson: JSON.stringify({
        apiKey: 'sandbox-iyzi-api-key-sample',
        secretKey: 'sandbox-iyzi-secret-key-sample',
        baseUrl: 'https://sandbox-api.iyzipay.com',
        isSandbox: true,
      }),
    },
  });

  // Havale / EFT
  await prisma.integration.create({
    data: {
      id: 'HAVALE',
      name: 'Havale / EFT ile Ödeme',
      category: 'PAYMENT',
      isActive: true,
      configJson: JSON.stringify({
        discountPercent: 5,
        bankAccounts: [
          {
            bankName: 'Ziraat Bankası',
            accountHolder: 'AlgoraQuant Teknoloji ve E-Ticaret A.Ş.',
            iban: 'TR12 0001 0002 3456 7890 1234 56',
            branch: 'Maslak Şubesi (Kod: 1042)',
          },
          {
            bankName: 'Garanti BBVA',
            accountHolder: 'AlgoraQuant Teknoloji ve E-Ticaret A.Ş.',
            iban: 'TR62 0006 2000 9876 5432 1098 76',
            branch: 'Şişli Ticari Şube',
          },
          {
            bankName: 'Akbank',
            accountHolder: 'AlgoraQuant Teknoloji ve E-Ticaret A.Ş.',
            iban: 'TR44 0004 6001 1223 3445 5667 78',
            branch: 'Büyükdere Şubesi',
          }
        ]
      }),
    },
  });

  // Kapıda Ödeme
  await prisma.integration.create({
    data: {
      id: 'KAPIDA',
      name: 'Kapıda Nakit / Kredi Kartı ile Ödeme',
      category: 'PAYMENT',
      isActive: true,
      configJson: JSON.stringify({
        additionalFee: 29.90,
        allowCreditCard: true,
      }),
    },
  });

  // Kargo Entegrasyonları (Aras, Yurtiçi, Sürat, DHL)
  await prisma.integration.create({
    data: {
      id: 'YURTICI',
      name: 'Yurtiçi Kargo',
      category: 'SHIPPING',
      isActive: true,
      configJson: JSON.stringify({
        username: 'yk_user_linora',
        password: 'yk_password_demo',
        userLanguage: 'TR',
        autoCreateShipment: true,
      }),
    },
  });

  await prisma.integration.create({
    data: {
      id: 'ARAS',
      name: 'Aras Kargo',
      category: 'SHIPPING',
      isActive: true,
      configJson: JSON.stringify({
        username: 'aras_linora',
        password: 'aras_password_demo',
        customerCode: '19283746',
      }),
    },
  });

  await prisma.integration.create({
    data: {
      id: 'SURAT',
      name: 'Sürat Kargo',
      category: 'SHIPPING',
      isActive: false,
      configJson: JSON.stringify({
        username: 'surat_linora',
        password: 'surat_password_demo',
        webServiceKey: 'surat_ws_123',
      }),
    },
  });

  await prisma.integration.create({
    data: {
      id: 'DHL',
      name: 'DHL eCommerce',
      category: 'SHIPPING',
      isActive: false,
      configJson: JSON.stringify({
        clientId: 'dhl_client_demo',
        clientSecret: 'dhl_sec_demo',
        accountNumber: '92837461',
      }),
    },
  });

  // SMTP E-Posta
  await prisma.integration.create({
    data: {
      id: 'SMTP',
      name: 'SMTP E-Posta Sunucusu',
      category: 'SYSTEM',
      isActive: true,
      configJson: JSON.stringify({
        host: 'smtp.linoratextile.com',
        port: 587,
        user: 'siparis@linoratextile.com',
        pass: 'smtpSecurePass2026',
        secure: false,
        fromName: 'Linora Tekstil Sipariş Birimi',
      }),
    },
  });

  // 8. Modüller (Aç / Kapat)
  await prisma.moduleSetting.deleteMany();
  await prisma.moduleSetting.createMany({
    data: [
      { id: 'BLOG', name: 'Blog & Haber Modülü', description: 'Web sitenizde moda ve kumaş rehberleri yayınlamanızı sağlar.', isActive: true },
      { id: 'REVIEWS', name: 'Müşteri Yorumları Modülü', description: 'Ürün sayfalarında müşteri değerlendirmelerini ve puanlarını aktif eder.', isActive: true },
      { id: 'COUPONS', name: 'Kupon & İndirim Motoru', description: 'Sepette müşterilerin indirim kodu kullanabilmesini sağlar.', isActive: true },
      { id: 'MARKETPLACE', name: 'Pazaryeri Entegrasyonları', description: 'Trendyol ve Hepsiburada sipariş/stok senkronizasyonunu sağlar.', isActive: true },
      { id: 'GOOGLE_TRANSLATE', name: 'Google Translate Çoklu Dil', description: 'Sitenin farklı dillere anlık çevrilebilmesi için dil seçiciyi aktif eder.', isActive: true },
      { id: 'WHATSAPP', name: 'WhatsApp & Hızlı Destek Butonu', description: 'Müşterilerin sağ alt köşeden tek tıkla WhatsApp hattınıza bağlanmasını sağlar.', isActive: true },
      { id: 'COOKIE_CONSENT', name: 'Çerez Politikası Uyarısı', description: 'KVKK ve GDPR uyumlu çerez bildirim çubuğunu görüntüler.', isActive: true },
      { id: 'FAQ', name: 'Sıkça Sorulan Sorular', description: 'Müşterilerin kargo, iade ve kumaş hakkındaki sorularına hazır cevaplar sunar.', isActive: true },
    ],
  });

  // 9. Örnek Siparişler
  await prisma.order.deleteMany();
  await prisma.order.createMany({
    data: [
      {
        orderNumber: 'KOB-2026-10492',
        customerName: 'Melis Yılmaz',
        customerEmail: 'melis.yilmaz@example.com',
        customerPhone: '+90 533 111 22 33',
        city: 'İstanbul',
        district: 'Kadıköy',
        fullAddress: 'Moda Cad. No: 18 Daire: 4 Kadıköy / İstanbul',
        subTotal: 1798.00,
        shippingCost: 0,
        discountAmount: 100.00,
        totalAmount: 1698.00,
        paymentMethod: 'PAYTR',
        paymentStatus: 'PAID',
        orderStatus: 'PREPARING',
        cargoCompany: 'YURTICI',
        trackingNumber: 'YK9283746192',
        itemsJson: JSON.stringify([
          { productId: urun1.id, title: 'Keten Oversize Gömlek', variant: 'Bej / M', price: 799.00, quantity: 1, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=80' },
          { productId: urun3.id, title: 'Midi Örme Elbise', variant: 'Kiremit / M', price: 999.00, quantity: 1, image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=400&q=80' }
        ]),
      },
      {
        orderNumber: 'KOB-2026-10491',
        customerName: 'Caner Şahin',
        customerEmail: 'caner.sahin@example.com',
        customerPhone: '+90 544 555 66 77',
        city: 'İzmir',
        district: 'Karşıyaka',
        fullAddress: 'Cemal Gürsel Cad. No: 92 Karşıyaka / İzmir',
        subTotal: 849.00,
        shippingCost: 0,
        discountAmount: 0,
        totalAmount: 849.00,
        paymentMethod: 'HAVALE',
        paymentStatus: 'PAID',
        orderStatus: 'SHIPPED',
        cargoCompany: 'ARAS',
        trackingNumber: 'AR4920192847',
        itemsJson: JSON.stringify([
          { productId: urun5.id, title: 'Erkek Pamuklu Polo Yaka Triko', variant: 'Kahverengi / L', price: 849.00, quantity: 1, image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=400&q=80' }
        ]),
      },
      {
        orderNumber: 'KOB-2026-10490',
        customerName: 'Selin Doğan',
        customerEmail: 'selin.d@example.com',
        customerPhone: '+90 532 999 88 77',
        city: 'Ankara',
        district: 'Çankaya',
        fullAddress: 'Tunalı Hilmi Cad. No: 45/8 Çankaya / Ankara',
        subTotal: 1499.00,
        shippingCost: 0,
        discountAmount: 0,
        totalAmount: 1499.00,
        paymentMethod: 'IYZICO',
        paymentStatus: 'PAID',
        orderStatus: 'DELIVERED',
        cargoCompany: 'YURTICI',
        trackingNumber: 'YK8819203918',
        itemsJson: JSON.stringify([
          { productId: urun6.id, title: '%100 Pamuk Çift Kişilik Nevresim Takımı', variant: 'Taş / Bej', price: 1499.00, quantity: 1, image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80' }
        ]),
      }
    ]
  });

  // 10. Kuponlar
  await prisma.coupon.deleteMany();
  await prisma.coupon.createMany({
    data: [
      {
        code: 'HOSGELDIN10',
        discountType: 'PERCENT',
        discountValue: 10,
        minOrderAmount: 500,
        maxUsage: 500,
        usedCount: 38,
        isActive: true,
      },
      {
        code: 'YAZ100',
        discountType: 'FIXED',
        discountValue: 100,
        minOrderAmount: 1000,
        maxUsage: 200,
        usedCount: 14,
        isActive: true,
      }
    ]
  });

  // 11. Kurumsal ve Bilgi Sayfaları
  await prisma.page.deleteMany();
  await prisma.page.createMany({
    data: [
      {
        title: 'Hakkımızda',
        slug: 'hakkimizda',
        content: `Linora Tekstil & Kobi CMS E-Ticaret, doğal kumaşları ve çağdaş estetiği buluşturan premium hazır giyim ve ev tekstili markasıdır. 
        
Amacımız; kaliteli materyalleri, usta işçiliği ve net, şeffaf fiyat politikasını modern dijital deneyimle birleştirerek sizlere sunmaktır. Türkiye'nin ve dünyanın dört bir yanındaki müşterilerimize en kaliteli kumaşları güvenle ulaştırıyoruz.`,
        metaDescription: 'Linora Tekstil ve Kobi CMS hakkında detaylı bilgi, hikayemiz ve vizyonumuz.',
        isActive: true,
      },
      {
        title: 'Neden Biz?',
        slug: 'neden-biz',
        content: `1. %100 Doğal ve Sertifikalı Kumaşlar
2. 48 Saatte Hızlı Teslimat Garantisi
3. 14 Gün Koşulsuz İade ve Değişim Kolaylığı
4. 256-Bit SSL ile %100 Güvenli Ödeme Altyapısı
5. Her Adımda Yanınızda Olan Müşteri Destek Ekibi`,
        metaDescription: 'Neden bizi tercih etmelisiniz? Avantajlarımız ve kalite standartlarımız.',
        isActive: true,
      },
      {
        title: 'Gizlilik ve Güvenlik Politikası',
        slug: 'gizlilik-politikasi',
        content: `Müşterilerimizin kişisel verilerinin korunması en temel önceliğimizdir. 6698 sayılı KVKK mevzuatına uygun olarak toplanan verileriniz hiçbir üçüncü partiyle paylaşılmaz. Kredi kartı bilgileriniz sistemlerimizde kesinlikle saklanmaz ve 256-bit SSL şifrelemeyle doğrudan banka POS sistemlerine iletilir.`,
        metaDescription: 'Kişisel verilerin korunması ve gizlilik taahhüdümüz.',
        isActive: true,
      },
      {
        title: 'İptal ve İade Koşulları',
        slug: 'iptal-ve-iade',
        content: `Sipariş ettiğiniz ürünleri teslim aldığınız tarihten itibaren 14 gün içerisinde herhangi bir gerekçe göstermeksizin iade edebilirsiniz. İade edilecek ürünlerin kullanılmamış, etiketleri sökülmemiş ve tekrar satılabilir özelliğini kaybetmemiş olması gerekmektedir. Anlaşmalı kargo kodumuz ile ücretsiz iade gönderebilirsiniz.`,
        metaDescription: 'Kolay ve hızlı 14 gün koşulsuz iade rehberi.',
        isActive: true,
      },
      {
        title: 'Mesafeli Satış Sözleşmesi',
        slug: 'mesafeli-satis-sozlesmesi',
        content: `İşbu sözleşme 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümleri uyarınca ALICI ve SATICI arasındaki satış ve teslimat şartlarını düzenler.`,
        metaDescription: 'Yasal mesafeli satış sözleşmesi ve haklarınız.',
        isActive: true,
      },
      {
        title: 'Çerez Politikası',
        slug: 'cerez-politikasi',
        content: `Sitemizde alışveriş deneyiminizi zenginleştirmek, sepetinizi hatırlamak ve site performansını ölçümlemek amacıyla çerezler (cookies) kullanılmaktadır. Tarayıcı ayarlarınızdan çerez tercihlerinizi dilediğiniz zaman değiştirebilirsiniz.`,
        metaDescription: 'Çerez kullanım politikası ve ayarları.',
        isActive: true,
      }
    ]
  });

  // 12. Blog Yazıları
  await prisma.blogPost.deleteMany();
  await prisma.blogPost.createMany({
    data: [
      {
        title: 'Keten Kumaşın 5 Eşsiz Özelliği ve Bakım Rehberi',
        slug: 'keten-kumasin-5-essiz-ozelligi-ve-bakim-rehberi',
        summary: 'Sıcak havaların kurtarıcısı keten kumaş nasıl yıkanmalı, nasıl ütülenmeli? İşte keten giysilerinizi uzun yıllar ilk günkü gibi tutmanın yolları.',
        content: `Keten kumaş, keten bitkisinin gövdesinden elde edilen en eski ve en doğal tekstil liflerinden biridir. Nefes alabilir yapısı, yüksek nem emiciliği ve antibakteriyel özellikleri sayesinde özellikle yaz ve ilkbahar aylarında mükemmel bir konfor sağlar.

1. Nefes Alabilirlik: Gözenekli yapısı sayesinde havayı serbestçe dolaştırır ve serin tutar.
2. Dayanıklılık: Islakken kuru haline göre %20 daha güçlüdür, uzun yıllar yıpranmaz.
3. Çevre Dostu: Keten tarımı çok az su ve pestisit gerektirir.
4. Kolay Bakım: 30 derecede hassas programda yıkayın ve hafif nemliyken tersten ütüleyin.`,
        imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
        category: 'Kumaş Rehberi',
        tags: 'keten,kumaş bakımı,yaz modası',
        isPublished: true,
      },
      {
        title: '2026 Ev Tekstili Trendleri: Doğal Tonlar ve Dokular',
        slug: '2026-ev-tekstili-trendleri-dogal-tonlar',
        summary: 'Bu yıl yatak odalarında ve oturma alanlarında dinginlik, toprak tonları ve ham kumaş dokuları ön plana çıkıyor.',
        content: `Evlerimizde huzur arayışının arttığı bu dönemde, nötr renk paletleri, taş yıkanmış organik pamuklar ve adaçayı yeşili gibi doğadan ilham alan tonlar yatak odalarını dönüştürüyor. Kaliteli uyku için sentetikten uzak, %100 pamuk ranforce ve saten kumaşları tercih edin.`,
        imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
        category: 'Dekorasyon',
        tags: 'ev tekstili,nevresim,trendler',
        isPublished: true,
      }
    ]
  });

  // 13. SSS (Sıkça Sorulan Sorular)
  await prisma.faq.deleteMany();
  await prisma.faq.createMany({
    data: [
      {
        question: 'Sipariş ettiğim ürün ne zaman kargoya verilir?',
        answer: 'Hafta içi saat 15:00\'e kadar verilen tüm siparişler aynı gün, diğer siparişler ise en geç 24-48 saat içinde anlaşmalı kargo firmalarımıza (Yurtiçi, Aras) teslim edilir.',
        category: 'Kargo ve Teslimat',
        orderIndex: 0,
        isActive: true,
      },
      {
        question: 'Ürünü nasıl iade edebilirim?',
        answer: 'Teslimattan sonraki 14 gün içinde Hesabım > Siparişlerim alanından veya WhatsApp destek hattımızdan iade talebi oluşturup, size verilen ücretsiz iade kargo kodu ile ürünü faturasıyla birlikte bize gönderebilirsiniz.',
        category: 'İade ve Değişim',
        orderIndex: 1,
        isActive: true,
      },
      {
        question: 'Ödeme seçenekleriniz nelerdir?',
        answer: 'Kredi/Banka Kartı (PayTR ve iyzico 256-bit SSL korumalı altyapı ile 12 aya varan taksit), Havale / EFT (%5 ekstra indirim avantajı ile) ve Kapıda Ödeme yöntemlerini kullanabilirsiniz.',
        category: 'Ödeme ve Güvenlik',
        orderIndex: 2,
        isActive: true,
      },
      {
        question: 'Kumaşlarınız çekme veya solma yapar mı?',
        answer: 'Tüm kumaşlarımız ön yıkamadan (sanforize) geçirilmiştir. Ürün etiketinde belirtilen 30°C yıkama talimatlarına uyulduğu sürece çekme ve renk solması yaşanmaz.',
        category: 'Ürün ve Kalite',
        orderIndex: 3,
        isActive: true,
      }
    ]
  });

  // 14. Şubeler ve İletişim Noktaları
  await prisma.branch.deleteMany();
  await prisma.branch.createMany({
    data: [
      {
        title: 'Şişli Showroom & Merkez Mağaza',
        city: 'İstanbul',
        district: 'Şişli',
        address: 'Merkez Mah. Ayazma Cad. No:44 Şişli / İstanbul',
        phone: '+90 (212) 444 01 23',
        email: 'sisli@linoratextile.com',
        workingHours: 'Pzt - Cts: 09:30 - 20:00',
        mapUrl: 'https://maps.google.com',
        isActive: true,
      },
      {
        title: 'Alsancak Konsept Mağaza',
        city: 'İzmir',
        district: 'Konak',
        address: 'Alsancak Mah. Plevne Bulvarı No:12 Konak / İzmir',
        phone: '+90 (232) 333 44 55',
        email: 'izmir@linoratextile.com',
        workingHours: 'Pzt - Cts: 10:00 - 20:30',
        mapUrl: 'https://maps.google.com',
        isActive: true,
      }
    ]
  });

  // 15. Gelen Kutusu (Örnek Mesaj)
  await prisma.contactMessage.deleteMany();
  await prisma.contactMessage.create({
    data: {
      fullName: 'Ahmet Karaca',
      email: 'ahmet.k@example.com',
      phone: '+90 535 222 33 44',
      subject: 'Toplu Keten Kumaş Siparişi Hakkında',
      message: 'Merhaba, butik otel projemiz için 50 adet nevresim ve 100 adet keten gömlek siparişi vermek istiyoruz. Toptan fiyat teklifi alabilir miyiz?',
      isRead: false,
    }
  });

  console.log('✅ Kobi CMS Başlangıç Verileri Başarıyla Yüklendi!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
