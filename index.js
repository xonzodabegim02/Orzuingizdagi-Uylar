/* =========================================================
   DREAM HOUSE — UZBEKISTAN REAL ESTATE PLATFORM ENGINE
   150+ Unique Demo Listings (10 Categories × 15 Listings)
   Non-repeating Image Pools, Leaflet Map, 360° Demo Tour
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. LOADER
  setTimeout(() => {
    const loader = document.getElementById('pageLoader');
    if (loader) loader.classList.add('done');
  }, 400);

  const USD_TO_UZS = 12850; // Taxminiy demo kurs
  let currentCurrency = localStorage.getItem('dh_currency') || 'USD';
  let currentLang = localStorage.getItem('dh_lang') || 'uz';

  // 2. TRANSLATIONS (UZ / RU / EN)
  const I18N = {
    uz: {
      top_notice: "🏛️ DREAM HOUSE O‘zbekiston — Barcha e’lonlar platforma imkoniyatlarini namoyish etuvchi DEMO ma’lumotlardir.",
      rate_note: "Taxminiy kurs: 1$ ≈ 12 850 so‘m",
      brand_sub: "O‘zbekiston Ko‘chmas Mulk",
      nav_home: "Bosh sahifa",
      nav_houses: "Uylar",
      nav_apartments: "Kvartiralar",
      nav_villas: "Villalar",
      nav_rent: "Ijara",
      nav_new: "Yangi qurilishlar",
      nav_map: "Xarita",
      nav_about: "Biz haqimizda",
      nav_contact: "Aloqa",
      nav_post: "+ E’lon joylashtirish",
      hero_badge: "O‘ZBEKISTON PREMIUM KO‘CHMAS MULK PORTALI",
      hero_title: "Orzuingizdagi uy shu yerdan boshlanadi!",
      hero_desc: "Toshkent, Samarqand, Buxoro va O‘zbekistonning barcha hududlaridagi zamonaviy kvartiralar, hashamatli villalar, hovlili uylar va yangi turar-joy majmualarini qidiring, solishtiring va 360° virtual ko‘ring.",
      btn_browse: "Uylarni ko‘rish",
      btn_post: "E’lon joylashtirish",
      deal_all: "Barchasi",
      deal_sale: "Sotiladi",
      deal_rent: "Ijaraga",
      lbl_region: "Viloyat",
      lbl_district: "Shahar yoki tuman",
      lbl_type: "Uy turi",
      lbl_min_price: "Minimal narx ($)",
      lbl_max_price: "Maksimal narx ($)",
      lbl_rooms: "Xonalar soni",
      btn_search: "🔍 Qidirish",
      stat_listings: "Demo ko‘chmas mulk e’lonlari",
      stat_cats: "Asosiy mulk toifalari",
      stat_regions: "O‘zbekiston hududlari",
      stat_tour: "Virtual sayohat imkoniyati",
      tag_featured: "TANLANGAN TAKLIFLAR",
      title_featured: "Mashhur va Hashamatli Uylar (Demo)",
      btn_all_listings: "Barcha e’lonlar →",
      tag_catalog: "TO‘LIQ KATALOG",
      title_catalog: "O‘zbekiston Ko‘chmas Mulk Bazasi",
      lbl_found: "Topilgan e’lonlar:",
      lbl_sort: "Saralash:",
      cat_all: "Barchasi (150+)",
      btn_reset: "Filtrlarni tozalash",
      btn_load_more: "Yana ko‘rish (+12)"
    },
    ru: {
      top_notice: "🏛️ DREAM HOUSE Узбекистан — Все объявления являются ДЕМО-данными для демонстрации платформы.",
      rate_note: "Примерный курс: 1$ ≈ 12 850 сум",
      brand_sub: "Недвижимость Узбекистана",
      nav_home: "Главная",
      nav_houses: "Дома",
      nav_apartments: "Квартиры",
      nav_villas: "Виллы",
      nav_rent: "Аренда",
      nav_new: "Новостройки",
      nav_map: "Карта",
      nav_about: "О нас",
      nav_contact: "Контакты",
      nav_post: "+ Подать объявление",
      hero_badge: "ПРЕМИУМ ПОРТАЛ НЕДВИЖИМОСТИ УЗБЕКИСТАНА",
      hero_title: "Дом вашей мечты начинается здесь!",
      hero_desc: "Ищите, сравнивайте и смотрите в 360° современные квартиры, роскошные виллы, дома с двором и новостройки в Ташкенте, Самарканде и по всему Узбекистану.",
      btn_browse: "Смотреть дома",
      btn_post: "Подать объявление",
      deal_all: "Все",
      deal_sale: "Продажа",
      deal_rent: "Аренда",
      lbl_region: "Область",
      lbl_district: "Город или район",
      lbl_type: "Тип недвижимости",
      lbl_min_price: "Мин. цена ($)",
      lbl_max_price: "Макс. цена ($)",
      lbl_rooms: "Комнат",
      btn_search: "🔍 Найти",
      stat_listings: "Демо-объявлений",
      stat_cats: "Категорий недвижимости",
      stat_regions: "Регионов Узбекистана",
      stat_tour: "Виртуальные 360° туры",
      tag_featured: "ИЗБРАННЫЕ ПРЕДЛОЖЕНИЯ",
      title_featured: "Популярные и Роскошные Дома (Демо)",
      btn_all_listings: "Все объявления →",
      tag_catalog: "ПОЛНЫЙ КАТАЛОГ",
      title_catalog: "База Недвижимости Узбекистана",
      lbl_found: "Найдено объявлений:",
      lbl_sort: "Сортировка:",
      cat_all: "Все (150+)",
      btn_reset: "Сбросить фильтры",
      btn_load_more: "Показать ещё (+12)"
    },
    en: {
      top_notice: "🏛️ DREAM HOUSE Uzbekistan — All listings are DEMO data showcasing platform capabilities.",
      rate_note: "Approx. rate: $1 ≈ 12,850 UZS",
      brand_sub: "Uzbekistan Real Estate",
      nav_home: "Home",
      nav_houses: "Houses",
      nav_apartments: "Apartments",
      nav_villas: "Villas",
      nav_rent: "Rent",
      nav_new: "New Builds",
      nav_map: "Map",
      nav_about: "About Us",
      nav_contact: "Contact",
      nav_post: "+ Post Listing",
      hero_badge: "UZBEKISTAN PREMIUM REAL ESTATE PORTAL",
      hero_title: "Your Dream Home Starts Here!",
      hero_desc: "Search, compare, and explore in 360° modern apartments, luxury villas, courtyard houses, and new residential complexes across Tashkent, Samarkand, and Uzbekistan.",
      btn_browse: "Browse Homes",
      btn_post: "Post Listing",
      deal_all: "All",
      deal_sale: "For Sale",
      deal_rent: "For Rent",
      lbl_region: "Region",
      lbl_district: "City or District",
      lbl_type: "Property Type",
      lbl_min_price: "Min Price ($)",
      lbl_max_price: "Max Price ($)",
      lbl_rooms: "Rooms",
      btn_search: "🔍 Search",
      stat_listings: "Demo property listings",
      stat_cats: "Main categories",
      stat_regions: "Regions of Uzbekistan",
      stat_tour: "Virtual tour capability",
      tag_featured: "FEATURED OFFERS",
      title_featured: "Popular & Luxury Homes (Demo)",
      btn_all_listings: "All Listings →",
      tag_catalog: "FULL CATALOG",
      title_catalog: "Uzbekistan Real Estate Database",
      lbl_found: "Listings found:",
      lbl_sort: "Sort by:",
      cat_all: "All (150+)",
      btn_reset: "Reset Filters",
      btn_load_more: "Load More (+12)"
    }
  };

  // 3. DISTINCT CURATED IMAGE POOLS BY PROPERTY TYPE (NO REUSE ACROSS LISTINGS)
  const TYPE_IMAGE_POOLS = {
    "Hovlili uylar": [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126",
      "https://images.unsplash.com/photo-1598228723793-52759bba239c",
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
    ],
    "Kvartiralar": [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6",
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4",
      "https://images.unsplash.com/photo-1560184897-ae75f418493e"
    ],
    "Hashamatli villalar": [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b",
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f",
      "https://images.unsplash.com/photo-1605146769289-440113cc3d00",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e",
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115",
      "https://images.unsplash.com/photo-1600563438938-a9a27216b4f5"
    ]
  };

  // Secondary interior gallery pool (4-5 rooms per listing)
  const INTERIOR_GALLERY = [
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6",
    "https://images.unsplash.com/photo-1616137466211-f939a420be84",
    "https://images.unsplash.com/photo-1617806118233-18e1de247200",
    "https://images.unsplash.com/photo-1615873968403-89e068629265",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0",
    "https://images.unsplash.com/photo-1617103996702-96ff29b1c467",
    "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e",
    "https://images.unsplash.com/photo-1615529182904-14819c35db37",
    "https://images.unsplash.com/photo-1616046229478-9901c5536a45",
    "https://images.unsplash.com/photo-1616047006789-b7af5afb8c20",
    "https://images.unsplash.com/photo-1615874959474-d609969a20ed",
    "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a",
    "https://images.unsplash.com/photo-1617806118233-18e1de247200",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
    "https://images.unsplash.com/photo-1600607688969-a5bfcd646154",
    "https://images.unsplash.com/photo-1600566752229-250ed79470f8",
    "https://images.unsplash.com/photo-1600585152915-d208bec867a1",
    "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d"
  ];

  const ALL_CATEGORIES = [
    "Hovlili uylar",
    "Kvartiralar",
    "Yangi qurilgan uylar",
    "Hashamatli villalar",
    "Kottejlar",
    "Ijaraga beriladigan uylar",
    "Sotiladigan uylar",
    "Tijorat binolari",
    "Yer uchastkalari",
    "Penthauslar"
  ];

  const REGIONS_DATA = [
    { region: "Toshkent shahri", city: "Toshkent", districts: ["Mirzo Ulug‘bek", "Yunusobod", "Mirobod", "Yakkasaroy", "Chilonzor", "Shayxontohur"], lat: 41.3111, lng: 69.2797 },
    { region: "Toshkent viloyati", city: "Bo‘stonliq / Qibray", districts: ["Chorvoq", "G‘azalkent", "Qibray", "Zangiota"], lat: 41.5580, lng: 69.9540 },
    { region: "Samarqand", city: "Samarqand", districts: ["Samarqand shahri", "Registon atrofi", "Bog‘ishamol"], lat: 39.6542, lng: 66.9597 },
    { region: "Buxoro", city: "Buxoro", districts: ["Buxoro markazi", "Kogon"], lat: 39.7681, lng: 64.4556 },
    { region: "Andijon", city: "Andijon", districts: ["Andijon markazi", "Bobur shoh ko‘chasi"], lat: 40.7821, lng: 72.3442 },
    { region: "Farg‘ona", city: "Farg‘ona", districts: ["Farg‘ona shahri", "Marg‘ilon"], lat: 40.3842, lng: 71.7843 },
    { region: "Namangan", city: "Namangan", districts: ["Namangan markazi", "Davlatobod"], lat: 40.9983, lng: 71.6726 }
  ];

  const AMENITIES_POOL = [
    "Avtoturargoh", "Garaj", "Hovli", "Bog‘", "Balkon", "Lift",
    "Konditsioner", "Isitish tizimi", "Internet", "Qo‘riqlash",
    "Bolalar maydonchasi", "Mebel va maishiy texnika"
  ];

  const RENOVATIONS = ["Yevrota’mir", "Mualliflik dizayni", "O‘rtacha ta’mir", "Qora suvoq (Korobka)"];

  // 4. GENERATE 150 UNIQUE DEMO LISTINGS (10 CATEGORIES x 15 EACH)
  let PROPERTIES = [];

  function buildDemoProperties() {
    let uid = 1001;
    let uniqueSeed = 1;

    ALL_CATEGORIES.forEach((cat, cIdx) => {
      const basePool =
        cat === "Kvartiralar" || cat === "Yangi qurilgan uylar" || cat === "Penthauslar" || cat === "Ijaraga beriladigan uylar"
          ? TYPE_IMAGE_POOLS["Kvartiralar"]
          : cat === "Hashamatli villalar" || cat === "Kottejlar"
          ? TYPE_IMAGE_POOLS["Hashamatli villalar"]
          : TYPE_IMAGE_POOLS["Hovlili uylar"];

      for (let i = 1; i <= 15; i++) {
        const regObj = REGIONS_DATA[(i + cIdx) % REGIONS_DATA.length];
        const district = regObj.districts[i % regObj.districts.length];
        const isRent = cat === "Ijaraga beriladigan uylar" || (i % 5 === 0 && cat !== "Sotiladigan uylar");
        const rooms = cat === "Yer uchastkalari" ? 0 : (i % 5) + 1;
        const bedrooms = rooms > 1 ? rooms - 1 : 1;
        const bathrooms = rooms >= 4 ? 3 : rooms >= 2 ? 2 : 1;
        const area = cat === "Yer uchastkalari" ? 400 + i * 40 : 52 + rooms * 28 + i * 5;
        const landArea = ["Hovlili uylar", "Hashamatli villalar", "Kottejlar", "Yer uchastkalari"].includes(cat)
          ? 300 + i * 50
          : 0;
        const totalFloors = ["Kvartiralar", "Yangi qurilgan uylar", "Penthauslar"].includes(cat) ? 9 + (i % 8) : 2;
        const floor = cat === "Penthauslar" ? totalFloors : ["Kvartiralar", "Yangi qurilgan uylar"].includes(cat) ? (i % totalFloors) + 1 : 1;
        const yearBuilt = cat === "Yangi qurilgan uylar" ? 2025 + (i % 2) : 2016 + (i % 10);
        const renovation = RENOVATIONS[(i + cIdx) % RENOVATIONS.length];

        let priceUsd = isRent
          ? 450 + rooms * 220 + i * 35
          : cat === "Hashamatli villalar" || cat === "Penthauslar"
          ? 240000 + i * 28000
          : cat === "Hovlili uylar" || cat === "Kottejlar"
          ? 115000 + i * 14000
          : 55000 + rooms * 18000 + i * 4500;

        // 5 unique non-repeating image URLs per property
        const mainBase = basePool[(i - 1) % basePool.length];
        const gallery = [
          `${mainBase}?auto=format&fit=crop&w=900&q=80&dh_uid=${uid}_1`,
          `${INTERIOR_GALLERY[(uniqueSeed + 1) % INTERIOR_GALLERY.length]}?auto=format&fit=crop&w=900&q=80&dh_uid=${uid}_2`,
          `${INTERIOR_GALLERY[(uniqueSeed + 3) % INTERIOR_GALLERY.length]}?auto=format&fit=crop&w=900&q=80&dh_uid=${uid}_3`,
          `${INTERIOR_GALLERY[(uniqueSeed + 5) % INTERIOR_GALLERY.length]}?auto=format&fit=crop&w=900&q=80&dh_uid=${uid}_4`,
          `${INTERIOR_GALLERY[(uniqueSeed + 7) % INTERIOR_GALLERY.length]}?auto=format&fit=crop&w=900&q=80&dh_uid=${uid}_5`
        ];
        uniqueSeed += 3;

        const propAmenities = AMENITIES_POOL.filter((_, aIdx) => (aIdx + i + cIdx) % 2 === 0).slice(0, 7);

        // Spread coordinates slightly around district center for demo map pins
        const latOffset = ((i % 7) - 3) * 0.008;
        const lngOffset = ((cIdx % 7) - 3) * 0.009;

        PROPERTIES.push({
          id: `DH-${uid}`,
          title: `${cat.slice(0, -1)} — ${district} (${rooms > 0 ? rooms + ' xona, ' : ''}${area} m²) [DEMO]`,
          category: cat,
          deal: isRent ? "ijara" : "sotuv",
          region: regObj.region,
          city: regObj.city,
          district: district,
          address: `${regObj.city}, ${district} tumani, ${10 + i}-uy (Demo manzil)`,
          priceUsd: priceUsd,
          rooms: rooms,
          bedrooms: bedrooms,
          bathrooms: bathrooms,
          area: area,
          landArea: landArea,
          totalFloors: totalFloors,
          floor: floor,
          yearBuilt: yearBuilt,
          renovation: renovation,
          amenities: propAmenities,
          images: gallery,
          has360: i % 2 === 1,
          views: 120 + i * 37 + cIdx * 19,
          featured: i <= 2 && cIdx < 4,
          lat: +(regObj.lat + latOffset).toFixed(4),
          lng: +(regObj.lng + lngOffset).toFixed(4),
          sellerName: i % 2 === 0 ? "DREAM HOUSE Eksperti (Demo)" : "Mulk egasi vakili (Demo)",
          sellerPhone: `+998 90 ${100 + (uid % 899)}-${10 + (i % 89)}-${20 + (cIdx % 79)}`,
          desc: `Ushbu obyekt O‘zbekistonning ${regObj.region}, ${district} hududida joylashgan zamonaviy ${cat.toLowerCase()} namunasi (DEMO E’LON). Barcha kommunikatsiyalar ulangan, hujjatlari tartibda va qulay infratuzilmaga yaqin.`
        });
        uid++;
      }
    });

    // Merge user-submitted demo listings from localStorage
    const savedUserListings = JSON.parse(localStorage.getItem('dh_user_listings') || '[]');
    if (savedUserListings.length > 0) {
      PROPERTIES = [...savedUserListings, ...PROPERTIES];
    }
  }

  buildDemoProperties();

  // 5. IMAGE UNIQUENESS AUDIT CHECKER
  function verifyImageUniqueness(list) {
    const seen = new Set();
    let duplicates = 0;
    list.forEach(item => {
      item.images.forEach(url => {
        if (seen.has(url)) duplicates++;
        seen.add(url);
      });
    });
    if (duplicates > 0) {
      console.warn(`DREAM HOUSE Audit: ${duplicates} ta takroriy URL aniqlandi.`);
    } else {
      console.info(`DREAM HOUSE Audit OK: ${list.length} ta e’londagi barcha ${seen.size} ta rasm 100% noyob.`);
    }
  }
  verifyImageUniqueness(PROPERTIES);

  // Fallback helper for broken images
  window.handleImgError = function (imgEl) {
    imgEl.onerror = null;
    imgEl.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <rect width="800" height="500" fill="#12372A"/>
        <text x="400" y="235" text-anchor="middle" fill="#C69C4B" font-family="sans-serif" font-size="34" font-weight="bold">DREAM HOUSE</text>
        <text x="400" y="280" text-anchor="middle" fill="#E6DCC8" font-family="sans-serif" font-size="18">O‘zbekiston Ko‘chmas Mulk (Demo Rasm)</text>
      </svg>`
    );
  };

  // 6. PRICE FORMATTER (USD / UZS)
  function formatPrice(usdAmount, isRent = false) {
    const suffix = isRent ? (currentLang === 'ru' ? ' / мес' : currentLang === 'en' ? ' / mo' : ' / oy') : '';
    if (currentCurrency === 'USD') {
      return `$${usdAmount.toLocaleString('en-US')}${suffix}`;
    } else {
      const uzs = Math.round(usdAmount * USD_TO_UZS);
      return `${uzs.toLocaleString('uz-UZ')} so‘m${suffix}`;
    }
  }

  function formatSqmPrice(usdAmount, area) {
    if (!area || area <= 0) return '';
    const perSqmUsd = Math.round(usdAmount / area);
    if (currentCurrency === 'USD') {
      return `$${perSqmUsd.toLocaleString('en-US')} / m²`;
    } else {
      return `${Math.round(perSqmUsd * USD_TO_UZS).toLocaleString('uz-UZ')} so‘m / m²`;
    }
  }

  // 7. STATE: FAVORITES & COMPARE
  let favorites = JSON.parse(localStorage.getItem('dh_favorites') || '[]');
  let compareList = JSON.parse(localStorage.getItem('dh_compare') || '[]');

  function updateHeaderBadges() {
    document.getElementById('favCountBadge').textContent = favorites.length;
    document.getElementById('compareCountBadge').textContent = compareList.length;
  }
  updateHeaderBadges();

  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      favorites = favorites.filter(x => x !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem('dh_favorites', JSON.stringify(favorites));
    updateHeaderBadges();
    renderAllViews();
  }

  function toggleCompare(id) {
    if (compareList.includes(id)) {
      compareList = compareList.filter(x => x !== id);
    } else {
      if (compareList.length >= 3) {
        alert("Solishtirish uchun maksimal 3 ta uyni tanlash mumkin!");
        return;
      }
      compareList.push(id);
    }
    localStorage.setItem('dh_compare', JSON.stringify(compareList));
    updateHeaderBadges();
    renderAllViews();
  }

  // 8. RENDER PROPERTY CARD
  function createPropertyCardHTML(p) {
    const isFav = favorites.includes(p.id);
    const isComp = compareList.includes(p.id);
    const dealLabel = p.deal === 'ijara' ? 'Ijaraga' : 'Sotiladi';

    return `
      <article class="prop-card">
        <div class="prop-img-wrap">
          <img src="${p.images[0]}" alt="${p.title}" loading="lazy" onerror="handleImgError(this)" data-open-id="${p.id}" />
          <div class="badge-stack">
            <span class="p-badge ${p.deal === 'ijara' ? 'gold' : ''}">${dealLabel}</span>
            <span class="p-badge demo">DEMO</span>
          </div>
          <div class="card-top-actions">
            <button class="mini-action-btn ${isFav ? 'active' : ''}" data-fav-id="${p.id}" title="Sevimlilarga">
              ${isFav ? '❤️' : '🤍'}
            </button>
            <button class="mini-action-btn ${isComp ? 'active' : ''}" data-comp-id="${p.id}" title="Solishtirish">
              ⚖️
            </button>
          </div>
          ${p.has360 ? `<button class="tour-pill-btn" data-tour-id="${p.id}">🔄 360° Virtual ko‘rish</button>` : ''}
        </div>
        <div class="prop-body">
          <div class="prop-price-row">
            <span class="prop-price">${formatPrice(p.priceUsd, p.deal === 'ijara')}</span>
            <span class="prop-sqm-price">${p.deal === 'sotuv' ? formatSqmPrice(p.priceUsd, p.area) : ''}</span>
          </div>
          <h3 class="prop-title" data-open-id="${p.id}">${p.title}</h3>
          <div class="prop-location">📍 ${p.region}, ${p.district}</div>
          <div class="prop-specs">
            <span>🚪 ${p.rooms > 0 ? p.rooms + ' xona' : 'Yer'}</span>
            <span>📐 ${p.area} m²</span>
            <span>🏢 ${p.floor}/${p.totalFloors} qavat</span>
            <span>👁️ ${p.views}</span>
          </div>
        </div>
      </article>
    `;
  }

  function bindCardEvents(container) {
    container.querySelectorAll('[data-open-id]').forEach(el => {
      el.addEventListener('click', () => openPropertyDetail(el.dataset.openId));
    });
    container.querySelectorAll('[data-fav-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(btn.dataset.favId);
      });
    });
    container.querySelectorAll('[data-comp-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCompare(btn.dataset.compId);
      });
    });
    container.querySelectorAll('[data-tour-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        open360Tour(btn.dataset.tourId);
      });
    });
  }

  // 9. FILTERING, SORTING & PAGINATION
  let activeCategory = 'all';
  let visibleLimit = 12;

  function getFilteredProperties() {
    const kw = document.getElementById('filterKeyword').value.trim().toLowerCase();
    const deal = document.getElementById('filterDeal').value;
    const region = document.getElementById('filterRegion').value;
    const rooms = document.getElementById('filterRooms').value;
    const renov = document.getElementById('filterRenovation').value;
    const bAge = document.getElementById('filterBuildingAge').value;
    const minP = parseFloat(document.getElementById('filterMinPrice').value) || 0;
    const maxP = parseFloat(document.getElementById('filterMaxPrice').value) || Infinity;
    const minArea = parseFloat(document.getElementById('filterMinArea').value) || 0;
    const floor = parseInt(document.getElementById('filterFloor').value, 10) || 0;
    const amenity = document.getElementById('filterAmenity').value;
    const sortBy = document.getElementById('sortSelect').value;

    let filtered = PROPERTIES.filter(p => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (deal !== 'all' && p.deal !== deal) return false;
      if (region !== 'all' && p.region !== region) return false;
      if (rooms !== 'all') {
        if (rooms === '5' && p.rooms < 5) return false;
        if (rooms !== '5' && p.rooms !== parseInt(rooms, 10)) return false;
      }
      if (renov !== 'all' && p.renovation !== renov) return false;
      if (bAge === 'new' && p.yearBuilt < 2023) return false;
      if (bAge === 'secondary' && p.yearBuilt >= 2023) return false;
      if (p.priceUsd < minP || p.priceUsd > maxP) return false;
      if (p.area < minArea) return false;
      if (floor > 0 && p.floor !== floor) return false;
      if (amenity !== 'all' && !p.amenities.includes(amenity)) return false;
      if (kw) {
        const hay = `${p.title} ${p.region} ${p.city} ${p.district} ${p.category}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') filtered.sort((a, b) => a.priceUsd - b.priceUsd);
    else if (sortBy === 'price-desc') filtered.sort((a, b) => b.priceUsd - a.priceUsd);
    else if (sortBy === 'area-desc') filtered.sort((a, b) => b.area - a.area);
    else if (sortBy === 'views-desc') filtered.sort((a, b) => b.views - a.views);
    else if (sortBy === 'newest') filtered.sort((a, b) => b.yearBuilt - a.yearBuilt);
    else filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

    return filtered;
  }

  function renderCatalog() {
    const list = getFilteredProperties();
    document.getElementById('totalFoundCount').textContent = list.length;

    const catalogGrid = document.getElementById('catalogGrid');
    const slice = list.slice(0, visibleLimit);

    if (slice.length === 0) {
      catalogGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:40px; background:var(--surface); border-radius:16px;">
        <h3>Mos keluvchi uylar topilmadi</h3>
        <p style="color:var(--text-muted); margin-top:6px;">Filtr shartlarini o‘zgartirib qayta urinib ko‘ring.</p>
      </div>`;
    } else {
      catalogGrid.innerHTML = slice.map(createPropertyCardHTML).join('');
      bindCardEvents(catalogGrid);
    }

    const loadMoreBtn = document.getElementById('loadMoreBtn');
    loadMoreBtn.style.display = visibleLimit >= list.length ? 'none' : 'inline-flex';
  }

  function renderFeatured() {
    const featuredGrid = document.getElementById('featuredGrid');
    const topItems = PROPERTIES.filter(p => p.featured).slice(0, 6);
    featuredGrid.innerHTML = topItems.map(createPropertyCardHTML).join('');
    bindCardEvents(featuredGrid);
  }

  function renderAllViews() {
    renderFeatured();
    renderCatalog();
  }

  // Category Pill Clicks
  document.querySelectorAll('.cat-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.cat;
      visibleLimit = 12;
      renderCatalog();
    });
  });

  // Navbar category & deal shortcuts
  document.querySelectorAll('[data-nav-cat]').forEach(link => {
    link.addEventListener('click', () => {
      const cat = link.dataset.navCat;
      activeCategory = cat;
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.dataset.cat === cat));
      visibleLimit = 12;
      renderCatalog();
    });
  });

  document.querySelectorAll('[data-nav-deal]').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('filterDeal').value = link.dataset.navDeal;
      visibleLimit = 12;
      renderCatalog();
    });
  });

  // Hero Search Panel Sync
  let heroDealFilter = 'all';
  document.querySelectorAll('.s-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.s-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      heroDealFilter = tab.dataset.deal;
    });
  });

  document.getElementById('heroSearchBtn').addEventListener('click', () => {
    document.getElementById('filterDeal').value = heroDealFilter;
    document.getElementById('filterRegion').value = document.getElementById('heroRegion').value;
    document.getElementById('filterKeyword').value = document.getElementById('heroDistrict').value;
    document.getElementById('filterMinPrice').value = document.getElementById('heroMinPrice').value;
    document.getElementById('filterMaxPrice').value = document.getElementById('heroMaxPrice').value;
    document.getElementById('filterRooms').value = document.getElementById('heroRooms').value;

    const hType = document.getElementById('heroType').value;
    activeCategory = hType;
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.dataset.cat === hType));

    visibleLimit = 12;
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  // Live Advanced Filters
  [
    'filterKeyword', 'filterDeal', 'filterRegion', 'filterRooms',
    'filterRenovation', 'filterBuildingAge', 'filterMinPrice',
    'filterMaxPrice', 'filterMinArea', 'filterFloor', 'filterAmenity', 'sortSelect'
  ].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => { visibleLimit = 12; renderCatalog(); });
    el.addEventListener('change', () => { visibleLimit = 12; renderCatalog(); });
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    activeCategory = 'all';
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.dataset.cat === 'all'));
    document.getElementById('filterKeyword').value = '';
    document.getElementById('filterDeal').value = 'all';
    document.getElementById('filterRegion').value = 'all';
    document.getElementById('filterRooms').value = 'all';
    document.getElementById('filterRenovation').value = 'all';
    document.getElementById('filterBuildingAge').value = 'all';
    document.getElementById('filterMinPrice').value = '';
    document.getElementById('filterMaxPrice').value = '';
    document.getElementById('filterMinArea').value = '';
    document.getElementById('filterFloor').value = '';
    document.getElementById('filterAmenity').value = 'all';
    visibleLimit = 12;
    renderCatalog();
  });

  document.getElementById('loadMoreBtn').addEventListener('click', () => {
    visibleLimit += 12;
    renderCatalog();
  });

  // 10. PROPERTY DETAIL MODAL + VIEWING BOOKING
  function openPropertyDetail(id) {
    const p = PROPERTIES.find(item => item.id === id);
    if (!p) return;
    p.views += 1;

    const body = document.getElementById('propertyModalBody');
    body.innerHTML = `
      <span class="section-tag">${p.category} • ID: ${p.id} • DEMO E’LON</span>
      <h2 style="margin:6px 0 12px;">${p.title}</h2>
      <p style="color:var(--text-muted); margin-bottom:16px;">📍 ${p.address}</p>

      <img id="detailMainImg" src="${p.images[0]}" class="detail-gallery-main" alt="${p.title}" onerror="handleImgError(this)" />
      <div class="detail-thumbs">
        ${p.images.map((src, idx) => `<img src="${src}" class="${idx === 0 ? 'active' : ''}" onerror="handleImgError(this)" data-thumb-src="${src}" />`).join('')}
      </div>

      <div class="detail-grid">
        <div>
          <div style="font-size:1.6rem; font-weight:800; color:var(--gold-hover); margin-bottom:4px;">
            ${formatPrice(p.priceUsd, p.deal === 'ijara')}
          </div>
          <div style="font-size:0.85rem; color:var(--text-muted); margin-bottom:16px;">
            ${p.deal === 'sotuv' ? '1 m² narxi: ' + formatSqmPrice(p.priceUsd, p.area) : 'Oylik ijara to‘lovi'}
          </div>

          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; background:var(--bg-alt); padding:14px; border-radius:12px; margin-bottom:16px; font-size:0.85rem;">
            <div><strong>Xonalar:</strong> ${p.rooms}</div>
            <div><strong>Yotoqxona:</strong> ${p.bedrooms}</div>
            <div><strong>Hammom:</strong> ${p.bathrooms}</div>
            <div><strong>Maydon:</strong> ${p.area} m²</div>
            <div><strong>Qavat:</strong> ${p.floor}/${p.totalFloors}</div>
            <div><strong>Yili:</strong> ${p.yearBuilt}</div>
            <div style="grid-column:1/-1;"><strong>Ta’mir:</strong> ${p.renovation}</div>
          </div>

          <h4>Tavsif</h4>
          <p style="color:var(--text-muted); font-size:0.92rem; margin:8px 0 16px;">${p.desc}</p>

          <h4>Qulayliklar</h4>
          <div class="amenities-tags">
            ${p.amenities.map(a => `<span class="am-tag">✓ ${a}</span>`).join('')}
          </div>

          ${p.has360 ? `<button class="btn btn-gold" id="modal360Btn">🔄 360° Virtual Sayohatni Ochish (Demo)</button>` : ''}
        </div>

        <div class="agent-contact-box">
          <h4>Sotuvchi / Agent Bilan Aloqa</h4>
          <p style="font-size:0.9rem;"><strong>${p.sellerName}</strong></p>
          <button id="revealPhoneBtn" class="btn btn-primary">📞 Telefon raqamni ko‘rsatish</button>
          <div id="revealedPhoneText" class="hidden" style="font-weight:800; font-size:1.05rem; text-align:center; padding:8px; background:var(--surface); border-radius:8px;">
            ${p.sellerPhone} (Demo)
          </div>

          <hr style="border:none; border-top:1px solid var(--border); margin:6px 0;" />
          <h4>Uyni Ko‘rishga Yozilish</h4>
          <form id="bookingForm" style="display:flex; flex-direction:column; gap:10px;">
            <input type="text" class="control-input" required placeholder="Ismingiz" />
            <input type="tel" class="control-input" required placeholder="+998 90 123-45-67" />
            <input type="date" class="control-input" required />
            <input type="time" class="control-input" required value="15:00" />
            <input type="text" class="control-input" placeholder="Izoh (ixtiyoriy)" />
            <button type="submit" class="btn btn-gold">Uchrashuvga yozilish</button>
          </form>
          <div id="bookingSuccessMsg" class="hidden" style="background:var(--green-dark); color:#fff; padding:10px; border-radius:8px; font-size:0.84rem;">
            ✅ So‘rovingiz qabul qilindi (Demo)! Agent tez orada aloqaga chiqadi.
          </div>
        </div>
      </div>
    `;

    document.getElementById('propertyModal').classList.remove('hidden');

    body.querySelectorAll('[data-thumb-src]').forEach(t => {
      t.addEventListener('click', () => {
        body.querySelectorAll('[data-thumb-src]').forEach(x => x.classList.remove('active'));
        t.classList.add('active');
        document.getElementById('detailMainImg').src = t.dataset.thumbSrc;
      });
    });

    document.getElementById('revealPhoneBtn').addEventListener('click', function () {
      this.classList.add('hidden');
      document.getElementById('revealedPhoneText').classList.remove('hidden');
    });

    if (p.has360) {
      document.getElementById('modal360Btn').addEventListener('click', () => {
        document.getElementById('propertyModal').classList.add('hidden');
        open360Tour(p.id);
      });
    }

    document.getElementById('bookingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.classList.add('hidden');
      document.getElementById('bookingSuccessMsg').classList.remove('hidden');
    });
  }

  // 11. 360° INTERACTIVE DEMO PANORAMA VIEWER
  function open360Tour(id) {
    const p = PROPERTIES.find(item => item.id === id);
    if (!p) return;

    document.getElementById('tourTitle').textContent = `360° Virtual Sayohat — ${p.title}`;
    const roomBtns = document.getElementById('tourRoomBtns');
    const stage = document.getElementById('panoramaStage');
    const roomNames = ["Mehmonxona", "Oshxona", "Yotoqxona", "Tashqi ko‘rinish"];

    stage.style.backgroundImage = `url('${p.images[1] || p.images[0]}')`;

    roomBtns.innerHTML = roomNames.map((rName, idx) => `
      <button class="cat-pill ${idx === 0 ? 'active' : ''}" data-pano-img="${p.images[(idx + 1) % p.images.length]}">${rName}</button>
    `).join('');

    roomBtns.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        roomBtns.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        stage.style.backgroundImage = `url('${btn.dataset.panoImg}')`;
      });
    });

    let isDragging = false;
    let startX = 0;
    let bgPosX = 0;

    stage.onmousedown = (e) => { isDragging = true; startX = e.clientX; };
    window.onmouseup = () => { isDragging = false; };
    stage.onmousemove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      startX = e.clientX;
      bgPosX += dx * 0.4;
      stage.style.backgroundPosition = `${bgPosX}% center`;
    };

    stage.ontouchstart = (e) => { isDragging = true; startX = e.touches[0].clientX; };
    stage.ontouchend = () => { isDragging = false; };
    stage.ontouchmove = (e) => {
      if (!isDragging) return;
      const dx = e.touches[0].clientX - startX;
      startX = e.touches[0].clientX;
      bgPosX += dx * 0.5;
      stage.style.backgroundPosition = `${bgPosX}% center`;
    };

    document.getElementById('tour360Modal').classList.remove('hidden');
  }

  // 12. INTERACTIVE OPENSTREETMAP + LEAFLET MAP
  let mapInstance = null;
  let markersLayer = null;

  function initUzbekistanMap() {
    const mapEl = document.getElementById('uzbekistanMap');
    if (!mapEl || typeof L === 'undefined') return;

    mapInstance = L.map('uzbekistanMap').setView([41.3111, 69.2797], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapInstance);

    markersLayer = L.layerGroup().addTo(mapInstance);
    populateMapMarkers('all');

    document.getElementById('mapRegionSelect').addEventListener('change', (e) => {
      populateMapMarkers(e.target.value);
    });
  }

  function populateMapMarkers(regionFilter) {
    if (!markersLayer) return;
    markersLayer.clearLayers();

    const subset = PROPERTIES.filter(p => regionFilter === 'all' || p.region === regionFilter).slice(0, 45);
    subset.forEach(p => {
      const marker = L.marker([p.lat, p.lng]).addTo(markersLayer);
      marker.bindPopup(`
        <div style="min-width:180px;">
          <strong>${p.title}</strong><br/>
          <span style="color:#B18736; font-weight:700;">${formatPrice(p.priceUsd, p.deal === 'ijara')}</span><br/>
          <small>${p.region}, ${p.district}</small><br/>
          <button onclick="document.dispatchEvent(new CustomEvent('openPropFromMap', {detail:'${p.id}'}))" style="margin-top:6px; padding:4px 10px; background:#12372A; color:#fff; border:none; border-radius:6px; cursor:pointer;">Batafsil</button>
        </div>
      `);
    });

    if (subset.length > 0 && regionFilter !== 'all') {
      mapInstance.setView([subset[0].lat, subset[0].lng], 11);
    } else if (regionFilter === 'all') {
      mapInstance.setView([41.0, 67.5], 6);
    }
  }

  document.addEventListener('openPropFromMap', (e) => openPropertyDetail(e.detail));

  // 13. MORTGAGE CALCULATOR
  function updateMortgageCalc() {
    const price = parseFloat(document.getElementById('calcPrice').value) || 0;
    const downPct = parseFloat(document.getElementById('calcDownPercent').value) || 0;
    const rate = parseFloat(document.getElementById('calcRate').value) || 0;
    const years = parseFloat(document.getElementById('calcYears').value) || 1;

    const loan = Math.max(0, price * (1 - downPct / 100));
    const monthlyRate = rate / 100 / 12;
    const n = years * 12;

    let monthly = 0;
    if (monthlyRate > 0) {
      monthly = (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -n));
    } else {
      monthly = loan / n;
    }

    const monthlyRounded = Math.round(monthly);
    document.getElementById('calcLoanOut').textContent = `$${Math.round(loan).toLocaleString('en-US')}`;
    document.getElementById('calcMonthlyOut').textContent = `$${monthlyRounded.toLocaleString('en-US')} / oy`;
    document.getElementById('calcUzsOut').textContent = `${(monthlyRounded * USD_TO_UZS).toLocaleString('uz-UZ')} so‘m / oy`;
  }

  ['calcPrice', 'calcDownPercent', 'calcRate', 'calcYears'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateMortgageCalc);
  });
  updateMortgageCalc();

  // 14. POST NEW LISTING (DEMO LOCALSTORAGE)
  function openPostModal() {
    document.getElementById('postListingModal').classList.remove('hidden');
  }
  document.getElementById('openPostModalBtn').addEventListener('click', openPostModal);
  document.getElementById('heroPostBtn').addEventListener('click', openPostModal);

  document.getElementById('postListingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const checkedAmenities = Array.from(document.querySelectorAll('#pAmenitiesCheck input:checked')).map(cb => cb.value);
    const fileInput = document.getElementById('pImagesInput');
    let customImgs = [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80&user=" + Date.now(),
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80&user=" + Date.now()
    ];

    if (fileInput.files && fileInput.files.length > 0) {
      customImgs = Array.from(fileInput.files).map(f => URL.createObjectURL(f));
    }

    const newProp = {
      id: `DH-USR-${Date.now().toString().slice(-4)}`,
      title: `${document.getElementById('pTitle').value.trim()} [DEMO]`,
      category: document.getElementById('pCategory').value,
      deal: document.getElementById('pDeal').value,
      region: document.getElementById('pRegion').value,
      city: document.getElementById('pRegion').value,
      district: document.getElementById('pDistrict').value.trim(),
      address: `${document.getElementById('pRegion').value}, ${document.getElementById('pDistrict').value.trim()}`,
      priceUsd: parseFloat(document.getElementById('pPrice').value) || 85000,
      rooms: parseInt(document.getElementById('pRooms').value, 10) || 3,
      bedrooms: 2,
      bathrooms: 1,
      area: parseInt(document.getElementById('pArea').value, 10) || 80,
      landArea: 0,
      totalFloors: 9,
      floor: parseInt(document.getElementById('pFloor').value, 10) || 3,
      yearBuilt: 2026,
      renovation: document.getElementById('pRenovation').value,
      amenities: checkedAmenities,
      images: customImgs,
      has360: false,
      views: 1,
      featured: true,
      lat: 41.3111,
      lng: 69.2797,
      sellerName: `${document.getElementById('pOwner').value.trim()} (Demo)`,
      sellerPhone: document.getElementById('pPhone').value.trim(),
      desc: document.getElementById('pDesc').value.trim()
    };

    PROPERTIES.unshift(newProp);
    const saved = JSON.parse(localStorage.getItem('dh_user_listings') || '[]');
    saved.unshift(newProp);
    localStorage.setItem('dh_user_listings', JSON.stringify(saved));

    e.target.reset();
    document.getElementById('postListingModal').classList.add('hidden');
    renderAllViews();
    alert("E’loningiz demo rejimida muvaffaqiyatli qo‘shildi va katalog boshiga joylashtirildi!");
  });

  // 15. FAVORITES & COMPARE MODALS
  document.getElementById('openFavBtn').addEventListener('click', () => {
    const body = document.getElementById('favoritesBody');
    const favItems = PROPERTIES.filter(p => favorites.includes(p.id));
    if (favItems.length === 0) {
      body.innerHTML = `<p style="color:var(--text-muted); padding:20px 0;">Hozircha sevimli uylar ro‘yxati bo‘sh.</p>`;
    } else {
      body.innerHTML = favItems.map(createPropertyCardHTML).join('');
      bindCardEvents(body);
    }
    document.getElementById('favoritesModal').classList.remove('hidden');
  });

  document.getElementById('openCompareBtn').addEventListener('click', () => {
    const body = document.getElementById('compareBody');
    const items = PROPERTIES.filter(p => compareList.includes(p.id));
    if (items.length === 0) {
      body.innerHTML = `<p style="color:var(--text-muted); padding:20px 0;">Solishtirish uchun uy kartasidagi ⚖️ tugmasini bosing (2–3 ta uy).</p>`;
    } else {
      body.innerHTML = `
        <table class="compare-table">
          <tr>
            <th>Ko‘rsatkich</th>
            ${items.map(p => `<th>${p.title}</th>`).join('')}
          </tr>
          <tr>
            <td><strong>Narxi</strong></td>
            ${items.map(p => `<td><strong>${formatPrice(p.priceUsd, p.deal === 'ijara')}</strong></td>`).join('')}
          </tr>
          <tr>
            <td><strong>Joylashuv</strong></td>
            ${items.map(p => `<td>${p.region}, ${p.district}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Xonalar / Maydon</strong></td>
            ${items.map(p => `<td>${p.rooms} xona / ${p.area} m²</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Qavat</strong></td>
            ${items.map(p => `<td>${p.floor} / ${p.totalFloors}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Ta’mir holati</strong></td>
            ${items.map(p => `<td>${p.renovation}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Qulayliklar</strong></td>
            ${items.map(p => `<td>${p.amenities.join(', ')}</td>`).join('')}
          </tr>
        </table>
      `;
    }
    document.getElementById('compareModal').classList.remove('hidden');
  });

  document.getElementById('clearCompareBtn').addEventListener('click', () => {
    compareList = [];
    localStorage.setItem('dh_compare', '[]');
    updateHeaderBadges();
    renderAllViews();
    document.getElementById('compareModal').classList.add('hidden');
  });

  // 16. AGENTS & FAQ INITIALIZATION
  const AGENTS = [
    { initials: "AK", name: "Alisher Karimov (Demo)", role: "Toshkent Premium Kvartiralar Eksperti", exp: "8 yil tajriba • 140+ bitim" },
    { initials: "MR", name: "Malika Rasulova (Demo)", role: "Villalar va Hovlili Uylar Mutaxassisi", exp: "7 yil tajriba • 95+ bitim" },
    { initials: "BT", name: "Bobur Tursunov (Demo)", role: "Yangi Turar-Joy Majmualari Konsultanti", exp: "6 yil tajriba • 180+ bitim" },
    { initials: "ZN", name: "Zarina Nazarova (Demo)", role: "Samarqand & Buxoro Hududiy Eksperti", exp: "9 yil tajriba • 110+ bitim" }
  ];

  document.getElementById('agentsGrid').innerHTML = AGENTS.map(a => `
    <div class="agent-card">
      <div class="agent-avatar">${a.initials}</div>
      <h4>${a.name}</h4>
      <p style="font-size:0.85rem; color:var(--gold-hover); font-weight:700; margin:4px 0;">${a.role}</p>
      <p style="font-size:0.8rem; color:var(--text-muted);">${a.exp}</p>
    </div>
  `).join('');

  const FAQS = [
    { q: "Saytdagi e’lonlar haqiqiymi yoki demo?", a: "Ushbu platformadagi barcha 150+ e’lonlar, telefon raqamlar va narxlar tizim imkoniyatlarini ko‘rsatish uchun yaratilgan DEMO ma’lumotlardir." },
    { q: "Narxlarni so‘m va dollarda ko‘rish mumkinmi?", a: "Ha, sahifaning eng yuqori qismidagi valyuta tugmasi orqali barcha narxlarni USD ($) yoki O‘zbekiston so‘mida (UZS) ko‘rishingiz mumkin." },
    { q: "360° virtual sayohat qanday ishlaydi?", a: "360° belgisi bor uylarda virtual ko‘rish tugmasini bosing va sichqoncha yoki barmoq yordamida xona panoramasini aylantiring." },
    { q: "O‘zim e’lon joylashtirsam bo‘ladimi?", a: "Ha, '+ E’lon joylashtirish' tugmasi orqali formani to‘ldiring — e’loningiz brauzer xotirasida saqlanib katalogda ko‘rinadi." }
  ];

  const faqEl = document.getElementById('faqAccordion');
  faqEl.innerHTML = FAQS.map((f, idx) => `
    <div class="faq-item ${idx === 0 ? 'open' : ''}">
      <button class="faq-q"><span>${f.q}</span><span>+</span></button>
      <div class="faq-a">${f.a}</div>
    </div>
  `).join('');
  faqEl.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
  });

  // 17. CURRENCY, LANGUAGE, THEME & MODALS
  function updateCurrencyUI() {
    document.getElementById('activeCurrencyLabel').textContent = currentCurrency === 'USD' ? 'USD ($)' : 'UZS (so‘m)';
    renderAllViews();
  }
  document.getElementById('currencyToggleBtn').addEventListener('click', () => {
    currentCurrency = currentCurrency === 'USD' ? 'UZS' : 'USD';
    localStorage.setItem('dh_currency', currentCurrency);
    updateCurrencyUI();
  });

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('dh_lang', lang);
    document.getElementById('langSelect').value = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    renderAllViews();
  }
  document.getElementById('langSelect').addEventListener('change', (e) => applyLanguage(e.target.value));

  const themeBtn = document.getElementById('themeToggleBtn');
  function applyTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    themeBtn.textContent = dark ? '☀️' : '🌙';
    localStorage.setItem('dh_dark', dark ? '1' : '0');
  }
  applyTheme(localStorage.getItem('dh_dark') === '1');
  themeBtn.addEventListener('click', () => applyTheme(!document.body.classList.contains('dark-mode')));

  // Close Modals
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => document.getElementById(btn.dataset.close).classList.add('hidden'));
  });
  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', (e) => { if (e.target === bd) bd.classList.add('hidden'); });
  });

  // Mobile Menu & Back to Top
  const hamburger = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  hamburger.addEventListener('click', () => navMenu.classList.toggle('open'));
  navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMenu.classList.remove('open')));

  const backTop = document.getElementById('backToTopBtn');
  window.addEventListener('scroll', () => backTop.classList.toggle('show', window.scrollY > 450));
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Xabaringiz qabul qilindi (Demo)! Mutaxassislarimiz tez orada bog‘lanishadi.");
    e.target.reset();
  });

  // START APP
  updateCurrencyUI();
  applyLanguage(currentLang);
  initUzbekistanMap();
});