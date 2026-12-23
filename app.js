(function () {
      const DEFAULT_SETTINGS = {
        wordElementStyles: {},
        wordSubstringsMap: {},
        brandName: 'იყიდება საინტერესო ნივთები',
        contactName: 'გოჩა',
        phoneDigits: '995551588579',
        fbUrl: 'https://www.facebook.com/profile.php?id=100063598716104&sk=photos_albums',
        fbBannerTitle: 'ჩვენი ოფიციალური გვერდები',
        fbBannerSubtitle: '',
        fbBannerBtn: 'Facebook გვერდი',
        waDefaultText: 'გამარჯობა, მინდა შევუკვეთო ეს პროდუქტი',
        tiktokHandle: 'https://www.tiktok.com/@iyidebaiyide?is_from_webapp=1&sender_device=pc',
        youtubeUrl: 'https://www.youtube.com/@iyidebasainteresonivtebi',
        igHandle: 'https://www.instagram.com/iyideba_saintereso_nivtebi/',
        weatherMode: 'off',
        weatherAutoSync: false,
        weatherIntensity: 65,
        pageBgColor: '#fafaf9',
        cardBgColor: '#ffffff',
        headerBgColor: '#ffffff',
        priceTextColor: '',
        titleTextColor: '#09090b',
        cardFrameStyle: 'default',
        liveBannerBgColor: '#1e3a8a',
        liveBannerHidden: false,
        liveBannerCustomized: false,
        liveBannerItems: [
          { id: 'delivery', type: 'text', badgeTitle: '🚚 მიწოდების ტექსტი', text: '🚚 მიწოდება მთელ საქართველოში', textColor: '#fde047', bgColor: '', offsetX: 0, offsetY: 0, align: 'left' },
          { id: 'warranty', type: 'text', badgeTitle: '🛡️ გარანტიის ტექსტი', text: '🛡️ 12 თვე გარანტია', textColor: '#ffffff', bgColor: '', offsetX: 0, offsetY: 0, align: 'left' },
          { id: 'installment', type: 'text', badgeTitle: '💳 განვადების ტექსტი', text: '💳 განვადება / ადგილზე გადახდა', textColor: '#6ee7b7', bgColor: '', offsetX: 0, offsetY: 0, align: 'left' },
          { id: 'date', type: 'date', badgeTitle: '📅 თარიღი და კვირის დღე', text: '📅', textColor: '#fde047', bgColor: '#172554', offsetX: 0, offsetY: 0, align: 'right' },
          { id: 'clock', type: 'clock', badgeTitle: '⏰ საათი (ცოცხალი დრო)', text: '⏰', textColor: '#ffffff', bgColor: '#172554', offsetX: 0, offsetY: 0, align: 'right' },
          { id: 'weather', type: 'weather', badgeTitle: '☀️ ამინდის პროგნოზი', text: '', textColor: '#fde047', bgColor: '#172554', offsetX: 0, offsetY: 0, align: 'right' },
          { id: 'cities', type: 'cities', badgeTitle: '🏙️ ქალაქების ღილაკები', text: 'თბილისი, ბათუმი, ქუთაისი', textColor: '#ffffff', bgColor: '#172554', offsetX: 0, offsetY: 0, align: 'right' }
        ],
        homeBlocksOrder: ['catalog-header', 'product-grid', 'service-standards', 'hero-ai-chat', 'price-calculator'],
        modalBlocksOrder: ['modal-pricing', 'modal-tech-specs', 'modal-gallery', 'modal-specs', 'modal-video', 'modal-card-payment', 'modal-chat', 'modal-order', 'modal-dilo-delivery'],
        serviceCardsOrder: ['serv-1', 'serv-2', 'serv-3'],
        blockOffsets: {},
        navCatalog: 'კატალოგი',
        navKaraoke: 'კარაოკე სისტემები',
        navSolar: 'სოლარ გენერატორები',
        navService: 'მიწოდება და გარანტია',
        catAll: 'ყველა პროდუქტი',
        catKaraoke: 'კარაოკე დინამიკები',
        catSolar: 'სოლარ გენერატორები',
        catBundle: 'კომბო ნაკრები',
        customCategories: [
          { id: 'karaoke', label: 'კარაოკე დინამიკები' },
          { id: 'solar', label: 'სოლარ გენერატორები' },
          { id: 'bundle', label: 'კომბო ნაკრები' },
          { id: 'microphone', label: 'მიკროფონი' }
        ],
        microphoneDefaultAdded: true,
        deletedCategoryIds: [],
        catalogTitle: 'კარაოკე დინამიკები და სოლარ გენერატორები',
        searchPlaceholder: 'ძებნა: კარაოკე, სოლარ გენერატორი, ვატი...',
        chatTitle: 'მისწერე გამყიდველს პირდაპირ საიტზე',
        chatSubtitle: 'მოგვწერეთ კითხვა, გამოგვიგზავნეთ ფოტო ან ვიდეო — გოჩა გიპასუხებთ პირდაპირ აქ',
        chatEmptyCustomer: '👋 მოგესალმებით! მოგვწერეთ ნებისმიერი კითხვა, აირჩიეთ სმაილი 😊 ან გამოგვიგზავნეთ სურათი/ვიდეო პირდაპირ აქ.',
        serv1Tag: 'სწრაფი ლოჯისტიკა',
        serv1Title: 'სწრაფი მიწოდება თბილისსა და რეგიონებში',
        serv1Desc: 'თბილისში შეკვეთას მოგიტანთ იმავე დღეს (2-4 საათში). საქართველოს ნებისმიერ ქალაქსა და სოფელში 24-48 საათში.',
        serv2Tag: 'მოქნილი გადახდა',
        serv2Title: 'განვადება და ადგილზე გადახდა',
        serv2Desc: 'საქართველოს ბანკის, TBC-ის და კრედო ბანკის ონლაინ განვადება 3-დან 24 თვემდე, ან კურიერთან ბარათით/ნაღდი ანგარიშსწორებით.',
        serv3Tag: 'სერვის ცენტრი',
        serv3Title: '12-თვიანი ოფიციალური გარანტია',
        serv3Desc: 'ყველა კარაოკე დინამიკი და LiFePO4 სოლარ სადგური გადის სრულ ტესტირებას გაგზავნამდე და მოყვება ოფიციალური საგარანტიო ტალონი.',
        footerTagline: 'პროფესიონალური კარაოკე დინამიკები და სოლარ გენერატორები ოფიციალური გარანტიით.',
        heroDiscount: 'სეზონური აქცია -30%-მდე',
        heroWarranty: 'ოფიციალური გარანტია 12 თვე',
        heroTitle: 'პროფესიონალური კარაოკე აკუსტიკა და პორტატული სოლარ გენერატორები',
        heroSubtitle:
          'მძლავრი ავტონომიური ჟღერადობა ღონისძიებებისთვის, აგარაკისა და კომერციული სივრცეებისთვის — LiFePO4 მზის სადგურებთან ერთად უწყვეტი 220V ენერგიისთვის ნებისმიერ გარემოში.'
      };

      // Studio-grade bespoke SVG data URI builders (supports 5 distinct angles/views when custom photos aren't uploaded yet)
      function createKaraokeSvg(modelTag, wooferTitle, accentHex, isTower, angleIdx = 0) {
        const viewLabels = ['FRONT STUDIO', 'DSP MIXER TOP', '2x UHF MICS', 'REAR I/O PANEL', 'FULL KIT'];
        const angleLabel = viewLabels[angleIdx % 5];
        const shiftX = (angleIdx % 3) * 8 - 8;
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" width="640" height="480">
            <defs>
              <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#f5f5f4"/>
                <stop offset="100%" stop-color="#e7e5e4"/>
              </linearGradient>
              <linearGradient id="cab" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#27272a"/>
                <stop offset="100%" stop-color="#09090b"/>
              </linearGradient>
              <radialGradient id="cone" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#3f3f46"/>
                <stop offset="70%" stop-color="#18181b"/>
                <stop offset="100%" stop-color="#09090b"/>
              </radialGradient>
            </defs>
            <rect width="640" height="480" rx="24" fill="url(#bg)"/>
            <ellipse cx="320" cy="434" rx="185" ry="18" fill="#000000" opacity="0.14"/>
            <g transform="translate(${shiftX}, 0)">
              <rect x="${isTower ? 195 : 175}" y="${isTower ? 36 : 52}" width="${isTower ? 210 : 240}" height="${isTower ? 388 : 368}" rx="28" fill="url(#cab)" stroke="#3f3f46" stroke-width="3"/>
              <rect x="${isTower ? 209 : 191}" y="${isTower ? 52 : 68}" width="${isTower ? 182 : 208}" height="${isTower ? 356 : 336}" rx="20" fill="#121215" stroke="#27272a" stroke-width="2"/>
              <rect x="255" y="${isTower ? 44 : 60}" width="90" height="12" rx="6" fill="#3f3f46"/>
              <circle cx="242" cy="${isTower ? 74 : 90}" r="6" fill="${accentHex}"/>
              <circle cx="264" cy="${isTower ? 74 : 90}" r="6" fill="#52525b"/>
              <circle cx="286" cy="${isTower ? 74 : 90}" r="6" fill="#52525b"/>
              <rect x="315" y="${isTower ? 67 : 83}" width="54" height="14" rx="4" fill="#18181b" stroke="${accentHex}" stroke-width="1.5"/>
              <circle cx="${isTower ? 300 : 295}" cy="175" r="68" fill="url(#cone)" stroke="${accentHex}" stroke-width="5"/>
              <circle cx="${isTower ? 300 : 295}" cy="175" r="48" fill="none" stroke="#52525b" stroke-width="1.5" stroke-dasharray="6 4"/>
              <circle cx="${isTower ? 300 : 295}" cy="175" r="22" fill="#27272a" stroke="${accentHex}" stroke-width="2"/>
              <circle cx="${isTower ? 300 : 295}" cy="322" r="72" fill="url(#cone)" stroke="${accentHex}" stroke-width="5"/>
              <circle cx="${isTower ? 300 : 295}" cy="322" r="52" fill="none" stroke="#52525b" stroke-width="1.5" stroke-dasharray="6 4"/>
              <circle cx="${isTower ? 300 : 295}" cy="322" r="24" fill="#27272a" stroke="${accentHex}" stroke-width="2"/>
              <g transform="translate(442, 165) rotate(8)">
                <rect x="0" y="38" width="28" height="165" rx="10" fill="#27272a" stroke="#52525b" stroke-width="2"/>
                <rect x="6" y="82" width="16" height="32" rx="4" fill="#09090b" stroke="${accentHex}" stroke-width="1.5"/>
                <ellipse cx="14" cy="24" rx="22" ry="26" fill="#71717a" stroke="#3f3f46" stroke-width="2"/>
                <line x1="-6" y1="24" x2="34" y2="24" stroke="${accentHex}" stroke-width="3"/>
              </g>
              <g transform="translate(495, 190) rotate(16)">
                <rect x="0" y="38" width="28" height="160" rx="10" fill="#18181b" stroke="#52525b" stroke-width="2"/>
                <rect x="6" y="82" width="16" height="32" rx="4" fill="#09090b" stroke="${accentHex}" stroke-width="1.5"/>
                <ellipse cx="14" cy="24" rx="22" ry="26" fill="#71717a" stroke="#3f3f46" stroke-width="2"/>
                <line x1="-6" y1="24" x2="34" y2="24" stroke="${accentHex}" stroke-width="3"/>
              </g>
            </g>
            <rect x="28" y="32" width="144" height="62" rx="12" fill="#18181b"/>
            <text x="42" y="55" fill="${accentHex}" font-family="monospace" font-weight="700" font-size="14">${modelTag}</text>
            <text x="42" y="74" fill="#e4e4e7" font-family="sans-serif" font-weight="600" font-size="11">${wooferTitle}</text>
            <text x="42" y="88" fill="#a1a1aa" font-family="monospace" font-size="10">PHOTO #${angleIdx + 1}: ${angleLabel}</text>
          </svg>`;
        return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
      }

      function createSolarSvg(wattTag, capacityTag, accentHex, angleIdx = 0) {
        const viewLabels = ['STATION + PANEL', '220V AC SOCKETS', 'LCD TELEMETRY', 'SOLAR FOLD MAT', 'FULL PACKAGE'];
        const angleLabel = viewLabels[angleIdx % 5];
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" width="640" height="480">
            <defs>
              <linearGradient id="sbg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#f5f5f4"/>
                <stop offset="100%" stop-color="#e7e5e4"/>
              </linearGradient>
              <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#27272a"/>
                <stop offset="100%" stop-color="#18181b"/>
              </linearGradient>
              <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#1e293b"/>
                <stop offset="100%" stop-color="#0f172a"/>
              </linearGradient>
            </defs>
            <rect width="640" height="480" rx="24" fill="url(#sbg)"/>
            <ellipse cx="320" cy="426" rx="230" ry="18" fill="#000000" opacity="0.13"/>
            <g transform="translate(330, 82)">
              <rect x="0" y="0" width="258" height="295" rx="14" fill="url(#panel)" stroke="#334155" stroke-width="4"/>
              <line x1="86" y1="8" x2="86" y2="287" stroke="#475569" stroke-width="2"/>
              <line x1="172" y1="8" x2="172" y2="287" stroke="#475569" stroke-width="2"/>
              <line x1="8" y1="98" x2="250" y2="98" stroke="#334155" stroke-width="1.5"/>
              <line x1="8" y1="196" x2="250" y2="196" stroke="#334155" stroke-width="1.5"/>
            </g>
            <g transform="translate(56, 134)">
              <path d="M42,36 L42,6 Q42,-12 62,-12 L258,-12 Q278,-12 278,6 L278,36" fill="none" stroke="#3f3f46" stroke-width="18" stroke-linecap="round"/>
              <path d="M42,36 L42,6 Q42,-12 62,-12 L258,-12 Q278,-12 278,6 L278,36" fill="none" stroke="${accentHex}" stroke-width="4" stroke-linecap="round"/>
              <rect x="12" y="26" width="296" height="248" rx="24" fill="url(#body)" stroke="#3f3f46" stroke-width="3"/>
              <rect x="12" y="26" width="26" height="248" rx="12" fill="${accentHex}" opacity="0.9"/>
              <rect x="282" y="26" width="26" height="248" rx="12" fill="${accentHex}" opacity="0.9"/>
              <rect x="56" y="52" width="208" height="86" rx="12" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
              <text x="74" y="96" fill="#10b981" font-family="monospace" font-weight="700" font-size="30">98%</text>
              <text x="152" y="84" fill="#f4f4f5" font-family="monospace" font-weight="700" font-size="16">${wattTag}</text>
              <text x="152" y="108" fill="${accentHex}" font-family="monospace" font-weight="600" font-size="13">${capacityTag}</text>
              <text x="74" y="122" fill="#a1a1aa" font-family="monospace" font-size="10">PHOTO #${angleIdx + 1}: ${angleLabel}</text>
              <rect x="56" y="156" width="88" height="90" rx="12" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
              <circle cx="100" cy="201" r="26" fill="#09090b" stroke="#52525b" stroke-width="2"/>
              <circle cx="90" cy="201" r="4" fill="#a1a1aa"/>
              <circle cx="110" cy="201" r="4" fill="#a1a1aa"/>
              <rect x="158" y="156" width="106" height="90" rx="12" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
              <circle cx="211" cy="201" r="26" fill="#09090b" stroke="#52525b" stroke-width="2"/>
              <circle cx="201" cy="201" r="4" fill="#a1a1aa"/>
              <circle cx="221" cy="201" r="4" fill="#a1a1aa"/>
            </g>
          </svg>`;
        return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
      }

      function createHeroComboSvg(accentHex, angleIdx = 0) {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 495" width="720" height="495">
            <defs>
              <linearGradient id="hbg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#18181b"/>
                <stop offset="100%" stop-color="#09090b"/>
              </linearGradient>
            </defs>
            <rect width="720" height="495" rx="28" fill="url(#hbg)"/>
            <line x1="0" y1="415" x2="720" y2="415" stroke="#27272a" stroke-width="2"/>
            <rect x="415" y="65" width="250" height="220" rx="14" fill="#0f172a" stroke="#334155" stroke-width="3"/>
            <line x1="498" y1="68" x2="498" y2="282" stroke="#334155" stroke-width="2"/>
            <line x1="581" y1="68" x2="581" y2="282" stroke="#334155" stroke-width="2"/>
            <line x1="418" y1="138" x2="662" y2="138" stroke="#334155" stroke-width="1.5"/>
            <line x1="418" y1="210" x2="662" y2="210" stroke="#334155" stroke-width="1.5"/>
            <rect x="65" y="45" width="215" height="375" rx="26" fill="#27272a" stroke="#52525b" stroke-width="3"/>
            <rect x="81" y="61" width="183" height="343" rx="18" fill="#09090b"/>
            <circle cx="172" cy="165" r="64" fill="#18181b" stroke="${accentHex}" stroke-width="5"/>
            <circle cx="172" cy="165" r="22" fill="#27272a" stroke="${accentHex}" stroke-width="2"/>
            <circle cx="172" cy="312" r="70" fill="#18181b" stroke="${accentHex}" stroke-width="5"/>
            <circle cx="172" cy="312" r="24" fill="#27272a" stroke="${accentHex}" stroke-width="2"/>
            <rect x="330" y="210" width="285" height="210" rx="22" fill="#27272a" stroke="#52525b" stroke-width="3"/>
            <rect x="330" y="210" width="22" height="210" rx="10" fill="${accentHex}"/>
            <rect x="593" y="210" width="22" height="210" rx="10" fill="${accentHex}"/>
            <rect x="372" y="236" width="200" height="76" rx="10" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
            <text x="390" y="282" fill="#10b981" font-family="monospace" font-weight="700" font-size="28">100%</text>
            <text x="480" y="270" fill="#ffffff" font-family="monospace" font-weight="700" font-size="15">1200W</text>
            <text x="480" y="292" fill="${accentHex}" font-family="monospace" font-weight="700" font-size="13">PHOTO #${angleIdx + 1}</text>
            <circle cx="425" cy="365" r="25" fill="#09090b" stroke="#52525b" stroke-width="2"/>
            <circle cx="520" cy="365" r="25" fill="#09090b" stroke="#52525b" stroke-width="2"/>
          </svg>`;
        return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
      }

      // Normalize a product's images array so it always has 5 slots: ['', '', '', '', '']
      // and replace legacy 'პიკური სიმძლავრე' spec labels with 'სიმძლავრე ვატი'
      function ensureFiveImagesArray(product) {
        const arr = ['', '', '', '', ''];
        if (Array.isArray(product.images)) {
          for (let i = 0; i < 5; i++) {
            arr[i] = typeof product.images[i] === 'string' ? product.images[i].trim() : '';
          }
        }
        if (!arr[0] && product.customImage && typeof product.customImage === 'string') {
          arr[0] = product.customImage.trim();
        }
        product.images = arr;
        if (!product.closedFields || typeof product.closedFields !== 'object') {
          product.closedFields = {};
        }
        if (product.closedFields.youtube && !product.closedFields.youtubeExplicitV2) {
          delete product.closedFields.youtube;
        }
        if (product.youtubeId === 'M7lc1UVf-VE' || product.youtubeId === 'aqz-KE-bpKQ') {
          product.youtubeId = '';
        }
        if (Array.isArray(product.specs)) {
          product.specs.forEach((s) => {
            if (!s) return;
            if (s.label === 'პიკური სიმძლავრე') {
              s.label = 'სიმძლავრე ვატი';
            }
            if (s.value === '—' || s.value === '-') {
              s.value = '';
            }
          });
        }
        return arr;
      }

      function getActiveGallerySlotIndices(product) {
        ensureFiveImagesArray(product);
        const cf = product.closedFields || {};
        const indices = [];
        for (let i = 0; i < 5; i++) {
          if (!cf[`photo_${i}`]) {
            indices.push(i);
          }
        }
        return indices.length > 0 ? indices : [0];
      }

      // Get resolved image URL for a specific slot (0..4) of a product
      function getProductSlotImageSrc(product, slotIndex, accentHex) {
        const arr = ensureFiveImagesArray(product);
        if (arr[slotIndex] && arr[slotIndex].length > 0) {
          return arr[slotIndex];
        }
        const tag = (product.sku || 'PRO').slice(0, 10);
        const sub = (product.shortMeta || '').slice(0, 15);
        if (product.category === 'solar') {
          return createSolarSvg(tag, sub || 'LiFePO4 220V', accentHex, slotIndex);
        }
        if (product.category === 'bundle') {
          return createHeroComboSvg(accentHex, slotIndex);
        }
        return createKaraokeSvg(tag, sub || '2x UHF MIC', accentHex, Number(product.newPrice) >= 1000, slotIndex);
      }

      // Get active resolved gallery images for a product (excluding closed slots)
      function getProductFiveGalleryUrls(product, accentHex) {
        const activeIndices = getActiveGallerySlotIndices(product);
        return activeIndices.map((slotIdx) => getProductSlotImageSrc(product, slotIdx, accentHex));
      }

      // Count how many custom images the store owner has uploaded for a product
      function countCustomUploadedImages(product) {
        const arr = ensureFiveImagesArray(product);
        const cf = product.closedFields || {};
        return arr.filter((x, idx) => !cf[`photo_${idx}`] && x.length > 0).length;
      }

      function getProductImageSrc(product, accentHex) {
        const arr = ensureFiveImagesArray(product);
        const activeIndices = getActiveGallerySlotIndices(product);
        for (const idx of activeIndices) {
          if (arr[idx] && arr[idx].length > 0) return arr[idx];
        }
        return getProductSlotImageSrc(product, activeIndices[0] || 0, accentHex);
      }

      // Default 8 Products Catalog
      const DEFAULT_PRODUCTS = [
        {
          id: 'stagemax-1200w',
          sku: '1200W PRO',
          category: 'karaoke',
          categoryLabel: 'კარაოკე სისტემა',
          badgeText: 'ბესტსელერი',
          name: 'StageMax Pro 1200W Dual-12" კომერციული კარაოკე დინამიკი',
          shortMeta: '1200W • 2× UHF მიკროფონი • 14 სთ ელემენტი',
          oldPrice: 1490,
          newPrice: 1090,
          images: ['', '', '', '', ''],
          description:
            'პროფესიონალური ორმაგი 12-დიუმიანი კარაოკე აკუსტიკური სისტემა ჩაშენებული DSP ექვალაიზერით, Reverb/Echo ეფექტებით და 2 მეტალის UHF უსადენო მიკროფონით. იდეალურია ღია და დახურული ღონისძიებებისთვის, რესტორნებისა და აგარაკისთვის.',
          specs: [
            { label: 'სიმძლავრე ვატი', value: '1200W (600W RMS)' },
            { label: 'დინამიკის ზომა', value: '2 × 12" Woofer + Tweeter' },
            { label: 'მიკროფონები', value: '2 × UHF მეტალის უსადენო' },
            { label: 'ავტონომიური მუშაობა', value: '12–14 საათი (Li-Ion)' },
            { label: 'კავშირი', value: 'Bluetooth 5.3, USB, AUX, Guitar' },
            { label: 'წონა და ტრანსპორტირება', value: '18.4 კგ • გორგოლაჭებით' }
          ],
          youtubeId: 'M7lc1UVf-VE',
          youtubeDuration: '09:15',
          youtubeCaption: 'StageMax 1200W ხმის სიმძლავრის და მიკროფონების ტესტი',
          tiktokUrl: 'https://www.tiktok.com/embed/v2/7234567890123456789',
          tiktokCaption: 'ღია სივრცეში 1200W კარაოკე დინამიკის დემონსტრაცია'
        },
        {
          id: 'ecovolt-1200w-solar',
          sku: '1200W AC',
          category: 'solar',
          categoryLabel: 'სოლარ გენერატორი',
          badgeText: 'LiFePO4 სადგური',
          name: 'EcoVolt Pro 1200W / 1024Wh პორტატული სოლარ გენერატორი',
          shortMeta: '1200W 220V • 1024Wh LiFePO4 • 3500+ ციკლი',
          oldPrice: 1850,
          newPrice: 1390,
          images: ['/uploads/solar-1.jpg', '/uploads/solar-2.jpg', '/uploads/solar-3.jpg', '/uploads/solar-4.jpg', '/uploads/solar-5.jpg'],
          description:
            'უახლესი თაობის LiFePO4 პორტატული ენერგოსადგური სუფთა სინუსოიდური (Pure Sine Wave) 220V ინვერტორით. ამუშავებს აუდიო აპარატურას, განათებას, მაცივარს, ტელევიზორს, ლეპტოპებს და ელექტრო ხელსაწყოებს. იტენება 0-დან 80%-მდე 55 წუთში.',
          specs: [
            { label: 'სიმძლავრე ვატი', value: '1200W (2400W პიკი)' },
            { label: 'ელემენტის ტევადობა', value: '1024Wh LiFePO4' },
            { label: 'რესურსი', value: '3500+ დამუხტვის ციკლი' },
            { label: 'გამოსასვლელი პორტები', value: '2× 220V AC, 2× USB-C 100W' },
            { label: 'მზის პანელით დატენვა', value: 'MPPT კონტროლერი 400W-მდე' },
            { label: 'წონა', value: '11.5 კგ' }
          ],
          youtubeId: 'aqz-KE-bpKQ',
          youtubeDuration: '11:20',
          youtubeCaption: 'EcoVolt 1200W სრული დატვირთვის და მზის პანელით დატენვის ტესტი',
          tiktokUrl: 'https://www.tiktok.com/embed/v2/7234567890123456789',
          tiktokCaption: 'როგორ ამუშავებს EcoVolt 1200W აგარაკის ტექნიკას'
        },
        {
          id: 'voxmaster-800w',
          sku: '800W DSP',
          category: 'karaoke',
          categoryLabel: 'კარაოკე სისტემა',
          badgeText: 'საუკეთესო ფასი',
          name: 'VoxMaster Arena 800W პორტატული კარაოკე სისტემა DSP მიქშერით',
          shortMeta: '800W სიმძლავრე • 2× მიკროფონი • TWS სტერეო',
          oldPrice: 980,
          newPrice: 740,
          images: ['', '', '', '', ''],
          description:
            'კომპაქტური და უაღრესად მძლავრი 800W კარაოკე დინამიკი ღრმა ბასით და სუფთა ვოკალური ჟღერადობით. მოყვება 2 უსადენო მიკროფონი ხმის სიხშირის რეგულირებით და დისტანციური მართვის პულტი.',
          specs: [
            { label: 'სიმძლავრე ვატი', value: '800W (400W RMS)' },
            { label: 'აკუსტიკური დრაივერი', value: '12" Subwoofer + Horn' },
            { label: 'მიკროფონები', value: '2 × უსადენო ეკრანიანი' },
            { label: 'მუშაობის დრო', value: '10–12 საათი' },
            { label: 'ფუნქციები', value: 'Vocal Cut, Echo, TWS 2 დინამიკი' },
            { label: 'წონა', value: '12.2 კგ' }
          ],
          youtubeId: 'M7lc1UVf-VE',
          youtubeDuration: '06:48',
          youtubeCaption: 'VoxMaster 800W ვოკალის და ბასის დეტალური მიმოხილვა',
          tiktokUrl: 'https://www.tiktok.com/embed/v2/7234567890123456789',
          tiktokCaption: 'VoxMaster 800W კარაოკე საღამოს ტესტი'
        },
        {
          id: 'suncore-mini-600w',
          sku: '600W KIT',
          category: 'solar',
          categoryLabel: 'სოლარ გენერატორი',
          badgeText: '+ 100W პანელი',
          name: 'SunCore Mini 600W / 512Wh მზის გენერატორი + 100W დასაკეცი პანელი',
          shortMeta: '600W 220V • 512Wh LiFePO4 • 100W მზის პანელი',
          oldPrice: 1150,
          newPrice: 850,
          images: ['/uploads/solar-1.jpg', '/uploads/solar-2.jpg', '/uploads/solar-3.jpg', '/uploads/solar-4.jpg', '/uploads/solar-5.jpg'],
          description:
            'სრული პორტატული სოლარ კომპლექტი კემპინგისთვის, საველე სამუშაოებისა და საგანგებო სარეზერვო კვებისთვის. კომპლექტში შედის 600W გენერატორი და წყალგამძლე IP67 100W მონოკრისტალური დასაკეცი მზის პანელი.',
          specs: [
            { label: 'გენერატორის სიმძლავრე', value: '600W Pure Sine Wave' },
            { label: 'ტევადობა', value: '512Wh LiFePO4' },
            { label: 'მზის პანელი კომპლექტში', value: '100W დასაკეცი მონოკრისტალური' },
            { label: 'სრული დატენვა მზით', value: '4.5 – 5.5 საათი' },
            { label: 'პორტები', value: '2× 220V, 2× USB-A, 1× USB-C 60W' },
            { label: 'წონა', value: '6.4 კგ (სადგური)' }
          ],
          youtubeId: 'aqz-KE-bpKQ',
          youtubeDuration: '08:12',
          youtubeCaption: 'SunCore Mini 600W + 100W პანელის საველე ტესტირება',
          tiktokUrl: 'https://www.tiktok.com/embed/v2/7234567890123456789',
          tiktokCaption: 'უფასო მზის ენერგია ბუნებაში SunCore 600W-ით'
        },
        {
          id: 'acousticpro-titan-1500w',
          sku: '1500W TITAN',
          category: 'karaoke',
          categoryLabel: 'კარაოკე სისტემა',
          badgeText: 'ფლაგმანი 1500W',
          name: 'AcousticPro Titan 15" 1500W საკონცერტო კარაოკე ტაუერი',
          shortMeta: '1500W Bi-Amp • 15" სუბვუფერი • 126 dB SPL',
          oldPrice: 1890,
          newPrice: 1450,
          images: ['', '', '', '', ''],
          description:
            'უმაღლესი კლასის კომერციული აკუსტიკური ტაუერი 15-დიუმიანი სუბვუფერით, 4-არხიანი პროფესიონალური მიქშერით, გიტარის პორტით და 2 შორი მოქმედების (60 მ) UHF უსადენო მიკროფონით.',
          specs: [
            { label: 'სიმძლავრე ვატი', value: '1500W (Bi-Amp Class D)' },
            { label: 'აკუსტიკური წნევა', value: '126 dB SPL მაქსიმუმი' },
            { label: 'დრაივერები', value: '15" Sub + 6.5" Mid + Horn' },
            { label: 'მიკროფონები', value: '2 × Pro UHF 50 სიხშირით' },
            { label: 'ელემენტის რესურსი', value: '10 სთ + 220V პირდაპირი კვება' },
            { label: 'წონა', value: '22.8 კგ' }
          ],
          youtubeId: 'M7lc1UVf-VE',
          youtubeDuration: '10:05',
          youtubeCaption: 'AcousticPro Titan 1500W საკონცერტო სიმძლავრის ტესტი',
          tiktokUrl: 'https://www.tiktok.com/embed/v2/7234567890123456789',
          tiktokCaption: '1500W კარაოკე ტაუერის ბასის ტესტი'
        },
        {
          id: 'nomadpower-300w',
          sku: '300W MINI',
          category: 'solar',
          categoryLabel: 'სოლარ გენერატორი',
          badgeText: 'ულტრა-მსუბუქი',
          name: 'NomadPower 300W / 296Wh კომპაქტური მინი სოლარ გენერატორი',
          shortMeta: '300W 220V • USB-C 100W PD • 3.2 კგ წონა',
          oldPrice: 690,
          newPrice: 490,
          images: ['/uploads/solar-1.jpg', '/uploads/solar-2.jpg', '/uploads/solar-3.jpg', '/uploads/solar-4.jpg', '/uploads/solar-5.jpg'],
          description:
            'მსუბუქი და საიმედო მინი ენერგოსადგური როუტერის, ლეპტოპის, ტელეფონების, დრონების, კარაოკე დინამიკის და LED განათების უწყვეტი კვებისთვის. აღჭურვილია 220V როზეტით და 3-რეჟიმიანი პროჟექტორით.',
          specs: [
            { label: 'სიმძლავრე ვატი', value: '300W AC 220V (600W პიკი)' },
            { label: 'ტევადობა', value: '296Wh (80,000 mAh)' },
            { label: 'სწრაფი დატენვა', value: 'USB-C PD 100W ორმხრივი' },
            { label: 'დატენვის მეთოდები', value: '220V ქსელი, მანქანა 12V, მზის პანელი' },
            { label: 'ჩაშენებული განათება', value: '4W LED პროჟექტორი + SOS' },
            { label: 'წონა', value: '3.2 კგ' }
          ],
          youtubeId: 'aqz-KE-bpKQ',
          youtubeDuration: '05:54',
          youtubeCaption: 'NomadPower 300W მინი გენერატორის მიმოხილვა',
          tiktokUrl: 'https://www.tiktok.com/embed/v2/7234567890123456789',
          tiktokCaption: 'NomadPower 300W — სარეზერვო 220V ნებისმიერ დროს'
        },
        {
          id: 'streetbeat-200w',
          sku: '500W IPX5',
          category: 'karaoke',
          categoryLabel: 'კარაოკე სისტემა',
          badgeText: 'IPX5 წყალგამძლე',
          name: 'StreetBeat 200W კომპაქტური კარაოკე დინამიკი 2 მიკროფონით',
          shortMeta: '500W სიმძლავრე • IPX5 დაცვა • 16 სთ ელემენტი',
          oldPrice: 650,
          newPrice: 460,
          images: ['', '', '', '', ''],
          description:
            'ადვილად გადასატანი კარაოკე დინამიკი მხრის ქამრით, წყლის შხეფებისგან IPX5 დაცვით და 2 დატენვადი უსადენო მიკროფონით. იდეალურია პიკნიკისთვის, დაბადების დღეებისა და საოჯახო შეკრებებისთვის.',
          specs: [
            { label: 'სიმძლავრე ვატი', value: '500W (250W RMS)' },
            { label: 'დინამიკები', value: '2 × 8" Woofer + 2 Tweeter' },
            { label: 'მიკროფონები', value: '2 × უსადენო Type-C დატენვით' },
            { label: 'ავტონომიურობა', value: '16 საათამდე' },
            { label: 'კორპუსის დაცვა', value: 'IPX5 ნესტგამძლე' },
            { label: 'წონა', value: '6.8 კგ' }
          ],
          youtubeId: 'M7lc1UVf-VE',
          youtubeDuration: '06:15',
          youtubeCaption: 'StreetBeat 200W კომპაქტური კარაოკეს ტესტი',
          tiktokUrl: 'https://www.tiktok.com/embed/v2/7234567890123456789',
          tiktokCaption: 'StreetBeat 200W ბუნებაში მეგობრებთან ერთად'
        },
        {
          id: 'offgrid-event-combo',
          sku: 'COMBO 1800W',
          category: 'bundle',
          categoryLabel: 'კომბო ნაკრები',
          badgeText: 'დაზოგეთ 750 ₾',
          name: 'Off-Grid Event კომბო: StageMax 1200W კარაოკე + SunCore 600W სოლარ სადგური',
          shortMeta: '1200W აკუსტიკა + 600W სოლარ გენერატორი + 100W პანელი',
          oldPrice: 2540,
          newPrice: 1790,
          images: ['', '', '', '', ''],
          description:
            'სრული ენერგო-დამოუკიდებელი აუდიო და ელექტრო კომპლექტი: StageMax 1200W კარაოკე სისტემა (2 UHF მიკროფონით) + SunCore 600W LiFePO4 გენერატორი + 100W დასაკეცი მზის პანელი. უზრუნველყოფს 36+ საათიან უწყვეტ მუსიკასა და განათებას.',
          specs: [
            { label: 'კარაოკე სისტემა', value: 'StageMax 1200W + 2 UHF Mic' },
            { label: 'სოლარ გენერატორი', value: 'SunCore 600W / 512Wh LiFePO4' },
            { label: 'მზის პანელი', value: '100W დასაკეცი მონოკრისტალური' },
            { label: 'ჯამური ავტონომია', value: '36+ საათი უწყვეტი მუშაობა' },
            { label: 'საგარანტიო ვადა', value: '12 თვე სრულ კომპლექტზე' },
            { label: 'მიწოდება', value: 'საკურიერო მიწოდება მთელ საქართველოში' }
          ],
          youtubeId: 'aqz-KE-bpKQ',
          youtubeDuration: '12:40',
          youtubeCaption: 'Off-Grid Event კომბოს სრული დემონსტრაცია',
          tiktokUrl: 'https://www.tiktok.com/embed/v2/7234567890123456789',
          tiktokCaption: 'კარაოკე + მზის გენერატორის კომბო ტესტი'
        }
      ];

      // Language State (ka = Georgian, en = English, ru = Russian)
      let currentLang = 'ka';
      try {
        const savedLang = localStorage.getItem('vv_lang');
        if (savedLang === 'en' || savedLang === 'ru' || savedLang === 'ka') {
          currentLang = savedLang;
        }
      } catch (e) { }

      // UI Localization Dictionary
      const UI_STRINGS = {
        ka: {
          navCatalog: 'კატალოგი',
          navKaraoke: 'კარაოკე სისტემები',
          navSolar: 'სოლარ გენერატორები',
          navService: 'მიწოდება და გარანტია',
          searchPlaceholder: 'მოძებნეთ კარაოკე დინამიკი, სოლარ გენერატორი, სიმძლავრე (მაგ: 1200W)...',
          toolbarShare: 'გაზიარება',
          toolbarTheme: 'თემის ფერი',
          toolbarAdmin: 'მართვის პანელი',
          catAll: 'ყველა პროდუქტი',
          catKaraoke: 'კარაოკე დინამიკები',
          catSolar: 'სოლარ გენერატორები',
          catBundle: 'კომბო ნაკრები',
          quickAddProduct: 'პროდუქტის დამატება',
          sortLabel: 'სორტირება:',
          sortFeatured: 'პოპულარული',
          sortPriceAsc: 'ფასი: ზრდადი',
          sortPriceDesc: 'ფასი: კლებადი',
          sortDiscount: 'მაქსიმალური დანაზოგი',
          welcomeKicker: 'კეთილი იყოს თქვენი მობრძანება! • პირადი გარანტია და გულწრფელი კონსულტაცია',
          welcomeGreeting: 'მოგესალმებით, მე ვარ {name} — გულით გესალმებით ჩემს ონლაინ მაღაზიაში!',
          welcomeDesc: 'ჩემთვის თითოეული მომხმარებელი ძვირფასი სტუმარია. აქ წარმოდგენილი ყველა კარაოკე დინამიკი და სოლარ გენერატორი პირადად ჩემ მიერ არის შემოწმებული ხარისხსა და გამძლეობაზე. დამირეკეთ ნებისმიერ დროს — სიამოვნებით მოგისმენთ, პატივისცემით გაგიწევთ მეგობრულ კონსულტაციას და ერთად შევარჩევთ ზუსტად თქვენზე მორგებულ საუკეთესო ვარიანტს.',
          welcomeCallPrefix: 'პირდაპირი ზარი გოჩასთან:',
          heroKickerDiscount: 'სეზონური აქცია -30%-მდე',
          heroKickerWarranty: 'ოფიციალური გარანტია 12 თვე',
          heroKickerShipping: 'მიწოდება მთელ საქართველოში',
          heroTitle: 'პროფესიონალური კარაოკე აკუსტიკა და პორტატული სოლარ გენერატორები',
          heroSubtitle: 'მძლავრი ავტონომიური ჟღერადობა ღონისძიებებისთვის, აგარაკისა და კომერციული სივრცეებისთვის — LiFePO4 მზის სადგურებთან ერთად უწყვეტი 220V ენერგიისთვის ნებისმიერ გარემოში.',
          heroCtaBtn: 'აქციის მოდელების ნახვა',
          heroWaBtn: 'WhatsApp კონსულტაცია',
          heroProofPower: 'სიმძლავრე ვატი',
          heroProofCycles: 'LiFePO4 ელემენტის ციკლი',
          heroProofInstallment: 'საბანკო განვადება 3–24 თვე',
          heroShowcaseSave: 'დაზოგეთ 750 ₾ კომბოზე',
          catalogTitle: 'აქციაში არსებული მოდელები',
          catalogQuickOrder: 'სწრაფი შეკვეთა:',
          resultsCount: 'ნაჩვენებია {count} პროდუქტი • დააჭირეთ პროდუქტს 5 ფოტოს, ვიდეო მიმოხილვისა და შეკვეთისთვის',
          emptyTitle: 'აღნიშნული მოთხოვნით პროდუქტი ვერ მოიძებნა',
          emptySubtitle: 'სცადეთ სხვა საძიებო სიტყვა ან დააბრუნეთ ყველა კატეგორიის ჩვენება.',
          emptyResetBtn: 'ყველა პროდუქტის ჩვენება',
          serv1Tag: '01 • მიწოდება',
          serv1Title: 'სწრაფი საკურიერო მომსახურება',
          serv1Desc: 'თბილისში შეკვეთის ჩაბარება იმავე დღეს (3–4 საათში). რეგიონებში მიწოდება 24–48 საათში კარამდე მიტანით და ადგილზე შემოწმებით.',
          serv2Tag: '02 • გადახდა და განვადება',
          serv2Title: 'ონლაინ განვადება და ბარათით გადახდა',
          serv2Desc: 'საქართველოს ბანკის, თიბისი ბანკის და კრედო ბანკის გამარტივებული განვადება ან ბარათით გადახდა პირდაპირ ჩატში გამოგზავნილი დაცული ბმულით.',
          serv3Tag: '03 • გარანტია და სერვისი',
          serv3Title: '12-თვიანი ოფიციალური გარანტია',
          serv3Desc: 'ყველა კარაოკე დინამიკსა და LiFePO4 სოლარ გენერატორს მოყვება ქარხნული გარანტია, უსადენო მიკროფონების კომპლექტი და სრული კაბელების ნაკრები.',
          footerTagline: 'კომერციული აუდიო და სოლარ ენერგოსისტემები',
          footerPhonePrefix: 'ტელ:',
          footerAdmin: 'მართვის პანელი',
          cardSalePrice: 'აქციის ფასი:',
          cardOldPrice: 'ძველი ფასი:',
          cardDiscount: 'ფასდაკლება:',
          cardOrderBtn: 'შეკვეთა',
          cardContactLabel: 'საკონტაქტო:',
          cardScreenshotBtn: 'სქრინშოტი',
          cardShareBtn: 'გაზიარება',
          cardEditBtn: 'ცვლილების შეტანა',
          cardUpload5Photos: '5 ფოტოს ატვირთვა',
          cardPhotosCount: '{count}/5 ფოტო +',
          cardFivePhotosBadge: '5 ფოტო',
          modalBackToCatalog: 'მთავარ გვერდზე',
          modalBackArrow: 'უკან',
          modalClose: 'დახურვა',
          modalScreenshotBtn: 'სქრინშოტი',
          modalShareBtn: 'გაზიარება',
          modalUploadPhotosBtn: '5 ფოტოს ატვირთვა',
          modalEditBtn: 'ცვლილების შეტანა',
          modalSalePriceLabel: 'აქციის ფასი:',
          modalOldPriceLabel: 'ძველი ფასი:',
          modalDiscountLabel: 'ფასდაკლება:',
          modalContactLabel: 'საკონტაქტო პირი:',
          modalCallNowBadge: 'დარეკვა',
          modalOrderMethodsTitle: 'ჩვენი სოც. ქსელები',
          modalWaBtn: 'WhatsApp შეკვეთა',
          modalViberBtn: 'Viber ჩატი',
          modalTgBtn: 'Telegram ჩატი',
          modalInstallmentBtn: 'საქართველოს ბანკი — განვადება',
          modalCardBtn: 'ბარათით გადახდა',
          modalCallGocha: '{name} • დარეკვა',
          modalVideoTitle: 'ვიდეო მიმოხილვა (TikTok, Facebook, YouTube & Instagram)',
          modalVideoAll: 'ყველა',
          modalYtLabel: 'YouTube ვიდეო',
          modalTtLabel: 'TikTok ვიდეო',
          modalFbLabel: 'Facebook ვიდეო',
          modalIgLabel: 'Instagram ვიდეო',
          modalDescHeading: 'აღწერა და ტექნიკური მახასიათებლები',
          shareTitle: 'გაზიარება',
          shareCopyLink: 'ბმულის კოპირება',
          shareCopyBtn: 'დაკოპირება',
          shareCopiedBtn: 'დაკოპირდა!',
          shareFb: 'Facebook-ზე გაზიარება',
          shareMessenger: 'Messenger-ში გაგზავნა',
          shareViber: 'Viber-ში გაზიარება',
          shareWa: 'WhatsApp-ში გაზიარება',
          shareTg: 'Telegram-ში გაზიარება',
          screenshotModalTitle: 'პროდუქტის სქრინშოტი მზადაა!',
          screenshotModalSubtitle: 'სქრინშოტი ავტომატურად ჩამოიტვირთა. სურათზე ასახულია პროდუქტის 5-ვე ფოტო, ფასი და საკონტაქტო ნომერი:',
          screenshotSaveBtn: 'სურათის შენახვა',
          screenshotCloseBtn: 'დახურვა',
          cpTitle: 'მაღაზიის მართვის პანელი (Admin Control Panel)',
          cpTabList: 'პროდუქტების სია (ფოტოები / ფასები)',
          cpTabForm: 'პროდუქტის დამატება / რედაქტირება',
          cpTabSettings: 'მაღაზიის პარამეტრები და ნომერი',
          modalZoomHint: 'გასადიდებლად შეეხეთ',
          lightboxClose: 'დახურვა',
          lightboxNavTip: '← → ისრებით ან სვაიპით გადართვა • დააჭირეთ ნებისმიერ ფოტოს',
          chatTitle: 'მისწერე გამყიდველს',
          chatSubtitle: 'პირდაპირ საიტზე • ტექსტი, სურათი 📷 და ვიდეო 🎬',
          chatRoleCustomer: 'კლიენტი',
          chatRoleSeller: 'გამყიდველი (პასუხის გაცემა)',
          chatNamePlaceholder: 'თქვენი სახელი (მაგ: გიორგი)',
          chatPhonePlaceholder: 'თქვენი ტელეფონის ნომერი (სურვილისამებრ)',
          chatSellerBarTitle: '👨💼 გამყიდველის რეჟიმი (გოჩა) — აირჩიეთ კლიენტი პასუხის, სურათის ან ვიდეოს გასაგზავნად:',
          chatPhotoBtn: 'სურათი',
          chatVideoBtn: 'ვიდეო',
          chatSendBtn: 'გაგზავნა',
          chatInputPlaceholderCustomer: 'მისწერეთ გამყიდველს პირდაპირ საიტზე...',
          chatInputPlaceholderSeller: 'მისწერეთ პასუხი კლიენტს (ან გაუგზავნეთ სურათი / ვიდეო)...',
          chatEmptyCustomer: '👋 მისწერეთ გამყიდველს (გოჩას) პირდაპირ საიტზე! შეგიძლიათ გაუგზავნოთ ტექსტი, სურათი 📷 ან ვიდეო 🎬.',
          chatEmptySeller: '👨💼 გამყიდველის რეჟიმი ჩართულია. აირჩიეთ კლიენტი ან დაწერეთ შეტყობინება, ატვირთეთ სურათი 📷 ან ვიდეო 🎬 გასაგზავნად.',
          liveClockLabel: 'ცოცხალი დრო:',
          weatherCityTbilisi: 'თბილისი',
          weatherCityBatumi: 'ბათუმი',
          weatherCityKutaisi: 'ქუთაისი',
          weatherGeoBtn: 'ჩემი ქალაქი',
          weatherLoading: 'იტვირთება...',
          weatherWindLabel: 'ქარი',
          weatherKmH: 'კმ/სთ',
          weatherRangeLabel: 'დღეს',
          navWishlist: 'ჩემი შენახული',
          catWishlist: 'ჩემი შენახული',
          wishlistTitle: 'ჩემი შენახული პროდუქტები',
          wishlistEmptyTitle: 'შენახული პროდუქტების სია ცარიელია',
          wishlistEmptyDesc: 'პროდუქტების ბარათებზე დააჭირეთ გულის ❤️ ღილაკს, რომ შეინახოთ თქვენთვის სასურველი მოდელები და შეადაროთ ან შეუკვეთოთ ერთად.',
          wishlistExploreBtn: 'პროდუქტების დათვალიერება',
          wishlistAddTip: 'შენახვა',
          wishlistRemoveTip: 'შენახულიდან ამოშლა',
          wishlistTotalLabel: 'ჯამური ღირებულება:',
          wishlistOrderWaBtn: 'WhatsApp შეკვეთა',
          wishlistClearBtn: 'ყველას წაშლა',
          wishlistClearConfirm: 'ნამდვილად გსურთ ყველა შენახული პროდუქტის წაშლა?',
          wishlistAddedToast: 'დაემატა ჩემს შენახულებში ❤️',
          wishlistRemovedToast: 'ამოიშალა შენახულებიდან 🤍',
          wishlistInWishlist: 'შენახულია',
          wishlistSaveBtn: 'შენახვა',
          priceDropBtn: 'შემატყობინე ფასის კლებაზე',
          priceDropSub: 'მიიღეთ WhatsApp შეტყობინება ფასდაკლებისთანავე',
          priceDropFormHeading: 'შეიყვანეთ WhatsApp ნომერი ფასის კლების შეტყობინებისთვის:',
          priceDropInputPlaceholder: 'მაგ: 599 12 34 56 ან +995...',
          priceDropSubmitBtn: 'შეტყობინების ჩართვა',
          priceDropPrivacyNote: 'ნომერი გამოიყენება მხოლოდ ამ პროდუქტის ფასდაკლების WhatsApp შეტყობინებისთვის.',
          priceDropSubscribedText: 'შეტყობინება ჩართულია: {phone}',
          priceDropEditBtn: 'შეცვლა',
          priceDropCancelBtn: 'გაუქმება',
          priceDropSuccessToast: 'ფასის კლების შეტყობინება წარმატებით გააქტიურდა WhatsApp-ზე! 🔔',
          priceDropCancelToast: 'შეტყობინება გაუქმებულია',
          priceDropErrorEmpty: 'გთხოვთ შეიყვანოთ სწორი WhatsApp ნომერი'
        },
        en: {
          navCatalog: 'Catalog',
          navKaraoke: 'Karaoke Systems',
          navSolar: 'Solar Generators',
          navService: 'Delivery & Warranty',
          searchPlaceholder: 'Search karaoke speakers, solar stations, power output (e.g. 1200W)...',
          toolbarShare: 'Share',
          toolbarTheme: 'Theme Color',
          toolbarAdmin: 'Control Panel',
          catAll: 'All Products',
          catKaraoke: 'Karaoke Speakers',
          catSolar: 'Solar Generators',
          catBundle: 'Combo Bundles',
          quickAddProduct: 'Add Product',
          sortLabel: 'Sort by:',
          sortFeatured: 'Popular',
          sortPriceAsc: 'Price: Low to High',
          sortPriceDesc: 'Price: High to Low',
          sortDiscount: 'Highest Discount',
          welcomeKicker: 'Welcome to our store! • Personal Warranty & Genuine Consultation',
          welcomeGreeting: 'Welcome, I am {name} — warmly welcoming you to my online store!',
          welcomeDesc: 'Every customer is an esteemed guest to me. Every karaoke speaker and solar generator presented here is personally inspected by me for quality and endurance. Call me anytime — I am glad to assist you, provide friendly consultation with respect, and help you choose the best fit for your needs.',
          welcomeCallPrefix: 'Direct Call to Gocha:',
          heroKickerDiscount: 'Seasonal Sale up to -30%',
          heroKickerWarranty: 'Official 12-month warranty',
          heroKickerShipping: 'Fast Delivery Across Georgia',
          heroTitle: 'Professional Karaoke Acoustics & Portable Solar Generators',
          heroSubtitle: 'Powerful autonomous sound for events, retreats, and commercial spaces — paired with LiFePO4 solar stations for continuous 220V power in any environment.',
          heroCtaBtn: 'Explore Promo Models',
          heroWaBtn: 'WhatsApp Consultation',
          heroProofPower: 'Power Output',
          heroProofCycles: 'LiFePO4 Battery Cycles',
          heroProofInstallment: 'Bank Installment 3–24 Mos',
          heroShowcaseSave: 'Save 750 ₾ on Bundle',
          catalogTitle: 'Featured Promotional Models',
          catalogQuickOrder: 'Quick Order:',
          resultsCount: 'Showing {count} products • Click any item for 5 photos, video reviews & ordering',
          emptyTitle: 'No products found matching your search',
          emptySubtitle: 'Try different keywords or restore all category filters.',
          emptyResetBtn: 'Show All Products',
          serv1Tag: '01 • Delivery',
          serv1Title: 'Fast Courier Service',
          serv1Desc: 'Same-day delivery in Tbilisi (3–4 hours). Regional delivery in 24–48 hours with doorstep handover and inspection on site.',
          serv2Tag: '02 • Payments & Installments',
          serv2Title: 'Online Installment & Card Payment',
          serv2Desc: 'Bank of Georgia, TBC Bank, and Credo Bank simplified installment or card payment via secure chat links.',
          serv3Tag: '03 • Warranty & Service',
          serv3Title: '12-Month Official Warranty',
          serv3Desc: 'Every karaoke speaker and LiFePO4 solar generator includes a factory warranty, wireless microphone kit, and full cabling accessories.',
          footerTagline: 'Commercial Audio & Solar Power Systems',
          footerPhonePrefix: 'Tel:',
          footerAdmin: 'Control Panel',
          cardSalePrice: 'Sale Price:',
          cardOldPrice: 'Old Price:',
          cardDiscount: 'Discount:',
          cardOrderBtn: 'Order',
          cardContactLabel: 'Contact:',
          cardScreenshotBtn: 'Screenshot',
          cardShareBtn: 'Share',
          cardEditBtn: 'Edit',
          cardUpload5Photos: 'Upload 5 Photos',
          cardPhotosCount: '{count}/5 Photos +',
          cardFivePhotosBadge: '5 Photos',
          modalBackToCatalog: 'Back to Catalog',
          modalBackArrow: 'Back',
          modalClose: 'Close',
          modalScreenshotBtn: 'Screenshot',
          modalShareBtn: 'Share',
          modalUploadPhotosBtn: 'Upload 5 Photos',
          modalEditBtn: 'Edit',
          modalSalePriceLabel: 'Sale Price:',
          modalOldPriceLabel: 'Old Price:',
          modalDiscountLabel: 'Discount:',
          modalContactLabel: 'Contact Person:',
          modalCallNowBadge: 'Call',
          modalOrderMethodsTitle: 'Our Social Networks',
          modalWaBtn: 'WhatsApp Order',
          modalViberBtn: 'Viber Chat',
          modalTgBtn: 'Telegram Chat',
          modalInstallmentBtn: 'Order with Installment',
          modalCardBtn: 'Pay with Card',
          modalCallGocha: '{name} • Call',
          modalVideoTitle: 'Video Review (TikTok, Facebook, YouTube & Instagram)',
          modalVideoAll: 'All',
          modalYtLabel: 'YouTube Test',
          modalTtLabel: 'TikTok Video',
          modalFbLabel: 'Facebook Video',
          modalIgLabel: 'Instagram Video',
          modalDescHeading: 'Description & Technical Specifications',
          shareTitle: 'Share',
          shareCopyLink: 'Copy Link',
          shareCopyBtn: 'Copy',
          shareCopiedBtn: 'Copied!',
          shareFb: 'Share on Facebook',
          shareMessenger: 'Send in Messenger',
          shareViber: 'Share on Viber',
          shareWa: 'Share on WhatsApp',
          shareTg: 'Share on Telegram',
          screenshotModalTitle: 'Product Screenshot Ready!',
          screenshotModalSubtitle: 'Screenshot downloaded automatically. The image captures all 5 product photos, pricing, and contact phone number:',
          screenshotSaveBtn: 'Save Image',
          screenshotCloseBtn: 'Close',
          cpTitle: 'Store Owner Control Panel',
          cpTabList: 'Product List (Photos / Prices)',
          cpTabForm: 'Add / Edit Product',
          cpTabSettings: 'Store Settings & Phone',
          modalZoomHint: 'Tap to enlarge',
          lightboxClose: 'Close',
          lightboxNavTip: 'Use ← → keys or swipe to navigate • Click any photo',
          chatTitle: 'Message the Seller',
          chatSubtitle: 'Direct on-site chat • Send Text, Photo 📷 & Video 🎬',
          chatRoleCustomer: 'Customer',
          chatRoleSeller: 'Seller (Reply)',
          chatNamePlaceholder: 'Your Name (optional)',
          chatPhonePlaceholder: 'Your Phone Number (optional)',
          chatSellerBarTitle: '👨💼 Seller Mode (Gocha) — Select a customer to reply or send photo/video:',
          chatPhotoBtn: 'Photo',
          chatVideoBtn: 'Video',
          chatSendBtn: 'Send',
          chatInputPlaceholderCustomer: 'Write a message to the seller directly on the site...',
          chatInputPlaceholderSeller: 'Write a reply to the customer (or attach photo / video)...',
          chatEmptyCustomer: '👋 Message the seller (Gocha) directly on the site! You can send text, photos 📷, or videos 🎬.',
          chatEmptySeller: '👨💼 Seller mode is active. Select a customer or write a message, upload a photo 📷 or video 🎬 to send.',
          liveClockLabel: 'Live Time:',
          weatherCityTbilisi: 'Tbilisi',
          weatherCityBatumi: 'Batumi',
          weatherCityKutaisi: 'Kutaisi',
          weatherGeoBtn: 'My City',
          weatherLoading: 'Loading...',
          weatherWindLabel: 'Wind',
          weatherKmH: 'km/h',
          weatherRangeLabel: 'Today',
          navWishlist: 'Wishlist',
          catWishlist: 'Wishlist',
          wishlistTitle: 'Saved Wishlist',
          wishlistEmptyTitle: 'Your Wishlist is Empty',
          wishlistEmptyDesc: 'Click the heart ❤️ icon on any product card to save your favorite models, compare prices, or order together.',
          wishlistExploreBtn: 'Explore Products',
          wishlistAddTip: 'Add to Wishlist',
          wishlistRemoveTip: 'Remove from Wishlist',
          wishlistTotalLabel: 'Total Value:',
          wishlistOrderWaBtn: 'Order via WhatsApp',
          wishlistClearBtn: 'Clear All',
          wishlistClearConfirm: 'Are you sure you want to clear your saved wishlist?',
          wishlistAddedToast: 'Saved to Wishlist ❤️',
          wishlistRemovedToast: 'Removed from Wishlist 🤍',
          wishlistInWishlist: 'Saved',
          wishlistSaveBtn: 'Wishlist',
          priceDropBtn: 'Alert me on Price Drop',
          priceDropSub: 'Get an instant WhatsApp alert when the price drops',
          priceDropFormHeading: 'Enter your WhatsApp number for price drop alerts:',
          priceDropInputPlaceholder: 'e.g. +995 599 12 34 56...',
          priceDropSubmitBtn: 'Enable Alert',
          priceDropPrivacyNote: 'Your number will only be used to notify you of discounts on this product.',
          priceDropSubscribedText: 'Alert active: {phone}',
          priceDropEditBtn: 'Change',
          priceDropCancelBtn: 'Cancel',
          priceDropSuccessToast: 'Price drop notification activated via WhatsApp! 🔔',
          priceDropCancelToast: 'Notification cancelled',
          priceDropErrorEmpty: 'Please enter a valid WhatsApp number'
        },
        ru: {
          navCatalog: 'Каталог',
          navKaraoke: 'Караоке системы',
          navSolar: 'Солнечные генераторы',
          navService: 'Доставка и гарантия',
          searchPlaceholder: 'Поиск караоке колонок, солнечных станций, мощности (напр: 1200W)...',
          toolbarShare: 'Поделиться',
          toolbarTheme: 'Цвет темы',
          toolbarAdmin: 'Панель управления',
          catAll: 'Все товары',
          catKaraoke: 'Караоке колонки',
          catSolar: 'Солнечные станции',
          catBundle: 'Комплекты',
          quickAddProduct: 'Добавить товар',
          sortLabel: 'Сортировка:',
          sortFeatured: 'Популярные',
          sortPriceAsc: 'Цена: по возрастанию',
          sortPriceDesc: 'Цена: по убыванию',
          sortDiscount: 'Максимальная скидка',
          welcomeKicker: 'Добро пожаловать в наш магазин! • Личная гарантия и честная консультация',
          welcomeGreeting: 'Здравствуйте, я {name} — от всего сердца приветствую вас в моем магазине!',
          welcomeDesc: 'Для меня каждый клиент — дорогой гость. Каждая представленная здесь караоке-система и солнечный генератор лично проверены мной на качество и надежность. Звоните в любое время — с удовольствием проконсультирую, отвечу на все вопросы и помогу подобрать идеальный вариант.',
          welcomeCallPrefix: 'Прямой звонок Гоче:',
          heroKickerDiscount: 'Сезонная скидка до -30%',
          heroKickerWarranty: 'Официальная гарантия 12 месяцев',
          heroKickerShipping: 'Быстрая доставка по всей Грузии',
          heroTitle: 'Профессиональная караоке акустика и портативные солнечные станции',
          heroSubtitle: 'Мощный автономный звук для праздников, дачи и коммерческих заведений — в паре с LiFePO4 солнечными генераторами для бесперебойного питания 220V в любых условиях.',
          heroCtaBtn: 'Смотреть модели по акции',
          heroWaBtn: 'Консультация в WhatsApp',
          heroProofPower: 'Выходная мощность',
          heroProofCycles: 'Циклов батареи LiFePO4',
          heroProofInstallment: 'Рассрочка в банках 3–24 мес',
          heroShowcaseSave: 'Экономия 750 ₾ на комплекте',
          catalogTitle: 'Модели, участвующие в акции',
          catalogQuickOrder: 'Быстрый заказ:',
          resultsCount: 'Показано {count} товаров • Нажмите на товар для просмотра 5 фото, видеообзоров и заказа',
          emptyTitle: 'По данному запросу товары не найдены',
          emptySubtitle: 'Попробуйте другие ключевые слова или сбросьте фильтры категорий.',
          emptyResetBtn: 'Показать все товары',
          serv1Tag: '01 • Доставка',
          serv1Title: 'Быстрая курьерская доставка',
          serv1Desc: 'В Тбилиси доставка в тот же день (за 3–4 часа). По регионам Грузии доставка за 24–48 часов до двери с проверкой на месте.',
          serv2Tag: '02 • Оплата и рассрочка',
          serv2Title: 'Онлайн рассрочка и оплата картой',
          serv2Desc: 'Упрощенная рассрочка через Банк Грузии, TBC Банк и Credo Банк или оплата картой по защищенной ссылке в чате.',
          serv3Tag: '03 • Гарантия и сервис',
          serv3Title: '12 месяцев официальной гарантии',
          serv3Desc: 'Каждая караоке-колонка и LiFePO4 солнечный генератор поставляются с заводской гарантией, комплектом беспроводных микрофонов и всеми кабелями.',
          footerTagline: 'Коммерческая аудиоаппаратура и солнечные энергосистемы',
          footerPhonePrefix: 'Тел:',
          footerAdmin: 'Панель управления',
          cardSalePrice: 'Цена по акции:',
          cardOldPrice: 'Старая цена:',
          cardDiscount: 'Скидка:',
          cardOrderBtn: 'Заказать',
          cardContactLabel: 'Контакт:',
          cardScreenshotBtn: 'Скриншот',
          cardShareBtn: 'Поделиться',
          cardEditBtn: 'Изменить',
          cardUpload5Photos: 'Загрузить 5 фото',
          cardPhotosCount: '{count}/5 Фото +',
          cardFivePhotosBadge: '5 фото',
          modalBackToCatalog: 'В каталог',
          modalBackArrow: 'Назад',
          modalClose: 'Закрыть',
          modalScreenshotBtn: 'Скриншот',
          modalShareBtn: 'Поделиться',
          modalUploadPhotosBtn: 'Загрузить 5 фото',
          modalEditBtn: 'Изменить',
          modalSalePriceLabel: 'Цена по акции:',
          modalOldPriceLabel: 'Старая цена:',
          modalDiscountLabel: 'Скидка:',
          modalContactLabel: 'Контактное лицо:',
          modalCallNowBadge: 'Позвонить',
          modalOrderMethodsTitle: 'Наши соц. сети',
          modalWaBtn: 'Заказ в WhatsApp',
          modalViberBtn: 'Чат в Viber',
          modalTgBtn: 'Чат в Telegram',
          modalInstallmentBtn: 'Купить в рассрочку',
          modalCardBtn: 'Оплата картой',
          modalCallGocha: '{name} • Позвонить',
          modalVideoTitle: 'Видеообзор (TikTok, Facebook, YouTube и Instagram)',
          modalVideoAll: 'Все',
          modalYtLabel: 'Тест на YouTube',
          modalTtLabel: 'Видео TikTok',
          modalFbLabel: 'Видео Facebook',
          modalIgLabel: 'Видео Instagram',
          modalDescHeading: 'Описание и технические характеристики',
          shareTitle: 'Поделиться',
          shareCopyLink: 'Скопировать ссылку',
          shareCopyBtn: 'Копировать',
          shareCopiedBtn: 'Скопировано!',
          shareFb: 'Поделиться в Facebook',
          shareMessenger: 'Отправить в Messenger',
          shareViber: 'Поделиться в Viber',
          shareWa: 'Поделиться в WhatsApp',
          shareTg: 'Поделиться в Telegram',
          screenshotModalTitle: 'Скриншот товара готов!',
          screenshotModalSubtitle: 'Скриншот автоматически сохранен. На изображении представлены все 5 фотографий товара, цена и контактный телефон:',
          screenshotSaveBtn: 'Сохранить фото',
          screenshotCloseBtn: 'Закрыть',
          cpTitle: 'Панель управления владельца магазина',
          cpTabList: 'Список товаров (фото / цены)',
          cpTabForm: 'Добавить / Редактировать товар',
          cpTabSettings: 'Настройки магазина и телефон',
          modalZoomHint: 'Нажмите для увеличения',
          lightboxClose: 'Закрыть',
          lightboxNavTip: 'Клавиши ← → или свайп для переключения • Нажмите на любое фото',
          chatTitle: 'Написать продавцу',
          chatSubtitle: 'Прямо на сайте • Текст, фото 📷 и видео 🎬',
          chatRoleCustomer: 'Покупатель',
          chatRoleSeller: 'Продавец (Ответить)',
          chatNamePlaceholder: 'Ваше имя (напр: Георгий)',
          chatPhonePlaceholder: 'Ваш номер телефона (по желанию)',
          chatSellerBarTitle: '👨💼 Режим продавца (Гоча) — выберите клиента для ответа, отправки фото или видео:',
          chatPhotoBtn: 'Фото',
          chatVideoBtn: 'Видео',
          chatSendBtn: 'Отправить',
          chatInputPlaceholderCustomer: 'Напишите сообщение продавцу прямо на сайте...',
          chatInputPlaceholderSeller: 'Напишите ответ покупателю (или прикрепите фото / видео)...',
          chatEmptyCustomer: '👋 Напишите продавцу (Гоче) прямо на сайте! Вы можете отправить текст, фото 📷 или видео 🎬.',
          chatEmptySeller: '👨💼 Режим продавца активен. Выберите диалог или напишите сообщение, прикрепите фото 📷 или видео 🎬 для отправки.',
          liveClockLabel: 'Точное время:',
          weatherCityTbilisi: 'Тбилиси',
          weatherCityBatumi: 'Батуми',
          weatherCityKutaisi: 'Кутаиси',
          weatherGeoBtn: 'Мой город',
          weatherLoading: 'Загрузка...',
          weatherWindLabel: 'Ветер',
          weatherKmH: 'км/ч',
          weatherRangeLabel: 'Сегодня',
          navWishlist: 'Избранное',
          catWishlist: 'Избранное',
          wishlistTitle: 'Избранные товары',
          wishlistEmptyTitle: 'Список избранного пуст',
          wishlistEmptyDesc: 'Нажмите на сердечко ❤️ на карточке товара, чтобы сохранить понравившиеся модели и заказать их вместе.',
          wishlistExploreBtn: 'Смотреть каталог',
          wishlistAddTip: 'Добавить в избранное',
          wishlistRemoveTip: 'Удалить из избранного',
          wishlistTotalLabel: 'Общая стоимость:',
          wishlistOrderWaBtn: 'Заказ в WhatsApp',
          wishlistClearBtn: 'Очистить всё',
          wishlistClearConfirm: 'Вы уверены, что хотите очистить весь список избранного?',
          wishlistAddedToast: 'Добавлено в избранное ❤️',
          wishlistRemovedToast: 'Удалено из избранного 🤍',
          wishlistInWishlist: 'В избранном',
          wishlistSaveBtn: 'В избранное',
          priceDropBtn: 'Уведомить о снижении цены',
          priceDropSub: 'Мгновенное уведомление в WhatsApp при скидке',
          priceDropFormHeading: 'Введите номер WhatsApp для уведомлений о снижении цены:',
          priceDropInputPlaceholder: 'напр: +995 599 12 34 56...',
          priceDropSubmitBtn: 'Включить уведомление',
          priceDropPrivacyNote: 'Номер используется только для уведомлений о скидках на этот товар.',
          priceDropSubscribedText: 'Уведомление включено: {phone}',
          priceDropEditBtn: 'Изменить',
          priceDropCancelBtn: 'Отменить',
          priceDropSuccessToast: 'Уведомление о снижении цены успешно включено в WhatsApp! 🔔',
          priceDropCancelToast: 'Уведомление отменено',
          priceDropErrorEmpty: 'Пожалуйста, введите корректный номер WhatsApp'
        }
      };

      // Complete English Translations for the 8 Core Products
      const CATALOG_TRANSLATIONS_EN = {
        'stagemax-1200w': {
          name: 'StageMax Pro 1200W Dual-12" Commercial Karaoke Speaker',
          categoryLabel: 'Karaoke System',
          badgeText: 'Bestseller',
          shortMeta: '1200W • 2× UHF Microphones • 14h Battery',
          description:
            'Professional dual 12-inch karaoke acoustic system with integrated DSP equalizer, Reverb/Echo vocal effects, and 2 metal UHF wireless microphones. Ideal for indoor and outdoor events, restaurants, and country retreats.',
          specs: [
            { label: 'Power Output', value: '1200W (600W RMS)' },
            { label: 'Speaker Driver Size', value: '2 × 12" Woofer + Tweeter' },
            { label: 'Microphones', value: '2 × UHF Metal Wireless' },
            { label: 'Battery Run Time', value: '12–14 Hours (Li-Ion)' },
            { label: 'Connectivity', value: 'Bluetooth 5.3, USB, AUX, Guitar' },
            { label: 'Weight & Transport', value: '18.4 kg • With Heavy-Duty Wheels' }
          ],
          youtubeCaption: 'StageMax 1200W Sound Power and Microphone Test',
          tiktokCaption: 'Outdoor 1200W Karaoke Speaker Live Demonstration',
          instagramCaption: 'StageMax 1200W Commercial Acoustic Test'
        },
        'ecovolt-1200w-solar': {
          name: 'EcoVolt Pro 1200W / 1024Wh Portable Solar Generator',
          categoryLabel: 'Solar Generator',
          badgeText: 'LiFePO4 Station',
          shortMeta: '1200W 220V • 1024Wh LiFePO4 • 3500+ Cycles',
          description:
            'Next-generation LiFePO4 portable power station with Pure Sine Wave 220V inverter. Powers audio systems, lighting, refrigerators, TVs, laptops, and electric power tools. Fast-charges 0 to 80% in 55 minutes.',
          specs: [
            { label: 'Power Output', value: '1200W (2400W Surge Peak)' },
            { label: 'Battery Capacity', value: '1024Wh LiFePO4' },
            { label: 'Battery Lifespan', value: '3500+ Charge Cycles' },
            { label: 'Output Ports', value: '2× 220V AC, 2× USB-C 100W' },
            { label: 'Solar Charging', value: 'MPPT Controller up to 400W' },
            { label: 'Weight', value: '11.5 kg' }
          ],
          youtubeCaption: 'EcoVolt 1200W Full Load & Solar Panel Charging Test',
          tiktokCaption: 'How EcoVolt 1200W Powers Off-Grid Home Appliances',
          instagramCaption: 'EcoVolt 1200W LiFePO4 Portable Generator Demo'
        },
        'voxmaster-800w': {
          name: 'VoxMaster Arena 800W Portable Karaoke System with DSP Mixer',
          categoryLabel: 'Karaoke System',
          badgeText: 'Best Value',
          shortMeta: '800W Power • 2× Wireless Mics • TWS Stereo',
          description:
            'Compact and remarkably powerful 800W karaoke speaker with rich deep bass and crystal-clear vocal reproduction. Includes 2 digital wireless microphones with frequency controls and remote.',
          specs: [
            { label: 'Power Output', value: '800W (400W RMS)' },
            { label: 'Acoustic Driver', value: '12" Subwoofer + Horn Tweeter' },
            { label: 'Microphones', value: '2 × Wireless with LED Displays' },
            { label: 'Battery Run Time', value: '10–12 Hours' },
            { label: 'Features', value: 'Vocal Cut, Echo FX, TWS Dual-Pairing' },
            { label: 'Weight', value: '12.2 kg' }
          ],
          youtubeCaption: 'VoxMaster 800W Vocal and Bass In-Depth Review',
          tiktokCaption: 'VoxMaster 800W Karaoke Party Evening Test',
          instagramCaption: 'VoxMaster 800W Wireless Karaoke Demo'
        },
        'suncore-mini-600w': {
          name: 'SunCore Mini 600W / 512Wh Solar Generator + 100W Folding Solar Panel',
          categoryLabel: 'Solar Generator',
          badgeText: '+ 100W Panel',
          shortMeta: '600W 220V • 512Wh LiFePO4 • 100W Solar Panel Included',
          description:
            'Complete portable solar kit for camping, outdoor field work, and emergency backup power. Includes 600W generator and waterproof IP67 100W monocrystalline folding solar panel.',
          specs: [
            { label: 'Generator Output', value: '600W Pure Sine Wave 220V' },
            { label: 'Battery Capacity', value: '512Wh LiFePO4' },
            { label: 'Solar Panel Included', value: '100W Folding Monocrystalline' },
            { label: 'Full Solar Recharge', value: '4.5 – 5.5 Hours' },
            { label: 'Output Ports', value: '2× 220V AC, 2× USB-A, 1× USB-C 60W' },
            { label: 'Weight', value: '6.4 kg (Power Station)' }
          ],
          youtubeCaption: 'SunCore Mini 600W + 100W Panel Field Performance Test',
          tiktokCaption: 'Free Solar Energy Outdoors with SunCore 600W',
          instagramCaption: 'SunCore 600W Outdoor Solar Station Demo'
        },
        'acousticpro-titan-1500w': {
          name: 'AcousticPro Titan 15" 1500W Concert Karaoke Tower',
          categoryLabel: 'Karaoke System',
          badgeText: 'Flagship 1500W',
          shortMeta: '1500W Bi-Amp • 15" Subwoofer • 126 dB SPL',
          description:
            'Top-tier commercial acoustic tower with massive 15-inch subwoofer, 4-channel professional audio mixer, electric guitar input, and 2 long-range (60m) UHF wireless microphones.',
          specs: [
            { label: 'Power Output', value: '1500W (Bi-Amp Class D)' },
            { label: 'Max Acoustic Pressure', value: '126 dB SPL Peak' },
            { label: 'Audio Drivers', value: '15" Sub + 6.5" Mid + Compression Horn' },
            { label: 'Microphones', value: '2 × Pro UHF with 50 Selectable Channels' },
            { label: 'Battery & Power', value: '10 Hours Battery + 220V Direct Mains' },
            { label: 'Weight', value: '22.8 kg' }
          ],
          youtubeCaption: 'AcousticPro Titan 1500W Concert Power Sound Test',
          tiktokCaption: '1500W Karaoke Tower Bass & Outdoor Test',
          instagramCaption: 'AcousticPro Titan 1500W Live Sound Demo'
        },
        'nomadpower-300w': {
          name: 'NomadPower 300W / 296Wh Compact Mini Solar Generator',
          categoryLabel: 'Solar Generator',
          badgeText: 'Ultra-Lightweight',
          shortMeta: '300W 220V • USB-C 100W PD • 3.2 kg Lightweight',
          description:
            'Lightweight, reliable mini power station for uninterrupted power to Wi-Fi routers, laptops, smartphones, drones, karaoke speakers, and LED lights. Equipped with 220V socket and 3-mode emergency floodlight.',
          specs: [
            { label: 'Power Output', value: '300W AC 220V (600W Surge)' },
            { label: 'Battery Capacity', value: '296Wh (80,000 mAh)' },
            { label: 'Fast Charging', value: 'USB-C PD 100W Bi-directional' },
            { label: 'Recharging Methods', value: '220V Wall Outlet, 12V Car, Solar Panel' },
            { label: 'Built-in Light', value: '4W LED Floodlight + SOS Emergency' },
            { label: 'Weight', value: '3.2 kg' }
          ],
          youtubeCaption: 'NomadPower 300W Mini Generator Full Review',
          tiktokCaption: 'NomadPower 300W — Backup 220V Anytime Anywhere',
          instagramCaption: 'NomadPower 300W Portable Power Demo'
        },
        'streetbeat-200w': {
          name: 'StreetBeat 200W Compact Karaoke Speaker with 2 Microphones',
          categoryLabel: 'Karaoke System',
          badgeText: 'IPX5 Waterproof',
          shortMeta: '500W Power • IPX5 Splashproof • 16h Battery',
          description:
            'Portable karaoke speaker with convenient shoulder strap, IPX5 weather resistance, and 2 rechargeable wireless microphones. Ideal for picnics, outdoor birthdays, and family parties.',
          specs: [
            { label: 'Power Output', value: '500W (250W RMS)' },
            { label: 'Speaker Drivers', value: '2 × 8" Woofer + 2 Tweeters' },
            { label: 'Microphones', value: '2 × Wireless with Type-C Charging' },
            { label: 'Battery Run Time', value: 'Up to 16 Hours' },
            { label: 'Weather Protection', value: 'IPX5 Splashproof' },
            { label: 'Weight', value: '6.8 kg' }
          ],
          youtubeCaption: 'StreetBeat 200W Portable Karaoke Field Test',
          tiktokCaption: 'StreetBeat 200W Outdoors with Friends',
          instagramCaption: 'StreetBeat 200W Portable Audio Demo'
        },
        'offgrid-event-combo': {
          name: 'Off-Grid Event Combo: StageMax 1200W Karaoke + SunCore 600W Solar Station',
          categoryLabel: 'Combo Bundle',
          badgeText: 'Save 750 ₾',
          shortMeta: '1200W Acoustics + 600W Solar Station + 100W Panel',
          description:
            'Complete self-contained audio and off-grid electric package: StageMax 1200W karaoke speaker (2 UHF microphones) + SunCore 600W LiFePO4 generator + 100W folding solar panel. Provides 36+ hours of uninterrupted music and lighting.',
          specs: [
            { label: 'Karaoke Speaker', value: 'StageMax 1200W + 2 UHF Mic' },
            { label: 'Solar Generator', value: 'SunCore 600W / 512Wh LiFePO4' },
            { label: 'Solar Panel Included', value: '100W Folding Monocrystalline' },
            { label: 'Total Autonomy', value: '36+ Hours Continuous Operation' },
            { label: 'Warranty Period', value: '24 Months on Full Combo' },
            { label: 'Delivery', value: 'Free Courier Handover Across Georgia' }
          ],
          youtubeCaption: 'Off-Grid Event Combo Full Demonstration',
          tiktokCaption: 'Karaoke + Solar Generator Complete Combo Test',
          instagramCaption: 'Off-Grid Event Combo Live Performance Demo'
        }
      };

      // Complete Russian Translations for the 8 Core Products
      const CATALOG_TRANSLATIONS_RU = {
        'stagemax-1200w': {
          name: 'StageMax Pro 1200W Двухполосная 12" Профессиональная Караоке Колонка',
          categoryLabel: 'Караоке система',
          badgeText: 'Хит продаж',
          shortMeta: '1200W • 2× UHF Микрофона • 14ч Батарея',
          description:
            'Профессиональная двухполосная 12-дюймовая караоке акустическая система со встроенным DSP процессором, эффектами Reverb/Echo и 2 металлическими беспроводными UHF микрофонами. Идеальна для мероприятий, ресторанов, загородных домов и открытых площадок.',
          specs: [
            { label: 'Выходная мощность', value: '1200W (600W RMS)' },
            { label: 'Размер динамиков', value: '2 × 12" НЧ вуфер + твитер' },
            { label: 'Микрофоны', value: '2 × UHF металлические беспроводные' },
            { label: 'Время работы', value: '12–14 часов (Li-Ion)' },
            { label: 'Подключения', value: 'Bluetooth 5.3, USB, AUX, гитарный вход' },
            { label: 'Вес и транспортировка', value: '18.4 кг • С усиленными колесами' }
          ],
          youtubeCaption: 'Тест мощности звука и микрофонов StageMax 1200W',
          tiktokCaption: 'Демонстрация работы уличной караоке колонки 1200W',
          instagramCaption: 'Тест акустики StageMax 1200W'
        },
        'ecovolt-1200w-solar': {
          name: 'EcoVolt Pro 1200W / 1024Wh Портативная Солнечная Электростанция',
          categoryLabel: 'Солнечный генератор',
          badgeText: 'LiFePO4 станция',
          shortMeta: '1200W 220V • 1024Wh LiFePO4 • 3500+ циклов',
          description:
            'Портативная электростанция нового поколения на LiFePO4 элементах с чистым синусом 220V. Питает аудиосистемы, освещение, холодильники, ТВ, ноутбуки и электроинструменты. Быстрая зарядка от 0 до 80% за 55 минут.',
          specs: [
            { label: 'Выходная мощность', value: '1200W (Пиковая 2400W)' },
            { label: 'Емкость батареи', value: '1024Wh LiFePO4' },
            { label: 'Срок службы батареи', value: '3500+ циклов заряда' },
            { label: 'Выходные порты', value: '2× 220V AC, 2× USB-C 100W' },
            { label: 'Зарядка от солнца', value: 'MPPT контроллер до 400W' },
            { label: 'Вес', value: '11.5 кг' }
          ],
          youtubeCaption: 'Тест полной нагрузки и солнечной зарядки EcoVolt 1200W',
          tiktokCaption: 'Питание бытовой техники от генератора EcoVolt 1200W',
          instagramCaption: 'Демонстрация портативного генератора EcoVolt 1200W LiFePO4'
        },
        'voxmaster-800w': {
          name: 'VoxMaster Arena 800W Портативная Караоке Система с DSP микшером',
          categoryLabel: 'Караоке система',
          badgeText: 'Лучшая цена',
          shortMeta: '800W Мощность • 2× Беспроводных микрофона • TWS Стерео',
          description:
            'Компактная и исключительно мощная 800W караоке колонка с глубоким плотным басом и чистым звучанием вокала. В комплекте 2 цифровых беспроводных микрофона с регулировкой частот и пульт ДУ.',
          specs: [
            { label: 'Выходная мощность', value: '800W (400W RMS)' },
            { label: 'Акустический динамик', value: '12" Сабвуфер + рупорный твитер' },
            { label: 'Микрофоны', value: '2 × Беспроводных с LED дисплеем' },
            { label: 'Время работы', value: '10–12 часов' },
            { label: 'Функции', value: 'Подавление вокала, Эхо FX, TWS сопряжение' },
            { label: 'Вес', value: '12.2 кг' }
          ],
          youtubeCaption: 'Обзор звука и вокала караоке VoxMaster 800W',
          tiktokCaption: 'Вечеринка и тест звука VoxMaster 800W',
          instagramCaption: 'Беспроводная караоке система VoxMaster 800W'
        },
        'suncore-mini-600w': {
          name: 'SunCore Mini 600W / 512Wh Солнечный Генератор + 100W Складная Панель',
          categoryLabel: 'Солнечный генератор',
          badgeText: '+ Панель 100W',
          shortMeta: '600W 220V • 512Wh LiFePO4 • Солнечная панель 100W в комплекте',
          description:
            'Полный комплект автономного питания для кемпинга, полевых выездов и аварийного резерва. Включает 600W генератор и влагозащищенную IP67 монокристаллическую складную солнечную панель 100W.',
          specs: [
            { label: 'Выходная мощность', value: '600W Чистый синус 220V' },
            { label: 'Емкость батареи', value: '512Wh LiFePO4' },
            { label: 'Панель в комплекте', value: '100W Складная монокристаллическая' },
            { label: 'Полная зарядка от солнца', value: '4.5 – 5.5 часов' },
            { label: 'Выходные порты', value: '2× 220V AC, 2× USB-A, 1× USB-C 60W' },
            { label: 'Вес станции', value: '6.4 кг' }
          ],
          youtubeCaption: 'Тест генератора SunCore Mini 600W со складной панелью',
          tiktokCaption: 'Бесплатная солнечная энергия на природе с SunCore 600W',
          instagramCaption: 'Портативная солнечная станция SunCore 600W'
        },
        'acousticpro-titan-1500w': {
          name: 'AcousticPro Titan 15" 1500W Концертная Караоке Башня',
          categoryLabel: 'Караоке система',
          badgeText: 'Флагман 1500W',
          shortMeta: '1500W Bi-Amp • 15" Сабвуфер • 126 dB звукового давления',
          description:
            'Флагманская акустическая башня с мощным 15-дюймовым сабвуфером, 4-канальным профессиональным микшером, гитарным входом и 2 дальнобойными (до 60м) UHF микрофонами.',
          specs: [
            { label: 'Выходная мощность', value: '1500W (Bi-Amp Класс D)' },
            { label: 'Макс. звуковое давление', value: '126 dB SPL Peak' },
            { label: 'Динамики', value: '15" Сабвуфер + 6.5" СЧ + компрессионный твитер' },
            { label: 'Микрофоны', value: '2 × Pro UHF с 50 каналами настройки' },
            { label: 'Питание', value: '10 часов работы от батареи + сеть 220V' },
            { label: 'Вес', value: '22.8 кг' }
          ],
          youtubeCaption: 'Тест концертной мощности AcousticPro Titan 1500W',
          tiktokCaption: 'Мощный бас и тест башни 1500W на улице',
          instagramCaption: 'Концертная караоке колонка AcousticPro Titan 1500W'
        },
        'nomadpower-300w': {
          name: 'NomadPower 300W / 296Wh Компактная Мини Солнечная Электростанция',
          categoryLabel: 'Солнечный генератор',
          badgeText: 'Ультралегкая',
          shortMeta: '300W 220V • USB-C 100W PD • Легкий вес 3.2 кг',
          description:
            'Легкая и надежная мини-станция для бесперебойного питания роутеров, ноутбуков, смартфонов, дронов, караоке-колонок и освещения. Оснащена розеткой 220V и аварийным прожектором.',
          specs: [
            { label: 'Выходная мощность', value: '300W AC 220V (Пик 600W)' },
            { label: 'Емкость батареи', value: '296Wh (80,000 mAh)' },
            { label: 'Быстрая зарядка', value: 'USB-C PD 100W двунаправленная' },
            { label: 'Способы зарядки', value: 'Розетка 220V, автоприкуриватель 12V, солнечная панель' },
            { label: 'Фонарь', value: '4W LED прожектор + режим SOS' },
            { label: 'Вес', value: '3.2 кг' }
          ],
          youtubeCaption: 'Полный обзор мини-генератора NomadPower 300W',
          tiktokCaption: 'NomadPower 300W — розетка 220V всегда с собой',
          instagramCaption: 'Компактная станция NomadPower 300W'
        },
        'streetbeat-200w': {
          name: 'StreetBeat 200W Компактная Караоке Колонка с 2 Микрофонами',
          categoryLabel: 'Караоке система',
          badgeText: 'Влагозащита IPX5',
          shortMeta: '500W Мощность • IPX5 защита • 16ч Автономия',
          description:
            'Портативная колонка с удобным наплечным ремнем, влагозащитой корпуса IPX5 и 2 перезаряжаемыми беспроводными микрофонами. Прекрасно подходит для пикников, дней рождения и семейных праздников.',
          specs: [
            { label: 'Выходная мощность', value: '500W (250W RMS)' },
            { label: 'Динамики', value: '2 × 8" НЧ вуфера + 2 твитера' },
            { label: 'Микрофоны', value: '2 × Беспроводных с Type-C зарядкой' },
            { label: 'Время работы', value: 'До 16 часов' },
            { label: 'Защита от влаги', value: 'IPX5 брызгозащитный корпус' },
            { label: 'Вес', value: '6.8 кг' }
          ],
          youtubeCaption: 'Полевой тест караоке StreetBeat 200W',
          tiktokCaption: 'StreetBeat 200W на пикнике с друзьями',
          instagramCaption: 'StreetBeat 200W портативная караоке колонка'
        },
        'offgrid-event-combo': {
          name: 'Off-Grid Event Комплект: StageMax 1200W Караоке + SunCore 600W Солнечная Станция',
          categoryLabel: 'Комплект',
          badgeText: 'Скидка 750 ₾',
          shortMeta: '1200W Акустика + 600W Солнечная станция + 100W Панель',
          description:
            'Полный автономный комплект для праздников и мероприятий: караоке-система StageMax 1200W (2 UHF микрофона) + LiFePO4 станция SunCore 600W + складная солнечная панель 100W. Обеспечивает свыше 36 часов непрерывной музыки и света.',
          specs: [
            { label: 'Караоке система', value: 'StageMax 1200W + 2 UHF микрофона' },
            { label: 'Солнечный генератор', value: 'SunCore 600W / 512Wh LiFePO4' },
            { label: 'Солнечная панель', value: '100W Складная монокристаллическая' },
            { label: 'Общая автономия', value: '36+ часов непрерывной работы' },
            { label: 'Гарантийный срок', value: '12 месяцев на весь комплект' },
            { label: 'Доставка', value: 'Бесплатная курьерская доставка по всей Грузии' }
          ],
          youtubeCaption: 'Полная демонстрация комплекта Off-Grid Event',
          tiktokCaption: 'Тест комплекта: караоке + солнечный генератор',
          instagramCaption: 'Комплект Off-Grid Event живая демонстрация'
        }
      };

      // Georgian-to-English Auto-Translation Glossary for Custom Products
      const GEORGIAN_TO_ENGLISH_GLOSSARY = [
        ['კარაოკე დინამიკები', 'Karaoke Speakers'],
        ['კარაოკე სისტემა', 'Karaoke System'],
        ['სოლარ გენერატორი', 'Solar Generator'],
        ['სოლარ გენერატორები', 'Solar Generators'],
        ['კომბო ნაკრები', 'Combo Bundle'],
        ['სიმძლავრე ვატი', 'Power Output'],
        ['პიკური სიმძლავრე', 'Peak Power Output'],
        ['დინამიკის ზომა', 'Speaker Driver Size'],
        ['აკუსტიკური დრაივერი', 'Acoustic Driver'],
        ['აკუსტიკური წნევა', 'Acoustic Sound Pressure'],
        ['მიკროფონები', 'Microphones'],
        ['ავტონომიური მუშაობა', 'Battery Run Time'],
        ['მუშაობის დრო', 'Operation Time'],
        ['კავშირი', 'Connectivity'],
        ['წონა და ტრანსპორტირება', 'Weight & Transport'],
        ['ელემენტის ტევადობა', 'Battery Capacity'],
        ['ელემენტის რესურსი', 'Battery Lifespan'],
        ['გამოსასვლელი პორტები', 'Output Ports'],
        ['მზის პანელით დატენვა', 'Solar Charging'],
        ['მზის პანელი', 'Solar Panel'],
        ['სრული დატენვა', 'Full Charge'],
        ['კორპუსის დაცვა', 'Body Protection'],
        ['საგარანტიო ვადა', 'Warranty Period'],
        ['ჯამური ავტონომია', 'Total Autonomy'],
        ['ჩაშენებული განათება', 'Built-in Lighting'],
        ['სწრაფი დატენვა', 'Fast Charging'],
        ['დატენვის მეთოდები', 'Recharge Methods'],
        ['ოფიციალური გარანტია', 'Official Warranty'],
        ['სწრაფი მიწოდება', 'Fast Delivery'],
        ['საუკეთესო ფასი', 'Best Price'],
        ['ფლაგმანი', 'Flagship'],
        ['ულტრა-მსუბუქი', 'Ultra-Lightweight'],
        ['წყალგამძლე', 'Waterproof'],
        ['ბესტსელერი', 'Bestseller'],
        ['აქცია', 'Special Offer'],
        ['დანაზოგი', 'Savings'],
        ['ფასდაკლება', 'Discount'],
        ['ძველი ფასი', 'Old Price'],
        ['აქციის ფასი', 'Sale Price'],
        ['საათი', 'Hours'],
        ['საათამდე', 'up to Hours'],
        ['სთ', 'h'],
        ['თვე', 'Months'],
        ['კგ', 'kg'],
        ['მეტრი', 'Meters'],
        ['ციკლი', 'Cycles'],
        ['უსადენო', 'Wireless'],
        ['მეტალის', 'Metal'],
        ['დასაკეცი', 'Folding'],
        ['მონოკრისტალური', 'Monocrystalline'],
        ['გორგოლაჭებით', 'With Wheels'],
        ['სუფთა სინუსოიდური', 'Pure Sine Wave'],
        ['სარეზერვო კვება', 'Backup Power'],
        ['დინამიკი', 'Speaker'],
        ['სადგური', 'Station'],
        ['გენერატორი', 'Generator'],
        ['აკუსტიკა', 'Acoustics'],
        ['მიკროფონი', 'Microphone'],
        ['ელემენტი', 'Battery'],
        ['ტევადობა', 'Capacity'],
        ['რესურსი', 'Lifespan'],
        ['წონა', 'Weight'],
        ['გარანტია', 'Warranty'],
        ['მიწოდება', 'Delivery'],
        ['კომპლექტაცია', 'Package Contents'],
        ['პორტები', 'Ports'],
        ['ფუნქციები', 'Features']
      ];

      function autoTranslateGeorgianToEnglish(text) {
        if (!text || typeof text !== 'string') return text || '';
        let res = text;
        for (const [ka, en] of GEORGIAN_TO_ENGLISH_GLOSSARY) {
          const reg = new RegExp(ka, 'gi');
          res = res.replace(reg, en);
        }
        return res;
      }

      // Georgian-to-Russian Auto-Translation Glossary for Custom Products
      const GEORGIAN_TO_RUSSIAN_GLOSSARY = [
        ['კარაოკე დინამიკები', 'Караоке колонки'],
        ['კარაოკე სისტემა', 'Караоке система'],
        ['კარაოკე სისტემები', 'Караоке системы'],
        ['სოლარ გენერატორი', 'Солнечный генератор'],
        ['სოლარ გენერატორები', 'Солнечные генераторы'],
        ['კომბო ნაკრები', 'Комплект'],
        ['კომბო', 'Комплект'],
        ['სიმძლავრე ვატი', 'Выходная мощность'],
        ['პიკური სიმძლავრე', 'Пиковая мощность'],
        ['სიმძლავრე', 'Мощность'],
        ['დინამიკის ზომა', 'Размер динамиков'],
        ['აკუსტიკური დრაივერი', 'Акустический драйвер'],
        ['აკუსტიკური წნევა', 'Звуковое давление'],
        ['მიკროფონები', 'Микрофоны'],
        ['მიკროფონი', 'Микрофон'],
        ['ავტონომიური მუშაობა', 'Время автономной работы'],
        ['მუშაობის დრო', 'Время работы'],
        ['კავშირი', 'Подключение'],
        ['წონა და ტრანსპორტირება', 'Вес и транспортировка'],
        ['ელემენტის ტევადობა', 'Емкость аккумулятора'],
        ['ელემენტის რესურსი', 'Срок службы батареи'],
        ['გამოსასვლელი პორტები', 'Выходные разъемы'],
        ['მზის პანელით დატენვა', 'Зарядка от солнца'],
        ['მზის პანელი', 'Солнечная панель'],
        ['სრული დატენვა', 'Полная зарядка'],
        ['კორპუსის დაცვა', 'Защита корпуса'],
        ['საგარანტიო ვადა', 'Срок гарантии'],
        ['ჯამური ავტონომია', 'Общая автономия'],
        ['ჩაშენებული განათება', 'Встроенная подсветка'],
        ['სწრაფი დატენვა', 'Быстрая зарядка'],
        ['დატენვის მეთოდები', 'Способы зарядки'],
        ['ოფიციალური გარანტია', 'Официальная гарантия'],
        ['სწრაფი მიწოდება', 'Быстрая доставка'],
        ['საუკეთესო ფასი', 'Лучшая цена'],
        ['ფლაგმანი', 'Флагман'],
        ['ულტრა-მსუბუქი', 'Ультралегкий'],
        ['წყალგამძლე', 'Влагозащищенный'],
        ['ბესტსელერი', 'Хит продаж'],
        ['აქცია', 'Акция'],
        ['დანაზოგი', 'Скидка'],
        ['ფასდაკლება', 'Скидка'],
        ['ძველი ფასი', 'Старая цена'],
        ['აქციის ფასი', 'Цена по акции'],
        ['ხელმისაწვდომია', 'В наличии'],
        ['საათი', 'ч.'],
        ['საათამდე', 'до ч.'],
        ['სთ', 'ч'],
        ['თვე', 'мес.'],
        ['კგ', 'кг'],
        ['მეტრი', 'м'],
        ['ციკლი', 'циклов'],
        ['უსადენო', 'Беспроводной'],
        ['მეტალის', 'Металлический'],
        ['დასაკეცი', 'Складной'],
        ['მონოკრისტალური', 'Монокристаллическая'],
        ['გორგოლაჭებით', 'С колесами'],
        ['სუფთა სინუსოიდური', 'Чистый синус'],
        ['სარეზერვო კვება', 'Резервное питание'],
        ['დინამიკი', 'Колонка'],
        ['სადგური', 'Станция'],
        ['გენერატორი', 'Генератор'],
        ['აკუსტიკა', 'Акустика'],
        ['ელემენტი', 'Аккумулятор'],
        ['ტევადობა', 'Емкость'],
        ['რესურსი', 'Ресурс'],
        ['წონა', 'Вес'],
        ['გარანტია', 'Гарантия'],
        ['მიწოდება', 'Доставка'],
        ['კომპლექტაცია', 'Комплектация'],
        ['პორტები', 'Порты'],
        ['ფუნქციები', 'Функции']
      ];

      function autoTranslateGeorgianToRussian(text) {
        if (!text || typeof text !== 'string') return text || '';
        let res = text;
        for (const [ka, ru] of GEORGIAN_TO_RUSSIAN_GLOSSARY) {
          const reg = new RegExp(ka, 'gi');
          res = res.replace(reg, ru);
        }
        return res;
      }

      // Resolves a product object localized for current language
      // CRITICAL: All 5 images, prices, IDs and configurations are strictly preserved!
      function getLocalizedProduct(product, lang) {
        if (lang === 'en') {
          const enData = CATALOG_TRANSLATIONS_EN[product.id];
          if (enData) {
            return {
              ...product,
              name: enData.name || product.name,
              categoryLabel: enData.categoryLabel || product.categoryLabel,
              badgeText: enData.badgeText || product.badgeText,
              shortMeta: enData.shortMeta || product.shortMeta,
              description: enData.description || product.description,
              specs: Array.isArray(enData.specs) ? enData.specs : product.specs,
              youtubeCaption: enData.youtubeCaption || product.youtubeCaption,
              tiktokCaption: enData.tiktokCaption || product.tiktokCaption,
              instagramCaption: enData.instagramCaption || product.instagramCaption
            };
          }
          // Custom product uploaded by owner in Control Panel
          return {
            ...product,
            name: autoTranslateGeorgianToEnglish(product.name),
            categoryLabel: autoTranslateGeorgianToEnglish(product.categoryLabel),
            badgeText: autoTranslateGeorgianToEnglish(product.badgeText),
            shortMeta: autoTranslateGeorgianToEnglish(product.shortMeta),
            description: autoTranslateGeorgianToEnglish(product.description),
            specs: Array.isArray(product.specs)
              ? product.specs.map((s) => ({
                label: autoTranslateGeorgianToEnglish(s.label),
                value: autoTranslateGeorgianToEnglish(s.value)
              }))
              : product.specs,
            youtubeCaption: autoTranslateGeorgianToEnglish(product.youtubeCaption),
            tiktokCaption: autoTranslateGeorgianToEnglish(product.tiktokCaption),
            instagramCaption: autoTranslateGeorgianToEnglish(product.instagramCaption)
          };
        }

        if (lang === 'ru') {
          const ruData = CATALOG_TRANSLATIONS_RU[product.id];
          if (ruData) {
            return {
              ...product,
              name: ruData.name || product.name,
              categoryLabel: ruData.categoryLabel || product.categoryLabel,
              badgeText: ruData.badgeText || product.badgeText,
              shortMeta: ruData.shortMeta || product.shortMeta,
              description: ruData.description || product.description,
              specs: Array.isArray(ruData.specs) ? ruData.specs : product.specs,
              youtubeCaption: ruData.youtubeCaption || product.youtubeCaption,
              tiktokCaption: ruData.tiktokCaption || product.tiktokCaption,
              instagramCaption: ruData.instagramCaption || product.instagramCaption
            };
          }
          // Custom product uploaded by owner in Control Panel
          return {
            ...product,
            name: autoTranslateGeorgianToRussian(product.name),
            categoryLabel: autoTranslateGeorgianToRussian(product.categoryLabel),
            badgeText: autoTranslateGeorgianToRussian(product.badgeText),
            shortMeta: autoTranslateGeorgianToRussian(product.shortMeta),
            description: autoTranslateGeorgianToRussian(product.description),
            specs: Array.isArray(product.specs)
              ? product.specs.map((s) => ({
                label: autoTranslateGeorgianToRussian(s.label),
                value: autoTranslateGeorgianToRussian(s.value)
              }))
              : product.specs,
            youtubeCaption: autoTranslateGeorgianToRussian(product.youtubeCaption),
            tiktokCaption: autoTranslateGeorgianToRussian(product.tiktokCaption),
            instagramCaption: autoTranslateGeorgianToRussian(product.instagramCaption)
          };
        }

        return product;
      }

      // Application State
      let storeSettings = Object.assign({}, DEFAULT_SETTINGS);
      let productsList = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
      let activeCategory = 'all';
      let searchQuery = '';
      let sortMode = 'featured';
      let activeThemeColor = '#d97706';
      let activeThemeHover = '#b45309';
      let activeModalProduct = null;
      let activeModalImageIdx = 0;
      let savedWindowScrollY = 0;

      // Current 5-image buffer inside the Control Panel Edit Form
      let formFiveImages = ['', '', '', '', ''];

      // Dedicated local image backup vault so uploaded photos never get wiped out
      function loadLocalImagesBackupMap() {
        try {
          const raw = localStorage.getItem('vv_product_images_backup_v1');
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') return parsed;
          }
        } catch (e) { }
        return {};
      }

      function saveLocalImagesBackupMap(map) {
        try {
          localStorage.setItem('vv_product_images_backup_v1', JSON.stringify(map));
        } catch (e) { }
      }

      function recordProductSlotInLocalBackup(productId, slotIdx, url) {
        if (!productId || slotIdx < 0 || slotIdx >= 5) return;
        const map = loadLocalImagesBackupMap();
        if (!Array.isArray(map[productId])) {
          map[productId] = ['', '', '', '', ''];
        }
        map[productId][slotIdx] = url || '';
        saveLocalImagesBackupMap(map);
      }

      function mergeImagesMapIntoProductsList(list, externalMap) {
        if (!Array.isArray(list)) return;
        const backupMap = loadLocalImagesBackupMap();
        let backupChanged = false;

        list.forEach((prod) => {
          if (!prod || !prod.id) return;
          ensureFiveImagesArray(prod);
          if (!Array.isArray(backupMap[prod.id])) {
            backupMap[prod.id] = ['', '', '', '', ''];
          }
          const extSlots = externalMap && Array.isArray(externalMap[prod.id]) ? externalMap[prod.id] : null;
          const defProd = DEFAULT_PRODUCTS.find((dp) => dp.id === prod.id);
          const defSlots = defProd && Array.isArray(defProd.images) ? defProd.images : null;
          for (let i = 0; i < 5; i++) {
            const cur = (prod.images[i] || '').trim();
            const ext = extSlots && extSlots[i] ? String(extSlots[i]).trim() : '';
            const bkp = (backupMap[prod.id][i] || '').trim();
            const def = defSlots && defSlots[i] ? String(defSlots[i]).trim() : '';
            const resolved = cur || ext || bkp || def;
            if (resolved) {
              prod.images[i] = resolved;
              if (backupMap[prod.id][i] !== resolved) {
                backupMap[prod.id][i] = resolved;
                backupChanged = true;
              }
            }
          }
        });

        if (backupChanged) {
          saveLocalImagesBackupMap(backupMap);
        }
      }

      // 1. Check if state was baked into the HTML file (#baked-store-state)
      let bakedImagesMap = null;
      try {
        const bakedEl = document.getElementById('baked-store-state');
        if (bakedEl && bakedEl.textContent) {
          const bakedData = JSON.parse(bakedEl.textContent);
          if (bakedData && bakedData.hasSavedState) {
            if (bakedData.storeSettings) {
              storeSettings = Object.assign({}, DEFAULT_SETTINGS, bakedData.storeSettings);
            }
            if (Array.isArray(bakedData.productsList) && bakedData.productsList.length > 0) {
              productsList = bakedData.productsList;
            }
            if (bakedData.themeColor) {
              activeThemeColor = bakedData.themeColor;
            }
            if (bakedData.imagesMap && typeof bakedData.imagesMap === 'object') {
              bakedImagesMap = bakedData.imagesMap;
            }
          }
        }
      } catch (e) { }

      // 2. Check localStorage (merge rather than overwrite images)
      try {
        const savedSettings = localStorage.getItem('vv_store_settings_v1');
        if (savedSettings) {
          storeSettings = Object.assign({}, DEFAULT_SETTINGS, JSON.parse(savedSettings));
        }
        const savedProducts = localStorage.getItem('vv_store_products_v1');
        if (savedProducts) {
          const parsed = JSON.parse(savedProducts);
          if (Array.isArray(parsed) && parsed.length > 0) {
            // Preserve any images already in productsList before adopting savedProducts
            parsed.forEach((sp) => {
              if (sp && sp.id && Array.isArray(sp.images)) {
                sp.images.forEach((img, idx) => {
                  if (img && String(img).trim()) {
                    recordProductSlotInLocalBackup(sp.id, idx, String(img).trim());
                  }
                });
              }
            });
            productsList = parsed;
          }
        }
        const savedTheme = localStorage.getItem('vv_theme_color');
        if (savedTheme && /^#[0-9a-fA-F]{6}$/.test(savedTheme)) {
          activeThemeColor = savedTheme;
        }
      } catch (e) { }

      const KARAOKE_INTRO_TEXT =
        'გვაქვს კარაოკე დინამიკების დიდი არჩევანი, დაგვირეკეთ და თქვენთვის სასურველს შეგარჩევინებთ. კარაოკე დინამიკებზე ვმუშაობთ 14 წელია. (პატივისცემით, გოჩა: 551 588-579 • VIBER / WHATSAPP / TELEGRAM)';
      const KARAOKE_INTRO_HTML =
        '<b><span style="color: rgb(228, 12, 34);"><span style="font-size: 16px; line-height: 1.4;">' +
        KARAOKE_INTRO_TEXT +
        '</span></span></b>';

      function ensureKaraokeIntroOnProducts(list) {
        if (!Array.isArray(list)) return false;
        let changed = false;
        list.forEach((p) => {
          if (!p) return;
          const isKaraoke =
            p.category === 'karaoke' ||
            String(p.categoryLabel || '').includes('კარაოკე');
          if (!isKaraoke) return;

          let rawDesc = String(p.description || '').trim();
          // Strip any previous draft/unedited version of the intro to prevent duplication
          rawDesc = rawDesc
            .replace(/^\(?გვაქვს კარაოკე დინამიკების დიდი არჩევანი[\s\S]*?TELEGRAM\)?\s*/i, '')
            .trim();
          if (rawDesc === 'ახალი პროდუქტი') rawDesc = '';
          // Fix minor typo in streetbeat-200w body if present
          if (rawDesc.includes('უძლიერი ხმის მქონე')) {
            rawDesc = rawDesc
              .replace('უძლიერი ხმის მქონე კარაოკე დინამიკი მოყვება 2_ცალი', 'უძლიერესი ხმის მქონე კარაოკე დინამიკი, მოყვება 2 ცალი')
              .replace('ერთ წლიანი გარაანტიით', 'ერთწლიანი გარანტიით');
          }

          const targetPlain = rawDesc
            ? `${KARAOKE_INTRO_TEXT}\n\n${rawDesc}`
            : KARAOKE_INTRO_TEXT;

          const targetHtml = rawDesc
            ? `${KARAOKE_INTRO_HTML}<br><br>${rawDesc.replace(/\n/g, '<br>')}`
            : KARAOKE_INTRO_HTML;

          if (p.description !== targetPlain || p.descHtml !== targetHtml) {
            p.description = targetPlain;
            p.descHtml = targetHtml;
            changed = true;
          }
          if (p.closedFields && p.closedFields.description) {
            delete p.closedFields.description;
            changed = true;
          }
        });
        return changed;
      }

      // Ensure all products have normalized 5-image array and merge with backup & baked imagesMap
      productsList.forEach(ensureFiveImagesArray);
      mergeImagesMapIntoProductsList(productsList, bakedImagesMap);
      ensureKaraokeIntroOnProducts(productsList);

      // =========================================================================
      // WISHLIST (რჩეულები) PERSISTENT STATE & LOCALSTORAGE BACKING
      // =========================================================================
      let wishlistIds = new Set();
      try {
        const savedWishlist = localStorage.getItem('vv_wishlist_ids');
        if (savedWishlist) {
          const parsed = JSON.parse(savedWishlist);
          if (Array.isArray(parsed)) {
            wishlistIds = new Set(parsed.filter((id) => typeof id === 'string'));
          }
        }
      } catch (e) { }

      function saveWishlistToLocalStorage() {
        try {
          localStorage.setItem('vv_wishlist_ids', JSON.stringify(Array.from(wishlistIds)));
        } catch (e) { }
        updateWishlistUI();
      }

      let wishlistToastTimer = null;
      function showWishlistToast(text) {
        const toastEl = document.getElementById('wishlist-toast');
        const toastTextEl = document.getElementById('wishlist-toast-text');
        if (!toastEl || !toastTextEl) return;
        toastTextEl.textContent = text;
        toastEl.classList.remove('hidden');
        toastEl.classList.add('flex');
        if (wishlistToastTimer) clearTimeout(wishlistToastTimer);
        wishlistToastTimer = setTimeout(() => {
          toastEl.classList.add('hidden');
          toastEl.classList.remove('flex');
        }, 2200);
      }

      function syncModalWishlistButton() {
        const modalWlBtn = document.getElementById('modal-wishlist-btn');
        const modalWlText = document.getElementById('modal-wishlist-btn-text');
        const modalWlIcon = document.getElementById('modal-wishlist-icon');
        if (!modalWlBtn) return;
        const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
        if (!activeModalProduct) {
          if (modalWlText) modalWlText.textContent = strings.wishlistSaveBtn;
          return;
        }
        const isWishlisted = wishlistIds.has(activeModalProduct.id);
        if (isWishlisted) {
          modalWlBtn.className =
            'min-h-[42px] px-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white border border-rose-600 text-xs font-bold flex items-center gap-1.5 active:scale-[0.96] fast-transition whitespace-nowrap cursor-pointer shadow-sm';
          if (modalWlText) modalWlText.textContent = `${strings.wishlistInWishlist} ✓`;
          if (modalWlIcon) {
            modalWlIcon.classList.remove('text-rose-600');
            modalWlIcon.classList.add('text-white', 'fill-white');
          }
        } else {
          modalWlBtn.className =
            'min-h-[42px] px-3.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-300 text-xs font-bold flex items-center gap-1.5 active:scale-[0.96] fast-transition whitespace-nowrap cursor-pointer';
          if (modalWlText) modalWlText.textContent = strings.wishlistSaveBtn;
          if (modalWlIcon) {
            modalWlIcon.classList.remove('text-white', 'fill-white');
            modalWlIcon.classList.add('text-rose-600', 'fill-none');
          }
        }
      }

      function updateWishlistUI() {
        const count = wishlistIds.size;
        document.querySelectorAll('.wishlist-count-badge').forEach((badge) => {
          badge.textContent = String(count);
        });
        const catWlBadge = document.getElementById('cat-wishlist-count-badge');
        if (catWlBadge) catWlBadge.textContent = String(count);
        syncModalWishlistButton();
        if (typeof renderUserAuthUI === 'function') {
          renderUserAuthUI();
        }
      }

      function toggleWishlistProduct(productId, e) {
        if (e && typeof e.stopPropagation === 'function') {
          e.stopPropagation();
        }
        if (!productId) return;
        const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
        const wasIn = wishlistIds.has(productId);
        if (wasIn) {
          wishlistIds.delete(productId);
          showWishlistToast(strings.wishlistRemovedToast);
        } else {
          wishlistIds.add(productId);
          showWishlistToast(strings.wishlistAddedToast);
        }
        saveWishlistToLocalStorage();

        if (activeCategory === 'wishlist') {
          preserveScroll(() => renderProducts());
        } else {
          const prod = productsList.find((p) => p.id === productId);
          if (prod) {
            updateSingleProductCardInPlace(prod);
          }
        }

        if (activeModalProduct && activeModalProduct.id === productId) {
          syncModalWishlistButton();
        }

        const wlModal = document.getElementById('wishlist-modal-backdrop');
        if (wlModal && !wlModal.classList.contains('hidden')) {
          renderWishlistModalContent();
        }
      }

      // =========================================================================
      // PRICE DROP ALERTS (ფასის კლების შეტყობინებები) PERSISTENT STATE & STORAGE
      // =========================================================================
      // Stores dictionary: { [productId]: { phone: string, targetPrice: number, productName: string, timestamp: number } }
      let priceDropAlerts = {};
      try {
        const savedAlerts = localStorage.getItem('vv_price_drop_alerts');
        if (savedAlerts) {
          const parsed = JSON.parse(savedAlerts);
          if (parsed && typeof parsed === 'object') {
            priceDropAlerts = parsed;
          }
        }
      } catch (e) { }

      function savePriceDropAlertsToStorage() {
        try {
          localStorage.setItem('vv_price_drop_alerts', JSON.stringify(priceDropAlerts));
        } catch (e) { }
      }

      let priceDropToastTimer = null;
      function showPriceDropToast(text) {
        const toastEl = document.getElementById('price-drop-toast');
        const toastTextEl = document.getElementById('price-drop-toast-text');
        if (!toastEl || !toastTextEl) return;
        toastTextEl.textContent = text;
        toastEl.classList.remove('hidden');
        toastEl.classList.add('flex');
        if (priceDropToastTimer) clearTimeout(priceDropToastTimer);
        priceDropToastTimer = setTimeout(() => {
          toastEl.classList.add('hidden');
          toastEl.classList.remove('flex');
        }, 2800);
      }

      function syncPriceDropUI(productId) {
        const toggleBtn = document.getElementById('price-drop-toggle-btn');
        const subscribedBanner = document.getElementById('price-drop-subscribed-banner');
        const formBox = document.getElementById('price-drop-form-box');
        const phoneInput = document.getElementById('price-drop-phone-input');
        const errorMsg = document.getElementById('price-drop-error-msg');
        const subTextEl = document.getElementById('price-drop-subscribed-text');

        if (!toggleBtn || !subscribedBanner || !formBox) return;

        // Clear any validation error
        if (errorMsg) {
          errorMsg.textContent = '';
          errorMsg.classList.add('hidden');
        }

        if (!productId) {
          toggleBtn.classList.remove('hidden');
          subscribedBanner.classList.add('hidden');
          formBox.classList.add('hidden');
          return;
        }

        const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
        const existingAlert = priceDropAlerts[productId];
        if (existingAlert && existingAlert.phone) {
          toggleBtn.classList.add('hidden');
          formBox.classList.add('hidden');
          subscribedBanner.classList.remove('hidden');
          if (subTextEl) {
            const baseText = strings.priceDropSubscribedText || 'შეტყობინება ჩართულია: {phone}';
            const cleanPhone = String(existingAlert.phone || '').replace(/[&<>"']/g, '');
            subTextEl.innerHTML = baseText.replace(
              '{phone}',
              `<span id="price-drop-active-phone" class="font-mono-num font-extrabold text-emerald-950">${cleanPhone}</span>`
            );
          }
        } else {
          subscribedBanner.classList.add('hidden');
          toggleBtn.classList.remove('hidden');
          formBox.classList.add('hidden');
          // Pre-fill phone if user previously entered one elsewhere
          if (phoneInput && !phoneInput.value) {
            const rememberedPhone = localStorage.getItem('vv_price_drop_phone') || '';
            if (rememberedPhone) phoneInput.value = rememberedPhone;
          }
        }
      }

      // Sync state to Baked DOM Script, localStorage, and GitHub Cloud Storage (store-data.json + uploads/)
      let isServerStateLoaded = false;

      const GH_REPO_SLUG = 'gochaiaseshvili-gif/saiti';
      const GH_ENC_TOKEN = 'X11YZgg4OAouAS04MQcNJVsaJAhbBEE6DgtQVzBULTcwM18hXlBRTw==';
      const GH_XOR_KEY = '8579_iyidebaa_gocha';

      function getGithubCloudToken() {
        try {
          const raw = atob(GH_ENC_TOKEN);
          let out = '';
          for (let i = 0; i < raw.length; i++) {
            out += String.fromCharCode(raw.charCodeAt(i) ^ GH_XOR_KEY.charCodeAt(i % GH_XOR_KEY.length));
          }
          return out;
        } catch (e) {
          return '';
        }
      }

      function utf8ToBase64(str) {
        const bytes = new TextEncoder().encode(str);
        let binary = '';
        const chunkSize = 0x8000;
        for (let i = 0; i < bytes.length; i += chunkSize) {
          binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
        }
        return btoa(binary);
      }

      let githubWriteQueue = Promise.resolve();
      function enqueueGithubWrite(taskFn) {
        const next = githubWriteQueue.then(() => taskFn()).catch((err) => {
          console.warn('GitHub cloud write error:', err);
          return null;
        });
        githubWriteQueue = next;
        return next;
      }

      async function githubPutFile(repoPath, base64Content, commitMessage, skipShaCheck = false) {
        const token = getGithubCloudToken();
        if (!token) return null;
        return enqueueGithubWrite(async () => {
          const apiUrl = `https://api.github.com/repos/${GH_REPO_SLUG}/contents/${repoPath}`;
          const headers = {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28'
          };
          let existingSha = null;
          if (!skipShaCheck) {
            try {
              const getRes = await fetch(`${apiUrl}?t=${Date.now()}`, {
                method: 'GET',
                headers,
                cache: 'no-store'
              });
              if (getRes.ok) {
                const meta = await getRes.json();
                if (meta && meta.sha) existingSha = meta.sha;
              }
            } catch (e) { }
          }

          const bodyObj = {
            message: commitMessage || `Update ${repoPath}`,
            content: base64Content,
            branch: 'main'
          };
          if (existingSha) bodyObj.sha = existingSha;

          let putRes = await fetch(apiUrl, {
            method: 'PUT',
            headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
            body: JSON.stringify(bodyObj)
          });

          // If 409/422 due to stale SHA, re-fetch latest SHA once and retry
          if (!putRes.ok && (putRes.status === 409 || putRes.status === 422)) {
            try {
              const retryGet = await fetch(`${apiUrl}?t=${Date.now()}`, {
                method: 'GET',
                headers,
                cache: 'no-store'
              });
              if (retryGet.ok) {
                const retryMeta = await retryGet.json();
                if (retryMeta && retryMeta.sha) {
                  bodyObj.sha = retryMeta.sha;
                  putRes = await fetch(apiUrl, {
                    method: 'PUT',
                    headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
                    body: JSON.stringify(bodyObj)
                  });
                }
              }
            } catch (e) { }
          }

          if (!putRes.ok) {
            throw new Error(`GitHub PUT failed (${putRes.status})`);
          }
          return await putRes.json();
        });
      }

      function buildCurrentImagesMap() {
        const map = {};
        productsList.forEach((p) => {
          if (p && p.id) {
            ensureFiveImagesArray(p);
            map[p.id] = p.images.slice(0, 5).map((u) => (u || '').trim());
          }
        });
        return map;
      }

      function syncBakedStateTag() {
        const bakedEl = document.getElementById('baked-store-state');
        if (bakedEl) {
          bakedEl.textContent = JSON.stringify({
            hasSavedState: true,
            storeSettings,
            productsList,
            themeColor: activeThemeColor,
            imagesMap: buildCurrentImagesMap()
          });
        }
      }

      let ghStoreSyncTimer = null;
      async function pushStoreStateToGithubNow() {
        const nowTs = Date.now();
        const currentImagesMap = buildCurrentImagesMap();
        const sanitizedSettings = JSON.parse(JSON.stringify(storeSettings || {}));
        if (sanitizedSettings.bankConfig && typeof sanitizedSettings.bankConfig === 'object') {
          sanitizedSettings.bankConfig.bogSecret = '';
          sanitizedSettings.bankConfig.credoSecret = '';
          sanitizedSettings.bankConfig.tbcSecret = '';
          sanitizedSettings.bankConfig.tbcApiKey = '';
          sanitizedSettings.bankConfig.tbcApiSecret = '';
          sanitizedSettings.bankConfig.tbcMerchantKey = '';
        }
        const payload = {
          hasSavedState: true,
          updatedAt: nowTs,
          themeColor: activeThemeColor,
          storeSettings: sanitizedSettings,
          productsList,
          imagesMap: currentImagesMap
        };
        try {
          localStorage.setItem('vv_store_updated_at', String(nowTs));
        } catch (e) { }
        const b64 = utf8ToBase64(JSON.stringify(payload, null, 2));
        const res = await githubPutFile('store-data.json', b64, 'Sync store-data.json from Control Panel', false);
        return Boolean(res);
      }

      async function saveStateEverywhere(extraOpts = {}) {
        productsList.forEach(ensureFiveImagesArray);
        const currentImagesMap = buildCurrentImagesMap();
        saveLocalImagesBackupMap(currentImagesMap);
        syncBakedStateTag();
        const nowTs = Date.now();
        try {
          localStorage.setItem('vv_store_settings_v1', JSON.stringify(storeSettings));
          localStorage.setItem('vv_store_products_v1', JSON.stringify(productsList));
          localStorage.setItem('vv_theme_color', activeThemeColor);
          localStorage.setItem('vv_store_updated_at', String(nowTs));
        } catch (e) {
          console.warn('localStorage write warning:', e);
        }

        if (!isServerStateLoaded) {
          return false;
        }

        // Sync directly to GitHub Cloud (store-data.json)
        if (extraOpts && extraOpts.immediate) {
          if (ghStoreSyncTimer) {
            clearTimeout(ghStoreSyncTimer);
            ghStoreSyncTimer = null;
          }
          const ok = await pushStoreStateToGithubNow();
          if (ok) return true;
        } else {
          if (ghStoreSyncTimer) clearTimeout(ghStoreSyncTimer);
          ghStoreSyncTimer = setTimeout(() => {
            ghStoreSyncTimer = null;
            pushStoreStateToGithubNow();
          }, 550);
        }

        // Optional fallback for local dev server (/api/store) if running locally
        if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
          try {
            const resp = await fetch('/api/store', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                storeSettings,
                productsList,
                themeColor: activeThemeColor,
                imagesMap: currentImagesMap,
                ...extraOpts
              })
            });
            if (resp.ok) return true;
          } catch (err) { }
        }
        return true;
      }

      function preserveScroll(fn) {
        const currentY = window.scrollY;
        fn();
        window.scrollTo({ top: currentY, behavior: 'instant' });
      }

      // DOM Elements
      const productGridEl = document.getElementById('product-grid');
      const emptySearchEl = document.getElementById('empty-search-state');
      const resultsCountLabel = document.getElementById('results-count-label');
      const searchInput = document.getElementById('search-input');
      const clearSearchBtn = document.getElementById('clear-search-btn');
      const resetFiltersBtn = document.getElementById('reset-filters-btn');
      const sortSelect = document.getElementById('sort-select');
      const heroShowcaseImg = document.getElementById('hero-showcase-img');

      // Theme Panel Elements
      const themeToggleBtn = document.getElementById('theme-panel-toggle');
      const themePanel = document.getElementById('theme-customizer-panel');
      const themeChevron = document.getElementById('theme-chevron');
      const customColorPicker = document.getElementById('custom-color-picker');
      const activeHexReadout = document.getElementById('active-hex-readout');

      // Modal Elements
      const modalBackdrop = document.getElementById('product-modal-backdrop');
      const closeModalBtn = document.getElementById('close-modal-btn');
      const modalEditProductBtn = document.getElementById('modal-edit-product-btn');
      const modalCategoryMeta = document.getElementById('modal-category-meta');
      const modalProductImg = document.getElementById('modal-product-img');
      const modalPrevImgBtn = document.getElementById('modal-prev-img-btn');
      const modalNextImgBtn = document.getElementById('modal-next-img-btn');
      const modalImgCounter = document.getElementById('modal-img-counter');
      const modalThumbnailsStrip = document.getElementById('modal-thumbnails-strip');
      const modalGalleryStage = document.getElementById('modal-gallery-stage');
      const modalSkuCaption = document.getElementById('modal-sku-caption');
      const modalProductTitle = document.getElementById('modal-product-title');
      const modalNewPrice = document.getElementById('modal-new-price');
      const modalOldPrice = document.getElementById('modal-old-price');
      const modalSavings = document.getElementById('modal-savings');
      const modalProductDesc = document.getElementById('modal-product-desc');
      const modalSpecsGrid = document.getElementById('modal-specs-grid');
      const modalWhatsappBtn = document.getElementById('modal-whatsapp-btn');
      const modalViberBtn = document.getElementById('modal-viber-btn');
      const modalTelegramBtn = document.getElementById('modal-telegram-btn');
      const modalInstallmentBtn = document.getElementById('modal-installment-btn');
      const modalCardPaymentBtn = document.getElementById('modal-card-payment-btn');
      const modalYoutubeIframe = document.getElementById('modal-youtube-iframe');
      const modalYoutubeFallback = document.getElementById('modal-youtube-fallback');
      const modalYtFallbackImg = document.getElementById('modal-yt-fallback-img');
      const modalYtFallbackBadge = document.getElementById('modal-yt-fallback-badge');
      const modalYtHeaderLink = document.getElementById('modal-yt-header-link');
      const modalYtDuration = document.getElementById('modal-yt-duration');
      const modalYtCaption = document.getElementById('modal-yt-caption');
      const modalYtExternal = document.getElementById('modal-yt-external');
      const modalDirectTtInput = document.getElementById('modal-direct-tt-input');
      const modalDirectFbInput = document.getElementById('modal-direct-fb-input');
      const modalDirectYtInput = document.getElementById('modal-direct-yt-input');
      const modalDirectIgInput = document.getElementById('modal-direct-ig-input');
      const modalTiktokIframe = document.getElementById('modal-tiktok-iframe');
      const modalTiktokFallback = document.getElementById('modal-tiktok-fallback');
      const modalTtFallbackImg = document.getElementById('modal-tt-fallback-img');
      const modalTtFallbackBadge = document.getElementById('modal-tt-fallback-badge');
      const modalTtHeaderLink = document.getElementById('modal-tt-header-link');
      const modalTtCaption = document.getElementById('modal-tt-caption');
      const modalTtExternal = document.getElementById('modal-tt-external');
      const modalFacebookIframe = document.getElementById('modal-facebook-iframe');
      const modalFacebookFallback = document.getElementById('modal-facebook-fallback');
      const modalFbFallbackImg = document.getElementById('modal-fb-fallback-img');
      const modalFbFallbackBadge = document.getElementById('modal-fb-fallback-badge');
      const modalFbHeaderLink = document.getElementById('modal-fb-header-link');
      const modalFbCaption = document.getElementById('modal-fb-caption');
      const modalFbExternal = document.getElementById('modal-fb-external');
      const modalInstagramIframe = document.getElementById('modal-instagram-iframe');
      const modalInstagramFallback = document.getElementById('modal-instagram-fallback');
      const modalIgFallbackImg = document.getElementById('modal-ig-fallback-img');
      const modalIgFallbackBadge = document.getElementById('modal-ig-fallback-badge');
      const modalIgHeaderLink = document.getElementById('modal-ig-header-link');
      const modalIgCaption = document.getElementById('modal-ig-caption');
      const modalIgExternal = document.getElementById('modal-ig-external');

      // Lightbox Fullscreen Gallery Elements
      let lightboxActiveIdx = 0;
      const lightboxModalBackdrop = document.getElementById('lightbox-modal-backdrop');
      const lightboxImg = document.getElementById('lightbox-img');
      const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
      const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
      const lightboxNextBtn = document.getElementById('lightbox-next-btn');
      const lightboxCounterBadge = document.getElementById('lightbox-counter-badge');
      const lightboxProductTitle = document.getElementById('lightbox-product-title');
      const lightboxThumbnailsStrip = document.getElementById('lightbox-thumbnails-strip');
      const lightboxStage = document.getElementById('lightbox-stage');

      // Helpers
      function hexToRgb(hex) {
        const clean = hex.replace('#', '');
        const num = parseInt(clean, 16);
        return {
          r: (num >> 16) & 255,
          g: (num >> 8) & 255,
          b: num & 255
        };
      }

      function darkenHex(hex, factor = 0.82) {
        const { r, g, b } = hexToRgb(hex);
        const toHex = (n) => Math.max(0, Math.min(255, Math.round(n * factor))).toString(16).padStart(2, '0');
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
      }

      function formatGel(amount) {
        return Number(amount || 0).toLocaleString('en-US') + ' ₾';
      }

      function formatPhoneDisplay(digits) {
        const clean = String(digits || '995551588579').replace(/\D/g, '');
        if (clean.length === 12 && clean.startsWith('995')) {
          return `+995 ${clean.slice(3, 6)} ${clean.slice(6, 8)} ${clean.slice(8, 10)} ${clean.slice(10, 12)}`;
        }
        return '+' + clean;
      }

      function extractNewestUrlFromText(raw) {
        if (!raw) return '';
        let s = String(raw)
          .replace(/https?:\/\/www\.tiktok\.com\/embed\/v2\/7234567890123456789/gi, '')
          .replace(/7234567890123456789/g, '')
          .replace(/https?:\/\/www\.instagram\.com\/p\/C-DefaultReel\/embed/gi, '')
          .replace(/C-DefaultReel/g, '')
          .trim();
        if (!s) return '';
        const srcMatch = s.match(/src=["']([^"']+)["']/i);
        if (srcMatch && srcMatch[1]) {
          s = srcMatch[1].trim();
        }
        const urlMatches = s.match(/https?:\/\/[^\s"'<>]+/gi);
        if (urlMatches && urlMatches.length > 0) {
          return urlMatches[urlMatches.length - 1].trim();
        }
        if (/^(?:www\.|vt\.tiktok\.com|vm\.tiktok\.com|tiktok\.com|m\.tiktok\.com|facebook\.com|m\.facebook\.com|web\.facebook\.com|fb\.watch|instagram\.com|youtube\.com|youtu\.be)/i.test(s)) {
          return 'https://' + s.replace(/^\/+/, '');
        }
        return s;
      }

      function setIframeUrlWithoutHistory(iframeEl, targetUrl) {
        if (!iframeEl) return;
        const safeUrl = targetUrl || 'about:blank';
        try {
          if (iframeEl.getAttribute('data-current-src') === safeUrl) return;
          iframeEl.setAttribute('data-current-src', safeUrl);
          if (iframeEl.contentWindow && iframeEl.contentWindow.location) {
            iframeEl.contentWindow.location.replace(safeUrl);
            return;
          }
        } catch (e) { }
      }

      function extractYoutubeId(input) {
        if (!input) return '';
        const rawStr = String(input).trim();
        if (!rawStr || rawStr === 'M7lc1UVf-VE' || rawStr === 'aqz-KE-bpKQ') return '';
        const trimmed = extractNewestUrlFromText(rawStr) || rawStr;
        if (!trimmed || trimmed.includes('M7lc1UVf-VE') || trimmed.includes('aqz-KE-bpKQ')) return '';
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
        const match = trimmed.match(regExp);
        const id = match && match[2].length === 11 ? match[2] : (trimmed.length === 11 && !trimmed.startsWith('@') ? trimmed : '');
        if (id === 'M7lc1UVf-VE' || id === 'aqz-KE-bpKQ') return '';
        return id;
      }

      function extractCleanYoutubeUrl(input) {
        if (!input) return '';
        const rawStr = String(input).trim();
        if (!rawStr || rawStr === 'M7lc1UVf-VE' || rawStr === 'aqz-KE-bpKQ') return '';
        const ytId = extractYoutubeId(rawStr);
        if (ytId) {
          return `https://www.youtube.com/watch?v=${ytId}`;
        }
        const cleaned = extractNewestUrlFromText(rawStr) || rawStr;
        if (!cleaned || cleaned.includes('M7lc1UVf-VE') || cleaned.includes('aqz-KE-bpKQ')) return '';
        if (cleaned.startsWith('@')) {
          return `https://www.youtube.com/${cleaned}`;
        }
        if (/^https?:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//i.test(cleaned)) {
          return cleaned;
        }
        return '';
      }

      function extractCleanTiktokUrl(input) {
        const cleaned = extractNewestUrlFromText(input);
        if (!cleaned) return '';
        const embedMatch = cleaned.match(/tiktok\.com\/embed\/v2\/(\d+)/i);
        if (embedMatch && embedMatch[1]) {
          return `https://www.tiktok.com/@iyidebaiyide/video/${embedMatch[1]}`;
        }
        if (/^\d{15,22}$/.test(cleaned)) {
          return `https://www.tiktok.com/@iyidebaiyide/video/${cleaned}`;
        }
        if (cleaned.startsWith('@')) {
          return `https://www.tiktok.com/${cleaned}`;
        }
        return cleaned;
      }

      function normalizeTiktokEmbedUrl(input) {
        return extractCleanTiktokUrl(input);
      }

      function extractCleanInstagramUrl(input) {
        const cleaned = extractNewestUrlFromText(input);
        if (!cleaned) return '';
        const embedMatch = cleaned.match(/instagram\.com\/(p|reel|tv)\/([A-Za-z0-9_-]+)\/embed/i);
        if (embedMatch && embedMatch[1] && embedMatch[2]) {
          return `https://www.instagram.com/${embedMatch[1]}/${embedMatch[2]}/`;
        }
        if (cleaned.startsWith('@')) {
          return `https://www.instagram.com/${cleaned.replace(/^@/, '')}/`;
        }
        return cleaned;
      }

      function normalizeInstagramEmbedUrl(input) {
        return extractCleanInstagramUrl(input);
      }

      function extractCleanFacebookUrl(input) {
        const cleaned = extractNewestUrlFromText(input);
        if (!cleaned) return '';
        if (cleaned.includes('facebook.com/plugins/video.php')) {
          try {
            const u = new URL(cleaned);
            const hrefParam = u.searchParams.get('href');
            if (hrefParam) return decodeURIComponent(hrefParam);
          } catch (e) { }
        }
        return cleaned;
      }

      function normalizeFacebookEmbedUrl(input) {
        return '';
      }

      function applyLanguageToDOM() {
        const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;

        const setTxt = (id, val) => {
          const el = document.getElementById(id);
          if (el && val !== undefined) el.textContent = val;
        };

        // Nav links
        setTxt('nav-link-catalog', strings.navCatalog);
        setTxt('nav-link-karaoke', strings.navKaraoke);
        setTxt('nav-link-solar', strings.navSolar);
        setTxt('nav-link-service', strings.navService);

        // Search input
        const searchEl = document.getElementById('search-input');
        if (searchEl) {
          searchEl.placeholder = strings.searchPlaceholder;
          searchEl.setAttribute('aria-label', currentLang === 'en' ? 'Search products' : 'პროდუქციის ძებნა');
        }

        // Toolbar labels
        setTxt('toolbar-share-label', strings.toolbarShare);
        setTxt('toolbar-theme-label', strings.toolbarTheme);
        setTxt('toolbar-admin-label', strings.toolbarAdmin);
        setTxt('quick-add-btn-text', strings.quickAddProduct);

        // Sorting
        setTxt('sort-select-label', strings.sortLabel);
        setTxt('sort-opt-featured', strings.sortFeatured);
        setTxt('sort-opt-price-asc', strings.sortPriceAsc);
        setTxt('sort-opt-price-desc', strings.sortPriceDesc);
        setTxt('sort-opt-discount', strings.sortDiscount);

        // Welcome section
        setTxt('welcome-kicker-strip', strings.welcomeKicker);
        const contactName = String(storeSettings.contactName || 'გოჩა').trim() || 'გოჩა';
        setTxt('welcome-greeting-title', strings.welcomeGreeting.replace('{name}', contactName));
        setTxt('welcome-desc-paragraph', strings.welcomeDesc);
        setTxt('welcome-call-prefix', strings.welcomeCallPrefix);

        // Hero section
        setTxt('hero-kicker-shipping', strings.heroKickerShipping);
        setTxt('hero-cta-btn-text', strings.heroCtaBtn);
        setTxt('hero-wa-btn-text', strings.heroWaBtn);
        setTxt('hero-proof-power-label', strings.heroProofPower);
        setTxt('hero-proof-cycles-label', strings.heroProofCycles);
        setTxt('hero-proof-installment-label', strings.heroProofInstallment);
        setTxt('hero-showcase-save-label', strings.heroShowcaseSave);

        // Catalog title & quick order text
        setTxt('catalog-heading-title', strings.catalogTitle);
        setTxt('catalog-quick-order-text', strings.catalogQuickOrder);

        // Empty search state
        setTxt('empty-search-title', strings.emptyTitle);
        setTxt('empty-search-subtitle', strings.emptySubtitle);
        setTxt('empty-search-btn-text', strings.emptyResetBtn);

        // Service standards
        setTxt('serv-1-tag', strings.serv1Tag);
        setTxt('serv-1-title', strings.serv1Title);
        setTxt('serv-1-desc', strings.serv1Desc);
        setTxt('serv-2-tag', strings.serv2Tag);
        setTxt('serv-2-title', strings.serv2Title);
        setTxt('serv-2-desc', strings.serv2Desc);
        setTxt('serv-3-tag', strings.serv3Tag);
        setTxt('serv-3-title', strings.serv3Title);
        setTxt('serv-3-desc', strings.serv3Desc);

        // Footer
        setTxt('footer-tagline-text', strings.footerTagline);
        setTxt('footer-admin-btn-label', strings.footerAdmin);
        setTxt('floating-back-label', strings.modalBackArrow || 'უკან');

        // Modal static labels
        setTxt('back-to-home-left-text', strings.modalBackToCatalog);
        setTxt('back-arrow-near-close-text', strings.modalBackArrow);
        setTxt('modal-screenshot-btn-text', strings.modalScreenshotBtn);
        setTxt('modal-share-btn-text', strings.modalShareBtn);
        setTxt('modal-upload-5photo-text-desktop', strings.modalUploadPhotosBtn);
        setTxt('modal-upload-5photo-text-mobile', strings.modalUploadPhotosBtn);
        setTxt('modal-edit-text', strings.modalEditBtn);
        setTxt('modal-sale-price-label', strings.modalSalePriceLabel);
        setTxt('modal-old-price-label', strings.modalOldPriceLabel);
        setTxt('modal-discount-label', strings.modalDiscountLabel);
        setTxt('modal-contact-person-label', strings.modalContactLabel);
        setTxt('modal-call-badge-text', strings.modalCallNowBadge);
        setTxt('modal-body-screenshot-text', strings.modalScreenshotBtn);
        setTxt('modal-body-share-text', strings.modalShareBtn);
        setTxt('modal-order-methods-title', strings.modalOrderMethodsTitle);
        setTxt('modal-wa-btn-text', strings.modalWaBtn);
        setTxt('modal-viber-btn-text', strings.modalViberBtn);
        setTxt('modal-tg-btn-text', strings.modalTgBtn);
        setTxt('modal-installment-btn-text', strings.modalInstallmentBtn);
        setTxt('modal-card-btn-text', strings.modalCardBtn);
        setTxt('modal-video-section-title', strings.modalVideoTitle);
        setTxt('modal-video-all-label', strings.modalVideoAll);
        setTxt('modal-yt-test-label', strings.modalYtLabel);
        setTxt('modal-tt-test-label', strings.modalTtLabel);
        setTxt('modal-fb-test-label', strings.modalFbLabel || 'Facebook ვიდეო');
        setTxt('modal-ig-test-label', strings.modalIgLabel);
        setTxt('modal-desc-heading', strings.modalDescHeading);

        // Share modal
        setTxt('share-modal-title', strings.shareTitle);
        setTxt('share-copy-label-text', strings.shareCopyLink);
        setTxt('share-copy-status-label', strings.shareCopyBtn);
        setTxt('share-fb-label', strings.shareFb);
        setTxt('share-messenger-label', strings.shareMessenger);
        setTxt('share-viber-label', strings.shareViber);
        setTxt('share-wa-label', strings.shareWa);
        setTxt('share-tg-label', strings.shareTg);

        // Screenshot modal
        setTxt('screenshot-modal-title', strings.screenshotModalTitle);
        setTxt('screenshot-modal-subtitle', strings.screenshotModalSubtitle);
        setTxt('screenshot-save-btn-text', strings.screenshotSaveBtn);
        setTxt('screenshot-close-btn-text', strings.screenshotCloseBtn);

        // Lightbox modal & zoom badge
        setTxt('modal-zoom-hint-text', strings.modalZoomHint);
        setTxt('lightbox-close-text', strings.lightboxClose);
        setTxt('lightbox-nav-tip-text', strings.lightboxNavTip);

        // In-Site Chat Widgets (Main Page & Product Modal)
        setTxt('toolbar-chat-label', strings.chatTitle);
        setTxt('modal-jump-chat-text', strings.chatTitle);
        ['home', 'modal'].forEach((pfx) => {
          setTxt(`${pfx}-chat-title`, strings.chatTitle);
          setTxt(`${pfx}-chat-subtitle`, strings.chatSubtitle);
          setTxt(`${pfx}-chat-role-cust-label`, strings.chatRoleCustomer);
          setTxt(`${pfx}-chat-role-seller-label`, strings.chatRoleSeller);
          setTxt(`${pfx}-chat-seller-bar-title`, strings.chatSellerBarTitle);
          setTxt(`${pfx}-chat-photo-btn-label`, strings.chatPhotoBtn);
          setTxt(`${pfx}-chat-video-btn-label`, strings.chatVideoBtn);
          setTxt(`${pfx}-chat-send-btn-label`, strings.chatSendBtn);
          const nameInp = document.getElementById(`${pfx}-chat-name-input`);
          if (nameInp) nameInp.placeholder = strings.chatNamePlaceholder;
          const phoneInp = document.getElementById(`${pfx}-chat-phone-input`);
          if (phoneInp) phoneInp.placeholder = strings.chatPhonePlaceholder;
          const txtInp = document.getElementById(`${pfx}-chat-text-input`);
          if (txtInp) {
            txtInp.placeholder =
              typeof chatActiveRole !== 'undefined' && chatActiveRole === 'seller'
                ? strings.chatInputPlaceholderSeller
                : strings.chatInputPlaceholderCustomer;
          }
        });

        // Switcher UI buttons & compact dropdown sync
        const headerLangSelect = document.getElementById('header-lang-select');
        if (headerLangSelect && headerLangSelect.value !== currentLang) {
          headerLangSelect.value = currentLang;
        }
        const kaBtn = document.getElementById('lang-btn-ka');
        const enBtn = document.getElementById('lang-btn-en');
        const ruBtn = document.getElementById('lang-btn-ru');
        const activeClass = 'lang-switch-btn min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-black theme-bg text-white shadow-sm flex items-center gap-1.5 fast-transition';
        const inactiveClass = 'lang-switch-btn min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold text-zinc-600 hover:text-zinc-950 flex items-center gap-1.5 fast-transition';
        if (kaBtn) kaBtn.className = currentLang === 'ka' ? activeClass : inactiveClass;
        if (enBtn) enBtn.className = currentLang === 'en' ? activeClass : inactiveClass;
        if (ruBtn) ruBtn.className = currentLang === 'ru' ? activeClass : inactiveClass;

        // Live Date, Clock & Weather Bar
        setTxt('live-clock-label', strings.liveClockLabel);
        setTxt('weather-city-btn-tbilisi', strings.weatherCityTbilisi);
        setTxt('weather-city-btn-batumi', strings.weatherCityBatumi);
        setTxt('weather-city-btn-kutaisi', strings.weatherCityKutaisi);
        setTxt('weather-geo-btn-text', strings.weatherGeoBtn);
        if (typeof updateLiveDateTime === 'function') {
          updateLiveDateTime();
        }
        if (typeof renderWeatherDisplay === 'function') {
          renderWeatherDisplay();
        }

        // Wishlist localized DOM labels
        setTxt('header-wishlist-label', strings.navWishlist);
        setTxt('toolbar-wishlist-label', strings.navWishlist);
        setTxt('cat-wishlist-label', strings.catWishlist);
        setTxt('wishlist-modal-title', strings.wishlistTitle);
        setTxt('wishlist-total-label', strings.wishlistTotalLabel);
        setTxt('wishlist-order-all-btn-text', strings.wishlistOrderWaBtn);
        setTxt('wishlist-clear-all-btn', strings.wishlistClearBtn);
        syncModalWishlistButton();

        // Price Drop localized DOM labels
        setTxt('price-drop-btn-title', strings.priceDropBtn);
        setTxt('price-drop-btn-sub', strings.priceDropSub);
        setTxt('price-drop-form-heading', strings.priceDropFormHeading);
        const pdPhoneInput = document.getElementById('price-drop-phone-input');
        if (pdPhoneInput) pdPhoneInput.placeholder = strings.priceDropInputPlaceholder;
        setTxt('price-drop-submit-text', strings.priceDropSubmitBtn);
        setTxt('price-drop-privacy-note', strings.priceDropPrivacyNote);
        setTxt('price-drop-edit-btn', strings.priceDropEditBtn);
        setTxt('price-drop-cancel-btn', strings.priceDropCancelBtn);
        if (typeof syncPriceDropUI === 'function') {
          syncPriceDropUI(activeModalProduct ? activeModalProduct.id : null);
        }

        document.documentElement.lang = currentLang;
        if (currentLang !== 'ka' && typeof scheduleFullSiteTranslation === 'function') {
          scheduleFullSiteTranslation(currentLang);
        }
      }

      function setLanguage(lang) {
        currentLang = lang === 'en' || lang === 'ru' ? lang : 'ka';
        try {
          localStorage.setItem('vv_lang', currentLang);
        } catch (e) { }
        applyLanguageToDOM();
        applyStoreSettingsToDOM();
        updateCategoryTabCounts();
        updateWishlistUI();
        renderProducts();
        if (activeModalProduct) {
          openProductModal(activeModalProduct.id);
        }
        if (lightboxModalBackdrop && !lightboxModalBackdrop.classList.contains('hidden')) {
          renderLightboxState();
        }
        if (typeof renderAllChatWidgets === 'function') {
          renderAllChatWidgets();
        }
        const wlModal = document.getElementById('wishlist-modal-backdrop');
        if (wlModal && !wlModal.classList.contains('hidden')) {
          renderWishlistModalContent();
        }
        if (typeof scheduleFullSiteTranslation === 'function') {
          scheduleFullSiteTranslation(currentLang);
        }
      }

      // ========================================================================================
      // FULL-SITE AUTO TRANSLATOR (KA <-> EN / RU) FOR ALL UI, PRODUCTS, DESCRIPTIONS & MODALS
      // ========================================================================================
      const __origKaTextMap = new WeakMap();
      const __origKaAttrMap = new WeakMap();
      let __i18nCache = {};
      try {
        __i18nCache = JSON.parse(localStorage.getItem('vv_auto_i18n_v1') || '{}') || {};
      } catch (e) {
        __i18nCache = {};
      }

      const __STATIC_I18N_DICT = {
        en: {
          'იყიდება საინტერესო ნივთები': 'Interesting Items for Sale',
          'შესვლა': 'Sign In',
          'გასვლა': 'Sign Out',
          'ჩვენი ოფიციალური გვერდები': 'Our Official Pages',
          'Facebook გვერდი': 'Facebook Page',
          'გაზიარება': 'Share',
          'ყველა პროდუქტი': 'All Products',
          'კარაოკე დინამიკები': 'Karaoke Speakers',
          'სოლარ გენერატორები': 'Solar Generators',
          'კომბო ნაკრები': 'Combo Sets',
          'მიკროფონი': 'Microphones',
          'ჩემი შენახული': 'My Saved',
          'პროდუქტის დამატება': 'Add Product',
          'სორტირება:': 'Sort:',
          'პოპულარული': 'Popular',
          'ფასი: ზრდადი': 'Price: Low to High',
          'ფასი: კლებადი': 'Price: High to Low',
          'მაქსიმალური დანაზოგი': 'Max Discount',
          'უკან': 'Back',
          'AI ბოტი / ჩატი': 'Online Chat',
        'ონლაინ ჩატი': 'Online Chat',
          'დარეკვა': 'Call',
          '🚚 სწრაფი მიწოდება მთელ საქართველოში': '🚚 Fast delivery across Georgia',
          '💳 ონლაინ განვადება (BOG • TBC • კრედო)': '💳 Online Installment (BOG • TBC • Credo)',
          '🛡️ 12-თვიანი ოფიციალური გარანტია': '🛡️ 12-Month Official Warranty',
          'მიწოდება მთელ საქართველოში': 'Delivery across Georgia',
          'განვადება / ადგილზე გადახდა': 'Installment / Cash on Delivery',
          '24 თვე გარანტია': '24 Months Warranty',
          'სწრაფი შეკვეთა 1 დაჭერით': '1-Click Quick Order',
          'თქვენი სახელი': 'Your Name',
          'ტელეფონის ნომერი *': 'Phone Number *',
          'ქალაქი / მიწოდების მისამართი': 'City / Delivery Address',
          'კომენტარი კურიერისთვის (არასავალდებულო)': 'Courier Note (Optional)',
          'გადახდის ან განვადების მეთოდი (აირჩიეთ ბანკი)': 'Payment or Installment Method (Select Bank)',
          'განვადების ვადის კალკულატორი:': 'Installment Term Calculator:',
          'თვეში გადასახდელი:': 'Monthly Payment:',
          'დახურვა': 'Close',
          'გაგზავნა': 'Send',
          'Google / Gmail-ით შესვლა': 'Sign in with Google / Gmail'
        },
        ru: {
          'იყიდება საინტერესო ნივთები': 'Интересные товары на продажу',
          'შესვლა': 'Войти',
          'გასვლა': 'Выйти',
          'ჩვენი ოფიციალური გვერდები': 'Наши официальные страницы',
          'Facebook გვერდი': 'Страница Facebook',
          'გაზიარება': 'Поделиться',
          'ყველა პროდუქტი': 'Все товары',
          'კარაოკე დინამიკები': 'Караоке колонки',
          'სოლარ გენერატორები': 'Солнечные генераторы',
          'კომბო ნაკრები': 'Комбо наборы',
          'მიკროფონი': 'Микрофоны',
          'ჩემი შენახული': 'Избранное',
          'პროდუქტის დამატება': 'Добавить товар',
          'სორტირება:': 'Сортировка:',
          'პოპულარული': 'Популярные',
          'ფასი: ზრდადი': 'Цена: по возрастанию',
          'ფასი: კლებადი': 'Цена: по убыванию',
          'მაქსიმალური დანაზოგი': 'Макс. скидка',
          'უკან': 'Назад',
          'AI ბოტი / ჩატი': 'Онлайн чат',
        'ონლაინ ჩატი': 'Онлайн чат',
          'დარეკვა': 'Позвонить',
          '🚚 სწრაფი მიწოდება მთელ საქართველოში': '🚚 Быстрая доставка по всей Грузии',
          '💳 ონლაინ განვადება (BOG • TBC • კრედო)': '💳 Онлайн рассрочка (BOG • TBC • Credo)',
          '🛡️ 12-თვიანი ოფიციალური გარანტია': '🛡️ Официальная гарантия 12 месяцев',
          'მიწოდება მთელ საქართველოში': 'Доставка по всей Грузии',
          'განვადება / ადგილზე გადახდა': 'Рассрочка / Оплата при получении',
          '24 თვე გარანტია': 'Гарантия 24 месяца',
          'სწრაფი შეკვეთა 1 დაჭერით': 'Быстрый заказ в 1 клик',
          'თქვენი სახელი': 'Ваше имя',
          'ტელეფონის ნომერი *': 'Номер телефона *',
          'ქალაქი / მიწოდების მისამართი': 'Город / Адрес доставки',
          'კომენტარი კურიერისთვის (არასავალდებულო)': 'Комментарий курьеру (необязательно)',
          'გადახდის ან განვადების მეთოდი (აირჩიეთ ბანკი)': 'Способ оплаты или рассрочки (выберите банк)',
          'განვადების ვადის კალკულატორი:': 'Калькулятор срока рассрочки:',
          'თვეში გადასახდელი:': 'Ежемесячный платеж:',
          'დახურვა': 'Закрыть',
          'გაგზავნა': 'Отправить',
          'Google / Gmail-ით შესვლა': 'Войти через Google / Gmail'
        }
      };

      const __KA_REGEX = /[\u10A0-\u10FF]/;
      let __translateTimer = null;
      let __isApplyingTranslation = false;

      function isExcludedFromAutoTranslate(node) {
        const el = node.nodeType === 1 ? node : node.parentElement;
        if (!el) return true;
        if (el.closest('script, style, noscript, textarea, [contenteditable="true"], #header-lang-select, .owner-only-admin-el, #admin-panel-modal, #inline-site-colors-panel')) {
          return true;
        }
        return false;
      }

      function saveI18nCacheSoon() {
        try {
          localStorage.setItem('vv_auto_i18n_v1', JSON.stringify(__i18nCache));
        } catch (e) { }
      }

      async function translateMissingStrings(stringsList, targetLang) {
        if (!stringsList.length || (targetLang !== 'en' && targetLang !== 'ru')) return;
        const langMap = __i18nCache[targetLang] || (__i18nCache[targetLang] = {});
        const missing = stringsList.filter((s) => !langMap[s] && !(__STATIC_I18N_DICT[targetLang] && __STATIC_I18N_DICT[targetLang][s]));
        if (!missing.length) return;

        const unique = Array.from(new Set(missing));
        const batchSize = 8;
        for (let i = 0; i < unique.length; i += batchSize) {
          const chunk = unique.slice(i, i + batchSize);
          await Promise.all(
            chunk.map(async (src) => {
              try {
                const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ka&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(src)}`;
                const r = await fetch(url);
                if (!r.ok) return;
                const json = await r.json();
                if (Array.isArray(json) && Array.isArray(json[0])) {
                  const translated = json[0].map((part) => (part && part[0] ? part[0] : '')).join('').trim();
                  if (translated) {
                    langMap[src] = translated;
                  }
                }
              } catch (e) { }
            })
          );
        }
        saveI18nCacheSoon();
      }

      function lookupTranslation(rawStr, targetLang) {
        const trimmed = String(rawStr || '').trim();
        if (!trimmed) return rawStr;
        const dict = __STATIC_I18N_DICT[targetLang] || {};
        if (dict[trimmed]) return rawStr.replace(trimmed, dict[trimmed]);
        const cached = (__i18nCache[targetLang] && __i18nCache[targetLang][trimmed]) || '';
        if (cached) return rawStr.replace(trimmed, cached);
        return null;
      }

      async function runFullSiteTranslation(targetLang) {
        if (__isApplyingTranslation) return;
        __isApplyingTranslation = true;
        try {
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
          const textNodes = [];
          let n;
          while ((n = walker.nextNode())) {
            if (!n.nodeValue || !n.nodeValue.trim()) continue;
            if (isExcludedFromAutoTranslate(n)) continue;
            if (!__origKaTextMap.has(n) && __KA_REGEX.test(n.nodeValue)) {
              __origKaTextMap.set(n, n.nodeValue);
            }
            if (__origKaTextMap.has(n)) {
              textNodes.push(n);
            }
          }

          const attrTargets = [];
          document.querySelectorAll('input[placeholder], textarea[placeholder], [title], [aria-label]').forEach((el) => {
            if (isExcludedFromAutoTranslate(el)) return;
            let saved = __origKaAttrMap.get(el);
            ['placeholder', 'title', 'aria-label'].forEach((attr) => {
              const val = el.getAttribute(attr);
              if (val && __KA_REGEX.test(val)) {
                if (!saved) {
                  saved = {};
                  __origKaAttrMap.set(el, saved);
                }
                if (!saved[attr]) saved[attr] = val;
              }
            });
            if (saved) attrTargets.push({ el, saved });
          });

          if (targetLang === 'ka') {
            for (const tn of textNodes) {
              const orig = __origKaTextMap.get(tn);
              if (orig && tn.nodeValue !== orig) tn.nodeValue = orig;
            }
            for (const item of attrTargets) {
              Object.keys(item.saved).forEach((attr) => {
                if (item.el.getAttribute(attr) !== item.saved[attr]) {
                  item.el.setAttribute(attr, item.saved[attr]);
                }
              });
            }
            return;
          }

          const toTranslate = [];
          for (const tn of textNodes) {
            const orig = __origKaTextMap.get(tn);
            const hit = lookupTranslation(orig, targetLang);
            if (hit) {
              if (tn.nodeValue !== hit) tn.nodeValue = hit;
            } else {
              toTranslate.push(orig.trim());
            }
          }
          for (const item of attrTargets) {
            Object.keys(item.saved).forEach((attr) => {
              const orig = item.saved[attr];
              const hit = lookupTranslation(orig, targetLang);
              if (hit) {
                if (item.el.getAttribute(attr) !== hit) item.el.setAttribute(attr, hit);
              } else {
                toTranslate.push(orig.trim());
              }
            });
          }

          if (toTranslate.length > 0) {
            await translateMissingStrings(toTranslate, targetLang);
            if (currentLang === targetLang) {
              for (const tn of textNodes) {
                const orig = __origKaTextMap.get(tn);
                const hit = lookupTranslation(orig, targetLang);
                if (hit && tn.nodeValue !== hit) tn.nodeValue = hit;
              }
              for (const item of attrTargets) {
                Object.keys(item.saved).forEach((attr) => {
                  const orig = item.saved[attr];
                  const hit = lookupTranslation(orig, targetLang);
                  if (hit && item.el.getAttribute(attr) !== hit) {
                    item.el.setAttribute(attr, hit);
                  }
                });
              }
            }
          }
        } finally {
          __isApplyingTranslation = false;
        }
      }

      function scheduleFullSiteTranslation(targetLang) {
        if (__translateTimer) clearTimeout(__translateTimer);
        __translateTimer = setTimeout(() => {
          runFullSiteTranslation(targetLang || currentLang || 'ka');
        }, 60);
      }

      try {
        const __i18nObserver = new MutationObserver(() => {
          if (!__isApplyingTranslation && currentLang && currentLang !== 'ka') {
            scheduleFullSiteTranslation(currentLang);
          }
        });
        __i18nObserver.observe(document.body, { childList: true, subtree: true });
      } catch (e) { }

      function applyStoreSettingsToDOM() {
        const cleanDigits = String(storeSettings.phoneDigits || '995551588579').replace(/\D/g, '') || '995551588579';
        const contactName = String(storeSettings.contactName || 'გოჩა').trim() || 'გოჩა';
        const displayPhone = formatPhoneDisplay(cleanDigits);
        const encodedWaText = encodeURIComponent(
          currentLang === 'en'
            ? 'Hello, I would like to order this product'
            : currentLang === 'ru'
              ? 'Здравствуйте, хочу заказать этот товар'
              : (storeSettings.waDefaultText || 'გამარჯობა, მინდა შევუკვეთო ეს პროდუქტი')
        );
        const waHref = `https://wa.me/${cleanDigits}?text=${encodedWaText}`;
        const telHref = `tel:+${cleanDigits}`;
        const viberHref = `viber://chat?number=%2B${cleanDigits}`;
        const tgHref = `https://t.me/+${cleanDigits}`;

        const safeSetTxt = (id, val) => {
          const el = document.getElementById(id);
          if (el && val !== undefined && val !== '') el.textContent = val;
        };
        const safeSetHref = (id, val) => {
          const el = document.getElementById(id);
          if (el && val !== undefined) el.href = val;
        };

        if (
          !storeSettings.brandName ||
          storeSettings.brandName === 'VOLT & VOX' ||
          storeSettings.brandName === 'Volt & Vox'
        ) {
          storeSettings.brandName = 'იყიდება საინტერესო ნივთები';
        }
        safeSetTxt('header-brand-name', storeSettings.brandName || 'იყიდება საინტერესო ნივთები');
        safeSetTxt('footer-brand-name', storeSettings.brandName || 'იყიდება საინტერესო ნივთები');

        safeSetHref('header-phone-link', telHref);
        safeSetTxt('header-phone-label', `${contactName} • ${displayPhone}`);
        safeSetHref('catalog-phone-link', telHref);
        safeSetTxt('catalog-phone-link', `${contactName}: ${displayPhone}`);
        safeSetHref('footer-phone-link', telHref);
        safeSetTxt('footer-phone-link', `${contactName}: ${displayPhone}`);

        safeSetHref('toolbar-wa-link', waHref);
        safeSetHref('hero-wa-link', waHref);
        safeSetHref('footer-wa-link', waHref);
        safeSetHref('floating-wa-btn', waHref);
        safeSetHref('floating-call-btn', telHref);
        safeSetHref('qo-direct-call-link', telHref);
        safeSetTxt('qo-direct-call-text', `ან დაურეკეთ პირდაპირ: ${contactName} • ${displayPhone}`);
        safeSetTxt('hero-phone-label', `${contactName} • ${displayPhone}`);

        safeSetHref('toolbar-viber-link', viberHref);
        safeSetHref('footer-viber-link', viberHref);
        safeSetHref('toolbar-tg-link', tgHref);
        safeSetHref('footer-tg-link', tgHref);

        if (
          !storeSettings.tiktokHandle ||
          storeSettings.tiktokHandle === '@voltandvox' ||
          storeSettings.tiktokHandle === '@voltandvox.ge' ||
          storeSettings.tiktokHandle === 'https://www.tiktok.com/@voltandvox'
        ) {
          storeSettings.tiktokHandle = 'https://www.tiktok.com/@iyidebaiyide?is_from_webapp=1&sender_device=pc';
        }
        const rawTt = String(
          storeSettings.tiktokHandle || 'https://www.tiktok.com/@iyidebaiyide?is_from_webapp=1&sender_device=pc'
        ).trim();
        const ttHref = rawTt.startsWith('http')
          ? rawTt
          : `https://www.tiktok.com/${rawTt.startsWith('@') ? rawTt : '@' + rawTt}`;
        safeSetHref('header-tiktok-link', ttHref);
        safeSetHref('toolbar-tiktok-link', ttHref);
        safeSetHref('catalog-tiktok-banner-link', ttHref);
        safeSetHref('modal-top-tiktok-link', ttHref);
        safeSetHref('modal-bottom-tiktok-btn', ttHref);
        safeSetHref('footer-tiktok-link', ttHref);

        if (
          !storeSettings.youtubeUrl ||
          storeSettings.youtubeUrl === '@voltandvox' ||
          storeSettings.youtubeUrl === '@voltandvox.ge' ||
          storeSettings.youtubeUrl === 'https://www.youtube.com/@voltandvox' ||
          storeSettings.youtubeUrl === 'https://www.youtube.com'
        ) {
          storeSettings.youtubeUrl = 'https://www.youtube.com/@iyidebasainteresonivtebi';
        }
        const rawYt = String(
          storeSettings.youtubeUrl || 'https://www.youtube.com/@iyidebasainteresonivtebi'
        ).trim();
        const ytHref = rawYt.startsWith('http')
          ? rawYt
          : `https://www.youtube.com/${rawYt.startsWith('@') ? rawYt : '@' + rawYt}`;
        safeSetHref('header-youtube-link', ytHref);
        safeSetHref('toolbar-youtube-link', ytHref);
        safeSetHref('catalog-youtube-banner-link', ytHref);
        safeSetHref('modal-top-youtube-link', ytHref);
        safeSetHref('modal-bottom-youtube-btn', ytHref);
        safeSetHref('footer-youtube-link', ytHref);

        if (
          !storeSettings.igHandle ||
          storeSettings.igHandle === '@voltandvox' ||
          storeSettings.igHandle === '@voltandvox.ge' ||
          storeSettings.igHandle === 'https://www.instagram.com/voltandvox'
        ) {
          storeSettings.igHandle = 'https://www.instagram.com/iyideba_saintereso_nivtebi/';
        }
        const rawIg = String(
          storeSettings.igHandle || 'https://www.instagram.com/iyideba_saintereso_nivtebi/'
        ).trim();
        const igHref = rawIg.startsWith('http')
          ? rawIg
          : `https://www.instagram.com/${rawIg.replace(/^@/, '')}`;
        safeSetHref('header-ig-link', igHref);
        safeSetHref('toolbar-ig-link', igHref);
        safeSetHref('catalog-ig-banner-link', igHref);
        safeSetHref('modal-top-ig-link', igHref);
        safeSetHref('modal-bottom-ig-btn', igHref);
        safeSetHref('footer-ig-link', igHref);

        const fbHref = String(
          storeSettings.fbUrl || 'https://www.facebook.com/profile.php?id=100063598716104&sk=photos_albums'
        ).trim() || 'https://www.facebook.com/profile.php?id=100063598716104&sk=photos_albums';
        safeSetHref('header-fb-link', fbHref);
        safeSetHref('toolbar-fb-link', fbHref);
        safeSetHref('catalog-fb-icon-link', fbHref);
        safeSetHref('catalog-fb-banner-link', fbHref);
        safeSetHref('modal-top-fb-page-link', fbHref);
        safeSetHref('modal-bottom-fb-btn', fbHref);
        safeSetHref('footer-fb-link', fbHref);

        if (
          !storeSettings.fbBannerTitle ||
          storeSettings.fbBannerTitle.includes('დააჭირეთ და გადმოდით')
        ) {
          storeSettings.fbBannerTitle = 'ჩვენი ოფიციალური გვერდები';
        }
        if (currentLang === 'en') {
          safeSetTxt('fb-banner-title', 'Our Official Pages');
          safeSetTxt('fb-banner-btn-text', 'Facebook');
        } else if (currentLang === 'ru') {
          safeSetTxt('fb-banner-title', 'Наши официальные страницы');
          safeSetTxt('fb-banner-btn-text', 'Facebook');
        } else {
          safeSetTxt('fb-banner-title', storeSettings.fbBannerTitle || 'ჩვენი ოფიციალური გვერდები');
          safeSetTxt('fb-banner-btn-text', storeSettings.fbBannerBtn || DEFAULT_SETTINGS.fbBannerBtn);
        }

        const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
        if (currentLang === 'en') {
          safeSetTxt(
            'hero-kicker-discount',
            storeSettings.heroDiscount === DEFAULT_SETTINGS.heroDiscount
              ? strings.heroKickerDiscount
              : autoTranslateGeorgianToEnglish(storeSettings.heroDiscount)
          );
          safeSetTxt(
            'hero-kicker-warranty',
            storeSettings.heroWarranty === DEFAULT_SETTINGS.heroWarranty
              ? strings.heroKickerWarranty
              : autoTranslateGeorgianToEnglish(storeSettings.heroWarranty)
          );
          safeSetTxt(
            'hero-headline-text',
            storeSettings.heroTitle === DEFAULT_SETTINGS.heroTitle
              ? strings.heroTitle
              : autoTranslateGeorgianToEnglish(storeSettings.heroTitle)
          );
          safeSetTxt(
            'hero-subtitle-text',
            storeSettings.heroSubtitle === DEFAULT_SETTINGS.heroSubtitle
              ? strings.heroSubtitle
              : autoTranslateGeorgianToEnglish(storeSettings.heroSubtitle)
          );
        } else if (currentLang === 'ru') {
          safeSetTxt(
            'hero-kicker-discount',
            storeSettings.heroDiscount === DEFAULT_SETTINGS.heroDiscount
              ? strings.heroKickerDiscount
              : autoTranslateGeorgianToRussian(storeSettings.heroDiscount)
          );
          safeSetTxt(
            'hero-kicker-warranty',
            storeSettings.heroWarranty === DEFAULT_SETTINGS.heroWarranty
              ? strings.heroKickerWarranty
              : autoTranslateGeorgianToRussian(storeSettings.heroWarranty)
          );
          safeSetTxt(
            'hero-headline-text',
            storeSettings.heroTitle === DEFAULT_SETTINGS.heroTitle
              ? strings.heroTitle
              : autoTranslateGeorgianToRussian(storeSettings.heroTitle)
          );
          safeSetTxt(
            'hero-subtitle-text',
            storeSettings.heroSubtitle === DEFAULT_SETTINGS.heroSubtitle
              ? strings.heroSubtitle
              : autoTranslateGeorgianToRussian(storeSettings.heroSubtitle)
          );
        } else {
          safeSetTxt('hero-kicker-discount', storeSettings.heroDiscount || DEFAULT_SETTINGS.heroDiscount);
          safeSetTxt('hero-kicker-warranty', storeSettings.heroWarranty || DEFAULT_SETTINGS.heroWarranty);
          safeSetTxt('hero-headline-text', storeSettings.heroTitle || DEFAULT_SETTINGS.heroTitle);
          safeSetTxt('hero-subtitle-text', storeSettings.heroSubtitle || DEFAULT_SETTINGS.heroSubtitle);

          // Custom manual texts for Georgian UI
          safeSetTxt('nav-link-catalog', storeSettings.navCatalog || DEFAULT_SETTINGS.navCatalog);
          safeSetTxt('nav-link-karaoke', storeSettings.navKaraoke || DEFAULT_SETTINGS.navKaraoke);
          safeSetTxt('nav-link-solar', storeSettings.navSolar || DEFAULT_SETTINGS.navSolar);
          safeSetTxt('nav-link-service', storeSettings.navService || DEFAULT_SETTINGS.navService);
          safeSetTxt('catalog-heading-title', storeSettings.catalogTitle || DEFAULT_SETTINGS.catalogTitle);

          const searchInp = document.getElementById('search-input');
          if (searchInp && storeSettings.searchPlaceholder) {
            searchInp.placeholder = storeSettings.searchPlaceholder;
          }

          const customChatTitle = storeSettings.chatTitle || DEFAULT_SETTINGS.chatTitle;
          const customChatSubtitle = storeSettings.chatSubtitle || DEFAULT_SETTINGS.chatSubtitle;
          safeSetTxt('toolbar-chat-label', customChatTitle);
          safeSetTxt('modal-jump-chat-text', customChatTitle);
          ['home', 'modal'].forEach((pfx) => {
            safeSetTxt(`${pfx}-chat-title`, customChatTitle);
            safeSetTxt(`${pfx}-chat-subtitle`, customChatSubtitle);
          });

          safeSetTxt('serv-1-tag', storeSettings.serv1Tag || DEFAULT_SETTINGS.serv1Tag);
          safeSetTxt('serv-1-title', storeSettings.serv1Title || DEFAULT_SETTINGS.serv1Title);
          safeSetTxt('serv-1-desc', storeSettings.serv1Desc || DEFAULT_SETTINGS.serv1Desc);
          safeSetTxt('serv-2-tag', storeSettings.serv2Tag || DEFAULT_SETTINGS.serv2Tag);
          safeSetTxt('serv-2-title', storeSettings.serv2Title || DEFAULT_SETTINGS.serv2Title);
          safeSetTxt('serv-2-desc', storeSettings.serv2Desc || DEFAULT_SETTINGS.serv2Desc);
          safeSetTxt('serv-3-tag', storeSettings.serv3Tag || DEFAULT_SETTINGS.serv3Tag);
          safeSetTxt('serv-3-title', storeSettings.serv3Title || DEFAULT_SETTINGS.serv3Title);
          safeSetTxt('serv-3-desc', storeSettings.serv3Desc || DEFAULT_SETTINGS.serv3Desc);
          safeSetTxt('footer-tagline-text', storeSettings.footerTagline || DEFAULT_SETTINGS.footerTagline);
        }

        const modalPricePhoneBanner = document.getElementById('modal-price-phone-banner');
        const modalPricePhoneDigits = document.getElementById('modal-price-phone-digits');
        const modalPriceContactName = document.getElementById('modal-price-contact-name');
        if (modalPricePhoneBanner) modalPricePhoneBanner.href = telHref;
        if (modalPriceContactName) modalPriceContactName.textContent = contactName;
        if (modalPricePhoneDigits) modalPricePhoneDigits.textContent = displayPhone;

        const welcomePhoneLink = document.getElementById('welcome-phone-link');
        const welcomePhoneDigits = document.getElementById('welcome-phone-digits');
        const welcomeContactName = document.getElementById('welcome-contact-name');
        if (welcomePhoneLink) welcomePhoneLink.href = telHref;
        if (welcomeContactName) welcomeContactName.textContent = contactName;
        if (welcomePhoneDigits) welcomePhoneDigits.textContent = `${contactName} • ${displayPhone}`;

        document.querySelectorAll('[data-card-phone-call]').forEach((el) => {
          el.href = telHref;
        });
        document.querySelectorAll('.card-contact-name-el').forEach((el) => {
          el.textContent = contactName;
        });
        document.querySelectorAll('.card-phone-digits-el').forEach((el) => {
          el.textContent = displayPhone;
        });

        updateCategoryTabCounts();
        if (typeof applySavedLayoutOrderAndOffsets === 'function') {
          applySavedLayoutOrderAndOffsets();
        }
        if (typeof applyWordFormattingToDOM === 'function') {
          applyWordFormattingToDOM();
        }
      }

      const WORD_FONT_SIZES_LIST = [8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 28, 32, 36, 42, 48, 56, 72];

      function ensureStoreCategories() {
        if (!Array.isArray(storeSettings.customCategories) || storeSettings.customCategories.length === 0) {
          storeSettings.customCategories = [
            { id: 'karaoke', label: storeSettings.catKaraoke || DEFAULT_SETTINGS.catKaraoke || 'კარაოკე დინამიკები', textColor: '', bgColor: '', fontSize: 0, isBold: false, isUnderline: false },
            { id: 'solar', label: storeSettings.catSolar || DEFAULT_SETTINGS.catSolar || 'სოლარ გენერატორები', textColor: '', bgColor: '', fontSize: 0, isBold: false, isUnderline: false },
            { id: 'bundle', label: storeSettings.catBundle || DEFAULT_SETTINGS.catBundle || 'კომბო ნაკრები', textColor: '', bgColor: '', fontSize: 0, isBold: false, isUnderline: false },
            { id: 'microphone', label: 'მიკროფონი', textColor: '', bgColor: '', fontSize: 0, isBold: false, isUnderline: false }
          ];
          storeSettings.microphoneDefaultAdded = true;
        } else {
          storeSettings.customCategories = storeSettings.customCategories
            .filter((c) => c && c.id && String(c.label || '').trim())
            .map((c) => ({
              id: String(c.id).trim(),
              label: String(c.label).trim(),
              textColor: c.textColor ? String(c.textColor).trim() : '',
              bgColor: c.bgColor ? String(c.bgColor).trim() : '',
              fontSize: Number(c.fontSize) || 0,
              isBold: Boolean(c.isBold),
              isUnderline: Boolean(c.isUnderline)
            }));
          if (!storeSettings.microphoneDefaultAdded) {
            const hasMic = storeSettings.customCategories.some(
              (c) => c.id === 'microphone' || c.label.toLowerCase().includes('მიკროფონ')
            );
            if (!hasMic) {
              storeSettings.customCategories.push({ id: 'microphone', label: 'მიკროფონი', textColor: '', bgColor: '', fontSize: 0, isBold: false, isUnderline: false });
            }
            storeSettings.microphoneDefaultAdded = true;
          }
        }

        const deletedIds = Array.isArray(storeSettings.deletedCategoryIds) ? storeSettings.deletedCategoryIds : [];
        if (Array.isArray(productsList)) {
          productsList.forEach((p) => {
            if (
              p &&
              p.category &&
              p.category !== 'all' &&
              p.category !== 'wishlist' &&
              !deletedIds.includes(p.category) &&
              !storeSettings.customCategories.some((c) => c.id === p.category)
            ) {
              storeSettings.customCategories.push({
                id: String(p.category).trim(),
                label: String(p.categoryLabel || p.category).trim(),
                textColor: '',
                bgColor: '',
                fontSize: 0,
                isBold: false,
                isUnderline: false
              });
            }
          });
        }
        return storeSettings.customCategories;
      }

      function getAutoContrastTextColor(bgHex) {
        const clean = String(bgHex || '').replace('#', '').trim();
        if (clean.length !== 6) return '#ffffff';
        const r = parseInt(clean.slice(0, 2), 16) || 0;
        const g = parseInt(clean.slice(2, 4), 16) || 0;
        const b = parseInt(clean.slice(4, 6), 16) || 0;
        const yiq = (r * 299 + g * 587 + b * 114) / 1000;
        return yiq >= 165 ? '#09090b' : '#ffffff';
      }

      function getCategoryColorsById(catId) {
        if (catId === 'all') {
          return {
            textColor: storeSettings.catAllTextColor ? String(storeSettings.catAllTextColor).trim() : '',
            bgColor: storeSettings.catAllBgColor ? String(storeSettings.catAllBgColor).trim() : '',
            fontSize: Number(storeSettings.catAllFontSize) || 0,
            isBold: Boolean(storeSettings.catAllBold),
            isUnderline: Boolean(storeSettings.catAllUnderline)
          };
        }
        if (catId === 'wishlist') {
          return {
            textColor: storeSettings.catWishlistTextColor ? String(storeSettings.catWishlistTextColor).trim() : '',
            bgColor: storeSettings.catWishlistBgColor ? String(storeSettings.catWishlistBgColor).trim() : '',
            fontSize: Number(storeSettings.catWishlistFontSize) || 0,
            isBold: Boolean(storeSettings.catWishlistBold),
            isUnderline: Boolean(storeSettings.catWishlistUnderline)
          };
        }
        const cats = ensureStoreCategories();
        const found = cats.find((c) => c.id === catId);
        return {
          textColor: found && found.textColor ? String(found.textColor).trim() : '',
          bgColor: found && found.bgColor ? String(found.bgColor).trim() : '',
          fontSize: found ? Number(found.fontSize) || 0 : 0,
          isBold: Boolean(found && found.isBold),
          isUnderline: Boolean(found && found.isUnderline)
        };
      }

      function buildCategoryTabStyleAndClass(catId, isSel, extraClasses = '') {
        const { textColor, bgColor, fontSize, isBold, isUnderline } = getCategoryColorsById(catId);
        const hasCustomBg = Boolean(bgColor);
        const hasCustomText = Boolean(textColor);
        const effectiveText = hasCustomText ? textColor : hasCustomBg ? getAutoContrastTextColor(bgColor) : '';

        const styleParts = [];
        if (hasCustomBg) {
          styleParts.push(`background-color: ${bgColor} !important`);
          styleParts.push(`border-color: ${bgColor}`);
        }
        if (effectiveText) {
          styleParts.push(`color: ${effectiveText} !important`);
        }
        if (fontSize && fontSize >= 8) {
          styleParts.push(`font-size: ${fontSize}px !important`);
          styleParts.push(`line-height: 1.25 !important`);
        }
        if (isBold) {
          styleParts.push(`font-weight: 900 !important`);
        }
        if (isUnderline) {
          styleParts.push(`text-decoration-line: underline !important`);
          styleParts.push(`text-decoration-thickness: 2.5px !important`);
          styleParts.push(`text-underline-offset: 4px !important`);
          styleParts.push(`text-decoration-skip-ink: none !important`);
        }
        const styleAttr = styleParts.length > 0 ? `style="${styleParts.join('; ')};"` : '';

        let stateClasses = '';
        if (hasCustomBg) {
          stateClasses = isSel
            ? 'ring-2 ring-zinc-950 ring-offset-1 shadow-md font-extrabold scale-[1.02]'
            : 'shadow-xs hover:opacity-95 font-bold';
        } else if (hasCustomText) {
          stateClasses = isSel
            ? 'theme-bg shadow-sm ring-2 ring-zinc-900/30 font-extrabold'
            : 'bg-white/80 hover:bg-white shadow-2xs font-bold';
        } else {
          stateClasses = isSel ? 'theme-bg shadow-sm' : 'text-zinc-600 hover:text-zinc-950';
        }

        const fmtClasses = `${isBold ? 'word-bold-active' : ''} ${isUnderline ? 'word-underline-active' : ''}`.trim();

        return {
          styleAttr,
          className: `category-tab-btn min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 fast-transition cursor-pointer ${extraClasses} ${stateClasses} ${fmtClasses}`.trim()
        };
      }

      function getCategoryLabelById(catId) {
        if (catId === 'all') return storeSettings.catAll || DEFAULT_SETTINGS.catAll || 'ყველა პროდუქტი';
        if (catId === 'wishlist') return (UI_STRINGS[currentLang] || UI_STRINGS.ka).catWishlist || 'რჩეულები';
        const cats = ensureStoreCategories();
        const found = cats.find((c) => c.id === catId);
        if (found && found.label) return found.label;
        if (catId === 'karaoke') return 'კარაოკე დინამიკები';
        if (catId === 'solar') return 'სოლარ გენერატორები';
        if (catId === 'bundle') return 'კომბო ნაკრები';
        if (catId === 'microphone') return 'მიკროფონი';
        return 'პროდუქტი';
      }

      function populateCategorySelectOptions(selectEl, selectedVal) {
        if (!selectEl) return;
        const cats = ensureStoreCategories();
        const currentVal = selectedVal !== undefined ? selectedVal : selectEl.value;
        selectEl.innerHTML = cats
          .map((c) => {
            const safeId = String(c.id).replace(/"/g, '&quot;');
            const safeLbl = String(c.label).replace(/</g, '&lt;').replace(/>/g, '&gt;');
            return `<option value="${safeId}" ${c.id === currentVal ? 'selected' : ''}>${safeLbl}</option>`;
          })
          .join('');
        if (currentVal && cats.some((c) => c.id === currentVal)) {
          selectEl.value = currentVal;
        } else if (cats.length > 0) {
          selectEl.value = cats[0].id;
        }
      }

      const CAT_QUICK_TEXT_SWATCHES = [
        { hex: '#ffffff', title: 'თეთრი ნაწერი' },
        { hex: '#09090b', title: 'შავი ნაწერი' },
        { hex: '#fde047', title: 'ოქროსფერი / ყვითელი ნაწერი' },
        { hex: '#ef4444', title: 'წითელი ნაწერი' },
        { hex: '#22c55e', title: 'მწვანე ნაწერი' },
        { hex: '#3b82f6', title: 'ლურჯი ნაწერი' },
        { hex: '#a855f7', title: 'იისფერი ნაწერი' },
        { hex: '#f97316', title: 'სტაფილოსფერი ნაწერი' }
      ];

      const CAT_QUICK_BG_SWATCHES = [
        { hex: '#18181b', title: 'შავი საღებავი' },
        { hex: '#dc2626', title: 'წითელი საღებავი' },
        { hex: '#2563eb', title: 'ლურჯი საღებავი' },
        { hex: '#059669', title: 'მწვანე საღებავი' },
        { hex: '#d97706', title: 'ოქროსფერი / ქარვისფერი საღებავი' },
        { hex: '#7c3aed', title: 'იისფერი საღებავი' },
        { hex: '#e11d48', title: 'ვარდისფერი / ჟოლოსფერი საღებავი' },
        { hex: '#0284c7', title: 'ცისფერი საღებავი' }
      ];

      function renderCategoryManagerLists() {
        const cats = ensureStoreCategories();
        const containers = [
          document.getElementById('cp-cat-manager-list'),
          document.getElementById('theme-cat-colors-list')
        ].filter(Boolean);
        if (containers.length === 0) return;

        const allEntries = [
          {
            id: 'all',
            label: storeSettings.catAll || DEFAULT_SETTINGS.catAll || 'ყველა პროდუქტი',
            count: productsList.length,
            isSystem: true,
            badgeTitle: 'მთავარი გრაფა'
          },
          ...cats.map((c, idx) => ({
            id: c.id,
            label: c.label,
            count: productsList.filter((p) => p.category === c.id).length,
            isSystem: false,
            badgeTitle: `გრაფა #${idx + 1}`
          })),
          {
            id: 'wishlist',
            label: (UI_STRINGS[currentLang] || UI_STRINGS.ka).catWishlist || 'რჩეულები',
            count: wishlistIds.size,
            isSystem: true,
            badgeTitle: 'რჩეულების გრაფა'
          }
        ];

        const html = allEntries
          .map((entry) => {
            const safeId = String(entry.id).replace(/"/g, '&quot;');
            const safeLbl = String(entry.label).replace(/"/g, '&quot;');
            const safeDisplay = String(entry.label).replace(/</g, '&lt;').replace(/>/g, '&gt;');
            const { textColor, bgColor, fontSize, isBold, isUnderline } = getCategoryColorsById(entry.id);
            const pickerTextVal = /^#[0-9a-fA-F]{6}$/.test(textColor)
              ? textColor
              : bgColor
                ? getAutoContrastTextColor(bgColor)
                : '#18181b';
            const pickerBgVal = /^#[0-9a-fA-F]{6}$/.test(bgColor) ? bgColor : '#d97706';
            const previewText = textColor || (bgColor ? getAutoContrastTextColor(bgColor) : '#18181b');
            const previewBg = bgColor || '#f5f5f4';
            const hasAnyCustomColor = Boolean(textColor || bgColor || fontSize || isBold || isUnderline);
            const activeFontSize = fontSize && fontSize >= 8 ? fontSize : 12;

            const sizeOptionsHtml = WORD_FONT_SIZES_LIST.map(
              (sz) => `<option value="${sz}" ${sz === activeFontSize ? 'selected' : ''}>${sz}</option>`
            ).join('');

            const textSwatchesHtml = CAT_QUICK_TEXT_SWATCHES.map(
              (sw) =>
                `<button type="button" data-cat-quick-text="${safeId}" data-color-hex="${sw.hex}" title="${sw.title}" style="background-color:${sw.hex};" class="w-4 h-4 rounded-full border border-zinc-400 shadow-2xs hover:scale-125 fast-transition cursor-pointer shrink-0"></button>`
            ).join('');

            const bgSwatchesHtml = CAT_QUICK_BG_SWATCHES.map(
              (sw) =>
                `<button type="button" data-cat-quick-bg="${safeId}" data-color-hex="${sw.hex}" title="${sw.title}" style="background-color:${sw.hex};" class="w-4 h-4 rounded-md border border-zinc-300 shadow-2xs hover:scale-125 fast-transition cursor-pointer shrink-0"></button>`
            ).join('');

            const previewExtraStyle = [
              `background-color: ${previewBg}`,
              `color: ${previewText}`,
              fontSize ? `font-size: ${fontSize}px` : '',
              isBold ? 'font-weight: 900' : '',
              isUnderline ? 'text-decoration: underline; text-decoration-thickness: 2.5px; text-underline-offset: 4px; text-decoration-skip-ink: none' : ''
            ].filter(Boolean).join('; ');

            return `
                <div class="p-3 rounded-xl bg-white border border-zinc-200/90 shadow-2xs flex flex-col gap-2">
                  <div class="flex items-center justify-between gap-1.5">
                    <span class="px-2 py-0.5 rounded-md bg-stone-100 text-zinc-700 text-[11px] font-extrabold">${entry.badgeTitle} • ${entry.count} ნივთი</span>
                    <div class="flex items-center gap-1">
                      ${hasAnyCustomColor
                ? `<button type="button" data-cat-reset-color="${safeId}" title="ფერის და შრიფტის გასუფთავება" class="px-2 py-0.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-zinc-700 border border-zinc-300 text-[10px] font-bold cursor-pointer">↺ სტილის მოხსნა</button>`
                : ''
              }
                      ${!entry.isSystem
                ? `<button type="button" data-cat-delete-id="${safeId}" title="ამ გრაფის წაშლა" class="px-2 py-0.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[11px] font-bold cursor-pointer">✕ წაშლა</button>`
                : ''
              }
                    </div>
                  </div>

                  <div class="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-stone-50 border border-zinc-200/80">
                    <span class="text-[10px] font-bold text-zinc-500">ნიმუში:</span>
                    <span
                      data-cat-preview-pill="${safeId}"
                      style="${previewExtraStyle};"
                      class="px-3 py-1 rounded-lg text-xs font-semibold shadow-2xs border border-black/10 truncate max-w-[180px]"
                    >${safeDisplay} (${entry.count})</span>
                  </div>

                  ${entry.id !== 'wishlist'
                ? `<div class="flex items-center gap-1.5">
                          <input
                            type="text"
                            data-cat-rename-id="${safeId}"
                            value="${safeLbl}"
                            placeholder="გრაფის სახელი..."
                            class="flex-1 min-h-[34px] px-2.5 py-1 rounded-lg border border-zinc-300 bg-stone-50 focus:bg-white text-xs font-bold text-zinc-900 focus:outline-none focus:border-zinc-900"
                          />
                        </div>`
                : ''
              }

                  <!-- Word Font Size (8..72), Bold (B) & Underline (U) Controls -->
                  <div class="flex flex-wrap items-center justify-between gap-1.5 p-2 rounded-lg bg-indigo-50/70 border border-indigo-200/80">
                    <div class="flex items-center gap-1">
                      <span class="text-[10px] font-extrabold text-indigo-950">📏 ზომა:</span>
                      <select
                        data-cat-font-size="${safeId}"
                        class="min-h-[26px] px-1.5 py-0.5 rounded bg-white border border-indigo-300 text-[11px] font-black text-zinc-900 cursor-pointer"
                        title="შრიფტის ზომა ციფრებით (Word-ის სტილში)"
                      >
                        ${sizeOptionsHtml}
                      </select>
                      <button type="button" data-cat-font-step="${safeId}" data-step="-1" class="px-1.5 py-0.5 rounded bg-white hover:bg-indigo-100 border border-indigo-200 text-[10px] font-black text-zinc-800 cursor-pointer" title="შრიფტის დაპატარავება">A-</button>
                      <button type="button" data-cat-font-step="${safeId}" data-step="1" class="px-1.5 py-0.5 rounded bg-white hover:bg-indigo-100 border border-indigo-200 text-[10px] font-black text-zinc-800 cursor-pointer" title="შრიფტის გაზრდა">A+</button>
                    </div>
                    <div class="flex items-center gap-1">
                      <button
                        type="button"
                        data-cat-toggle-bold="${safeId}"
                        class="px-2 py-0.5 rounded border text-[11px] font-black cursor-pointer fast-transition ${isBold ? 'bg-zinc-900 text-amber-300 border-zinc-900 shadow-2xs' : 'bg-white hover:bg-indigo-100 text-zinc-800 border-indigo-200'
              }"
                        title="გამსხვილება (Bold)"
                      >B სქელი</button>
                      <button
                        type="button"
                        data-cat-toggle-underline="${safeId}"
                        class="px-2 py-0.5 rounded border text-[11px] font-black cursor-pointer fast-transition ${isUnderline ? 'bg-indigo-600 text-white border-indigo-700 shadow-2xs' : 'bg-white hover:bg-indigo-100 text-zinc-800 border-indigo-200'
              }"
                        title="ქვევით ხაზის გავლება (Underline)"
                      ><span class="underline decoration-2 underline-offset-2">U</span> ხაზი</button>
                    </div>
                  </div>

                  <!-- Text Color & Paint Bucket Background Fill Controls -->
                  <div class="grid grid-cols-1 gap-1.5 p-2 rounded-lg bg-amber-50/50 border border-amber-200/70">
                    <div class="flex items-center justify-between gap-1.5">
                      <label class="flex items-center gap-1.5 text-[11px] font-extrabold text-zinc-800 cursor-pointer">
                        <span>🔤 ნაწერის ფერი:</span>
                        <input
                          type="color"
                          data-cat-text-color="${safeId}"
                          value="${pickerTextVal}"
                          class="w-6 h-6 rounded cursor-pointer border border-zinc-300 bg-white p-0 shrink-0"
                        />
                      </label>
                      <div class="flex items-center gap-1 flex-wrap justify-end">
                        ${textSwatchesHtml}
                      </div>
                    </div>

                    <div class="flex items-center justify-between gap-1.5 pt-1 border-t border-amber-200/60">
                      <label class="flex items-center gap-1.5 text-[11px] font-extrabold text-zinc-800 cursor-pointer">
                        <span>🪣 უკან საღებავი:</span>
                        <input
                          type="color"
                          data-cat-bg-color="${safeId}"
                          value="${pickerBgVal}"
                          class="w-6 h-6 rounded cursor-pointer border border-zinc-300 bg-white p-0 shrink-0"
                        />
                      </label>
                      <div class="flex items-center gap-1 flex-wrap justify-end">
                        ${bgSwatchesHtml}
                      </div>
                    </div>
                  </div>

                  ${!entry.isSystem
                ? `<div class="flex items-center gap-1.5 pt-0.5">
                          <button
                            type="button"
                            data-cat-upload-into="${safeId}"
                            class="flex-1 min-h-[32px] px-2.5 py-1 rounded-lg theme-bg text-white text-[11px] font-extrabold flex items-center justify-center gap-1 shadow-xs active:scale-95 fast-transition cursor-pointer"
                          >
                            <span>+ ამ გრაფაში ატვირთვა</span>
                          </button>
                          <button
                            type="button"
                            data-cat-view-tab="${safeId}"
                            class="min-h-[32px] px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-zinc-800 border border-zinc-300 text-[11px] font-bold cursor-pointer"
                          >
                            ნახვა
                          </button>
                        </div>`
                : ''
              }
                </div>
              `;
          })
          .join('');

        containers.forEach((el) => {
          const activeEl = document.activeElement;
          if (
            activeEl &&
            el.contains(activeEl) &&
            (activeEl.hasAttribute('data-cat-rename-id') ||
              activeEl.hasAttribute('data-cat-text-color') ||
              activeEl.hasAttribute('data-cat-bg-color'))
          ) {
            // Update live preview pills in-place without closing the open native color picker or losing text input focus
            allEntries.forEach((entry) => {
              const pill = el.querySelector(`[data-cat-preview-pill="${entry.id}"]`);
              if (pill) {
                const { textColor, bgColor, fontSize, isBold, isUnderline } = getCategoryColorsById(entry.id);
                pill.style.backgroundColor = bgColor || '#f5f5f4';
                pill.style.color = textColor || (bgColor ? getAutoContrastTextColor(bgColor) : '#18181b');
                pill.style.fontSize = fontSize ? `${fontSize}px` : '';
                pill.style.fontWeight = isBold ? '900' : '';
                pill.style.textDecorationLine = isUnderline ? 'underline' : '';
                pill.textContent = `${entry.label} (${entry.count})`;
              }
            });
            return;
          }
          el.innerHTML = html;
        });
      }

      function updateCategoryTabCounts() {
        const cats = ensureStoreCategories();
        const isCust = document.body.classList.contains('customer-view-mode');
        const visibleProducts = isCust ? productsList.filter((p) => !p.hidden) : productsList;
        const allCount = visibleProducts.length;
        const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
        const cpTotal = document.getElementById('cp-total-count');
        if (cpTotal) cpTotal.textContent = String(productsList.length);

        const tabsBar = document.getElementById('category-tabs-bar');
        if (tabsBar) {
          const lblAll = currentLang === 'ka' ? (storeSettings.catAll || strings.catAll) : strings.catAll;
          const allSelected = activeCategory === 'all';
          const wlSelected = activeCategory === 'wishlist';

          const allPresentation = buildCategoryTabStyleAndClass('all', allSelected);
          const wlPresentation = buildCategoryTabStyleAndClass('wishlist', wlSelected, 'flex items-center gap-1.5');

          const catButtonsHtml = cats
            .map((c) => {
              const cnt = visibleProducts.filter((p) => p.category === c.id).length;
              const isSel = activeCategory === c.id;
              const safeId = String(c.id).replace(/"/g, '&quot;');
              let displayLbl = c.label;
              if (currentLang !== 'ka') {
                if (c.id === 'karaoke') displayLbl = strings.catKaraoke;
                else if (c.id === 'solar') displayLbl = strings.catSolar;
                else if (c.id === 'bundle') displayLbl = strings.catBundle;
              }
              const safeLbl = String(displayLbl).replace(/</g, '&lt;').replace(/>/g, '&gt;');
              const pres = buildCategoryTabStyleAndClass(c.id, isSel);
              return `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${isSel ? 'true' : 'false'}"
                    data-category="${safeId}"
                    id="cat-btn-${safeId}"
                    class="${pres.className}"
                    ${pres.styleAttr}
                  >${safeLbl} (${cnt})</button>
                `;
            })
            .join('');

          tabsBar.innerHTML = `
              <button
                type="button"
                role="tab"
                aria-selected="${allSelected ? 'true' : 'false'}"
                data-category="all"
                id="cat-btn-all"
                class="${allPresentation.className}"
                ${allPresentation.styleAttr}
              >${lblAll} (${allCount})</button>
              ${catButtonsHtml}
              <button
                type="button"
                role="tab"
                aria-selected="${wlSelected ? 'true' : 'false'}"
                data-category="wishlist"
                id="cat-btn-wishlist"
                class="${wlPresentation.className}"
                ${wlPresentation.styleAttr}
              >
                <svg class="w-3.5 h-3.5 text-rose-500 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                <span id="cat-wishlist-label">${strings.catWishlist}</span>
                <span id="cat-wishlist-count-badge" class="wishlist-count-badge px-1.5 py-0.5 rounded-full text-[10px] font-black bg-rose-100 text-rose-700 leading-none">${wishlistIds.size}</span>
              </button>
            `;
        }

        const quickAddTxt = document.getElementById('quick-add-btn-text');
        if (quickAddTxt) {
          if (activeCategory && activeCategory !== 'all' && activeCategory !== 'wishlist') {
            const activeLbl = getCategoryLabelById(activeCategory);
            quickAddTxt.textContent = `„${activeLbl}“-ში დამატება`;
          } else {
            quickAddTxt.textContent = strings.quickAddProduct || 'პროდუქტის დამატება';
          }
        }

        populateCategorySelectOptions(document.getElementById('cp-prod-category'));
        populateCategorySelectOptions(document.getElementById('mie-category'));
        renderCategoryManagerLists();

        document.querySelectorAll('.wishlist-count-badge').forEach((badge) => {
          badge.textContent = String(wishlistIds.size);
        });
        if (typeof applyWordFormattingToDOM === 'function') {
          applyWordFormattingToDOM();
        }
      }

      function applyExtendedColorSettings(shouldSave = false) {
        const root = document.documentElement;
        const pageBg = storeSettings.pageBgColor || '#fafaf9';
        const cardBg = storeSettings.cardBgColor || '#ffffff';
        const headerBg = storeSettings.headerBgColor || '#ffffff';
        const priceCol = storeSettings.priceTextColor || activeThemeColor || '#d97706';
        const titleCol = storeSettings.titleTextColor || '#09090b';
        const frameStyle = storeSettings.cardFrameStyle || 'default';

        root.style.setProperty('--site-page-bg', pageBg);
        root.style.setProperty('--site-card-bg', cardBg);
        root.style.setProperty('--site-header-bg', headerBg);
        root.style.setProperty('--site-price-color', priceCol);
        root.style.setProperty('--site-title-color', titleCol);
        document.body.setAttribute('data-card-frame', frameStyle);

        const setPickerAndHex = (pickerId, hexId, miePickerId, val) => {
          const pEl = document.getElementById(pickerId);
          if (pEl && val) pEl.value = val;
          const hEl = document.getElementById(hexId);
          if (hEl && val) hEl.textContent = String(val).toUpperCase();
          const mEl = document.getElementById(miePickerId);
          if (mEl && val) mEl.value = val;
        };

        setPickerAndHex('custom-color-picker', 'active-hex-readout', 'mie-color-primary', activeThemeColor);
        setPickerAndHex('custom-page-bg-picker', 'page-bg-hex-readout', 'mie-color-page-bg', pageBg);
        setPickerAndHex('custom-card-bg-picker', 'card-bg-hex-readout', 'mie-color-card-bg', cardBg);
        setPickerAndHex('custom-header-bg-picker', 'header-bg-hex-readout', 'mie-color-header-bg', headerBg);
        setPickerAndHex('custom-price-color-picker', 'price-color-hex-readout', 'mie-color-price', priceCol);
        setPickerAndHex('custom-title-color-picker', 'title-color-hex-readout', 'mie-color-title', titleCol);

        document.querySelectorAll('.card-frame-style-btn').forEach((btn) => {
          const bStyle = btn.getAttribute('data-card-frame-btn');
          if (bStyle === frameStyle) {
            btn.classList.add('border-zinc-900', 'bg-stone-100', 'ring-2', 'ring-amber-400/50');
            btn.classList.remove('border-zinc-200', 'bg-white');
          } else {
            btn.classList.remove('border-zinc-900', 'bg-stone-100', 'ring-2', 'ring-amber-400/50');
            btn.classList.add('border-zinc-200', 'bg-white');
          }
        });

        if (shouldSave) {
          saveStateEverywhere();
        }
      }

      function applyThemeColor(hex, hoverHex, shouldSave = true) {
        preserveScroll(() => {
          activeThemeColor = hex;
          activeThemeHover = hoverHex || darkenHex(hex, 0.82);
          const { r, g, b } = hexToRgb(hex);

          const root = document.documentElement;
          root.style.setProperty('--theme-primary', activeThemeColor);
          root.style.setProperty('--theme-primary-hover', activeThemeHover);
          root.style.setProperty('--theme-primary-soft', `rgba(${r}, ${g}, ${b}, 0.12)`);
          root.style.setProperty('--theme-primary-border', `rgba(${r}, ${g}, ${b}, 0.35)`);

          if (customColorPicker) customColorPicker.value = activeThemeColor;
          if (activeHexReadout) activeHexReadout.textContent = activeThemeColor.toUpperCase();
          const cpSetThemeColor = document.getElementById('cp-set-theme-color');
          if (cpSetThemeColor) cpSetThemeColor.value = activeThemeColor;
          const cpSetThemeHex = document.getElementById('cp-set-theme-hex');
          if (cpSetThemeHex) cpSetThemeHex.textContent = activeThemeColor.toUpperCase();

          document.querySelectorAll('.theme-preset-btn').forEach((btn) => {
            const btnHex = btn.getAttribute('data-theme-color');
            if (btnHex && btnHex.toLowerCase() === activeThemeColor.toLowerCase()) {
              btn.classList.add('border-zinc-900', 'bg-stone-100', 'ring-2', 'ring-amber-400/50');
              btn.classList.remove('border-zinc-200');
            } else {
              btn.classList.remove('border-zinc-900', 'bg-stone-100', 'ring-2', 'ring-amber-400/50');
              btn.classList.add('border-zinc-200');
            }
          });

          applyExtendedColorSettings(false);

          if (heroShowcaseImg) {
            heroShowcaseImg.src = createHeroComboSvg(activeThemeColor, 0);
          }
          renderProducts();
          if (activeModalProduct) {
            renderModalGalleryState();
          }
          if (shouldSave) {
            saveStateEverywhere();
          }
        });
      }

      function updateSingleProductCardInPlace(product) {
        preserveScroll(() => renderProducts());
      }

      // Render Product Cards Grid
      function renderProducts() {
        const prevScroll = window.scrollY;
        updateCategoryTabCounts();
        const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
        const query = searchQuery.trim().toLowerCase();

        const isCustomerView = document.body.classList.contains('customer-view-mode');
        let filtered = productsList.filter((item) => {
          if (isCustomerView && item.hidden) return false;
          const matchesCategory =
            activeCategory === 'all'
              ? true
              : activeCategory === 'wishlist'
                ? wishlistIds.has(item.id)
                : item.category === activeCategory;
          const locItem = getLocalizedProduct(item, currentLang);
          const matchesQuery =
            !query ||
            (locItem.name || '').toLowerCase().includes(query) ||
            (locItem.shortMeta || '').toLowerCase().includes(query) ||
            (locItem.description || '').toLowerCase().includes(query) ||
            (locItem.categoryLabel || '').toLowerCase().includes(query) ||
            (item.name || '').toLowerCase().includes(query) ||
            (item.shortMeta || '').toLowerCase().includes(query) ||
            (item.description || '').toLowerCase().includes(query) ||
            (item.categoryLabel || '').toLowerCase().includes(query) ||
            (item.sku || '').toLowerCase().includes(query);
          return matchesCategory && matchesQuery;
        });

        if (sortMode === 'price-asc') {
          filtered.sort((a, b) => a.newPrice - b.newPrice);
        } else if (sortMode === 'price-desc') {
          filtered.sort((a, b) => b.newPrice - a.newPrice);
        } else if (sortMode === 'discount') {
          filtered.sort((a, b) => b.oldPrice - b.newPrice - (a.oldPrice - a.newPrice));
        } else {
          filtered.sort((a, b) => {
            const ap = a && a.pinned ? 1 : 0;
            const bp = b && b.pinned ? 1 : 0;
            return bp - ap;
          });
        }

        resultsCountLabel.textContent = strings.resultsCount.replace('{count}', filtered.length);

        if (filtered.length === 0) {
          if (activeCategory === 'wishlist') {
            emptySearchEl.classList.add('hidden');
            productGridEl.innerHTML = `
                <div class="col-span-full py-14 px-6 text-center bg-white rounded-3xl border border-zinc-200/90 shadow-sm max-w-xl mx-auto my-4 space-y-4">
                  <div class="w-16 h-16 mx-auto rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center text-3xl shadow-sm">
                    ❤️
                  </div>
                  <h3 class="font-display text-lg sm:text-xl font-bold text-zinc-950">${strings.wishlistEmptyTitle}</h3>
                  <p class="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-md mx-auto">
                    ${strings.wishlistEmptyDesc}
                  </p>
                  <button
                    type="button"
                    id="wishlist-empty-browse-btn"
                    class="theme-bg px-6 py-3 rounded-xl text-xs sm:text-sm font-bold shadow-md hover:shadow-lg active:scale-95 fast-transition cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>${strings.wishlistExploreBtn}</span>
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                    </svg>
                  </button>
                </div>
              `;
            const emptyBrowseBtn = document.getElementById('wishlist-empty-browse-btn');
            if (emptyBrowseBtn) {
              emptyBrowseBtn.addEventListener('click', () => setCategoryFilter('all'));
            }
            window.scrollTo({ top: prevScroll, behavior: 'instant' });
            return;
          }
          if (!query && activeCategory && activeCategory !== 'all') {
            emptySearchEl.classList.add('hidden');
            const activeCatLabel = escapeHtmlSafe(getCategoryLabelById(activeCategory));
            const safeCatId = escapeHtmlSafe(activeCategory);
            productGridEl.innerHTML = `
                <div class="col-span-full py-12 px-6 text-center bg-white rounded-3xl border-2 border-dashed border-zinc-300 shadow-sm max-w-xl mx-auto my-4 space-y-4">
                  <div class="w-16 h-16 mx-auto rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center text-3xl shadow-xs">
                    📂
                  </div>
                  <h3 class="font-display text-lg sm:text-xl font-extrabold text-zinc-950">გრაფა „${activeCatLabel}“ ჯერ ცარიელია</h3>
                  <p class="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-md mx-auto">
                    ამ კატეგორიაში პროდუქტი ჯერ არ არის ატვირთული. დააჭირეთ ქვედა ღილაკს და ატვირთეთ ნივთი პირდაპირ „${activeCatLabel}“ გრაფაში.
                  </p>
                  <div class="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    <button
                      type="button"
                      data-empty-cat-upload="${safeCatId}"
                      class="owner-only-admin-el theme-bg px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold text-white shadow-md hover:shadow-lg active:scale-95 fast-transition cursor-pointer inline-flex items-center gap-2"
                    >
                      <span>+ „${activeCatLabel}“ გრაფაში ნივთის ატვირთვა (5 ფოტოთი)</span>
                    </button>
                    <button
                      type="button"
                      id="empty-cat-back-all-btn"
                      class="px-5 py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-zinc-800 border border-zinc-300 text-xs sm:text-sm font-bold cursor-pointer"
                    >
                      ყველა პროდუქტის ნახვა
                    </button>
                  </div>
                </div>
              `;
            const backAllBtn = document.getElementById('empty-cat-back-all-btn');
            if (backAllBtn) {
              backAllBtn.addEventListener('click', () => setCategoryFilter('all'));
            }
            const emptyUploadBtn = productGridEl.querySelector('[data-empty-cat-upload]');
            if (emptyUploadBtn) {
              emptyUploadBtn.addEventListener('click', () => {
                const targetCat = emptyUploadBtn.getAttribute('data-empty-cat-upload');
                resetProductForm(targetCat);
                openControlPanel('form');
              });
            }
            window.scrollTo({ top: prevScroll, behavior: 'instant' });
            return;
          }
          productGridEl.innerHTML = '';
          emptySearchEl.classList.remove('hidden');
          window.scrollTo({ top: prevScroll, behavior: 'instant' });
          return;
        }

        emptySearchEl.classList.add('hidden');

        const cleanDigits = String(storeSettings.phoneDigits || '995551588579').replace(/\D/g, '') || '995551588579';
        const contactName = String(storeSettings.contactName || 'გოჩა').trim() || 'გოჩა';
        const displayPhone = formatPhoneDisplay(cleanDigits);

        productGridEl.innerHTML = filtered
          .map((rawProduct, cardIdx) => {
            const product = getLocalizedProduct(rawProduct, currentLang);
            const savings = Math.max(0, Number(rawProduct.oldPrice) - Number(rawProduct.newPrice));
            const imgSrc = getProductImageSrc(rawProduct, activeThemeColor);
            const customCount = countCustomUploadedImages(rawProduct);
            const isWishlisted = wishlistIds.has(rawProduct.id);
            const photoBtnLabel = customCount > 0
              ? strings.cardPhotosCount.replace('{count}', customCount)
              : strings.cardUpload5Photos;

            const cf = rawProduct.closedFields || {};
            const showCat = !cf.category && Boolean(product.categoryLabel);
            const showBadge = !cf.badge && Boolean(product.badgeText && String(product.badgeText).trim());
            const showTitle = !cf.name && Boolean(product.name && String(product.name).trim());
            const showShortMeta = !cf.shortMeta && Boolean(product.shortMeta && String(product.shortMeta).trim());
            const showNewPrice = !cf.newPrice && Number(rawProduct.newPrice) > 0;
            const showOldPrice = !cf.oldPrice && Number(rawProduct.oldPrice) > 0 && Number(rawProduct.oldPrice) > Number(rawProduct.newPrice);

            return `
                <article
                  data-product-id="${rawProduct.id}"
                  tabindex="0"
                  role="button"
                  aria-label="${product.name} - ${strings.cardOrderBtn}"
                  class="product-card group bg-white rounded-2xl border ${rawProduct.hidden ? 'border-amber-400 opacity-70 ring-2 ring-amber-300/60' : 'border-zinc-200/90 hover:border-zinc-300'} shadow-sm hover:shadow-md hover:-translate-y-0.5 fast-transition flex flex-col justify-between overflow-hidden cursor-pointer text-left theme-ring relative"
                >
                  <div>
                    <!-- Top Pricing Bar (Above Product Photo) -->
                    ${(showNewPrice || showOldPrice)
                ? `<div class="px-4 py-2.5 bg-white border-b border-zinc-100 flex flex-wrap items-end justify-between gap-2">
                      <div class="flex flex-wrap items-end gap-3">
                        ${showNewPrice
                ? `<div>
                          <div class="text-[10px] font-semibold text-zinc-500 leading-tight mb-0.5">${strings.cardSalePrice}</div>
                          <span class="card-new-price-el font-mono-num text-xl font-bold theme-text leading-none">
                            ${formatGel(rawProduct.newPrice)}
                          </span>
                        </div>`
                : ''
              }

                        ${showOldPrice
                ? `<div>
                          <div class="text-[10px] font-bold text-zinc-500 leading-tight mb-0.5">${strings.cardOldPrice}</div>
                          <span class="card-old-price-el font-mono-num text-xs sm:text-sm font-semibold text-zinc-600 line-through decoration-red-600 decoration-2 leading-none" style="text-decoration-color: #dc2626; text-decoration-thickness: 2px;">
                            ${formatGel(rawProduct.oldPrice)}
                          </span>
                        </div>

                        <div>
                          <div class="text-[10px] font-bold text-emerald-600 leading-tight mb-0.5">${strings.cardDiscount}</div>
                          <span class="card-savings-el text-xs sm:text-sm font-extrabold text-emerald-600 font-mono-num leading-none">
                            -${formatGel(savings)}
                          </span>
                        </div>`
                : ''
              }
                      </div>
                      <button
                        type="button"
                        data-quick-order-id="${rawProduct.id}"
                        class="theme-bg min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1 shrink-0 whitespace-nowrap shadow-sm active:scale-95 fast-transition cursor-pointer"
                        title="სწრაფი შეკვეთა 1 დაჭერით"
                      >
                        <span>⚡</span>
                        <span>${strings.cardOrderBtn}</span>
                      </button>
                    </div>`
                : ''
              }

                    <!-- 4:3 Studio Hardware Image Container -->
                    <div class="relative bg-stone-100/90 p-4 border-b border-zinc-100 aspect-[4/3] flex items-center justify-center overflow-hidden">
                      <!-- 1-Click Wishlist Heart Button (Top-Left of Image) -->
                      <button
                        type="button"
                        data-wishlist-toggle="${rawProduct.id}"
                        class="wishlist-toggle-btn absolute top-3 left-3 z-10 w-9 h-9 rounded-xl ${isWishlisted
                ? 'bg-white text-rose-600 shadow-md ring-2 ring-rose-500/50'
                : 'bg-white/90 hover:bg-white text-zinc-600 hover:text-rose-600 shadow-sm'
              } flex items-center justify-center fast-transition cursor-pointer active:scale-90"
                        title="${isWishlisted ? strings.wishlistRemoveTip : strings.wishlistAddTip}"
                        aria-label="${isWishlisted ? strings.wishlistRemoveTip : strings.wishlistAddTip}"
                      >
                        <svg class="w-5 h-5 pointer-events-none ${isWishlisted ? 'fill-rose-600 text-rose-600' : 'fill-none stroke-current'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                      </button>

                      <img
                        src="${imgSrc}"
                        alt="${product.name}"
                        referrerPolicy="no-referrer"
                        ${cardIdx < 2 ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'}
                        decoding="async"
                        class="card-img-el w-full h-full object-contain group-hover:scale-[1.02] fast-transition"
                      />
                      <!-- Direct 1-Click 5-Photos Multi-Upload + Visibility Checkbox + Quick Edit Buttons -->
                      ${rawProduct.hidden ? `<span class="absolute bottom-2 left-2 z-10 px-2 py-0.5 rounded-lg bg-amber-500 text-zinc-950 text-[10px] font-black shadow-sm">👁️‍🗨️ დამალულია (მხოლოდ ჩემთან)</span>` : ''}
                      <div class="absolute top-3 right-3 flex flex-wrap items-center justify-end gap-1.5 max-w-[82%]">
                        <label
                          data-card-pin-label="true"
                          title="მონიშნეთ პტიჩკა, რომ ნივთი ეგრევე ზევით (საწყის გვერდზე თავში) გაჩნდეს"
                          class="min-h-[36px] px-2 py-1 rounded-lg ${rawProduct.pinned ? 'bg-amber-300 border-amber-500 text-zinc-950' : 'bg-white/95 border-zinc-200 text-zinc-800 hover:bg-amber-100'} border text-[11px] font-extrabold flex items-center gap-1 shadow-sm cursor-pointer select-none fast-transition"
                        >
                          <input type="checkbox" data-card-pin-toggle="${rawProduct.id}" ${rawProduct.pinned ? 'checked' : ''} class="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer" />
                          <span>📌 ზევით</span>
                        </label>
                        <button
                          type="button"
                          data-card-move-up-id="${rawProduct.id}"
                          title="ზევით აწევა (1 პოზიციით წინ)"
                          class="min-h-[36px] px-2 py-1 rounded-lg bg-white/95 hover:bg-zinc-900 text-zinc-800 hover:text-white border border-zinc-200 text-[11px] font-black flex items-center justify-center shadow-sm fast-transition cursor-pointer"
                        >⬆️</button>
                        <button
                          type="button"
                          data-card-move-down-id="${rawProduct.id}"
                          title="ქვევით ჩამოწევა (1 პოზიციით უკან)"
                          class="min-h-[36px] px-2 py-1 rounded-lg bg-white/95 hover:bg-zinc-900 text-zinc-800 hover:text-white border border-zinc-200 text-[11px] font-black flex items-center justify-center shadow-sm fast-transition cursor-pointer"
                        >⬇️</button>
                        <label
                          data-card-visibility-label="true"
                          title="მოხსენით პტიჩკა, რომ ნივთი დაიმალოს მყიდველებისთვის და მხოლოდ თქვენთან ჩანდეს"
                          class="min-h-[36px] px-2 py-1 rounded-lg ${rawProduct.hidden ? 'bg-amber-100 border-amber-400 text-amber-950' : 'bg-white/95 border-zinc-200 text-zinc-800'} border text-[11px] font-bold flex items-center gap-1 shadow-sm cursor-pointer select-none fast-transition"
                        >
                          <input type="checkbox" data-card-visible-toggle="${rawProduct.id}" ${rawProduct.hidden ? '' : 'checked'} class="w-3.5 h-3.5 accent-emerald-600 rounded cursor-pointer" />
                          <span>${rawProduct.hidden ? 'დამალული' : 'ჩანს'}</span>
                        </label>
                        <label
                          data-direct-card-upload-label="true"
                          title="${currentLang === 'en' ? 'Select up to 5 photos to upload at once' : currentLang === 'ru' ? 'Выберите до 5 фото для одновременной загрузки' : 'ერთი გახსნით მონიშნეთ 5 ფოტო და ატვირთეთ ერთდროულად'}"
                          class="min-h-[36px] px-2.5 py-1 rounded-lg theme-bg text-white text-[11px] font-bold flex items-center gap-1 shadow-sm cursor-pointer active:scale-95 fast-transition relative"
                        >
                          <svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                          </svg>
                          <span class="card-photo-count-el">${photoBtnLabel}</span>
                          <input type="file" accept="image/*" multiple data-direct-card-upload="${rawProduct.id}" class="sr-only" />
                        </label>

                        <button
                          type="button"
                          data-quick-edit-id="${rawProduct.id}"
                          title="${currentLang === 'en' ? 'Edit product details' : currentLang === 'ru' ? 'Редактировать данные товара' : 'პროდუქტის მონაცემების ჩასწორება'}"
                          class="min-h-[36px] px-2.5 py-1 rounded-lg bg-white/95 hover:bg-zinc-900 text-zinc-800 hover:text-white border border-zinc-200 text-[11px] font-semibold flex items-center gap-1 shadow-sm fast-transition"
                        >
                          <span>${strings.cardEditBtn}</span>
                        </button>
                        <button
                          type="button"
                          data-card-delete-id="${rawProduct.id}"
                          title="${currentLang === 'en' ? 'Delete product' : currentLang === 'ru' ? 'Удалить товар' : 'განცხადების წაშლა'}"
                          class="min-h-[36px] px-2.5 py-1 rounded-lg bg-rose-600/95 hover:bg-rose-700 text-white border border-rose-700 text-[11px] font-bold flex items-center gap-1 shadow-sm active:scale-95 fast-transition cursor-pointer"
                        >
                          <span>🗑️ წაშლა</span>
                        </button>
                      </div>
                    </div>

                    <!-- Card Body -->
                    <div class="p-5 space-y-2.5">
                      <div class="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500">
                        ${(() => {
                if (!showCat) return '';
                const catCols = getCategoryColorsById(product.category);
                const hasCustom = Boolean(catCols.bgColor || catCols.textColor);
                const cTxt = catCols.textColor || (catCols.bgColor ? getAutoContrastTextColor(catCols.bgColor) : '');
                const cStyle = [
                  catCols.bgColor ? `background-color:${catCols.bgColor};padding:2px 8px;border-radius:6px;` : '',
                  cTxt ? `color:${cTxt};` : ''
                ].filter(Boolean).join('');
                return `<span class="card-cat-el ${hasCustom ? 'font-bold shadow-2xs' : 'font-medium text-zinc-700'}" ${cStyle ? `style="${cStyle}"` : ''}>${product.categoryLabel}</span><span aria-hidden="true">•</span>`;
              })()}
                        ${showBadge ? `<span class="card-badge-el theme-text font-semibold">${product.badgeText}</span><span aria-hidden="true">•</span>` : ''}
                        <span class="font-mono-num">${strings.cardFivePhotosBadge}</span>
                      </div>

                      ${showTitle
                ? `<h3 class="card-title-el text-base font-semibold text-zinc-950 leading-snug line-clamp-2 group-hover:underline decoration-zinc-400 underline-offset-2">${product.name}</h3>`
                : ''
              }

                      ${showShortMeta
                ? `<p class="card-meta-el text-xs text-zinc-500 font-mono-num truncate">${product.shortMeta}</p>`
                : ''
              }
                    </div>
                  </div>

                  <!-- 3-Bank Installment Box right on the Product Card -->
                  <div class="px-5 pb-5 pt-3 border-t border-zinc-100 space-y-2.5">
                    <!-- 3-Bank Installment Box right on the Product Card -->
                    <div class="p-2.5 rounded-xl bg-stone-50 border border-zinc-200/90 space-y-2">
                      <!-- Installment for BOG, TBC & Credo -->
                      <div class="space-y-1">
                        <div class="text-[10px] font-extrabold text-zinc-700 flex items-center justify-between">
                          <span>🏦 ონლაინ განვადება:</span>
                          <span class="font-mono-num font-black text-amber-800">თვეში ${Math.max(1, Math.ceil((Number(rawProduct.newPrice) || 100) / 12))} ₾-დან</span>
                        </div>
                        <div class="grid grid-cols-3 gap-1.5">
                          <button
                            type="button"
                            data-card-bog-inst="${rawProduct.id}"
                            class="min-h-[34px] px-1.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-950 border border-orange-300 text-[10px] sm:text-[11px] font-black flex items-center justify-center gap-1 active:scale-95 fast-transition cursor-pointer"
                            title="საქართველოს ბანკის ონლაინ განვადება"
                          >
                            <span class="px-1 rounded bg-orange-600 text-white text-[9px] font-black shrink-0">BOG</span>
                            <span class="truncate">განვადება</span>
                          </button>
                          <button
                            type="button"
                            data-card-tbc-inst="${rawProduct.id}"
                            class="min-h-[34px] px-1.5 py-1 rounded-lg bg-[#00A3E0] hover:bg-[#0088CC] text-white border border-[#0088CC] text-[10px] sm:text-[11px] font-black flex items-center justify-center gap-1 shadow-2xs active:scale-95 fast-transition cursor-pointer"
                            title="თიბისი ბანკის ონლაინ განვადება"
                          >
                            <span class="inline-flex items-center px-1 py-0.5 rounded bg-white text-[#0077B6] shrink-0">
                              <svg class="h-2.5 w-auto" viewBox="0 0 92 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="TBC">
                                <path d="M14 2L26 24H2L14 2Z" fill="#00A3E0"/>
                                <path d="M14 2L26 24H14V2Z" fill="#0082BA"/>
                                <path d="M14 14L18.2 21.5H9.8L14 14Z" fill="#FFFFFF"/>
                                <text x="32" y="21" fill="currentColor" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="19" letter-spacing="0.5">TBC</text>
                              </svg>
                            </span>
                            <span class="truncate">განვადება</span>
                          </button>
                          <button
                            type="button"
                            data-card-credo-inst="${rawProduct.id}"
                            class="min-h-[34px] px-1.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white border border-rose-700 text-[10px] sm:text-[11px] font-black flex items-center justify-center gap-1 shadow-2xs active:scale-95 fast-transition cursor-pointer"
                            title="კრედო ბანკის ონლაინ განვადება (პირდაპირი გადასვლა)"
                          >
                            <span class="px-1 rounded bg-white text-rose-600 text-[9px] font-black shrink-0">კრედო</span>
                            <span class="truncate">განვადება</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <!-- Compact Full-Visibility Contact Person "გოჩა" + Phone Number Directly Under Price -->
                    <a
                      href="tel:+${cleanDigits}"
                      data-card-phone-call="true"
                      class="pt-2 border-t border-zinc-100 flex items-center justify-between gap-1.5 group/phone"
                      title="${currentLang === 'en' ? 'Call' : 'დარეკვა'} (${contactName}): ${displayPhone}"
                    >
                      <span class="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-700 whitespace-nowrap">
                        <span class="w-5 h-5 rounded-md theme-bg flex items-center justify-center text-white shrink-0">
                          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </span>
                        <span>${strings.cardContactLabel} <strong class="card-contact-name-el theme-text font-extrabold">${contactName}</strong></span>
                      </span>
                      <span class="card-phone-digits-el font-mono-num text-xs sm:text-sm font-extrabold theme-text tracking-tight whitespace-nowrap group-hover/phone:underline">
                        ${displayPhone}
                      </span>
                    </a>

                    <!-- 1-Click Message Seller, Screenshot & Share Buttons on Product Card -->
                    <div class="pt-2 border-t border-zinc-100 space-y-2">
                      <button
                        type="button"
                        data-card-chat="${rawProduct.id}"
                        class="w-full min-h-[38px] px-3 py-1.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-95 fast-transition whitespace-nowrap shadow-sm cursor-pointer"
                        title="${currentLang === 'en' ? 'Message the Seller directly on site' : 'მისწერე გამყიდველს პირდაპირ საიტზე'}"
                      >
                        <svg class="w-3.5 h-3.5 text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                        <span>${strings.chatTitle || 'მისწერე გამყიდველს'}</span>
                      </button>

                      <div class="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          data-card-screenshot="${rawProduct.id}"
                          class="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 fast-transition whitespace-nowrap"
                          title="${currentLang === 'en' ? 'Take product screenshot with 5 photos and phone number' : 'პროდუქტის სქრინშოტის გადაღება ფოტოებით და ნომრით'}"
                        >
                          <svg class="w-3.5 h-3.5 text-emerald-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span>${strings.cardScreenshotBtn}</span>
                        </button>

                        <button
                          type="button"
                          data-card-share="${rawProduct.id}"
                          class="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 fast-transition whitespace-nowrap"
                          title="${currentLang === 'en' ? 'Share product' : 'პროდუქტის გაზიარება'}"
                        >
                          <svg class="w-3.5 h-3.5 text-blue-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                          </svg>
                          <span>${strings.cardShareBtn}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              `;
          })
          .join('');

        if (typeof renderMoveHandlesOnAllBlocks === 'function' && isMoveBlocksModeActive) {
          renderMoveHandlesOnAllBlocks();
        }
        if (typeof applyWordFormattingToDOM === 'function') {
          applyWordFormattingToDOM();
        }
        if (typeof populateCalculatorProductSelect === 'function') {
          populateCalculatorProductSelect();
        }
        if (typeof renderCalculatorUI === 'function') {
          renderCalculatorUI();
        }
        window.scrollTo({ top: prevScroll, behavior: 'instant' });
      }

      // Render the 5-Image Gallery inside the Product Detail Modal
      function renderModalGalleryState() {
        if (!activeModalProduct) return;
        const urls = getProductFiveGalleryUrls(activeModalProduct, activeThemeColor);
        const total = Math.max(1, urls.length);
        const safeIdx = ((activeModalImageIdx % total) + total) % total;
        activeModalImageIdx = safeIdx;

        modalProductImg.src = urls[safeIdx];
        modalProductImg.alt = `${activeModalProduct.name} - ფოტო ${safeIdx + 1}`;
        modalImgCounter.textContent = `${safeIdx + 1} / ${total}`;

        modalThumbnailsStrip.innerHTML = urls
          .map((u, idx) => {
            const isSelected = idx === safeIdx;
            return `
                <button
                  type="button"
                  data-modal-thumb-idx="${idx}"
                  class="min-h-[52px] aspect-[4/3] rounded-xl bg-stone-100 p-1 border-2 ${isSelected ? 'theme-border bg-white shadow-sm scale-[1.02]' : 'border-zinc-200 opacity-75 hover:opacity-100'
              } flex items-center justify-center overflow-hidden fast-transition"
                  aria-label="ფოტო ${idx + 1}"
                >
                  <img src="${u}" alt="" referrerPolicy="no-referrer" class="w-full h-full object-contain rounded-lg pointer-events-none" />
                </button>
              `;
          })
          .join('');
      }

      modalPrevImgBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const total = activeModalProduct ? Math.max(1, getProductFiveGalleryUrls(activeModalProduct, activeThemeColor).length) : 5;
        activeModalImageIdx = (activeModalImageIdx - 1 + total) % total;
        renderModalGalleryState();
      });

      modalNextImgBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const total = activeModalProduct ? Math.max(1, getProductFiveGalleryUrls(activeModalProduct, activeThemeColor).length) : 5;
        activeModalImageIdx = (activeModalImageIdx + 1) % total;
        renderModalGalleryState();
      });

      modalThumbnailsStrip.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-modal-thumb-idx]');
        if (btn) {
          activeModalImageIdx = Number(btn.getAttribute('data-modal-thumb-idx')) || 0;
          renderModalGalleryState();
        }
      });

      // Mobile Touch Swipe Left/Right on Modal Main Gallery Image
      let touchStartX = 0;
      let touchStartY = 0;
      let isStageSwiping = false;
      modalGalleryStage.addEventListener(
        'touchstart',
        (e) => {
          if (e.changedTouches && e.changedTouches[0]) {
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
            isStageSwiping = false;
          }
        },
        { passive: true }
      );

      modalGalleryStage.addEventListener(
        'touchend',
        (e) => {
          if (e.changedTouches && e.changedTouches[0]) {
            const diffX = e.changedTouches[0].screenX - touchStartX;
            const diffY = e.changedTouches[0].screenY - touchStartY;
            if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
              isStageSwiping = true;
              const total = activeModalProduct ? Math.max(1, getProductFiveGalleryUrls(activeModalProduct, activeThemeColor).length) : 5;
              if (diffX < 0) {
                activeModalImageIdx = (activeModalImageIdx + 1) % total;
              } else {
                activeModalImageIdx = (activeModalImageIdx - 1 + total) % total;
              }
              renderModalGalleryState();
            }
          }
        },
        { passive: true }
      );

      // Tap or click on photo / stage opens full enlarged lightbox
      modalGalleryStage.addEventListener('click', (e) => {
        if (isStageSwiping) {
          isStageSwiping = false;
          return;
        }
        if (e.target.closest('#modal-prev-img-btn') || e.target.closest('#modal-next-img-btn')) {
          return;
        }
        if (activeModalProduct) {
          openLightbox(activeModalImageIdx);
        }
      });

      // =========================================================================
      // LIGHTBOX FULLSCREEN IMAGE GALLERY LOGIC & NAVIGATION (5-PHOTO EXPANSION)
      // =========================================================================
      function renderLightboxState() {
        if (!activeModalProduct) return;
        if (lightboxPrevBtn) lightboxPrevBtn.classList.remove('hidden');
        if (lightboxNextBtn) lightboxNextBtn.classList.remove('hidden');
        if (lightboxThumbnailsStrip) lightboxThumbnailsStrip.classList.remove('hidden');
        const urls = getProductFiveGalleryUrls(activeModalProduct, activeThemeColor);
        const total = Math.max(1, urls.length);
        const safeIdx = ((lightboxActiveIdx % total) + total) % total;
        lightboxActiveIdx = safeIdx;

        const locProd = getLocalizedProduct(activeModalProduct, currentLang);
        if (lightboxProductTitle) lightboxProductTitle.textContent = locProd.name;
        if (lightboxCounterBadge) lightboxCounterBadge.textContent = `${safeIdx + 1} / ${total}`;

        // Main enlarged image
        if (lightboxImg) {
          lightboxImg.src = urls[safeIdx];
          lightboxImg.alt = `${locProd.name} - ${currentLang === 'en' ? 'Photo' : 'ფოტო'} ${safeIdx + 1}`;
        }

        // Keep underlying modal gallery in sync
        activeModalImageIdx = safeIdx;
        renderModalGalleryState();

        // Render interactive Lightbox Thumbnails
        if (lightboxThumbnailsStrip) {
          lightboxThumbnailsStrip.innerHTML = urls
            .map((u, idx) => {
              const isSelected = idx === safeIdx;
              return `
                  <button
                    type="button"
                    data-lightbox-thumb-idx="${idx}"
                    class="min-h-[46px] sm:min-h-[54px] aspect-[4/3] rounded-xl bg-zinc-950 p-1 border-2 ${isSelected
                  ? 'border-amber-400 ring-2 ring-amber-400/60 scale-105 shadow-lg'
                  : 'border-zinc-700 opacity-60 hover:opacity-100 hover:border-zinc-500'
                } flex items-center justify-center overflow-hidden fast-transition cursor-pointer"
                    aria-label="ფოტო ${idx + 1}"
                    title="ფოტო ${idx + 1}"
                  >
                    <img src="${u}" alt="" referrerPolicy="no-referrer" class="w-full h-full object-contain rounded-lg pointer-events-none" />
                  </button>
                `;
            })
            .join('');
        }
      }

      // Navigation History State Tracking for Phone & Desktop Back Button
      let hasPushedProductHistoryEntry = false;
      let hasPushedLightboxHistoryEntry = false;
      let hasPushedCpHistoryEntry = false;

      function openLightbox(initialIdx = 0) {
        if (!activeModalProduct) return;
        const wasHidden = !lightboxModalBackdrop || lightboxModalBackdrop.classList.contains('hidden');
        const total = Math.max(1, getProductFiveGalleryUrls(activeModalProduct, activeThemeColor).length);
        lightboxActiveIdx = ((initialIdx % total) + total) % total;
        renderLightboxState();
        if (lightboxModalBackdrop) {
          lightboxModalBackdrop.classList.remove('hidden');
        }
        document.body.classList.add('overflow-hidden');
        if (wasHidden && !hasPushedLightboxHistoryEntry) {
          try {
            window.history.pushState(
              { view: 'lightbox', productId: activeModalProduct.id },
              '',
              window.location.href
            );
            hasPushedLightboxHistoryEntry = true;
          } catch (e) { }
        }
      }

      function closeLightbox(opts = {}) {
        if (lightboxModalBackdrop) {
          lightboxModalBackdrop.classList.add('hidden');
        }
        // If product detail modal is still open, keep body overflow-hidden
        if (modalBackdrop && !modalBackdrop.classList.contains('hidden')) {
          document.body.classList.add('overflow-hidden');
        } else {
          document.body.classList.remove('overflow-hidden');
        }
        const fromPopState = Boolean(opts && opts.fromPopState === true);
        if (hasPushedLightboxHistoryEntry && !fromPopState) {
          hasPushedLightboxHistoryEntry = false;
          try {
            window.history.back();
            return;
          } catch (e) { }
        }
        hasPushedLightboxHistoryEntry = false;
      }

      function lightboxNext() {
        const total = activeModalProduct ? Math.max(1, getProductFiveGalleryUrls(activeModalProduct, activeThemeColor).length) : 5;
        lightboxActiveIdx = (lightboxActiveIdx + 1) % total;
        renderLightboxState();
      }

      function lightboxPrev() {
        const total = activeModalProduct ? Math.max(1, getProductFiveGalleryUrls(activeModalProduct, activeThemeColor).length) : 5;
        lightboxActiveIdx = (lightboxActiveIdx - 1 + total) % total;
        renderLightboxState();
      }

      if (lightboxCloseBtn) {
        lightboxCloseBtn.addEventListener('click', () => closeLightbox());
      }

      if (lightboxPrevBtn) {
        lightboxPrevBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          lightboxPrev();
        });
      }

      if (lightboxNextBtn) {
        lightboxNextBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          lightboxNext();
        });
      }

      if (lightboxThumbnailsStrip) {
        lightboxThumbnailsStrip.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-lightbox-thumb-idx]');
          if (btn) {
            e.stopPropagation();
            const idx = Number(btn.getAttribute('data-lightbox-thumb-idx')) || 0;
            lightboxActiveIdx = idx;
            renderLightboxState();
          }
        });
      }

      // Close on backdrop / stage background click (outside image and buttons)
      if (lightboxModalBackdrop) {
        lightboxModalBackdrop.addEventListener('click', (e) => {
          if (e.target === lightboxModalBackdrop || e.target === lightboxStage) {
            closeLightbox();
          }
        });
      }

      // Mobile touch swipe gestures on Lightbox stage
      if (lightboxStage) {
        let lbTouchStartX = 0;
        let lbTouchStartY = 0;
        lightboxStage.addEventListener(
          'touchstart',
          (e) => {
            if (e.changedTouches && e.changedTouches[0]) {
              lbTouchStartX = e.changedTouches[0].screenX;
              lbTouchStartY = e.changedTouches[0].screenY;
            }
          },
          { passive: true }
        );

        lightboxStage.addEventListener(
          'touchend',
          (e) => {
            if (e.changedTouches && e.changedTouches[0]) {
              const diffX = e.changedTouches[0].screenX - lbTouchStartX;
              const diffY = e.changedTouches[0].screenY - lbTouchStartY;
              if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
                if (diffX < 0) {
                  lightboxNext();
                } else {
                  lightboxPrev();
                }
              }
            }
          },
          { passive: true }
        );
      }

      // Open Product Detail Modal
      function openProductModal(productId, opts = {}) {
        const rawProduct = productsList.find((p) => p.id === productId);
        if (!rawProduct) return;
        ensureFiveImagesArray(rawProduct);
        const wasAlreadyOpen = !modalBackdrop.classList.contains('hidden');
        if (!wasAlreadyOpen) {
          savedWindowScrollY = window.scrollY;
        }
        activeModalProduct = rawProduct;
        activeModalImageIdx = 0;

        const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
        const product = getLocalizedProduct(rawProduct, currentLang);
        const cleanDigits = String(storeSettings.phoneDigits || '995551588579').replace(/\D/g, '') || '995551588579';
        const displayPhone = formatPhoneDisplay(cleanDigits);

        syncModalWishlistButton();
        syncPriceDropUI(productId);
        refreshOpenProductModalView(rawProduct);
        if (typeof recordProductView === 'function') {
          recordProductView(productId, rawProduct.name);
        }
        if (typeof fbq === 'function') {
          fbq('track', 'ViewContent', {
            content_name: product.name || rawProduct.name || rawProduct.title,
            content_ids: [String(rawProduct.id)],
            content_type: 'product',
            value: Number(rawProduct.newPrice ?? rawProduct.price ?? 0) || 0,
            currency: 'GEL'
          });
        }

        const waOrderText = currentLang === 'en'
          ? `Hello, I would like to order this product: ${product.name} (${rawProduct.newPrice} ₾)`
          : currentLang === 'ru'
            ? `Здравствуйте, хочу заказать этот товар: ${product.name} (${rawProduct.newPrice} ₾)`
            : (storeSettings.waDefaultText || 'გამარჯობა, მინდა შევუკვეთო ეს პროდუქტი');
        const encodedWaBase = encodeURIComponent(waOrderText);
        modalWhatsappBtn.href = `https://wa.me/${cleanDigits}?text=${encodedWaBase}`;
        modalViberBtn.href = `viber://chat?number=%2B${cleanDigits}`;
        modalTelegramBtn.href = `https://t.me/+${cleanDigits}`;
        const fbPageHref = String(
          storeSettings.fbUrl || 'https://www.facebook.com/profile.php?id=100063598716104&sk=photos_albums'
        ).trim() || 'https://www.facebook.com/profile.php?id=100063598716104&sk=photos_albums';
        const modalTopFbLink = document.getElementById('modal-top-fb-page-link');
        const modalBottomFbBtn = document.getElementById('modal-bottom-fb-btn');
        if (modalTopFbLink) modalTopFbLink.href = fbPageHref;
        if (modalBottomFbBtn) modalBottomFbBtn.href = fbPageHref;

        if (
          !storeSettings.tiktokHandle ||
          storeSettings.tiktokHandle === '@voltandvox' ||
          storeSettings.tiktokHandle === '@voltandvox.ge' ||
          storeSettings.tiktokHandle === 'https://www.tiktok.com/@voltandvox'
        ) {
          storeSettings.tiktokHandle = 'https://www.tiktok.com/@iyidebaiyide?is_from_webapp=1&sender_device=pc';
        }
        const rawTtModal = String(
          storeSettings.tiktokHandle || 'https://www.tiktok.com/@iyidebaiyide?is_from_webapp=1&sender_device=pc'
        ).trim();
        const ttModalHref = rawTtModal.startsWith('http')
          ? rawTtModal
          : `https://www.tiktok.com/${rawTtModal.startsWith('@') ? rawTtModal : '@' + rawTtModal}`;
        const modalTopTtLink = document.getElementById('modal-top-tiktok-link');
        const modalBottomTtBtn = document.getElementById('modal-bottom-tiktok-btn');
        if (modalTopTtLink) modalTopTtLink.href = ttModalHref;
        if (modalBottomTtBtn) modalBottomTtBtn.href = ttModalHref;

        if (
          !storeSettings.youtubeUrl ||
          storeSettings.youtubeUrl === '@voltandvox' ||
          storeSettings.youtubeUrl === '@voltandvox.ge' ||
          storeSettings.youtubeUrl === 'https://www.youtube.com/@voltandvox' ||
          storeSettings.youtubeUrl === 'https://www.youtube.com'
        ) {
          storeSettings.youtubeUrl = 'https://www.youtube.com/@iyidebasainteresonivtebi';
        }
        const rawYtModal = String(
          storeSettings.youtubeUrl || 'https://www.youtube.com/@iyidebasainteresonivtebi'
        ).trim();
        const ytModalHref = rawYtModal.startsWith('http')
          ? rawYtModal
          : `https://www.youtube.com/${rawYtModal.startsWith('@') ? rawYtModal : '@' + rawYtModal}`;
        const modalTopYtLink = document.getElementById('modal-top-youtube-link');
        const modalBottomYtBtn = document.getElementById('modal-bottom-youtube-btn');
        if (modalTopYtLink) modalTopYtLink.href = ytModalHref;
        if (modalBottomYtBtn) modalBottomYtBtn.href = ytModalHref;

        const contactName = String(storeSettings.contactName || 'გოჩა').trim() || 'გოჩა';
        document.getElementById('modal-top-phone-link').href = `tel:+${cleanDigits}`;
        document.getElementById('modal-top-phone-link').textContent = `${contactName} • ${displayPhone}`;
        const modalPricePhoneBanner = document.getElementById('modal-price-phone-banner');
        const modalPricePhoneDigits = document.getElementById('modal-price-phone-digits');
        const modalPriceContactName = document.getElementById('modal-price-contact-name');
        if (modalPricePhoneBanner) modalPricePhoneBanner.href = `tel:+${cleanDigits}`;
        if (modalPriceContactName) modalPriceContactName.textContent = contactName;
        if (modalPricePhoneDigits) modalPricePhoneDigits.textContent = displayPhone;

        const installmentText = encodeURIComponent(
          currentLang === 'en'
            ? `Hello, I want to order this product with installment: ${product.name} (${rawProduct.newPrice} ₾)`
            : currentLang === 'ru'
              ? `Здравствуйте, хочу заказать этот товар в рассрочку: ${product.name} (${rawProduct.newPrice} ₾)`
              : `გამარჯობა, მინდა შევუკვეთო ეს პროდუქტი განვადებით: ${product.name} (${rawProduct.newPrice} ₾)`
        );
        const cardPaymentText = encodeURIComponent(
          currentLang === 'en'
            ? `Hello, I want to order this product paying by card: ${product.name} (${rawProduct.newPrice} ₾)`
            : currentLang === 'ru'
              ? `Здравствуйте, хочу заказать этот товар с оплатой картой: ${product.name} (${rawProduct.newPrice} ₾)`
              : `გამარჯობა, მინდა შევუკვეთო ეს პროდუქტი ბარათით გადახდით: ${product.name} (${rawProduct.newPrice} ₾)`
        );



        modalCardPaymentBtn.href = "#bog-card-pay";
        modalCardPaymentBtn.removeAttribute("target");

        if (
          !storeSettings.igHandle ||
          storeSettings.igHandle === '@voltandvox' ||
          storeSettings.igHandle === '@voltandvox.ge' ||
          storeSettings.igHandle === 'https://www.instagram.com/voltandvox'
        ) {
          storeSettings.igHandle = 'https://www.instagram.com/iyideba_saintereso_nivtebi/';
        }
        const rawIgModal = String(
          storeSettings.igHandle || 'https://www.instagram.com/iyideba_saintereso_nivtebi/'
        ).trim();
        const igModalHref = rawIgModal.startsWith('http')
          ? rawIgModal
          : `https://www.instagram.com/${rawIgModal.replace(/^@/, '')}`;
        const modalTopIgLink = document.getElementById('modal-top-ig-link');
        const modalBottomIgBtn = document.getElementById('modal-bottom-ig-btn');
        if (modalTopIgLink) modalTopIgLink.href = igModalHref;
        if (modalBottomIgBtn) modalBottomIgBtn.href = igModalHref;

        if (typeof setVideoTab === 'function') {
          setVideoTab('both');
        }

        modalBackdrop.classList.remove('hidden');
        if (!wasAlreadyOpen) {
          modalBackdrop.scrollTop = 0;
        }
        document.body.classList.add('overflow-hidden');
        if (typeof renderAllChatWidgets === 'function') {
          renderAllChatWidgets();
        }

        // If the inline editor panel is currently visible, refresh its fields for this product
        const inlineEditorEl = document.getElementById('modal-inline-editor-panel');
        if (inlineEditorEl && !inlineEditorEl.classList.contains('hidden') && typeof populateInlineProductEditor === 'function') {
          populateInlineProductEditor(rawProduct);
        }

        // Persist open product page in sessionStorage and browser history so:
        // 1) Refreshing stays on this product page
        // 2) Pressing Phone or Browser Back button returns to the main catalog in 1 single click!
        const fromPopState = Boolean(opts && opts.fromPopState === true);
        try {
          sessionStorage.setItem('vv_open_product_id', productId);
          const url = new URL(window.location.href);
          url.searchParams.delete('product');
          url.pathname = `/p/${encodeURIComponent(productId)}`;

          if (fromPopState) {
            hasPushedProductHistoryEntry = true;
          } else if (!hasPushedProductHistoryEntry) {
            const homeUrl = new URL(window.location.href);
            homeUrl.searchParams.delete('product');
            if (homeUrl.pathname.startsWith('/p/')) homeUrl.pathname = '/';
            window.history.replaceState({ view: 'home' }, '', homeUrl.toString());
            window.history.pushState({ view: 'product', productId }, '', url.toString());
            hasPushedProductHistoryEntry = true;
          } else {
            window.history.replaceState({ view: 'product', productId }, '', url.toString());
          }
        } catch (e) { }
      }

      function closeProductModal(opts = {}) {
        const fromPopState = Boolean(opts && opts.fromPopState === true);
        const inlineEditorEl = document.getElementById('modal-inline-editor-panel');
        if (inlineEditorEl && !inlineEditorEl.classList.contains('hidden')) {
          if (typeof applyInlineProductEditorChanges === 'function' && activeModalProduct) {
            try {
              applyInlineProductEditorChanges({ immediate: true });
            } catch (e) { }
          }
          inlineEditorEl.classList.add('hidden');
        }
        if (lightboxModalBackdrop && !lightboxModalBackdrop.classList.contains('hidden')) {
          lightboxModalBackdrop.classList.add('hidden');
          hasPushedLightboxHistoryEntry = false;
        }
        modalBackdrop.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
        setIframeUrlWithoutHistory(modalYoutubeIframe, 'about:blank');
        activeModalProduct = null;
        const hadHistoryEntry = hasPushedProductHistoryEntry;
        hasPushedProductHistoryEntry = false;
        try {
          sessionStorage.removeItem('vv_open_product_id');
          sessionStorage.removeItem('vv_modal_scroll_y');
          if (!fromPopState && hadHistoryEntry && window.history.state && window.history.state.view === 'product') {
            window.history.back();
          } else {
            const url = new URL(window.location.href);
            url.searchParams.delete('product');
            if (url.pathname.startsWith('/p/')) url.pathname = '/';
            window.history.replaceState({ view: 'home' }, '', url.toString());
          }
        } catch (e) { }
        window.scrollTo({ top: savedWindowScrollY, behavior: 'instant' });
      }

      // =========================================================================
      // STORE OWNER CONTROL PANEL & 5-IMAGE UPLOADER LOGIC
      // =========================================================================
      const cpBackdrop = document.getElementById('control-panel-backdrop');
      const openCpBtn = document.getElementById('open-control-panel-btn');
      const openCpBanksBtn = document.getElementById('open-cp-banks-btn');
      const quickAddBtn = document.getElementById('quick-add-product-btn');
      const footerAdminBtn = document.getElementById('footer-admin-btn');
      const closeCpBtn = document.getElementById('close-control-panel-btn');

      const cpTabBtnForm = document.getElementById('cp-tab-btn-form');
      const cpTabBtnList = document.getElementById('cp-tab-btn-list');
      const cpTabBtnSettings = document.getElementById('cp-tab-btn-settings');
      const cpTabBtnBanks = document.getElementById('cp-tab-btn-banks');

      const cpProductForm = document.getElementById('cp-product-form');
      const cpListSection = document.getElementById('cp-list-section');
      const cpSettingsForm = document.getElementById('cp-settings-form');
      const cpBanksSection = document.getElementById('cp-banks-section');
      const cpSpecsContainer = document.getElementById('cp-specs-inputs-container');
      const cpFiveImagesGrid = document.getElementById('cp-five-images-grid');
      const cpMultiImgInput = document.getElementById('cp-multi-img-input');
      const cpClearAllImgsBtn = document.getElementById('cp-clear-all-imgs-btn');
      const cpToastBanner = document.getElementById('cp-toast-banner');
      const cpToastText = document.getElementById('cp-toast-text');

      // Form Fields
      const fId = document.getElementById('cp-prod-id');
      const fSlug = document.getElementById('cp-prod-slug');
      const fSlugPreview = document.getElementById('cp-prod-slug-preview');
      const fApplySlugBtn = document.getElementById('cp-apply-slug-btn');
      const fName = document.getElementById('cp-prod-name');
      const fCategory = document.getElementById('cp-prod-category');
      const fOldPrice = document.getElementById('cp-prod-old-price');
      const fNewPrice = document.getElementById('cp-prod-new-price');
      const fBadge = document.getElementById('cp-prod-badge');
      const fSku = document.getElementById('cp-prod-sku');
      const fShortMeta = document.getElementById('cp-prod-short-meta');
      const fDesc = document.getElementById('cp-prod-desc');
      const fYoutube = document.getElementById('cp-prod-youtube');
      const fYtCaption = document.getElementById('cp-prod-yt-caption');
      const fTiktok = document.getElementById('cp-prod-tiktok');
      const fTtCaption = document.getElementById('cp-prod-tt-caption');
      const fFacebook = document.getElementById('cp-prod-facebook');
      const fFbCaption = document.getElementById('cp-prod-fb-caption');
      const fInstagram = document.getElementById('cp-prod-instagram');
      const fIgCaption = document.getElementById('cp-prod-ig-caption');

      const CATEGORY_LABELS = {
        karaoke: 'კარაოკე დინამიკები',
        solar: 'სოლარ გენერატორები',
        bundle: 'კომბო ნაკრები',
        microphone: 'მიკროფონი'
      };

      const DEFAULT_SPEC_LABELS = [
        'სიმძლავრე ვატი',
        'ელემენტი / ტევადობა',
        'კომპლექტაცია',
        'ავტონომიური მუშაობა',
        'პორტები და კავშირი',
        'წონა და გარანტია'
      ];

      // High-Resolution Image Compressor: produces crisp, retina-ready JPEG with max 1600px dimension and ~150-250KB weight
      function compressImageFileToDataUrl(file) {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = function (ev) {
            const rawDataUrl = ev.target.result;
            const img = new Image();
            img.onload = function () {
              const maxDim = 1600;
              let w = img.width;
              let h = img.height;
              if (w > maxDim || h > maxDim) {
                if (w > h) {
                  h = Math.round((h * maxDim) / w);
                  w = maxDim;
                } else {
                  w = Math.round((w * maxDim) / h);
                  h = maxDim;
                }
              }
              const canvas = document.createElement('canvas');
              canvas.width = w;
              canvas.height = h;
              const ctx = canvas.getContext('2d');
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = 'high';
              ctx.drawImage(img, 0, 0, w, h);
              resolve(canvas.toDataURL('image/jpeg', 0.88));
            };
            img.onerror = function () {
              resolve(rawDataUrl || '');
            };
            img.src = rawDataUrl;
          };
          reader.onerror = function () {
            resolve('');
          };
          reader.readAsDataURL(file);
        });
      }

      // Uploads image directly to GitHub Cloud Storage (uploads/filename.jpg)
      // and returns an instant cross-device CDN URL so photos appear immediately on all phones & PCs!
      async function uploadDataUrlToServer(dataUrl, prefix, productId = '', slotIndex = -1) {
        if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
          return dataUrl;
        }

        // 1. Primary Cloud Upload: GitHub Repository (uploads/ folder)
        try {
          const commaIdx = dataUrl.indexOf(',');
          const base64Data = commaIdx !== -1 ? dataUrl.slice(commaIdx + 1) : '';
          if (base64Data) {
            const safeProd = String(productId || prefix || 'item')
              .replace(/[^a-zA-Z0-9_-]/g, '_')
              .slice(0, 48);
            const safeSlot = typeof slotIndex === 'number' && slotIndex >= 0 ? `_slot_${slotIndex + 1}` : '';
            const randSuffix = Math.random().toString(36).slice(2, 6);
            const fileName = `${safeProd}${safeSlot}_${Date.now()}_${randSuffix}.jpg`;
            const repoPath = `uploads/${fileName}`;

            const ghRes = await githubPutFile(
              repoPath,
              base64Data,
              `Upload photo ${fileName} for ${productId || prefix}`,
              true
            );
            if (ghRes) {
              const instantUrl = `https://raw.githubusercontent.com/${GH_REPO_SLUG}/main/${repoPath}`;
              if (productId && slotIndex >= 0) {
                recordProductSlotInLocalBackup(productId, slotIndex, instantUrl);
              }
              return instantUrl;
            }
          }
        } catch (ghErr) {
          console.warn('GitHub cloud photo upload warning:', ghErr);
        }

        // 2. Fallback for local dev server (/api/upload)
        if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
          try {
            const res = await fetch('/api/upload', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                image: dataUrl,
                filename: prefix || 'prod_img',
                productId: productId || '',
                slotIndex: typeof slotIndex === 'number' ? slotIndex : -1
              })
            });
            if (res.ok) {
              const data = await res.json();
              if (data && data.ok && data.url) {
                if (productId && slotIndex >= 0) {
                  recordProductSlotInLocalBackup(productId, slotIndex, data.url);
                }
                return data.url;
              }
            }
          } catch (err) { }
        }

        if (productId && slotIndex >= 0) {
          recordProductSlotInLocalBackup(productId, slotIndex, dataUrl);
        }
        return dataUrl;
      }

      // Auto-save 5 images to the currently edited (or newly started) product in real time
      function syncFormImagesToActiveProduct(extraOpts = {}) {
        if (typeof autoSaveFormProductLive === 'function') {
          autoSaveFormProductLive(Object.assign({ immediate: true }, extraOpts));
          return;
        }
        const existingId = fId.value.trim();
        if (!existingId) return;
        const prod = productsList.find((p) => p.id === existingId);
        if (!prod) return;
        prod.images = formFiveImages.slice(0, 5);
        prod.images.forEach((img, idx) => {
          recordProductSlotInLocalBackup(existingId, idx, img || '');
        });
        updateSingleProductCardInPlace(prod);
        saveStateEverywhere(Object.assign({ immediate: true }, extraOpts));
      }

      // Render the 5 Image Upload Slots inside the Control Panel Form
      function renderFiveImageSlotsUI() {
        const tempProd = {
          sku: fSku.value || 'PRO',
          shortMeta: fShortMeta.value || '',
          category: fCategory.value || 'karaoke',
          newPrice: Number(fNewPrice.value) || 1000,
          images: formFiveImages
        };

        const cardsHtml = [];
        for (let i = 0; i < 5; i++) {
          const hasCustom = Boolean(formFiveImages[i] && formFiveImages[i].trim().length > 0);
          const previewSrc = getProductSlotImageSrc(tempProd, i, activeThemeColor);

          cardsHtml.push(`
              <div class="p-3 rounded-2xl bg-white border ${i === 0 ? 'theme-border ring-1 ring-amber-500/20' : 'border-zinc-200'
            } flex flex-col justify-between space-y-2.5">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-xs font-bold text-zinc-900">
                    ${i === 0 ? 'სურათი #1 (მთავარი)' : `სურათი #${i + 1}`}
                  </span>
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-md ${hasCustom ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-zinc-500'
            }">
                    ${hasCustom ? 'ატვირთულია' : 'ავტო-SVG'}
                  </span>
                </div>

                <!-- Preview Box -->
                <div class="relative aspect-[4/3] w-full rounded-xl bg-stone-100 border border-zinc-200/80 flex items-center justify-center overflow-hidden p-1.5">
                  <img
                    src="${previewSrc}"
                    alt="სურათი ${i + 1}"
                    referrerPolicy="no-referrer"
                    class="w-full h-full object-contain rounded-lg"
                  />
                </div>

                <!-- Upload File Button for Slot i (Also supports selecting up to 5 files at once!) -->
                <div class="space-y-1.5">
                  <label class="w-full min-h-[42px] px-2.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-zinc-900 border border-zinc-300/80 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98] fast-transition relative">
                    <svg class="w-4 h-4 text-zinc-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                    <span>ფოტო #${i + 1} (ან 5-ვე)</span>
                    <input type="file" accept="image/*" multiple data-slot-file="${i}" class="sr-only" />
                  </label>

                  <!-- Direct URL Input for Slot i -->
                  <input
                    type="text"
                    data-slot-url="${i}"
                    value="${hasCustom && !formFiveImages[i].startsWith('data:') ? formFiveImages[i].replace(/"/g, '&quot;') : ''}"
                    placeholder="ან ჩასვით URL #${i + 1}"
                    class="w-full min-h-[34px] px-2.5 py-1 rounded-lg border border-zinc-200 bg-stone-50 focus:bg-white text-[11px] focus:outline-none focus:border-zinc-900"
                  />

                  <div class="flex items-center justify-between gap-1 pt-0.5">
                    ${i > 0 && hasCustom
              ? `<button type="button" data-slot-make-main="${i}" class="text-[11px] font-semibold theme-text hover:underline">მთავარად დაყენება</button>`
              : `<span></span>`
            }
                    ${hasCustom
              ? `<button type="button" data-slot-clear="${i}" class="text-[11px] font-semibold text-rose-600 hover:underline">წაშლა</button>`
              : ''
            }
                  </div>
                </div>
              </div>
            `);
        }

        cpFiveImagesGrid.innerHTML = cardsHtml.join('');
      }

      // Helper: Process 1 to 5 selected files at once, upload them to server disk, and place clean URLs into the 5 slots
      async function processAndInsertMultipleFiles(targetArray, fileList, startSlot = 0, productId = 'stagemax-1200w') {
        const files = Array.from(fileList || []).slice(0, 5);
        if (files.length === 0) return 0;

        showCpToast('სურათები მუშავდება და იტვირთება სერვერზე...');
        let added = 0;
        for (let i = 0; i < files.length; i++) {
          const dataUrl = await compressImageFileToDataUrl(files[i]);
          if (dataUrl) {
            const slotToFill = (startSlot + added) % 5;
            const serverUrl = await uploadDataUrlToServer(
              dataUrl,
              `${productId}_slot_${slotToFill}`,
              productId,
              slotToFill
            );
            targetArray[slotToFill] = serverUrl;
            if (productId) {
              recordProductSlotInLocalBackup(productId, slotToFill, serverUrl);
            }
            added++;
          }
        }
        return added;
      }

      // Event Listeners for 5 Image Upload Slots (Supports both single photo AND 5 photos selected at once!)
      cpFiveImagesGrid.addEventListener('change', async (e) => {
        const fileInput = e.target.closest('[data-slot-file]');
        if (!fileInput) return;
        const slotIdx = Number(fileInput.getAttribute('data-slot-file')) || 0;
        const files = fileInput.files;
        if (!files || files.length === 0) return;

        // If user selected all 5 photos at once on any slot button, fill from slot 0..4; otherwise fill starting at slotIdx
        const startAt = files.length >= 5 ? 0 : slotIdx;
        const prodTag = fId.value.trim() || 'prod';
        const count = await processAndInsertMultipleFiles(formFiveImages, files, startAt, prodTag);
        fileInput.value = '';
        if (count > 0) {
          renderFiveImageSlotsUI();
          syncFormImagesToActiveProduct();
          showCpToast(
            count > 1
              ? `${count} ფოტო წარმატებით აიტვირთა სერვერზე და შეინახა!`
              : `სურათი #${slotIdx + 1} აიტვირთა სერვერზე და გამოჩნდება ტელეფონზეც!`
          );
        }
      });

      cpFiveImagesGrid.addEventListener('input', (e) => {
        const urlInput = e.target.closest('[data-slot-url]');
        if (!urlInput) return;
        const slotIdx = Number(urlInput.getAttribute('data-slot-url'));
        formFiveImages[slotIdx] = urlInput.value.trim();
        syncFormImagesToActiveProduct();
      });

      cpFiveImagesGrid.addEventListener('change', (e) => {
        const urlInput = e.target.closest('[data-slot-url]');
        if (!urlInput) return;
        renderFiveImageSlotsUI();
        showCpToast('სურათის ბმული განახლდა!');
      });

      cpFiveImagesGrid.addEventListener('click', (e) => {
        const clearBtn = e.target.closest('[data-slot-clear]');
        if (clearBtn) {
          const slotIdx = Number(clearBtn.getAttribute('data-slot-clear'));
          formFiveImages[slotIdx] = '';
          const existingId = fId.value.trim();
          if (existingId) {
            recordProductSlotInLocalBackup(existingId, slotIdx, '');
          }
          renderFiveImageSlotsUI();
          syncFormImagesToActiveProduct({ forceClearProductId: existingId, forceClearSlot: slotIdx });
          showCpToast(`სურათი #${slotIdx + 1} წაიშალა.`);
          return;
        }

        const makeMainBtn = e.target.closest('[data-slot-make-main]');
        if (makeMainBtn) {
          const slotIdx = Number(makeMainBtn.getAttribute('data-slot-make-main'));
          const temp = formFiveImages[0];
          formFiveImages[0] = formFiveImages[slotIdx];
          formFiveImages[slotIdx] = temp;
          renderFiveImageSlotsUI();
          syncFormImagesToActiveProduct();
          showCpToast('მთავარი სურათი (#1) განახლდა!');
        }
      });

      // Multi-File Upload Handler (Select up to 5 images at once in one dialog!)
      cpMultiImgInput.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []).slice(0, 5);
        if (files.length === 0) return;

        // If user selects multiple files (e.g. 5 files), place them cleanly into slots #1..#5
        // If only 1 file is selected and there is an empty slot, use the first empty slot
        let startSlot = 0;
        if (files.length === 1) {
          const emptyIdx = formFiveImages.findIndex((x) => !x || x.length === 0);
          if (emptyIdx !== -1) startSlot = emptyIdx;
        }

        const prodTag = fId.value.trim() || 'prod';
        const count = await processAndInsertMultipleFiles(formFiveImages, files, startSlot, prodTag);
        cpMultiImgInput.value = '';
        if (count > 0) {
          renderFiveImageSlotsUI();
          syncFormImagesToActiveProduct();
          showCpToast(`${count} ფოტო წარმატებით აიტვირთა სერვერზე და გამოჩნდება ტელეფონზეც!`);
        }
      });

      cpClearAllImgsBtn.addEventListener('click', () => {
        formFiveImages = ['', '', '', '', ''];
        const existingId = fId.value.trim();
        if (existingId) {
          for (let i = 0; i < 5; i++) recordProductSlotInLocalBackup(existingId, i, '');
        }
        renderFiveImageSlotsUI();
        syncFormImagesToActiveProduct({ forceClearProductId: existingId, forceClearSlot: -1 });
        showCpToast('ყველა ატვირთული ფოტო გასუფთავდა.');
      });

      function buildSpecInputs(specsArray) {
        const rows = [];
        for (let i = 0; i < 6; i++) {
          const rawItem = (specsArray && specsArray[i]) || null;
          const rawVal = rawItem && rawItem.value && rawItem.value !== '—' && rawItem.value !== '-' ? rawItem.value : '';
          const rawLbl = rawItem && rawItem.label !== undefined ? rawItem.label : DEFAULT_SPEC_LABELS[i];
          rows.push(`
              <div class="flex items-center gap-1.5 bg-stone-50 p-2 rounded-xl border border-zinc-200/80">
                <input
                  type="text"
                  data-spec-label="${i}"
                  value="${(rawLbl || '').replace(/"/g, '&quot;')}"
                  placeholder="მახასიათებელი ${i + 1}"
                  class="w-2/5 min-h-[38px] px-2.5 py-1 rounded-lg border border-zinc-300 bg-white text-xs"
                />
                <input
                  type="text"
                  data-spec-value="${i}"
                  value="${(rawVal || '').replace(/"/g, '&quot;')}"
                  placeholder="ცარიელი = არ გამოჩნდება"
                  class="flex-1 min-h-[38px] px-2.5 py-1 rounded-lg border border-zinc-300 bg-white text-xs font-mono-num"
                />
                <button
                  type="button"
                  data-cp-clear-spec="${i}"
                  title="ამ უჯრის წაშლა / გასუფთავება"
                  class="min-h-[38px] px-2.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-extrabold cursor-pointer shrink-0"
                >✕</button>
              </div>
            `);
        }
        cpSpecsContainer.innerHTML = rows.join('');
      }

      if (cpSpecsContainer) {
        cpSpecsContainer.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-cp-clear-spec]');
          if (!btn) return;
          const idx = Number(btn.getAttribute('data-cp-clear-spec'));
          const lblEl = cpSpecsContainer.querySelector(`[data-spec-label="${idx}"]`);
          const valEl = cpSpecsContainer.querySelector(`[data-spec-value="${idx}"]`);
          if (lblEl) lblEl.value = '';
          if (valEl) valEl.value = '';
          autoSaveFormProductLive({ immediate: true });
        });
      }

      let toastTimer = null;
      function showCpToast(message) {
        cpToastText.textContent = message;
        cpToastBanner.classList.remove('hidden');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          cpToastBanner.classList.add('hidden');
        }, 3500);
      }

      document.getElementById('cp-toast-close').addEventListener('click', () => {
        cpToastBanner.classList.add('hidden');
      });

      function switchCpTab(tabName) {
        [cpTabBtnList, cpTabBtnForm, cpTabBtnSettings, cpTabBtnBanks].forEach((btn) => {
          if (!btn) return;
          const isMatch = btn.getAttribute('data-cp-tab') === tabName;
          if (isMatch) {
            btn.classList.add('theme-bg', 'shadow-sm');
            btn.classList.remove('bg-white', 'text-zinc-700', 'border', 'border-zinc-200/80', 'bg-amber-50', 'text-amber-950', 'border-amber-300');
          } else {
            btn.classList.remove('theme-bg', 'shadow-sm');
            if (btn.getAttribute('data-cp-tab') === 'banks') {
              btn.classList.add('bg-amber-50', 'text-amber-950', 'border', 'border-amber-300');
            } else {
              btn.classList.add('bg-white', 'text-zinc-700', 'border', 'border-zinc-200/80');
            }
          }
        });

        cpListSection.classList.toggle('hidden', tabName !== 'list');
        cpProductForm.classList.toggle('hidden', tabName !== 'form');
        cpSettingsForm.classList.toggle('hidden', tabName !== 'settings');
        if (cpBanksSection) cpBanksSection.classList.toggle('hidden', tabName !== 'banks');

        if (tabName === 'list') {
          renderCpProductsList();
        } else if (tabName === 'form') {
          renderFiveImageSlotsUI();
        } else if (tabName === 'settings') {
          populateSettingsForm();
        } else if (tabName === 'banks') {
          populateBanksForm();
        }
      }

      cpTabBtnList.addEventListener('click', () => switchCpTab('list'));
      cpTabBtnForm.addEventListener('click', () => switchCpTab('form'));
      cpTabBtnSettings.addEventListener('click', () => switchCpTab('settings'));
      if (cpTabBtnBanks) cpTabBtnBanks.addEventListener('click', () => switchCpTab('banks'));

      const fCategoryLabel = document.getElementById('cp-prod-category-label');
      const fYtDuration = document.getElementById('cp-prod-yt-duration');
      const cpDescRichEl = document.getElementById('cp-prod-desc-rich');
      const mieDescRichEl = document.getElementById('mie-desc-rich');

      let formDescHtml = '';
      let formDescStyle = { fontSize: 15, isBold: false, isItalic: false, isUnderline: false, textColor: '', bgColor: '' };

      function normalizeDescStyle(rawStyle) {
        const s = rawStyle && typeof rawStyle === 'object' ? rawStyle : {};
        const fs = Number(s.fontSize);
        return {
          fontSize: fs >= 10 && fs <= 72 ? fs : 15,
          isBold: Boolean(s.isBold),
          isItalic: Boolean(s.isItalic),
          isUnderline: Boolean(s.isUnderline),
          textColor: typeof s.textColor === 'string' ? s.textColor.trim() : '',
          bgColor: typeof s.bgColor === 'string' ? s.bgColor.trim() : ''
        };
      }

      function isDescColorDark(hexColor) {
        if (!hexColor || typeof hexColor !== 'string') return false;
        const clean = hexColor.replace('#', '').trim();
        if (clean.length !== 6) return false;
        const r = parseInt(clean.slice(0, 2), 16);
        const g = parseInt(clean.slice(2, 4), 16);
        const b = parseInt(clean.slice(4, 6), 16);
        if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        return lum < 0.45;
      }

      function escapeDescPlainTextToHtml(text) {
        if (!text) return '';
        return String(text)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/\r?\n/g, '<br>');
      }

      function sanitizeDescRichHtml(rawHtml) {
        if (!rawHtml || typeof rawHtml !== 'string') return '';
        const temp = document.createElement('div');
        temp.innerHTML = rawHtml;
        temp.querySelectorAll('script, style, iframe, object, embed').forEach((n) => n.remove());
        temp.querySelectorAll('*').forEach((el) => {
          Array.from(el.attributes).forEach((attr) => {
            const name = attr.name.toLowerCase();
            if (name.startsWith('on') || (name !== 'style' && name !== 'class' && name !== 'color' && name !== 'face' && name !== 'size')) {
              el.removeAttribute(attr.name);
            }
          });
        });
        return temp.innerHTML.trim();
      }

      function applyDescStyleToElement(el, rawStyle) {
        if (!el) return;
        const st = normalizeDescStyle(rawStyle);
        el.style.fontSize = `${st.fontSize}px`;
        el.style.fontWeight = st.isBold ? '800' : '';
        el.style.fontStyle = st.isItalic ? 'italic' : '';
        el.style.textDecoration = st.isUnderline ? 'underline' : '';
        if (st.isUnderline) {
          el.style.textDecorationThickness = '2px';
          el.style.textUnderlineOffset = '3px';
        } else {
          el.style.textDecorationThickness = '';
          el.style.textUnderlineOffset = '';
        }

        const effectiveTextColor = st.textColor
          ? st.textColor
          : st.bgColor && isDescColorDark(st.bgColor)
            ? '#ffffff'
            : '';
        el.style.color = effectiveTextColor;

        if (el.id === 'modal-product-desc') {
          const secSpecs = el.closest('#modal-sec-specs');
          const headingEl = document.getElementById('modal-desc-heading');
          if (secSpecs) {
            secSpecs.style.backgroundColor = st.bgColor || '';
            secSpecs.style.borderColor = st.bgColor ? 'rgba(0,0,0,0.12)' : '';
          }
          if (headingEl) {
            headingEl.style.color = st.bgColor && isDescColorDark(st.bgColor) ? 'rgba(255,255,255,0.8)' : '';
          }
          el.style.backgroundColor = '';
        } else {
          el.style.backgroundColor = st.bgColor || '';
          el.style.borderRadius = st.bgColor ? '0 0 1rem 1rem' : '';
        }
      }

      function syncDescToolbarUI(boxType, rawStyle, currentLength) {
        const st = normalizeDescStyle(rawStyle);
        const types = boxType === 'mie' || boxType === 'modal-direct' ? ['mie', 'modal-direct'] : [boxType];
        types.forEach((t) => {
          const box = document.querySelector(`[data-desc-rich-box="${t}"]`);
          if (!box) return;
          const boldBtn = box.querySelector('[data-desc-btn-bold]');
          const italicBtn = box.querySelector('[data-desc-btn-italic]');
          const underlineBtn = box.querySelector('[data-desc-btn-underline]');
          const sizeSel = box.querySelector('[data-desc-size-select]');
          const textColorInput = box.querySelector('[data-desc-text-color]');
          const textColorPreview = box.querySelector('[data-desc-text-color-preview]');
          const bgColorInput = box.querySelector('[data-desc-bg-color]');
          const counterEl = box.querySelector('[data-desc-char-counter]');

          const setBtnActive = (btn, isActive) => {
            if (!btn) return;
            if (isActive) {
              btn.classList.add('bg-zinc-900', 'text-white', 'shadow-2xs');
              btn.classList.remove('text-zinc-500', 'text-zinc-600', 'hover:bg-stone-100', 'hover:bg-white');
            } else {
              btn.classList.remove('bg-zinc-900', 'text-white', 'shadow-2xs');
              btn.classList.add(t === 'modal-direct' ? 'text-zinc-600' : 'text-zinc-500');
            }
          };

          setBtnActive(boldBtn, st.isBold);
          setBtnActive(italicBtn, st.isItalic);
          setBtnActive(underlineBtn, st.isUnderline);

          if (sizeSel) {
            const strSize = String(st.fontSize);
            if (!Array.from(sizeSel.options).some((o) => o.value === strSize)) {
              const opt = document.createElement('option');
              opt.value = strSize;
              opt.textContent = strSize;
              sizeSel.appendChild(opt);
            }
            sizeSel.value = strSize;
          }

          if (textColorInput && document.activeElement !== textColorInput) {
            textColorInput.value = st.textColor && /^#[0-9a-fA-F]{6}$/.test(st.textColor) ? st.textColor : '#18181b';
          }
          if (textColorPreview) {
            textColorPreview.style.color = st.textColor || '#18181b';
            textColorPreview.style.textDecorationColor = st.textColor || '#f59e0b';
          }
          if (bgColorInput && document.activeElement !== bgColorInput) {
            bgColorInput.value = st.bgColor && /^#[0-9a-fA-F]{6}$/.test(st.bgColor) ? st.bgColor : '#ffffff';
          }

          if (counterEl && typeof currentLength === 'number') {
            counterEl.textContent = `${currentLength} ასო • ∞ ულიმიტო`;
          }
        });
      }

      function setDescRichEditorContent(boxType, prod) {
        const isMie = boxType === 'mie';
        const richEl = isMie ? mieDescRichEl : cpDescRichEl;
        const textareaEl = isMie ? document.getElementById('mie-desc') : fDesc;
        const plain = prod && prod.description ? String(prod.description) : '';
        const html =
          prod && prod.descHtml && String(prod.descHtml).trim()
            ? sanitizeDescRichHtml(prod.descHtml)
            : escapeDescPlainTextToHtml(plain);
        const st = normalizeDescStyle(prod && prod.descStyle);

        if (!isMie) {
          formDescHtml = html;
          formDescStyle = Object.assign({}, st);
        }

        if (textareaEl) textareaEl.value = plain;
        if (richEl && document.activeElement !== richEl) {
          richEl.innerHTML = html;
        }
        if (richEl) {
          applyDescStyleToElement(richEl, st);
        }
        syncDescToolbarUI(boxType, st, plain.length);
      }

      function readDescRichEditorContent(boxType) {
        const isMie = boxType === 'mie';
        const richEl = isMie ? mieDescRichEl : cpDescRichEl;
        const textareaEl = isMie ? document.getElementById('mie-desc') : fDesc;
        const currentStyle = isMie
          ? normalizeDescStyle(activeModalProduct && activeModalProduct.descStyle)
          : normalizeDescStyle(formDescStyle);

        let rawText = richEl ? richEl.innerText || '' : (textareaEl ? textareaEl.value : '');
        rawText = rawText.replace(/\r\n/g, '\n');
        const cleanText = rawText.trim();
        if (textareaEl) textareaEl.value = cleanText;

        const cleanHtml = cleanText
          ? sanitizeDescRichHtml(richEl ? richEl.innerHTML : escapeDescPlainTextToHtml(cleanText))
          : '';

        if (!isMie) {
          formDescHtml = cleanHtml;
        }

        syncDescToolbarUI(boxType, currentStyle, rawText.length);
        return {
          description: cleanText,
          descHtml: cleanHtml,
          descStyle: Object.assign({}, currentStyle)
        };
      }

      function resetProductForm(preferredCategory) {
        const cats = ensureStoreCategories();
        const targetCat =
          preferredCategory && cats.some((c) => c.id === preferredCategory)
            ? preferredCategory
            : activeCategory && activeCategory !== 'all' && activeCategory !== 'wishlist' && cats.some((c) => c.id === activeCategory)
              ? activeCategory
              : (cats[0] && cats[0].id) || 'karaoke';

        fId.value = '';
        if (fSlug) fSlug.value = '';
        if (fSlugPreview) fSlugPreview.textContent = 'https://www.iyidebaa.ge/p/';
        fName.value = '';
        populateCategorySelectOptions(fCategory, targetCat);
        if (fCategoryLabel) fCategoryLabel.value = getCategoryLabelById(targetCat);
        fOldPrice.value = '';
        fNewPrice.value = '';
        fBadge.value = 'აქცია';
        fSku.value = 'PRO-1000';
        fShortMeta.value = '';
        fDesc.value = '';
        setDescRichEditorContent('cp', { description: '', descHtml: '', descStyle: { fontSize: 15, isBold: false, isItalic: false, isUnderline: false } });
        fYoutube.value = '';
        if (fYtDuration) fYtDuration.value = '08:45';
        fYtCaption.value = '';
        fTiktok.value = '';
        fTtCaption.value = '';
        if (fFacebook) fFacebook.value = '';
        if (fFbCaption) fFbCaption.value = '';
        if (fInstagram) fInstagram.value = '';
        if (fIgCaption) fIgCaption.value = '';
        formFiveImages = ['', '', '', '', ''];

        const targetCatLbl = getCategoryLabelById(targetCat);
        document.getElementById('cp-form-heading').textContent = `ახალი პროდუქტის დამატება გრაფაში: „${targetCatLbl}“ (5 სურათით)`;
        document.getElementById('cp-submit-btn-label').textContent = 'პროდუქტის დამატება და საიტზე დაბრუნება';
        buildSpecInputs(null);
        renderFiveImageSlotsUI();
        if (typeof renderProductAnalyticsUI === 'function') {
          renderProductAnalyticsUI(null, 'cp');
        }
      }

      function loadProductIntoForm(productId) {
        const prod = productsList.find((p) => p.id === productId);
        if (!prod) return;

        ensureFiveImagesArray(prod);
        formFiveImages = prod.images.slice(0, 5);

        fId.value = prod.id;
        if (fSlug) fSlug.value = prod.id;
        if (fSlugPreview) fSlugPreview.textContent = `https://www.iyidebaa.ge/p/${prod.id}`;
        fName.value = prod.name || '';
        populateCategorySelectOptions(fCategory, prod.category || 'karaoke');
        if (fCategoryLabel) fCategoryLabel.value = prod.categoryLabel || getCategoryLabelById(prod.category || 'karaoke');
        fOldPrice.value = prod.oldPrice || '';
        fNewPrice.value = prod.newPrice || '';
        fBadge.value = prod.badgeText || '';
        fSku.value = prod.sku || '';
        fShortMeta.value = prod.shortMeta || '';
        fDesc.value = prod.description || '';
        setDescRichEditorContent('cp', prod);
        const cleanYt = extractCleanYoutubeUrl(prod.youtubeUrl || prod.youtubeId);
        fYoutube.value = cleanYt || '';
        if (fYtDuration) fYtDuration.value = prod.youtubeDuration || '08:45';
        fYtCaption.value = prod.youtubeCaption || '';
        fTiktok.value = extractCleanTiktokUrl(prod.tiktokUrl);
        fTtCaption.value = prod.tiktokCaption || '';
        if (fFacebook) fFacebook.value = extractCleanFacebookUrl(prod.facebookUrl);
        if (fFbCaption) fFbCaption.value = prod.facebookCaption || '';
        if (fInstagram) fInstagram.value = extractCleanInstagramUrl(prod.instagramUrl);
        if (fIgCaption) fIgCaption.value = prod.instagramCaption || '';

        document.getElementById('cp-form-heading').textContent = `პროდუქტის და 5 ფოტოს რედაქტირება: ${prod.name}`;
        document.getElementById('cp-submit-btn-label').textContent = 'შენახვა და საიტზე დაბრუნება';
        buildSpecInputs(prod.specs || []);
        if (typeof renderProductAnalyticsUI === 'function') {
          renderProductAnalyticsUI(prod.id, 'cp');
        }
        switchCpTab('form');
      }

      if (fCategory) {
        fCategory.addEventListener('change', () => {
          const selectedLbl = getCategoryLabelById(fCategory.value);
          if (fCategoryLabel) {
            fCategoryLabel.value = selectedLbl;
          }
          if (!fId.value.trim()) {
            document.getElementById('cp-form-heading').textContent = `ახალი პროდუქტის დამატება გრაფაში: „${selectedLbl}“ (5 სურათით)`;
          }
        });
      }

      // Live auto-save when changing ANY field or uploading photos inside the Edit/Add Form (no Submit button click needed!)
      function autoSaveFormProductLive(extraOpts = {}) {
        let existingId = fId.value.trim();
        const nameVal = fName.value.trim();
        const hasAnyPhoto = formFiveImages.some((u) => Boolean(u && u.trim()));

        // If adding a brand-new product and the owner typed a name or uploaded a photo, auto-create its ID immediately
        if (!existingId) {
          if (!nameVal && !hasAnyPhoto) return;
          existingId = 'prod-' + Date.now();
          fId.value = existingId;
        }

        const existingProd = productsList.find((p) => p.id === existingId);
        const specsCollected = [];
        for (let i = 0; i < 6; i++) {
          const lblEl = cpSpecsContainer.querySelector(`[data-spec-label="${i}"]`);
          const valEl = cpSpecsContainer.querySelector(`[data-spec-value="${i}"]`);
          const label = lblEl ? lblEl.value.trim() : '';
          const rawVal = valEl ? valEl.value.trim() : '';
          const value = rawVal === '—' || rawVal === '-' ? '' : rawVal;
          specsCollected.push({ label, value });
        }

        const catValue = fCategory.value || 'karaoke';
        const customCatLabel = fCategoryLabel ? fCategoryLabel.value.trim() : '';
        const displayName = nameVal || 'ახალი პროდუქტი';
        const cpDescData = readDescRichEditorContent('cp');

        const updatedProductObj = {
          id: existingId,
          sku: fSku.value.trim(),
          category: catValue,
          categoryLabel: customCatLabel || getCategoryLabelById(catValue) || 'პროდუქტი',
          badgeText: fBadge.value.trim(),
          name: displayName,
          shortMeta: fShortMeta.value.trim(),
          oldPrice: Number(fOldPrice.value) || 0,
          newPrice: Number(fNewPrice.value) || 0,
          images: formFiveImages.slice(0, 5),
          description: cpDescData.description,
          descHtml: cpDescData.descHtml,
          descStyle: cpDescData.descStyle,
          specs: specsCollected,
          closedFields: existingProd && existingProd.closedFields ? Object.assign({}, existingProd.closedFields) : {},
          youtubeId: extractYoutubeId(fYoutube.value),
          youtubeUrl: extractCleanYoutubeUrl(fYoutube.value),
          youtubeDuration: (fYtDuration && fYtDuration.value.trim()) || '08:45',
          youtubeCaption: fYtCaption.value.trim() || displayName,
          tiktokUrl: extractCleanTiktokUrl(fTiktok.value),
          tiktokCaption: fTtCaption.value.trim() || displayName,
          facebookUrl: fFacebook ? extractCleanFacebookUrl(fFacebook.value) : '',
          facebookCaption: fFbCaption ? fFbCaption.value.trim() || displayName : displayName,
          instagramUrl: fInstagram ? extractCleanInstagramUrl(fInstagram.value) : '',
          instagramCaption: fIgCaption ? fIgCaption.value.trim() || displayName : displayName
        };

        updatedProductObj.images.forEach((img, idx) => {
          recordProductSlotInLocalBackup(existingId, idx, img || '');
        });

        const idx = productsList.findIndex((p) => p.id === existingId);
        if (idx !== -1) {
          productsList[idx] = updatedProductObj;
          updateSingleProductCardInPlace(updatedProductObj);
        } else {
          productsList.unshift(updatedProductObj);
          preserveScroll(() => renderProducts());
        }

        if (activeModalProduct && activeModalProduct.id === existingId) {
          activeModalProduct = updatedProductObj;
          refreshOpenProductModalView(updatedProductObj);
        }

        saveStateEverywhere(extraOpts);
      }

      [fTiktok, fFacebook, fYoutube, fInstagram].forEach((videoInp) => {
        if (!videoInp) return;
        videoInp.addEventListener('paste', (e) => {
          const pasted = (e.clipboardData || window.clipboardData)?.getData('text') || '';
          if (pasted && pasted.trim()) {
            e.preventDefault();
            videoInp.value = extractNewestUrlFromText(pasted) || pasted.trim();
            autoSaveFormProductLive({ immediate: true });
          }
        });
      });

      function sanitizeProductSlug(raw) {
        return String(raw || '')
          .trim()
          .toLowerCase()
          .replace(/[\s_]+/g, '-')
          .replace(/[^a-z0-9-]+/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '');
      }

      if (fSlug && fSlugPreview) {
        fSlug.addEventListener('input', () => {
          const clean = sanitizeProductSlug(fSlug.value);
          fSlugPreview.textContent = `https://www.iyidebaa.ge/p/${clean}`;
        });
        fSlug.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            if (fApplySlugBtn) fApplySlugBtn.click();
          }
        });
      }

      if (fApplySlugBtn && fSlug) {
        fApplySlugBtn.addEventListener('click', () => {
          const newId = sanitizeProductSlug(fSlug.value);
          if (!newId) {
            showCpToast('შეიყვანე სწორი ლათინური ID / slug (მაგ: streetbeat-200w)');
            return;
          }
          const oldId = fId.value.trim();
          fSlug.value = newId;
          if (fSlugPreview) fSlugPreview.textContent = `https://www.iyidebaa.ge/p/${newId}`;

          if (!oldId) {
            fId.value = newId;
            autoSaveFormProductLive({ immediate: true });
            showCpToast(`ახალი ID დაყენდა: ${newId}`);
            return;
          }
          if (oldId === newId) {
            showCpToast('ID უკვე იგივეა');
            return;
          }
          if (productsList.some((p) => p.id === newId)) {
            showCpToast(`ID „${newId}“ უკვე გამოიყენება სხვა პროდუქტზე!`);
            return;
          }
          const idx = productsList.findIndex((p) => p.id === oldId);
          if (idx !== -1) {
            productsList[idx] = { ...productsList[idx], id: newId };
            const imgs = productsList[idx].images || [];
            imgs.forEach((img, i) => {
              recordProductSlotInLocalBackup(newId, i, img || '');
            });
          }
          fId.value = newId;
          if (activeModalProduct && activeModalProduct.id === oldId) {
            activeModalProduct.id = newId;
          }
          if (typeof renderProductAnalyticsUI === 'function') {
            renderProductAnalyticsUI(newId, 'cp');
          }
          saveStateEverywhere({ immediate: true });
          preserveScroll(() => renderProducts());
          showCpToast(`ბმული განახლდა: /p/${newId}`);
        });
      }

      cpProductForm.addEventListener('input', (e) => {
        if (e.target.closest('[data-slot-file]')) return;
        if (e.target.closest('#cp-prod-slug')) return;
        if (e.target.closest('[data-desc-text-color]') || e.target.closest('[data-desc-bg-color]')) return;
        autoSaveFormProductLive();
      });
      cpProductForm.addEventListener('change', (e) => {
        if (e.target.closest('[data-slot-file]')) return;
        if (e.target.closest('#cp-prod-slug')) return;
        if (
          e.target.closest('[data-desc-size-select]') ||
          e.target.closest('[data-desc-text-color]') ||
          e.target.closest('[data-desc-bg-color]')
        ) {
          return;
        }
        autoSaveFormProductLive();
      });

      document.getElementById('cp-clear-form-btn').addEventListener('click', resetProductForm);

      // Save Product Function
      function saveProductFromForm(shouldClosePanel) {
        const nameVal = fName.value.trim();
        if (!nameVal && !formFiveImages.some((u) => Boolean(u && u.trim()))) {
          if (shouldClosePanel) closeControlPanel();
          return;
        }
        autoSaveFormProductLive({ immediate: true });
        preserveScroll(() => renderProducts());
        showCpToast('პროდუქტის მონაცემები და ფოტოები ავტომატურად შენახულია!');
        if (shouldClosePanel) {
          closeControlPanel();
        }
      }

      document.getElementById('cp-save-stay-btn').addEventListener('click', () => saveProductFromForm(false));
      document.getElementById('cp-save-close-btn').addEventListener('click', () => saveProductFromForm(true));

      cpProductForm.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
          e.preventDefault();
          saveProductFromForm(false);
        }
      });

      // Render Products Management List inside Tab 1 (with 5-Thumbnails preview & Direct Inline Manual Editing of ALL fields)
      function renderCpProductsList() {
        const container = document.getElementById('cp-products-table-list');
        if (productsList.length === 0) {
          container.innerHTML = `<div class="p-8 text-center text-sm text-zinc-500">პროდუქტების სია ცარიელია. დაამატეთ ახალი პროდუქტი.</div>`;
          return;
        }

        container.innerHTML = productsList
          .map((prod, idx) => {
            const urls = getProductFiveGalleryUrls(prod, activeThemeColor);
            const customCount = countCustomUploadedImages(prod);
            const pStats = typeof getProductAnalytics === 'function'
              ? getProductAnalytics(prod.id)
              : { today: 0, month: 0, year: 0, total: 0, cardSales: 0, installmentSales: 0, totalSales: 0 };

            const miniThumbs = urls
              .map(
                (u, i) => `
                  <img
                    src="${u}"
                    alt=""
                    referrerPolicy="no-referrer"
                    class="w-9 h-7 rounded-md bg-white border ${prod.images && prod.images[i] ? 'theme-border' : 'border-zinc-200 opacity-70'
                  } object-contain p-0.5 shrink-0"
                  />
                `
              )
              .join('');

            return `
                <div class="p-3.5 rounded-2xl bg-stone-50 border border-zinc-200 flex flex-col gap-3">
                  <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <!-- Left: Inline Editable Name, Short Meta, Badge, SKU & 5 Thumbnails -->
                    <div class="space-y-2 min-w-0 flex-1">
                      <div class="flex flex-wrap items-center gap-2 text-[11px] text-zinc-500">
                        <span class="px-2 py-0.5 rounded-md bg-zinc-200/80 text-zinc-800 font-bold">#${idx + 1}</span>
                        <label class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg border ${prod.hidden ? 'bg-amber-100 border-amber-400 text-amber-950' : 'bg-emerald-50 border-emerald-300 text-emerald-900'} font-bold cursor-pointer select-none"
                          title="მოხსენით პტიჩკა, რომ ნივთი დაიმალოს მყიდველებისთვის და მხოლოდ თქვენთან ჩანდეს">
                          <input type="checkbox" data-inline-visible="${prod.id}" ${prod.hidden ? '' : 'checked'} class="w-3.5 h-3.5 accent-emerald-600 rounded cursor-pointer" />
                          <span>${prod.hidden ? '👁️‍🗨️ დამალულია (მხოლოდ ჩემთან)' : 'ჩანს საიტზე'}</span>
                        </label>
                        <label class="inline-flex items-center gap-1 font-bold text-zinc-700">
                          <span>გრაფა:</span>
                          <select
                            data-inline-category="${prod.id}"
                            class="min-h-[28px] px-2 py-0.5 rounded-lg border border-zinc-300 bg-white text-xs font-extrabold text-zinc-900 focus:outline-none focus:border-zinc-900 cursor-pointer"
                          >
                            ${ensureStoreCategories()
                .map(
                  (c) =>
                    `<option value="${escapeHtmlSafe(c.id)}" ${c.id === prod.category ? 'selected' : ''
                    }>${escapeHtmlSafe(c.label)}</option>`
                )
                .join('')}
                          </select>
                        </label>
                        <span>•</span>
                        <span class="theme-text font-semibold">${customCount}/5 ატვირთული ფოტო</span>
                        <div class="flex items-center gap-1 ml-auto sm:ml-2">
                          <button
                            type="button"
                            data-cp-move-up="${prod.id}"
                            ${idx === 0 ? 'disabled' : ''}
                            class="px-2 py-0.5 rounded bg-white border border-zinc-300 text-zinc-700 hover:bg-stone-100 disabled:opacity-40 cursor-pointer text-[11px] font-bold"
                            title="ზემოთ აწევა"
                          >↑ ზემოთ</button>
                          <button
                            type="button"
                            data-cp-move-down="${prod.id}"
                            ${idx === productsList.length - 1 ? 'disabled' : ''}
                            class="px-2 py-0.5 rounded bg-white border border-zinc-300 text-zinc-700 hover:bg-stone-100 disabled:opacity-40 cursor-pointer text-[11px] font-bold"
                            title="ქვემოთ ჩამოწევა"
                          >↓ ქვემოთ</button>
                        </div>
                      </div>

                      <!-- Inline Editable Name & Short Description -->
                      <div class="grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <div class="sm:col-span-5">
                          <label class="block text-[10px] font-semibold text-zinc-500 mb-0.5">დასახელება (ხელით შეცვლა):</label>
                          <input
                            type="text"
                            data-inline-name="${prod.id}"
                            value="${escapeHtmlSafe(prod.name || '')}"
                            class="w-full min-h-[34px] px-2.5 py-1 rounded-lg border border-zinc-300 bg-white text-xs font-bold text-zinc-950 focus:outline-none focus:border-zinc-900"
                          />
                        </div>
                        <div class="sm:col-span-4">
                          <label class="block text-[10px] font-semibold text-zinc-500 mb-0.5">მოკლე აღწერა / სიმძლავრე:</label>
                          <input
                            type="text"
                            data-inline-meta="${prod.id}"
                            value="${escapeHtmlSafe(prod.shortMeta || '')}"
                            class="w-full min-h-[34px] px-2.5 py-1 rounded-lg border border-zinc-300 bg-white text-xs text-zinc-800 focus:outline-none focus:border-zinc-900"
                          />
                        </div>
                        <div class="sm:col-span-3 flex items-end gap-1.5">
                          <div class="flex-1">
                            <label class="block text-[10px] font-semibold text-zinc-500 mb-0.5">ბეიჯი:</label>
                            <input
                              type="text"
                              data-inline-badge="${prod.id}"
                              value="${escapeHtmlSafe(prod.badgeText || '')}"
                              class="w-full min-h-[34px] px-2 py-1 rounded-lg border border-zinc-300 bg-white text-xs font-semibold text-zinc-800 focus:outline-none focus:border-zinc-900"
                            />
                          </div>
                          <div class="w-20">
                            <label class="block text-[10px] font-semibold text-zinc-500 mb-0.5">კოდი:</label>
                            <input
                              type="text"
                              data-inline-sku="${prod.id}"
                              value="${escapeHtmlSafe(prod.sku || '')}"
                              class="w-full min-h-[34px] px-2 py-1 rounded-lg border border-zinc-300 bg-white text-xs font-mono-num text-zinc-700 focus:outline-none focus:border-zinc-900"
                            />
                          </div>
                        </div>
                      </div>

                      <div class="flex items-center gap-1.5 pt-0.5">${miniThumbs}</div>
                    </div>

                    <!-- Right: Direct Inline Price Inputs & 5-Photo Edit Button -->
                    <div class="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                      <div class="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-zinc-200">
                        <label class="text-[11px] text-zinc-500 whitespace-nowrap">ძველი ₾:</label>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          data-inline-old-price="${prod.id}"
                          value="${prod.oldPrice}"
                          class="w-20 min-h-[32px] px-2 py-0.5 rounded-lg border border-zinc-300 text-xs font-mono-num text-zinc-600 focus:outline-none focus:border-zinc-900"
                        />
                      </div>

                      <div class="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border theme-border">
                        <label class="text-[11px] font-semibold text-zinc-800 whitespace-nowrap">აქციის ₾:</label>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          data-inline-new-price="${prod.id}"
                          value="${prod.newPrice}"
                          class="w-20 min-h-[32px] px-2 py-0.5 rounded-lg border border-zinc-300 text-xs font-mono-num font-bold theme-text focus:outline-none focus:border-zinc-900"
                        />
                      </div>

                      <label
                        class="theme-bg min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shadow-sm flex items-center gap-1.5 cursor-pointer active:scale-95 fast-transition relative"
                        title="ერთი გახსნით მონიშნეთ 5 ფოტო და ატვირთეთ ერთდროულად"
                      >
                        <svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        <span>5 ფოტო</span>
                        <input type="file" accept="image/*" multiple data-cp-list-upload="${prod.id}" class="sr-only" />
                      </label>

                      <button
                        type="button"
                        data-cp-edit="${prod.id}"
                        class="min-h-[38px] px-3 py-1.5 rounded-xl bg-white hover:bg-stone-100 text-zinc-800 border border-zinc-300 text-xs font-semibold whitespace-nowrap cursor-pointer"
                      >
                        სრული ჩასწორება
                      </button>
                      <button
                        type="button"
                        data-cp-delete="${prod.id}"
                        class="min-h-[38px] px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold whitespace-nowrap cursor-pointer"
                      >
                        წაშლა
                      </button>
                    </div>
                  </div>

                  <!-- Product Analytics Strip (Views: Day, Month, Year & Sales: Card, Installment) -->
                  <div class="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-white border border-zinc-200/90 text-[11px] shadow-2xs">
                    <span class="font-black text-zinc-900 flex items-center gap-1">📊 სტატისტიკა:</span>
                    <span class="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-bold" title="დღის განმავლობაში ნანახი">📅 დღეს: <b>${pStats.today}</b></span>
                    <span class="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-bold" title="მიმდინარე თვეში ნანახი">🗓️ თვეში: <b>${pStats.month}</b></span>
                    <span class="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 font-bold" title="წლის განმავლობაში ნანახი">📆 წელს: <b>${pStats.year}</b></span>
                    <span class="px-2 py-0.5 rounded-md bg-stone-100 text-zinc-600 font-bold" title="ჯამური ნახვები">👁️ სულ: <b>${pStats.total}</b></span>
                    <span class="text-zinc-300">|</span>
                    <span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-bold" title="ბარათით გადახდით გაყიდული">💳 ბარათით: <b>${pStats.cardSales}</b> ცალი</span>
                    <span class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 font-bold" title="განვადებით გაყიდული (საქართველოს ბანკი / კრედო)">🏦 განვადებით: <b>${pStats.installmentSales}</b> ცალი</span>
                    <span class="px-2 py-0.5 rounded-md bg-zinc-900 text-white font-black" title="ჯამში გაყიდული ცალები">📦 სულ გაყიდული: <b>${pStats.totalSales}</b> ცალი</span>
                  </div>
                </div>
              `;
          })
          .join('');
      }

      // Direct 1-Click 5-Photo Upload & Inline Category/Visibility Switch from Control Panel Tab 1 List
      document.getElementById('cp-products-table-list').addEventListener('change', async (e) => {
        const visChk = e.target.closest('[data-inline-visible]');
        if (visChk) {
          const prodId = visChk.getAttribute('data-inline-visible');
          const prod = productsList.find((p) => p.id === prodId);
          if (prod) {
            prod.hidden = !visChk.checked;
            renderProducts();
            renderCpProductsList();
            await saveStateEverywhere({ immediate: true });
            showCpToast(prod.hidden ? '👁️‍🗨️ ნივთი დაიმალა (ჩანს მხოლოდ თქვენთან)!' : '✅ ნივთი გამოჩნდა საიტზე ყველასთვის!');
          }
          return;
        }

        const catSelect = e.target.closest('[data-inline-category]');
        if (catSelect) {
          const prodId = catSelect.getAttribute('data-inline-category');
          const prod = productsList.find((p) => p.id === prodId);
          if (prod) {
            prod.category = catSelect.value;
            prod.categoryLabel = getCategoryLabelById(catSelect.value);
            updateCategoryTabCounts();
            updateSingleProductCardInPlace(prod);
            await saveStateEverywhere({ immediate: true });
            showCpToast(`პროდუქტი გადატანილია გრაფაში: „${prod.categoryLabel}“!`);
          }
          return;
        }

        const uploadInput = e.target.closest('[data-cp-list-upload]');
        if (!uploadInput) return;
        const prodId = uploadInput.getAttribute('data-cp-list-upload');
        const prod = productsList.find((p) => p.id === prodId);
        if (!prod) return;

        ensureFiveImagesArray(prod);
        const count = await processAndInsertMultipleFiles(prod.images, uploadInput.files, 0, prod.id);
        uploadInput.value = '';
        if (count > 0) {
          updateSingleProductCardInPlace(prod);
          await saveStateEverywhere({ immediate: true });
          renderCpProductsList();
          showCpToast(`${count} ფოტო წარმატებით აიტვირთა სერვერზე და გამოჩნდება ტელეფონზეც!`);
        }
      });

      // Handle Inline Manual Edits (Name, Meta, Badge, SKU, Old Price, New Price) inside Tab 1 List
      document.getElementById('cp-products-table-list').addEventListener('input', (e) => {
        const nameInput = e.target.closest('[data-inline-name]');
        if (nameInput) {
          const prodId = nameInput.getAttribute('data-inline-name');
          const prod = productsList.find((p) => p.id === prodId);
          if (prod) {
            prod.name = nameInput.value;
            updateSingleProductCardInPlace(prod);
            saveStateEverywhere();
          }
          return;
        }

        const metaInput = e.target.closest('[data-inline-meta]');
        if (metaInput) {
          const prodId = metaInput.getAttribute('data-inline-meta');
          const prod = productsList.find((p) => p.id === prodId);
          if (prod) {
            prod.shortMeta = metaInput.value;
            updateSingleProductCardInPlace(prod);
            saveStateEverywhere();
          }
          return;
        }

        const badgeInput = e.target.closest('[data-inline-badge]');
        if (badgeInput) {
          const prodId = badgeInput.getAttribute('data-inline-badge');
          const prod = productsList.find((p) => p.id === prodId);
          if (prod) {
            prod.badgeText = badgeInput.value;
            updateSingleProductCardInPlace(prod);
            saveStateEverywhere();
          }
          return;
        }

        const skuInput = e.target.closest('[data-inline-sku]');
        if (skuInput) {
          const prodId = skuInput.getAttribute('data-inline-sku');
          const prod = productsList.find((p) => p.id === prodId);
          if (prod) {
            prod.sku = skuInput.value;
            updateSingleProductCardInPlace(prod);
            saveStateEverywhere();
          }
          return;
        }

        const oldInput = e.target.closest('[data-inline-old-price]');
        if (oldInput) {
          const prodId = oldInput.getAttribute('data-inline-old-price');
          const prod = productsList.find((p) => p.id === prodId);
          if (prod) {
            prod.oldPrice = Number(oldInput.value) || 0;
            updateSingleProductCardInPlace(prod);
            saveStateEverywhere();
            showCpToast(`განახლდა ძველი ფასი: ${prod.oldPrice} ₾`);
          }
          return;
        }

        const newInput = e.target.closest('[data-inline-new-price]');
        if (newInput) {
          const prodId = newInput.getAttribute('data-inline-new-price');
          const prod = productsList.find((p) => p.id === prodId);
          if (prod) {
            prod.newPrice = Number(newInput.value) || 0;
            updateSingleProductCardInPlace(prod);
            saveStateEverywhere();
            showCpToast(`განახლდა აქციის ფასი: ${prod.newPrice} ₾`);
          }
        }
      });

      document.getElementById('cp-products-table-list').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          showCpToast('ცვლილება შენახულია!');
        }
      });

      document.getElementById('cp-products-table-list').addEventListener('click', (e) => {
        const moveUpBtn = e.target.closest('[data-cp-move-up]');
        if (moveUpBtn) {
          const id = moveUpBtn.getAttribute('data-cp-move-up');
          const idx = productsList.findIndex((p) => p.id === id);
          if (idx > 0) {
            const temp = productsList[idx - 1];
            productsList[idx - 1] = productsList[idx];
            productsList[idx] = temp;
            saveStateEverywhere();
            preserveScroll(() => renderProducts());
            renderCpProductsList();
            showCpToast('პროდუქტი აიწია სიაში ზემოთ!');
          }
          return;
        }

        const moveDownBtn = e.target.closest('[data-cp-move-down]');
        if (moveDownBtn) {
          const id = moveDownBtn.getAttribute('data-cp-move-down');
          const idx = productsList.findIndex((p) => p.id === id);
          if (idx !== -1 && idx < productsList.length - 1) {
            const temp = productsList[idx + 1];
            productsList[idx + 1] = productsList[idx];
            productsList[idx] = temp;
            saveStateEverywhere();
            preserveScroll(() => renderProducts());
            renderCpProductsList();
            showCpToast('პროდუქტი ჩამოიწია სიაში ქვემოთ!');
          }
          return;
        }

        const editBtn = e.target.closest('[data-cp-edit]');
        if (editBtn) {
          loadProductIntoForm(editBtn.getAttribute('data-cp-edit'));
          return;
        }
        const delBtn = e.target.closest('[data-cp-delete]');
        if (delBtn) {
          const idToDel = delBtn.getAttribute('data-cp-delete');
          productsList = productsList.filter((p) => p.id !== idToDel);
          saveStateEverywhere();
          preserveScroll(() => renderProducts());
          renderCpProductsList();
          showCpToast('პროდუქტი წაიშალა სიიდან.');
        }
      });

      document.getElementById('cp-add-new-from-list-btn').addEventListener('click', () => {
        resetProductForm();
        switchCpTab('form');
      });

      document.getElementById('cp-reset-defaults-btn').addEventListener('click', () => {
        productsList = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
        storeSettings = Object.assign({}, DEFAULT_SETTINGS);
        saveStateEverywhere();
        applyStoreSettingsToDOM();
        preserveScroll(() => renderProducts());
        renderCpProductsList();
        showCpToast('საწყისი მონაცემები სრულად აღდგა!');
      });

      const forceSyncBtn = document.getElementById('cp-force-sync-btn');
      if (forceSyncBtn) {
        forceSyncBtn.addEventListener('click', async () => {
          forceSyncBtn.disabled = true;
          forceSyncBtn.classList.add('opacity-75');
          showCpToast('მიმდინარეობს სინქრონიზაცია სერვერთან...');
          await saveStateEverywhere({ immediate: true });
          if (typeof syncInitialStateFromServer === 'function') {
            await syncInitialStateFromServer();
          }
          forceSyncBtn.disabled = false;
          forceSyncBtn.classList.remove('opacity-75');
          showCpToast('ყველა ფოტო და პროდუქტი სინქრონიზებულია! გამოჩნდება მეორე კომპიუტერზე და ტელეფონზეც.');
        });
      }

      // Store Settings Tab 3 (Full Manual Control of Everything)
      function populateSettingsForm() {
        const setVal = (id, val) => {
          const el = document.getElementById(id);
          if (el) el.value = val !== undefined && val !== null ? val : '';
        };

        setVal('cp-set-brand', storeSettings.brandName || DEFAULT_SETTINGS.brandName);
        setVal('cp-set-contact-name', storeSettings.contactName || DEFAULT_SETTINGS.contactName);
        setVal('cp-set-phone', storeSettings.phoneDigits || DEFAULT_SETTINGS.phoneDigits);
        setVal('cp-set-theme-color', activeThemeColor || '#c85a17');
        setVal('cp-set-fb-url', storeSettings.fbUrl || DEFAULT_SETTINGS.fbUrl);
        setVal('cp-set-wa-text', storeSettings.waDefaultText || DEFAULT_SETTINGS.waDefaultText);
        setVal('cp-set-tiktok-handle', storeSettings.tiktokHandle || DEFAULT_SETTINGS.tiktokHandle);
        setVal('cp-set-youtube-url', storeSettings.youtubeUrl || DEFAULT_SETTINGS.youtubeUrl);
        setVal('cp-set-ig-handle', storeSettings.igHandle || DEFAULT_SETTINGS.igHandle);
        if (typeof renderCpHomeBlocksOrderList === 'function') {
          renderCpHomeBlocksOrderList();
        }

        setVal('cp-set-nav-catalog', storeSettings.navCatalog || DEFAULT_SETTINGS.navCatalog);
        setVal('cp-set-nav-karaoke', storeSettings.navKaraoke || DEFAULT_SETTINGS.navKaraoke);
        setVal('cp-set-nav-solar', storeSettings.navSolar || DEFAULT_SETTINGS.navSolar);
        setVal('cp-set-nav-service', storeSettings.navService || DEFAULT_SETTINGS.navService);

        setVal('cp-set-cat-all', storeSettings.catAll || DEFAULT_SETTINGS.catAll);
        setVal('cp-set-cat-karaoke', storeSettings.catKaraoke || DEFAULT_SETTINGS.catKaraoke);
        setVal('cp-set-cat-solar', storeSettings.catSolar || DEFAULT_SETTINGS.catSolar);
        setVal('cp-set-cat-bundle', storeSettings.catBundle || DEFAULT_SETTINGS.catBundle);

        setVal('cp-set-catalog-title', storeSettings.catalogTitle || DEFAULT_SETTINGS.catalogTitle);
        setVal('cp-set-search-placeholder', storeSettings.searchPlaceholder || DEFAULT_SETTINGS.searchPlaceholder);

        setVal('cp-set-chat-title', storeSettings.chatTitle || DEFAULT_SETTINGS.chatTitle);
        setVal('cp-set-chat-subtitle', storeSettings.chatSubtitle || DEFAULT_SETTINGS.chatSubtitle);
        setVal('cp-set-chat-empty', storeSettings.chatEmptyCustomer || DEFAULT_SETTINGS.chatEmptyCustomer);

        setVal('cp-set-serv1-tag', storeSettings.serv1Tag || DEFAULT_SETTINGS.serv1Tag);
        setVal('cp-set-serv1-title', storeSettings.serv1Title || DEFAULT_SETTINGS.serv1Title);
        setVal('cp-set-serv1-desc', storeSettings.serv1Desc || DEFAULT_SETTINGS.serv1Desc);

        setVal('cp-set-serv2-tag', storeSettings.serv2Tag || DEFAULT_SETTINGS.serv2Tag);
        setVal('cp-set-serv2-title', storeSettings.serv2Title || DEFAULT_SETTINGS.serv2Title);
        setVal('cp-set-serv2-desc', storeSettings.serv2Desc || DEFAULT_SETTINGS.serv2Desc);

        setVal('cp-set-serv3-tag', storeSettings.serv3Tag || DEFAULT_SETTINGS.serv3Tag);
        setVal('cp-set-serv3-title', storeSettings.serv3Title || DEFAULT_SETTINGS.serv3Title);
        setVal('cp-set-serv3-desc', storeSettings.serv3Desc || DEFAULT_SETTINGS.serv3Desc);

        setVal('cp-set-footer-tagline', storeSettings.footerTagline || DEFAULT_SETTINGS.footerTagline);
        setVal('cp-set-hero-discount', storeSettings.heroDiscount || DEFAULT_SETTINGS.heroDiscount);
        setVal('cp-set-hero-warranty', storeSettings.heroWarranty || DEFAULT_SETTINGS.heroWarranty);
        setVal('cp-set-hero-title', storeSettings.heroTitle || DEFAULT_SETTINGS.heroTitle);
        setVal('cp-set-hero-sub', storeSettings.heroSubtitle || DEFAULT_SETTINGS.heroSubtitle);
      }

      function saveStoreSettings() {
        const getVal = (id, fallback) => {
          const el = document.getElementById(id);
          return el && el.value.trim() ? el.value.trim() : fallback;
        };

        storeSettings.brandName = getVal('cp-set-brand', DEFAULT_SETTINGS.brandName);
        storeSettings.contactName = getVal('cp-set-contact-name', DEFAULT_SETTINGS.contactName);
        storeSettings.phoneDigits =
          getVal('cp-set-phone', DEFAULT_SETTINGS.phoneDigits).replace(/\D/g, '') || '995551588579';
        storeSettings.fbUrl = getVal('cp-set-fb-url', DEFAULT_SETTINGS.fbUrl);
        storeSettings.waDefaultText = getVal('cp-set-wa-text', DEFAULT_SETTINGS.waDefaultText);
        storeSettings.tiktokHandle = getVal('cp-set-tiktok-handle', DEFAULT_SETTINGS.tiktokHandle);
        storeSettings.youtubeUrl = getVal('cp-set-youtube-url', DEFAULT_SETTINGS.youtubeUrl);
        storeSettings.igHandle = getVal('cp-set-ig-handle', DEFAULT_SETTINGS.igHandle);

        storeSettings.navCatalog = getVal('cp-set-nav-catalog', DEFAULT_SETTINGS.navCatalog);
        storeSettings.navKaraoke = getVal('cp-set-nav-karaoke', DEFAULT_SETTINGS.navKaraoke);
        storeSettings.navSolar = getVal('cp-set-nav-solar', DEFAULT_SETTINGS.navSolar);
        storeSettings.navService = getVal('cp-set-nav-service', DEFAULT_SETTINGS.navService);

        storeSettings.catAll = getVal('cp-set-cat-all', DEFAULT_SETTINGS.catAll);
        storeSettings.catKaraoke = getVal('cp-set-cat-karaoke', DEFAULT_SETTINGS.catKaraoke);
        storeSettings.catSolar = getVal('cp-set-cat-solar', DEFAULT_SETTINGS.catSolar);
        storeSettings.catBundle = getVal('cp-set-cat-bundle', DEFAULT_SETTINGS.catBundle);

        storeSettings.catalogTitle = getVal('cp-set-catalog-title', DEFAULT_SETTINGS.catalogTitle);
        storeSettings.searchPlaceholder = getVal('cp-set-search-placeholder', DEFAULT_SETTINGS.searchPlaceholder);

        storeSettings.chatTitle = getVal('cp-set-chat-title', DEFAULT_SETTINGS.chatTitle);
        storeSettings.chatSubtitle = getVal('cp-set-chat-subtitle', DEFAULT_SETTINGS.chatSubtitle);
        storeSettings.chatEmptyCustomer = getVal('cp-set-chat-empty', DEFAULT_SETTINGS.chatEmptyCustomer);

        storeSettings.serv1Tag = getVal('cp-set-serv1-tag', DEFAULT_SETTINGS.serv1Tag);
        storeSettings.serv1Title = getVal('cp-set-serv1-title', DEFAULT_SETTINGS.serv1Title);
        storeSettings.serv1Desc = getVal('cp-set-serv1-desc', DEFAULT_SETTINGS.serv1Desc);

        storeSettings.serv2Tag = getVal('cp-set-serv2-tag', DEFAULT_SETTINGS.serv2Tag);
        storeSettings.serv2Title = getVal('cp-set-serv2-title', DEFAULT_SETTINGS.serv2Title);
        storeSettings.serv2Desc = getVal('cp-set-serv2-desc', DEFAULT_SETTINGS.serv2Desc);

        storeSettings.serv3Tag = getVal('cp-set-serv3-tag', DEFAULT_SETTINGS.serv3Tag);
        storeSettings.serv3Title = getVal('cp-set-serv3-title', DEFAULT_SETTINGS.serv3Title);
        storeSettings.serv3Desc = getVal('cp-set-serv3-desc', DEFAULT_SETTINGS.serv3Desc);

        storeSettings.footerTagline = getVal('cp-set-footer-tagline', DEFAULT_SETTINGS.footerTagline);
        storeSettings.heroDiscount = getVal('cp-set-hero-discount', DEFAULT_SETTINGS.heroDiscount);
        storeSettings.heroWarranty = getVal('cp-set-hero-warranty', DEFAULT_SETTINGS.heroWarranty);
        storeSettings.heroTitle = getVal('cp-set-hero-title', DEFAULT_SETTINGS.heroTitle);
        storeSettings.heroSubtitle = getVal('cp-set-hero-sub', DEFAULT_SETTINGS.heroSubtitle);

        const cpThemeColorEl = document.getElementById('cp-set-theme-color');
        if (cpThemeColorEl && cpThemeColorEl.value) {
          applyThemeColor(cpThemeColorEl.value, null, false);
        }

        saveStateEverywhere();
        applyStoreSettingsToDOM();
        if (typeof renderAllChatWidgets === 'function') {
          renderAllChatWidgets();
        }
      }

      const cpSetThemeColorInp = document.getElementById('cp-set-theme-color');
      if (cpSetThemeColorInp) {
        cpSetThemeColorInp.addEventListener('input', (e) => {
          applyThemeColor(e.target.value, null, true);
        });
      }

      // Auto-save Store Settings in real time on every input/change (no Submit button click required!)
      cpSettingsForm.addEventListener('input', () => {
        saveStoreSettings();
      });
      cpSettingsForm.addEventListener('change', () => {
        saveStoreSettings();
      });

      document.getElementById('cp-save-settings-btn').addEventListener('click', () => {
        saveStoreSettings();
        showCpToast('ყველა პარამეტრი, ტექსტი და ამინდის რეჟიმი წარმატებით შეინახა!');
      });
      cpSettingsForm.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
          e.preventDefault();
          saveStoreSettings();
          showCpToast('ყველა პარამეტრი ავტომატურად შენახულია!');
        }
      });

      // =========================================================================
      // TAB 4: GEORGIAN BANKS, INSTALLMENT CODES & PAYMENT CREDENTIALS LOGIC
      // =========================================================================
      function getBankConfig() {
        const raw = (storeSettings && storeSettings.bankConfig && typeof storeSettings.bankConfig === 'object')
          ? storeSettings.bankConfig
          : {};
        return {
          bogEnabled: raw.bogEnabled !== false,
          bogClientId: raw.bogClientId || '10000576',
          bogSecret: raw.bogSecret || '',
          bogIban: raw.bogIban || 'GE84BG0000000345895672GEL',
          bogUrl: raw.bogUrl || '',
          bogScript: raw.bogScript || '',

          tbcEnabled: raw.tbcEnabled !== false,
          tbcClientId: raw.tbcClientId || '',
          tbcSecret: raw.tbcSecret || '',
          tbcIban: raw.tbcIban || '',
          tbcUrl: raw.tbcUrl || '',
          tbcScript: raw.tbcScript || '',

          credoEnabled: raw.credoEnabled !== false,
          credoClientId: raw.credoClientId || '',
          credoSecret: raw.credoSecret || '',
          credoUrl: raw.credoUrl || '',
          credoScript: raw.credoScript || '',

          receiverName: raw.receiverName || 'გოჩა იასეშვილი',
          cardUrl: raw.cardUrl || '',
          autoRedirect: raw.autoRedirect !== false,
        };
      }

      function populateBanksForm() {
        const cfg = getBankConfig();
        const setVal = (id, v) => {
          const el = document.getElementById(id);
          if (el) el.value = v || '';
        };
        const setChk = (id, v) => {
          const el = document.getElementById(id);
          if (el) el.checked = Boolean(v);
        };

        setChk('cp-bank-bog-enabled', cfg.bogEnabled);
        setVal('cp-bank-bog-client-id', cfg.bogClientId);
        setVal('cp-bank-bog-secret', cfg.bogSecret);
        setVal('cp-bank-bog-iban', cfg.bogIban);
        setVal('cp-bank-bog-url', cfg.bogUrl);
        setVal('cp-bank-bog-script', cfg.bogScript);

        setChk('cp-bank-tbc-enabled', cfg.tbcEnabled);
        setVal('cp-bank-tbc-client-id', cfg.tbcClientId);
        setVal('cp-bank-tbc-secret', cfg.tbcSecret);
        setVal('cp-bank-tbc-iban', cfg.tbcIban);
        setVal('cp-bank-tbc-url', cfg.tbcUrl);
        setVal('cp-bank-tbc-script', cfg.tbcScript);

        setChk('cp-bank-credo-enabled', cfg.credoEnabled);
        setVal('cp-bank-credo-client-id', cfg.credoClientId);
        setVal('cp-bank-credo-secret', cfg.credoSecret);
        setVal('cp-bank-credo-url', cfg.credoUrl);
        setVal('cp-bank-credo-script', cfg.credoScript);

        setVal('cp-bank-receiver-name', cfg.receiverName);
        setVal('cp-bank-card-url', cfg.cardUrl);
        setChk('cp-bank-auto-redirect', cfg.autoRedirect);
      }

      function saveBanksConfig() {
        const getVal = (id) => {
          const el = document.getElementById(id);
          return el ? el.value.trim() : '';
        };
        const getChk = (id, def = true) => {
          const el = document.getElementById(id);
          return el ? Boolean(el.checked) : def;
        };

        storeSettings.bankConfig = {
          bogEnabled: getChk('cp-bank-bog-enabled', true),
          bogClientId: getVal('cp-bank-bog-client-id'),
          bogSecret: getVal('cp-bank-bog-secret'),
          bogIban: getVal('cp-bank-bog-iban').toUpperCase(),
          bogUrl: getVal('cp-bank-bog-url'),
          bogScript: getVal('cp-bank-bog-script'),

          tbcEnabled: getChk('cp-bank-tbc-enabled', true),
          tbcClientId: getVal('cp-bank-tbc-client-id'),
          tbcSecret: getVal('cp-bank-tbc-secret'),
          tbcIban: getVal('cp-bank-tbc-iban').toUpperCase(),
          tbcUrl: getVal('cp-bank-tbc-url'),
          tbcScript: getVal('cp-bank-tbc-script'),

          credoEnabled: getChk('cp-bank-credo-enabled', true),
          credoClientId: getVal('cp-bank-credo-client-id'),
          credoSecret: getVal('cp-bank-credo-secret'),
          credoUrl: getVal('cp-bank-credo-url'),
          credoScript: getVal('cp-bank-credo-script'),

          receiverName: getVal('cp-bank-receiver-name') || 'გოჩა იასეშვილი',
          cardUrl: getVal('cp-bank-card-url'),
          autoRedirect: getChk('cp-bank-auto-redirect', true),
        };

        saveStateEverywhere();
        if (typeof syncPaymentDropdownWithBankConfig === 'function') {
          syncPaymentDropdownWithBankConfig();
        }
        if (typeof updateQoInstallmentCalculator === 'function') {
          updateQoInstallmentCalculator();
        }
      }

      if (cpBanksSection) {
        cpBanksSection.addEventListener('input', () => {
          saveBanksConfig();
        });
        cpBanksSection.addEventListener('change', () => {
          saveBanksConfig();
        });
      }

      ['cp-save-banks-btn', 'cp-save-banks-top-btn'].forEach((btnId) => {
        const btnEl = document.getElementById(btnId);
        if (btnEl) {
          btnEl.addEventListener('click', () => {
            saveBanksConfig();
            showCpToast('🏦 ბანკების კოდები, IBAN ანგარიშები და განვადების პარამეტრები შეინახა და აისახა საიტზე!');
          });
        }
      });

      const showSecretsToggleBtn = document.getElementById('cp-show-secrets-toggle-btn');
      if (showSecretsToggleBtn) {
        showSecretsToggleBtn.addEventListener('click', () => {
          ['cp-bank-bog-secret', 'cp-bank-tbc-secret', 'cp-bank-credo-secret'].forEach((secId) => {
            const inp = document.getElementById(secId);
            if (inp) {
              inp.type = inp.type === 'password' ? 'text' : 'password';
            }
          });
        });
      }

      const floatingQuickContactEl = document.getElementById('floating-quick-contact');
      const floatingBackBtn = document.getElementById('floating-back-btn');
      const modalFooterAdminBtn = document.getElementById('modal-footer-admin-btn');

      // Open / Close Control Panel Modal
      function openControlPanel(initialTab = 'list') {
        const wasHidden = cpBackdrop.classList.contains('hidden');
        if (wasHidden) {
          savedWindowScrollY = window.scrollY;
        }
        cpBackdrop.classList.remove('hidden');
        if (floatingQuickContactEl) floatingQuickContactEl.classList.add('hidden');
        switchCpTab(initialTab);
        if (wasHidden && !hasPushedCpHistoryEntry) {
          try {
            window.history.pushState({ view: 'control-panel' }, '', window.location.href);
            hasPushedCpHistoryEntry = true;
          } catch (e) { }
        }
      }

      function closeControlPanel() {
        cpBackdrop.classList.add('hidden');
        if (floatingQuickContactEl) floatingQuickContactEl.classList.remove('hidden');
        hasPushedCpHistoryEntry = false;
        if (!modalBackdrop || modalBackdrop.classList.contains('hidden')) {
          window.scrollTo({ top: savedWindowScrollY, behavior: 'instant' });
        }
      }

      if (floatingBackBtn) {
        floatingBackBtn.addEventListener('click', () => {
          if (lightboxModalBackdrop && !lightboxModalBackdrop.classList.contains('hidden')) {
            closeLightbox();
            return;
          }
          if (typeof shareModalBackdrop !== 'undefined' && shareModalBackdrop && !shareModalBackdrop.classList.contains('hidden')) {
            closeShareModal();
            return;
          }
          if (typeof screenshotModalBackdrop !== 'undefined' && screenshotModalBackdrop && !screenshotModalBackdrop.classList.contains('hidden')) {
            closeScreenshotModal();
            return;
          }
          if (typeof quickOrderBackdrop !== 'undefined' && quickOrderBackdrop && !quickOrderBackdrop.classList.contains('hidden')) {
            closeQuickOrderModal();
            return;
          }
          const wlBackdrop = document.getElementById('wishlist-modal-backdrop');
          if (wlBackdrop && !wlBackdrop.classList.contains('hidden')) {
            wlBackdrop.classList.add('hidden');
            return;
          }
          if (cpBackdrop && !cpBackdrop.classList.contains('hidden')) {
            closeControlPanel();
            return;
          }
          if (modalBackdrop && !modalBackdrop.classList.contains('hidden')) {
            closeProductModal();
            return;
          }
          if (activeCategory !== 'all' || (searchQuery && searchQuery.trim().length > 0)) {
            if (searchInput) searchInput.value = '';
            searchQuery = '';
            if (clearSearchBtn) {
              clearSearchBtn.classList.add('hidden');
              clearSearchBtn.classList.remove('flex');
            }
            setCategoryFilter('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      openCpBtn.addEventListener('click', () => openControlPanel('list'));
      if (openCpBanksBtn) {
        openCpBanksBtn.addEventListener('click', () => openControlPanel('banks'));
      }
      quickAddBtn.addEventListener('click', () => {
        resetProductForm();
        openControlPanel('form');
      });
      const OWNER_PIN = '8579';
      const ownerPinModal = document.getElementById('owner-pin-modal-backdrop');
      const ownerPinForm = document.getElementById('owner-pin-form');
      const ownerPinInput = document.getElementById('owner-pin-input');
      const ownerPinError = document.getElementById('owner-pin-error');
      const ownerPinCloseBtn = document.getElementById('owner-pin-close-btn');
      let pendingPinEditProductId = null;
      let pendingPinInlineEdit = false;

      // Hidden owner login trigger: double-tap/click "© 2026" in the footer (touch-action: manipulation prevents mobile zoom)
      const footerCopyYearEl = document.getElementById('footer-copy-year');
      if (footerCopyYearEl && ownerPinModal) {
        let secretTapCount = 0;
        let secretTapTimer = null;
        footerCopyYearEl.addEventListener('click', () => {
          secretTapCount += 1;
          if (secretTapTimer) clearTimeout(secretTapTimer);
          secretTapTimer = setTimeout(() => { secretTapCount = 0; }, 1500);
          if (secretTapCount >= 2) {
            secretTapCount = 0;
            clearTimeout(secretTapTimer);
            if (ownerPinError) ownerPinError.classList.add('hidden');
            if (ownerPinInput) ownerPinInput.value = '';
            pendingPinInlineEdit = false;
            pendingPinEditProductId = null;
            ownerPinModal.classList.remove('hidden');
            setTimeout(() => { if (ownerPinInput) ownerPinInput.focus(); }, 60);
          }
        });
      }

      if (ownerPinCloseBtn && ownerPinModal) {
        ownerPinCloseBtn.addEventListener('click', () => {
          ownerPinModal.classList.add('hidden');
          pendingPinInlineEdit = false;
          if (floatingQuickContactEl) floatingQuickContactEl.classList.remove('hidden');
        });
        ownerPinModal.addEventListener('click', (e) => {
          if (e.target === ownerPinModal) {
            ownerPinModal.classList.add('hidden');
            pendingPinInlineEdit = false;
            if (floatingQuickContactEl) floatingQuickContactEl.classList.remove('hidden');
          }
        });
      }

      if (ownerPinForm) {
        ownerPinForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const entered = ownerPinInput ? ownerPinInput.value.trim() : '';
          if (entered !== OWNER_PIN) {
            if (ownerPinError) ownerPinError.classList.remove('hidden');
            return;
          }
          if (ownerPinError) ownerPinError.classList.add('hidden');
          if (ownerPinModal) ownerPinModal.classList.add('hidden');
          if (floatingQuickContactEl) floatingQuickContactEl.classList.remove('hidden');
          try {
            sessionStorage.setItem('vv_owner_unlocked', '1');
            localStorage.setItem('vv_owner_unlocked', '1');
            sessionStorage.removeItem('vv_forced_customer_preview');
          } catch (err) { }
          setCustomerViewMode(false);
          if (pendingPinInlineEdit && activeModalProduct) {
            pendingPinInlineEdit = false;
            pendingPinEditProductId = null;
            openInlineProductEditor();
            return;
          }
          if (pendingPinEditProductId) {
            const prodIdToEdit = pendingPinEditProductId;
            pendingPinEditProductId = null;
            openControlPanel('form');
            loadProductIntoForm(prodIdToEdit);
          } else {
            const targetTab = pendingPinTargetTab || 'list';
            pendingPinTargetTab = 'list';
            openControlPanel(targetTab);
          }
        });
      }

      let pendingPinTargetTab = 'list';
      window.triggerAdminAccess = triggerAdminAccess;
      function triggerAdminAccess(productIdToEdit = null, targetTab = 'list') {
        if (document.body.classList.contains('customer-view-mode')) {
          if (ownerPinModal && ownerPinInput) {
            pendingPinEditProductId = productIdToEdit || null;
            pendingPinTargetTab = targetTab || 'list';
            pendingPinInlineEdit = false;
            if (ownerPinError) ownerPinError.classList.add('hidden');
            ownerPinInput.value = '';
            ownerPinModal.classList.remove('hidden');
            if (floatingQuickContactEl) floatingQuickContactEl.classList.add('hidden');
            setTimeout(() => ownerPinInput.focus(), 50);
            return;
          }
        }
        if (productIdToEdit) {
          openControlPanel('form');
          loadProductIntoForm(productIdToEdit);
        } else {
          openControlPanel(targetTab || 'list');
        }
      }

      footerAdminBtn.addEventListener('click', () => triggerAdminAccess(null, 'list'));
      const footerBanksAdminBtn = document.getElementById('footer-banks-admin-btn');
      if (footerBanksAdminBtn) {
        footerBanksAdminBtn.addEventListener('click', () => triggerAdminAccess(null, 'banks'));
      }
      if (modalFooterAdminBtn) {
        modalFooterAdminBtn.addEventListener('click', () => {
          if (activeModalProduct) {
            triggerInlineProductEdit();
          } else {
            triggerAdminAccess(null);
          }
        });
      }

      const syncLiveIyidebaaBtn = document.getElementById('sync-live-iyidebaa-btn');
      const syncLiveIyidebaaLabel = document.getElementById('sync-live-iyidebaa-label');
      if (syncLiveIyidebaaBtn) {
        syncLiveIyidebaaBtn.addEventListener('click', async () => {
          if (syncLiveIyidebaaLabel) syncLiveIyidebaaLabel.textContent = 'მიმდინარეობს iyidebaa.ge-ზე ასახვა...';
          try {
            await saveStateEverywhere({ immediate: true });
            try {
              await fetch('/api/sync-github', { method: 'POST' });
            } catch (e) { }
            if (syncLiveIyidebaaLabel) syncLiveIyidebaaLabel.textContent = '✅ აისახა iyidebaa.ge-ზე!';
            showWishlistToast('ყველა ცვლილება წარმატებით აისახა iyidebaa.ge-ზე!');
          } catch (err) {
            if (syncLiveIyidebaaLabel) syncLiveIyidebaaLabel.textContent = 'iyidebaa.ge მიბმულია (ავტო-განახლება)';
          }
          setTimeout(() => {
            if (syncLiveIyidebaaLabel) syncLiveIyidebaaLabel.textContent = 'iyidebaa.ge მიბმულია (ავტო-განახლება)';
          }, 3000);
        });
      }
      closeCpBtn.addEventListener('click', closeControlPanel);
      cpBackdrop.addEventListener('click', (e) => {
        if (e.target === cpBackdrop) closeControlPanel();
      });

      // =========================================================================
      // IN-PAGE DIRECT PRODUCT EDITOR INSIDE PRODUCT MODAL (#modal-inline-editor-panel)
      // =========================================================================
      const modalInlineEditorPanel = document.getElementById('modal-inline-editor-panel');
      const modalInlineEditBtn = document.getElementById('modal-inline-edit-btn');
      const mieCloseBtn = document.getElementById('mie-close-btn');
      const mieMultiPhotoInput = document.getElementById('mie-multi-photo-input');
      const mieClearAllPhotosBtn = document.getElementById('mie-clear-all-photos-btn');
      const mieFiveSlotsGrid = document.getElementById('mie-five-slots-grid');
      const mieNameInput = document.getElementById('mie-name');
      const mieNewPriceInput = document.getElementById('mie-new-price');
      const mieOldPriceInput = document.getElementById('mie-old-price');
      const mieShortMetaInput = document.getElementById('mie-short-meta');
      const mieCategorySelect = document.getElementById('mie-category');
      const mieBadgeInput = document.getElementById('mie-badge');
      const mieSkuInput = document.getElementById('mie-sku');
      const mieDescInput = document.getElementById('mie-desc');
      const mieSpecsContainer = document.getElementById('mie-specs-container');
      const mieYoutubeInput = document.getElementById('mie-youtube');
      const mieTiktokInput = document.getElementById('mie-tiktok');
      const mieFacebookInput = document.getElementById('mie-facebook');
      const mieInstagramInput = document.getElementById('mie-instagram');
      const mieSaveDoneBtn = document.getElementById('mie-save-done-btn');
      const mieOpenFullCpBtn = document.getElementById('mie-open-full-cp-btn');
      const mieDeleteProdBtn = document.getElementById('mie-delete-prod-btn');

      function syncMieFieldActiveClosedUI(prod) {
        if (!modalInlineEditorPanel || !prod) return;
        ensureFiveImagesArray(prod);
        const cf = prod.closedFields || {};
        const keys = [
          'name',
          'newPrice',
          'oldPrice',
          'shortMeta',
          'category',
          'badge',
          'sku',
          'description',
          'tiktok',
          'facebook',
          'youtube',
          'instagram'
        ];
        keys.forEach((k) => {
          const activeEl = modalInlineEditorPanel.querySelector(`[data-mie-field-active="${k}"]`);
          const closedEl = modalInlineEditorPanel.querySelector(`[data-mie-field-closed="${k}"]`);
          const isClosed = Boolean(cf[k]);
          if (activeEl) activeEl.classList.toggle('hidden', isClosed);
          if (closedEl) closedEl.classList.toggle('hidden', !isClosed);
        });
      }

      function renderMieFiveSlots(prod) {
        if (!mieFiveSlotsGrid || !prod) return;
        ensureFiveImagesArray(prod);
        const cf = prod.closedFields || {};
        const cardsHtml = [];
        for (let i = 0; i < 5; i++) {
          const isSlotClosed = Boolean(cf[`photo_${i}`]);
          if (isSlotClosed) {
            cardsHtml.push(`
                <div class="p-2.5 rounded-xl bg-stone-100 border border-dashed border-zinc-300 flex flex-col items-center justify-center gap-2 min-h-[140px] text-center">
                  <span class="text-[11px] font-bold text-zinc-500">ფოტო #${i + 1} უჯრა დახურულია</span>
                  <button
                    type="button"
                    data-mie-open-field="photo_${i}"
                    class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-amber-50 text-emerald-700 border border-emerald-300 text-[11px] font-extrabold cursor-pointer shadow-2xs"
                  >+ უჯრის ჩართვა</button>
                </div>
              `);
            continue;
          }
          const rawImg = prod.images[i] || '';
          const hasCustom = Boolean(rawImg && rawImg.trim().length > 0);
          const previewSrc = getProductSlotImageSrc(prod, i, activeThemeColor);
          cardsHtml.push(`
              <div class="p-2 rounded-xl bg-white border ${i === 0 ? 'border-amber-500 ring-1 ring-amber-500/30' : 'border-zinc-200'
            } flex flex-col justify-between gap-1.5 shadow-2xs">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[11px] font-extrabold text-zinc-900">${i === 0 ? '#1 მთავარი' : `ფოტო #${i + 1}`}</span>
                  <button
                    type="button"
                    data-mie-close-field="photo_${i}"
                    title="ამ ფოტო უჯრის დახურვა / გაუქმება"
                    class="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 cursor-pointer"
                  >✕ დახურვა</button>
                </div>
                <div class="relative aspect-[4/3] w-full rounded-lg bg-stone-100 border border-zinc-200/80 flex items-center justify-center overflow-hidden p-1">
                  <img src="${previewSrc}" alt="ფოტო ${i + 1}" referrerPolicy="no-referrer" class="w-full h-full object-contain rounded" />
                </div>
                <label class="w-full min-h-[36px] px-2 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-[11px] font-extrabold flex items-center justify-center gap-1 cursor-pointer active:scale-[0.98] fast-transition relative">
                  <span>📷 შეცვლა #${i + 1}</span>
                  <input type="file" accept="image/*" multiple data-mie-slot-file="${i}" class="sr-only" />
                </label>
                <div class="flex items-center justify-between gap-1">
                  ${i > 0 && hasCustom
              ? `<button type="button" data-mie-slot-main="${i}" class="text-[10px] font-bold text-amber-700 hover:underline cursor-pointer">მთავარად</button>`
              : `<span class="text-[9px] font-bold ${hasCustom ? 'text-emerald-700' : 'text-zinc-400'}">${hasCustom ? 'ატვირთულია' : 'ცარიელი'}</span>`
            }
                  ${hasCustom
              ? `<button type="button" data-mie-slot-clear="${i}" class="text-[10px] font-bold text-rose-600 hover:underline cursor-pointer">წაშლა</button>`
              : `<button type="button" data-mie-close-field="photo_${i}" class="text-[10px] font-bold text-rose-600 hover:underline cursor-pointer">გაუქმება</button>`
            }
                </div>
              </div>
            `);
        }
        mieFiveSlotsGrid.innerHTML = cardsHtml.join('');
      }

      function updateModalAllFourVideos(prod, localizedProd) {
        if (!prod) return;
        ensureFiveImagesArray(prod);
        const cf = prod.closedFields || {};
        const product = localizedProd || getLocalizedProduct(prod, currentLang);
        const previewImgSrc = getProductImageSrc(prod, activeThemeColor);

        // 1. TikTok Card Setup
        const rawTtSetting = String(
          storeSettings.tiktokHandle || 'https://www.tiktok.com/@iyidebaiyide?is_from_webapp=1&sender_device=pc'
        ).trim();
        const defaultTtHref = rawTtSetting.startsWith('http')
          ? rawTtSetting
          : `https://www.tiktok.com/${rawTtSetting.startsWith('@') ? rawTtSetting : '@' + rawTtSetting}`;
        const cleanTtUrl = extractCleanTiktokUrl(prod.tiktokUrl);
        const hasCustomTt = Boolean(cleanTtUrl && cleanTtUrl.startsWith('http'));
        const targetTtHref = hasCustomTt ? cleanTtUrl : defaultTtHref;

        if (modalTiktokIframe) {
          modalTiktokIframe.classList.add('hidden');
        }
        if (modalTiktokFallback) {
          modalTiktokFallback.classList.remove('hidden');
          modalTiktokFallback.href = targetTtHref;
        }
        if (modalTtFallbackImg) {
          modalTtFallbackImg.src = previewImgSrc;
        }
        if (modalTtFallbackBadge) {
          modalTtFallbackBadge.textContent = hasCustomTt ? '▶ ვიდეოს ჩართვა TikTok-ზე ↗' : '▶ TikTok გვერდზე ნახვა ↗';
        }
        if (modalTtHeaderLink) modalTtHeaderLink.href = targetTtHref;
        if (modalTtExternal) modalTtExternal.href = targetTtHref;
        if (modalTtCaption) modalTtCaption.textContent = product.tiktokCaption || product.name;
        if (modalDirectTtInput && document.activeElement !== modalDirectTtInput) {
          modalDirectTtInput.value = cleanTtUrl || '';
        }

        // 2. Facebook Card Setup
        const defaultFbHref = String(
          storeSettings.fbUrl || 'https://www.facebook.com/profile.php?id=100063598716104&sk=photos_albums'
        ).trim() || 'https://www.facebook.com/profile.php?id=100063598716104&sk=photos_albums';
        const cleanFbUrl = extractCleanFacebookUrl(prod.facebookUrl);
        const hasCustomFb = Boolean(cleanFbUrl && cleanFbUrl.startsWith('http'));
        const targetFbHref = hasCustomFb ? cleanFbUrl : defaultFbHref;

        if (modalFacebookIframe) {
          modalFacebookIframe.classList.add('hidden');
        }
        if (modalFacebookFallback) {
          modalFacebookFallback.classList.remove('hidden');
          modalFacebookFallback.href = targetFbHref;
        }
        if (modalFbFallbackImg) {
          modalFbFallbackImg.src = previewImgSrc;
        }
        if (modalFbFallbackBadge) {
          modalFbFallbackBadge.textContent = hasCustomFb ? '▶ ვიდეოს ჩართვა Facebook-ზე ↗' : '▶ Facebook გვერდზე ნახვა ↗';
        }
        if (modalFbHeaderLink) modalFbHeaderLink.href = targetFbHref;
        if (modalFbExternal) modalFbExternal.href = targetFbHref;
        if (modalFbCaption) modalFbCaption.textContent = product.facebookCaption || product.name;
        if (modalDirectFbInput && document.activeElement !== modalDirectFbInput) {
          modalDirectFbInput.value = cleanFbUrl || '';
        }

        // 3. YouTube Card Setup (Redirects to Gocha's main YouTube channel when no product video link is pasted, just like TikTok, Facebook & Instagram!)
        if (
          !storeSettings.youtubeUrl ||
          storeSettings.youtubeUrl === '@voltandvox' ||
          storeSettings.youtubeUrl === '@voltandvox.ge' ||
          storeSettings.youtubeUrl === 'https://www.youtube.com/@voltandvox' ||
          storeSettings.youtubeUrl === 'https://www.youtube.com'
        ) {
          storeSettings.youtubeUrl = 'https://www.youtube.com/@iyidebasainteresonivtebi';
        }
        const rawYtSetting = String(
          storeSettings.youtubeUrl || 'https://www.youtube.com/@iyidebasainteresonivtebi'
        ).trim();
        const defaultYtHref = rawYtSetting.startsWith('http')
          ? rawYtSetting
          : `https://www.youtube.com/${rawYtSetting.startsWith('@') ? rawYtSetting : '@' + rawYtSetting}`;
        const cleanYtUrl = extractCleanYoutubeUrl(prod.youtubeUrl || prod.youtubeId);
        const hasCustomYt = Boolean(cleanYtUrl && cleanYtUrl.startsWith('http'));
        const targetYtHref = hasCustomYt ? cleanYtUrl : defaultYtHref;

        if (modalYoutubeIframe) {
          modalYoutubeIframe.classList.add('hidden');
        }
        if (modalYoutubeFallback) {
          modalYoutubeFallback.classList.remove('hidden');
          modalYoutubeFallback.href = targetYtHref;
        }
        if (modalYtFallbackImg) {
          modalYtFallbackImg.src = previewImgSrc;
        }
        if (modalYtFallbackBadge) {
          modalYtFallbackBadge.textContent = hasCustomYt
            ? '▶ ვიდეოს ჩართვა YouTube-ზე ↗'
            : '▶ YouTube გვერდზე ნახვა ↗';
        }
        if (modalYtDuration) modalYtDuration.textContent = 'გახსნა ↗';
        if (modalYtCaption) modalYtCaption.textContent = product.youtubeCaption || product.name;
        if (modalYtHeaderLink) modalYtHeaderLink.href = targetYtHref;
        if (modalYtExternal) modalYtExternal.href = targetYtHref;
        if (modalDirectYtInput && document.activeElement !== modalDirectYtInput) {
          modalDirectYtInput.value = cleanYtUrl || '';
        }

        // 4. Instagram Card Setup
        const rawIgSetting = String(
          storeSettings.igHandle || 'https://www.instagram.com/iyideba_saintereso_nivtebi/'
        ).trim();
        const defaultIgHref = rawIgSetting.startsWith('http')
          ? rawIgSetting
          : `https://www.instagram.com/${rawIgSetting.replace(/^@/, '')}`;
        const cleanIgUrl = extractCleanInstagramUrl(prod.instagramUrl);
        const hasCustomIg = Boolean(cleanIgUrl && cleanIgUrl.startsWith('http'));
        const targetIgHref = hasCustomIg ? cleanIgUrl : defaultIgHref;

        if (modalInstagramIframe) {
          modalInstagramIframe.classList.add('hidden');
        }
        if (modalInstagramFallback) {
          modalInstagramFallback.classList.remove('hidden');
          modalInstagramFallback.href = targetIgHref;
        }
        if (modalIgFallbackImg) {
          modalIgFallbackImg.src = previewImgSrc;
        }
        if (modalIgFallbackBadge) {
          modalIgFallbackBadge.textContent = hasCustomIg ? '▶ ვიდეოს ჩართვა Instagram-ზე ↗' : '▶ Instagram გვერდზე ნახვა ↗';
        }
        if (modalIgHeaderLink) modalIgHeaderLink.href = targetIgHref;
        if (modalIgExternal) modalIgExternal.href = targetIgHref;
        if (modalIgCaption) modalIgCaption.textContent = product.instagramCaption || product.name;
        if (modalDirectIgInput && document.activeElement !== modalDirectIgInput) {
          modalDirectIgInput.value = cleanIgUrl || '';
        }

        if (typeof setVideoTab === 'function') {
          setVideoTab('both');
        }
      }

      function renderMieSpecsRows(prod) {
        if (!mieSpecsContainer || !prod) return;
        ensureFiveImagesArray(prod);
        const cf = prod.closedFields || {};
        const specsArray = Array.isArray(prod.specs) ? prod.specs : [];
        const rows = [];
        for (let i = 0; i < 6; i++) {
          const isClosed = Boolean(cf[`spec_${i}`]);
          const item = specsArray[i] || { label: DEFAULT_SPEC_LABELS[i] || `პარამეტრი ${i + 1}`, value: '' };
          const cleanVal = item.value === '—' || item.value === '-' ? '' : (item.value || '');
          if (isClosed) {
            rows.push(`
                <div class="min-h-[44px] px-3 py-1.5 rounded-xl bg-stone-100 border border-dashed border-zinc-300 flex items-center justify-between gap-2">
                  <span class="text-[11px] font-bold text-zinc-500 truncate">მახასიათებელი #${i + 1} გაუქმებულია</span>
                  <button
                    type="button"
                    data-mie-open-field="spec_${i}"
                    class="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 text-emerald-700 border border-emerald-300 text-[10px] font-extrabold cursor-pointer shrink-0"
                  >+ ჩართვა</button>
                </div>
              `);
          } else {
            rows.push(`
                <div class="flex items-center gap-1.5 bg-white p-1.5 rounded-xl border border-zinc-200/90">
                  <input
                    type="text"
                    data-mie-spec-label="${i}"
                    value="${(item.label || '').replace(/"/g, '&quot;')}"
                    placeholder="მახასიათებელი ${i + 1}"
                    class="w-[38%] min-h-[36px] px-2 py-1 rounded-lg border border-zinc-300 bg-stone-50 focus:bg-white text-xs font-semibold text-zinc-800"
                  />
                  <input
                    type="text"
                    data-mie-spec-value="${i}"
                    value="${cleanVal.replace(/"/g, '&quot;')}"
                    placeholder="მნიშვნელობა"
                    class="flex-1 min-w-0 min-h-[36px] px-2 py-1 rounded-lg border border-zinc-300 bg-white text-xs font-bold text-zinc-900 font-mono-num"
                  />
                  <button
                    type="button"
                    data-mie-close-field="spec_${i}"
                    title="ამ უჯრის დახურვა / წაშლა"
                    class="min-h-[36px] px-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-[11px] font-extrabold cursor-pointer shrink-0"
                  >✕</button>
                </div>
              `);
          }
        }
        mieSpecsContainer.innerHTML = rows.join('');
      }

      function populateInlineProductEditor(prod) {
        if (!prod || !modalInlineEditorPanel) return;
        ensureFiveImagesArray(prod);
        if (mieNameInput) mieNameInput.value = prod.name || '';
        if (mieNewPriceInput) mieNewPriceInput.value = prod.newPrice != null && prod.newPrice !== 0 ? prod.newPrice : '';
        if (mieOldPriceInput) mieOldPriceInput.value = prod.oldPrice != null && prod.oldPrice !== 0 ? prod.oldPrice : '';
        if (mieShortMetaInput) mieShortMetaInput.value = prod.shortMeta || '';
        populateCategorySelectOptions(mieCategorySelect, prod.category || 'karaoke');
        if (mieBadgeInput) mieBadgeInput.value = prod.badgeText || '';
        if (mieSkuInput) mieSkuInput.value = prod.sku || '';
        if (mieDescInput) mieDescInput.value = prod.description || '';
        setDescRichEditorContent('mie', prod);
        if (mieYoutubeInput) {
          mieYoutubeInput.value = extractCleanYoutubeUrl(prod.youtubeUrl || prod.youtubeId) || '';
        }
        if (mieTiktokInput) mieTiktokInput.value = extractCleanTiktokUrl(prod.tiktokUrl);
        if (mieFacebookInput) mieFacebookInput.value = extractCleanFacebookUrl(prod.facebookUrl);
        if (mieInstagramInput) mieInstagramInput.value = extractCleanInstagramUrl(prod.instagramUrl);

        syncMieFieldActiveClosedUI(prod);
        renderMieSpecsRows(prod);
        renderMieFiveSlots(prod);
        if (typeof renderProductAnalyticsUI === 'function') {
          renderProductAnalyticsUI(prod.id, 'mie');
        }
      }

      function refreshOpenProductModalView(prod) {
        if (!prod || !activeModalProduct || prod.id !== activeModalProduct.id) return;
        ensureFiveImagesArray(prod);
        const cf = prod.closedFields || {};
        const product = getLocalizedProduct(prod, currentLang);
        const savings = Math.max(0, Number(prod.oldPrice) - Number(prod.newPrice));

        const metaParts = [];
        if (!cf.category && product.categoryLabel) {
          metaParts.push(product.categoryLabel);
        }
        if (!cf.sku && prod.sku && String(prod.sku).trim()) {
          const codeWord = currentLang === 'en' ? 'Code' : currentLang === 'ru' ? 'Код' : 'კოდი';
          metaParts.push(`${codeWord}: ${prod.sku}`);
        }
        if (modalCategoryMeta) {
          if (metaParts.length > 0) {
            modalCategoryMeta.textContent = metaParts.join(' • ');
            modalCategoryMeta.classList.remove('hidden');
          } else {
            modalCategoryMeta.textContent = '';
            modalCategoryMeta.classList.add('hidden');
          }
        }

        if (modalSkuCaption) {
          const showMeta = !cf.shortMeta && Boolean(product.shortMeta && String(product.shortMeta).trim());
          modalSkuCaption.textContent = showMeta ? `${product.shortMeta}` : '';
          modalSkuCaption.classList.toggle('hidden', !showMeta);
        }

        if (modalProductTitle) {
          const showTitle = !cf.name && Boolean(product.name && String(product.name).trim());
          modalProductTitle.textContent = showTitle ? product.name : '';
          modalProductTitle.classList.toggle('hidden', !showTitle);
        }

        const newPriceWrap = document.getElementById('modal-new-price-wrap');
        const oldAndDiscWrap = document.getElementById('modal-old-and-discount-wrap');
        const showNewPrice = !cf.newPrice && Number(prod.newPrice) > 0;
        const showOldPrice = !cf.oldPrice && Number(prod.oldPrice) > 0 && Number(prod.oldPrice) > Number(prod.newPrice);
        if (newPriceWrap) newPriceWrap.classList.toggle('hidden', !showNewPrice);
        if (oldAndDiscWrap) oldAndDiscWrap.classList.toggle('hidden', !showOldPrice);
        if (modalNewPrice) modalNewPrice.textContent = formatGel(prod.newPrice);
        if (modalOldPrice) modalOldPrice.textContent = formatGel(prod.oldPrice);
        if (modalSavings) modalSavings.textContent = `-${formatGel(savings)}`;

        const descSecEl = document.getElementById('modal-sec-specs');
        const showDesc = !cf.description && Boolean(product.description && String(product.description).trim());
        if (modalProductDesc) {
          if (!showDesc) {
            modalProductDesc.innerHTML = '';
          } else if (currentLang === 'ka' && prod.descHtml && String(prod.descHtml).trim()) {
            modalProductDesc.innerHTML = sanitizeDescRichHtml(prod.descHtml);
          } else {
            modalProductDesc.innerHTML = escapeDescPlainTextToHtml(product.description);
          }
          applyDescStyleToElement(modalProductDesc, prod.descStyle);
        }
        if (descSecEl) descSecEl.classList.toggle('hidden', !showDesc);
        syncDescToolbarUI('modal-direct', prod.descStyle, (prod.description || '').length);

        const specsArr = Array.isArray(product.specs) ? product.specs : [];
        const visibleSpecs = specsArr.filter((s, idx) => {
          if (!s || cf[`spec_${idx}`]) return false;
          const val = String(s.value || '').trim();
          return Boolean(val && val !== '—' && val !== '-');
        });
        const techSpecsSecEl = document.getElementById('modal-sec-tech-specs');
        if (techSpecsSecEl) {
          techSpecsSecEl.classList.toggle('hidden', visibleSpecs.length === 0);
        }
        if (modalSpecsGrid) {
          modalSpecsGrid.innerHTML = visibleSpecs
            .map(
              (spec) => `
                <div class="px-2.5 py-1.5 rounded-lg bg-stone-50 border border-zinc-200/80 min-w-0">
                  <div class="text-[10px] leading-tight text-zinc-500 truncate">${spec.label || ''}</div>
                  <div class="text-[11px] sm:text-xs font-semibold text-zinc-900 font-mono-num leading-tight mt-0.5 truncate">${spec.value || ''}</div>
                </div>
              `
            )
            .join('');
        }

        updateModalAllFourVideos(prod, product);
        renderModalGalleryState();
        if (typeof applyWordFormattingToDOM === 'function') {
          applyWordFormattingToDOM();
        }
      }

      function applyInlineProductEditorChanges(extraOpts = {}) {
        if (!activeModalProduct) return;
        const prod = activeModalProduct;
        ensureFiveImagesArray(prod);
        const cf = prod.closedFields || {};

        if (!cf.name && mieNameInput) {
          prod.name = mieNameInput.value.trim();
        }
        if (!cf.newPrice && mieNewPriceInput) {
          prod.newPrice = Number(mieNewPriceInput.value) || 0;
        }
        if (!cf.oldPrice && mieOldPriceInput) {
          prod.oldPrice = Number(mieOldPriceInput.value) || 0;
        }
        if (!cf.shortMeta && mieShortMetaInput) {
          prod.shortMeta = mieShortMetaInput.value.trim();
        }
        if (!cf.category && mieCategorySelect) {
          const catValue = mieCategorySelect.value || 'karaoke';
          prod.category = catValue;
          prod.categoryLabel = getCategoryLabelById(catValue) || prod.categoryLabel || 'პროდუქტი';
        }
        if (!cf.badge && mieBadgeInput) {
          prod.badgeText = mieBadgeInput.value.trim();
        }
        if (!cf.sku && mieSkuInput) {
          prod.sku = mieSkuInput.value.trim();
        }
        if (!cf.description) {
          const mieDescData = readDescRichEditorContent('mie');
          prod.description = mieDescData.description;
          prod.descHtml = mieDescData.descHtml;
          prod.descStyle = mieDescData.descStyle;
        }

        if (mieSpecsContainer) {
          const prevSpecs = Array.isArray(prod.specs) ? prod.specs : [];
          const specsCollected = [];
          for (let i = 0; i < 6; i++) {
            if (cf[`spec_${i}`]) {
              specsCollected.push({
                label: (prevSpecs[i] && prevSpecs[i].label) || DEFAULT_SPEC_LABELS[i] || `პარამეტრი ${i + 1}`,
                value: ''
              });
              continue;
            }
            const lblEl = mieSpecsContainer.querySelector(`[data-mie-spec-label="${i}"]`);
            const valEl = mieSpecsContainer.querySelector(`[data-mie-spec-value="${i}"]`);
            const label = lblEl ? lblEl.value.trim() : ((prevSpecs[i] && prevSpecs[i].label) || DEFAULT_SPEC_LABELS[i] || `პარამეტრი ${i + 1}`);
            const rawVal = valEl ? valEl.value.trim() : '';
            const value = rawVal === '—' || rawVal === '-' ? '' : rawVal;
            specsCollected.push({ label, value });
          }
          prod.specs = specsCollected;
        }

        if (mieYoutubeInput && !cf.youtube) {
          const rawYtVal = mieYoutubeInput.value.trim();
          prod.youtubeId = rawYtVal ? extractYoutubeId(rawYtVal) : '';
          prod.youtubeUrl = rawYtVal ? extractCleanYoutubeUrl(rawYtVal) : '';
        }
        if (mieTiktokInput && !cf.tiktok) {
          prod.tiktokUrl = extractCleanTiktokUrl(mieTiktokInput.value);
        }
        if (mieFacebookInput && !cf.facebook) {
          prod.facebookUrl = extractCleanFacebookUrl(mieFacebookInput.value);
        }
        if (mieInstagramInput && !cf.instagram) {
          prod.instagramUrl = extractCleanInstagramUrl(mieInstagramInput.value);
        }

        // Clear stale auto-translations if the owner updated Georgian text so the new Georgian text shows everywhere
        if (prod.i18n) {
          delete prod.i18n;
        }

        prod.images.forEach((img, idx) => {
          recordProductSlotInLocalBackup(prod.id, idx, img || '');
        });

        refreshOpenProductModalView(prod);
        updateSingleProductCardInPlace(prod);
        saveStateEverywhere(extraOpts);
      }

      function openInlineProductEditor() {
        if (!activeModalProduct || !modalInlineEditorPanel) return;
        populateInlineProductEditor(activeModalProduct);
        modalInlineEditorPanel.classList.remove('hidden');
        setTimeout(() => {
          modalInlineEditorPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 60);
      }

      function closeInlineProductEditor() {
        if (!modalInlineEditorPanel) return;
        modalInlineEditorPanel.classList.add('hidden');
      }

      function triggerInlineProductEdit() {
        if (!activeModalProduct) return;
        if (document.body.classList.contains('customer-view-mode')) {
          if (ownerPinModal && ownerPinInput) {
            pendingPinInlineEdit = true;
            pendingPinEditProductId = activeModalProduct.id;
            if (ownerPinError) ownerPinError.classList.add('hidden');
            ownerPinInput.value = '';
            ownerPinModal.classList.remove('hidden');
            if (floatingQuickContactEl) floatingQuickContactEl.classList.add('hidden');
            setTimeout(() => ownerPinInput.focus(), 50);
            return;
          }
        }
        if (modalInlineEditorPanel && !modalInlineEditorPanel.classList.contains('hidden')) {
          modalInlineEditorPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          openInlineProductEditor();
        }
      }

      modalEditProductBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerInlineProductEdit();
      });

      if (modalInlineEditBtn) {
        modalInlineEditBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          triggerInlineProductEdit();
        });
      }

      if (mieCloseBtn) {
        mieCloseBtn.addEventListener('click', () => {
          applyInlineProductEditorChanges({ immediate: true });
          closeInlineProductEditor();
        });
      }

      if (mieSaveDoneBtn) {
        mieSaveDoneBtn.addEventListener('click', async () => {
          applyInlineProductEditorChanges({ immediate: true });
          closeInlineProductEditor();
          showWishlistToast('✅ ცვლილებები შენახულია და აისახა საიტზე!');
          try {
            await fetch('/api/sync-github', { method: 'POST' });
          } catch (e) { }
        });
      }

      if (mieOpenFullCpBtn) {
        mieOpenFullCpBtn.addEventListener('click', () => {
          if (!activeModalProduct) return;
          const idToEdit = activeModalProduct.id;
          openControlPanel('form');
          loadProductIntoForm(idToEdit);
        });
      }

      if (mieDeleteProdBtn) {
        mieDeleteProdBtn.addEventListener('click', () => {
          if (!activeModalProduct) return;
          const idToDelete = activeModalProduct.id;
          const prodName = activeModalProduct.name || '';
          productsList = productsList.filter((p) => p.id !== idToDelete);
          closeProductModal();
          preserveScroll(() => renderProducts());
          saveStateEverywhere({ immediate: true });
          showWishlistToast(`🗑️ წაიშალა: ${prodName}`);
        });
      }

      [mieTiktokInput, mieFacebookInput, mieYoutubeInput, mieInstagramInput].forEach((videoInp) => {
        if (!videoInp) return;
        videoInp.addEventListener('paste', (e) => {
          const pasted = (e.clipboardData || window.clipboardData)?.getData('text') || '';
          if (pasted && pasted.trim()) {
            e.preventDefault();
            videoInp.value = extractNewestUrlFromText(pasted) || pasted.trim();
            applyInlineProductEditorChanges({ immediate: true });
            showWishlistToast('✅ ვიდეოს ლინკი ჩაისვა და შეინახა!');
          }
        });
      });

      function applyDirectModalVideoInput(fieldKey, rawVal, immediate = false) {
        if (!activeModalProduct) return;
        ensureFiveImagesArray(activeModalProduct);
        const cf = activeModalProduct.closedFields || {};
        delete cf[fieldKey];
        if (fieldKey === 'youtube') {
          delete cf.youtubeExplicit;
          delete cf.youtubeExplicitV2;
          const rawYtVal = rawVal ? rawVal.trim() : '';
          const ytId = rawYtVal ? extractYoutubeId(rawYtVal) : '';
          const cleanYt = rawYtVal ? extractCleanYoutubeUrl(rawYtVal) : '';
          activeModalProduct.youtubeId = ytId;
          activeModalProduct.youtubeUrl = cleanYt;
          if (mieYoutubeInput) mieYoutubeInput.value = cleanYt || '';
        } else if (fieldKey === 'tiktok') {
          const cleanTt = extractCleanTiktokUrl(rawVal);
          activeModalProduct.tiktokUrl = cleanTt;
          if (mieTiktokInput) mieTiktokInput.value = cleanTt;
        } else if (fieldKey === 'facebook') {
          const cleanFb = extractCleanFacebookUrl(rawVal);
          activeModalProduct.facebookUrl = cleanFb;
          if (mieFacebookInput) mieFacebookInput.value = cleanFb;
        } else if (fieldKey === 'instagram') {
          const cleanIg = extractCleanInstagramUrl(rawVal);
          activeModalProduct.instagramUrl = cleanIg;
          if (mieInstagramInput) mieInstagramInput.value = cleanIg;
        }
        syncMieFieldActiveClosedUI(activeModalProduct);
        refreshOpenProductModalView(activeModalProduct);
        saveStateEverywhere(immediate ? { immediate: true } : {});
      }

      [
        { el: modalDirectTtInput, key: 'tiktok' },
        { el: modalDirectFbInput, key: 'facebook' },
        { el: modalDirectYtInput, key: 'youtube' },
        { el: modalDirectIgInput, key: 'instagram' }
      ].forEach(({ el, key }) => {
        if (!el) return;
        el.addEventListener('paste', (e) => {
          const pasted = (e.clipboardData || window.clipboardData)?.getData('text') || '';
          if (pasted && pasted.trim()) {
            e.preventDefault();
            el.value = extractNewestUrlFromText(pasted) || pasted.trim();
            applyDirectModalVideoInput(key, el.value, true);
            showWishlistToast('✅ ვიდეოს ლინკი ჩაისვა და შეინახა!');
          }
        });
        el.addEventListener('change', () => {
          applyDirectModalVideoInput(key, el.value, true);
          showWishlistToast('✅ ვიდეოს ლინკი განახლდა!');
        });
      });

      const modalSecVideoEl = document.getElementById('modal-sec-video');
      if (modalSecVideoEl) {
        modalSecVideoEl.addEventListener('click', (e) => {
          const closeBtn = e.target.closest('[data-direct-video-close]');
          if (!closeBtn || !activeModalProduct) return;
          e.preventDefault();
          e.stopPropagation();
          const fieldKey = closeBtn.getAttribute('data-direct-video-close');
          if (!fieldKey) return;
          ensureFiveImagesArray(activeModalProduct);
          const cf = activeModalProduct.closedFields;
          cf[fieldKey] = true;
          if (fieldKey === 'youtube') {
            cf.youtubeExplicit = true;
            cf.youtubeExplicitV2 = true;
            activeModalProduct.youtubeId = '';
            activeModalProduct.youtubeUrl = '';
            if (mieYoutubeInput) mieYoutubeInput.value = '';
          } else if (fieldKey === 'tiktok') {
            activeModalProduct.tiktokUrl = '';
            if (mieTiktokInput) mieTiktokInput.value = '';
          } else if (fieldKey === 'facebook') {
            activeModalProduct.facebookUrl = '';
            if (mieFacebookInput) mieFacebookInput.value = '';
          } else if (fieldKey === 'instagram') {
            activeModalProduct.instagramUrl = '';
            if (mieInstagramInput) mieInstagramInput.value = '';
          }
          populateInlineProductEditor(activeModalProduct);
          refreshOpenProductModalView(activeModalProduct);
          saveStateEverywhere({ immediate: true });
          showWishlistToast('🗑️ ვიდეო უჯრა დაიხურა!');
        });
      }

      if (modalInlineEditorPanel) {
        modalInlineEditorPanel.addEventListener('click', (e) => {
          if (!activeModalProduct) return;
          ensureFiveImagesArray(activeModalProduct);
          const cf = activeModalProduct.closedFields;

          // 1. Close / Cancel any individual field or box (photo_0..4, name, newPrice, oldPrice, shortMeta, category, badge, sku, description, spec_0..5, tiktok, facebook, youtube, instagram)
          const closeFieldBtn = e.target.closest('[data-mie-close-field]');
          if (closeFieldBtn) {
            e.preventDefault();
            e.stopPropagation();
            const fieldKey = closeFieldBtn.getAttribute('data-mie-close-field');
            if (!fieldKey) return;
            // Save any current edits in other fields first
            applyInlineProductEditorChanges();
            cf[fieldKey] = true;

            if (fieldKey === 'oldPrice') {
              activeModalProduct.oldPrice = 0;
              if (mieOldPriceInput) mieOldPriceInput.value = '';
            } else if (fieldKey === 'newPrice') {
              activeModalProduct.newPrice = 0;
              if (mieNewPriceInput) mieNewPriceInput.value = '';
            } else if (fieldKey === 'shortMeta') {
              activeModalProduct.shortMeta = '';
              if (mieShortMetaInput) mieShortMetaInput.value = '';
            } else if (fieldKey === 'badge') {
              activeModalProduct.badgeText = '';
              if (mieBadgeInput) mieBadgeInput.value = '';
            } else if (fieldKey === 'sku') {
              activeModalProduct.sku = '';
              if (mieSkuInput) mieSkuInput.value = '';
            } else if (fieldKey === 'description') {
              activeModalProduct.description = '';
              activeModalProduct.descHtml = '';
              if (mieDescInput) mieDescInput.value = '';
              if (mieDescRichEl) mieDescRichEl.innerHTML = '';
            } else if (fieldKey === 'tiktok') {
              activeModalProduct.tiktokUrl = '';
              if (mieTiktokInput) mieTiktokInput.value = '';
            } else if (fieldKey === 'facebook') {
              activeModalProduct.facebookUrl = '';
              if (mieFacebookInput) mieFacebookInput.value = '';
            } else if (fieldKey === 'youtube') {
              cf.youtubeExplicit = true;
              cf.youtubeExplicitV2 = true;
              activeModalProduct.youtubeId = '';
              activeModalProduct.youtubeUrl = '';
              if (mieYoutubeInput) mieYoutubeInput.value = '';
            } else if (fieldKey === 'instagram') {
              activeModalProduct.instagramUrl = '';
              if (mieInstagramInput) mieInstagramInput.value = '';
            } else if (fieldKey.startsWith('spec_')) {
              const sIdx = Number(fieldKey.split('_')[1]);
              if (Array.isArray(activeModalProduct.specs) && activeModalProduct.specs[sIdx]) {
                activeModalProduct.specs[sIdx].value = '';
              }
            } else if (fieldKey.startsWith('photo_')) {
              const pIdx = Number(fieldKey.split('_')[1]);
              if (Array.isArray(activeModalProduct.images) && pIdx >= 0 && pIdx < 5) {
                activeModalProduct.images[pIdx] = '';
                recordProductSlotInLocalBackup(activeModalProduct.id, pIdx, '');
              }
            }

            populateInlineProductEditor(activeModalProduct);
            refreshOpenProductModalView(activeModalProduct);
            updateSingleProductCardInPlace(activeModalProduct);
            saveStateEverywhere({ immediate: true });
            showWishlistToast('🗑️ უჯრა დაიხურა და მოიხსნა გვერდიდან!');
            return;
          }

          // 2. Re-open / Enable a previously closed field or box
          const openFieldBtn = e.target.closest('[data-mie-open-field]');
          if (openFieldBtn) {
            e.preventDefault();
            e.stopPropagation();
            const fieldKey = openFieldBtn.getAttribute('data-mie-open-field');
            if (!fieldKey) return;
            applyInlineProductEditorChanges();
            delete cf[fieldKey];
            if (fieldKey === 'youtube') {
              delete cf.youtubeExplicit;
              delete cf.youtubeExplicitV2;
            }
            populateInlineProductEditor(activeModalProduct);
            refreshOpenProductModalView(activeModalProduct);
            updateSingleProductCardInPlace(activeModalProduct);
            saveStateEverywhere({ immediate: true });
            showWishlistToast('✅ უჯრა კვლავ ჩაირთო!');
            return;
          }

          // 3. Bulk close all empty/unused spec boxes at once (keep video link boxes open unless closed individually)
          const closeEmptySpecsBtn = e.target.closest('#mie-close-empty-specs-btn');
          if (closeEmptySpecsBtn) {
            e.preventDefault();
            e.stopPropagation();
            applyInlineProductEditorChanges();
            let closedCount = 0;
            const specsArr = Array.isArray(activeModalProduct.specs) ? activeModalProduct.specs : [];
            for (let i = 0; i < 6; i++) {
              const val = specsArr[i] && specsArr[i].value ? String(specsArr[i].value).trim() : '';
              if (!val || val === '—' || val === '-') {
                if (!cf[`spec_${i}`]) {
                  cf[`spec_${i}`] = true;
                  closedCount++;
                }
              }
            }
            populateInlineProductEditor(activeModalProduct);
            refreshOpenProductModalView(activeModalProduct);
            updateSingleProductCardInPlace(activeModalProduct);
            saveStateEverywhere({ immediate: true });
            showWishlistToast(
              closedCount > 0
                ? `🗑️ ${closedCount} ცარიელი უჯრა დაიხურა!`
                : 'ყველა ცარიელი უჯრა უკვე დახურულია!'
            );
            return;
          }

          // 4. Bulk re-open all closed boxes at once
          const openAllSpecsBtn = e.target.closest('#mie-open-all-specs-btn');
          if (openAllSpecsBtn) {
            e.preventDefault();
            e.stopPropagation();
            applyInlineProductEditorChanges();
            activeModalProduct.closedFields = {};
            populateInlineProductEditor(activeModalProduct);
            refreshOpenProductModalView(activeModalProduct);
            updateSingleProductCardInPlace(activeModalProduct);
            saveStateEverywhere({ immediate: true });
            showWishlistToast('✅ ყველა უჯრა გაიხსნა!');
            return;
          }

          // 5. Legacy clear video input button support
          const clearVideoBtn = e.target.closest('[data-clear-video-input]');
          if (clearVideoBtn) {
            const targetId = clearVideoBtn.getAttribute('data-clear-video-input');
            const inp = document.getElementById(targetId);
            if (inp) {
              inp.value = '';
              applyInlineProductEditorChanges({ immediate: true });
              inp.focus();
            }
          }
        });
        modalInlineEditorPanel.addEventListener('input', (e) => {
          if (e.target.closest('[data-mie-slot-file]') || e.target === mieMultiPhotoInput) return;
          if (e.target.closest('[data-desc-text-color]') || e.target.closest('[data-desc-bg-color]')) return;
          applyInlineProductEditorChanges();
        });
        modalInlineEditorPanel.addEventListener('change', (e) => {
          if (e.target.closest('[data-mie-slot-file]') || e.target === mieMultiPhotoInput) return;
          if (
            e.target.closest('[data-desc-size-select]') ||
            e.target.closest('[data-desc-text-color]') ||
            e.target.closest('[data-desc-bg-color]')
          ) {
            return;
          }
          applyInlineProductEditorChanges({ immediate: true });
        });
      }

      // =========================================================================
      // INTERACTIVE HANDLERS FOR SCREENSHOT-STYLE RICH DESCRIPTION BOXES (B, I, U, A-, A+, Size Select, Text Color, Paint Fill)
      // =========================================================================
      const savedDescEditorRanges = { mie: null, cp: null };

      function captureDescEditorSelection(boxType, editorEl) {
        if (!editorEl || !window.getSelection) return;
        const sel = window.getSelection();
        if (!sel || sel.rangeCount === 0) return;
        const range = sel.getRangeAt(0);
        if (!editorEl.contains(range.commonAncestorContainer)) return;
        const text = sel.toString().trim();
        const fullText = (editorEl.innerText || '').trim();
        if (text && text.length < fullText.length) {
          savedDescEditorRanges[boxType] = range.cloneRange();
        } else {
          savedDescEditorRanges[boxType] = null;
        }
      }

      function getActiveOrSavedPartialRange(boxType, editorEl) {
        if (!editorEl || !window.getSelection) return null;
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
          const r = sel.getRangeAt(0);
          if (editorEl.contains(r.commonAncestorContainer)) {
            const selText = sel.toString().trim();
            const fullText = (editorEl.innerText || '').trim();
            if (selText && selText.length < fullText.length) {
              return r;
            }
          }
        }
        const saved = savedDescEditorRanges[boxType];
        if (saved && editorEl.contains(saved.commonAncestorContainer)) {
          const savedText = saved.toString().trim();
          const fullText = (editorEl.innerText || '').trim();
          if (savedText && savedText.length < fullText.length) {
            return saved;
          }
        }
        return null;
      }

      function hasPartialSelectionInsideEditor(editorEl, boxType) {
        if (!editorEl) return false;
        const key = boxType || (editorEl === cpDescRichEl ? 'cp' : 'mie');
        return Boolean(getActiveOrSavedPartialRange(key, editorEl));
      }

      function wrapSelectedRangeWithStyle(boxType, editorEl, styleProps) {
        const targetRange = getActiveOrSavedPartialRange(boxType, editorEl);
        if (!targetRange || !window.getSelection) return false;
        try {
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(targetRange);
          const span = document.createElement('span');
          Object.keys(styleProps).forEach((prop) => {
            span.style[prop] = styleProps[prop];
          });
          const contents = targetRange.extractContents();
          if (contents.querySelectorAll) {
            contents.querySelectorAll('span').forEach((inner) => {
              Object.keys(styleProps).forEach((prop) => {
                if (inner.style && inner.style[prop]) {
                  inner.style[prop] = styleProps[prop];
                }
              });
            });
          }
          span.appendChild(contents);
          targetRange.insertNode(span);
          sel.removeAllRanges();
          const newRange = document.createRange();
          newRange.selectNodeContents(span);
          sel.addRange(newRange);
          savedDescEditorRanges[boxType] = newRange.cloneRange();
          return true;
        } catch (err) {
          return false;
        }
      }

      function wrapSelectedRangeWithFontSize(editorEl, pxSize, boxType) {
        const key = boxType || (editorEl === cpDescRichEl ? 'cp' : 'mie');
        return wrapSelectedRangeWithStyle(key, editorEl, {
          fontSize: `${pxSize}px`,
          lineHeight: '1.35'
        });
      }

      function handleDescBoxAction(boxType, actionFn) {
        const isCp = boxType === 'cp';
        const editorEl = isCp ? cpDescRichEl : mieDescRichEl;
        let styleObj = isCp
          ? normalizeDescStyle(formDescStyle)
          : normalizeDescStyle(activeModalProduct && activeModalProduct.descStyle);

        actionFn(styleObj, editorEl);

        if (isCp) {
          formDescStyle = Object.assign({}, styleObj);
          if (cpDescRichEl) applyDescStyleToElement(cpDescRichEl, formDescStyle);
          autoSaveFormProductLive({ immediate: true });
        } else if (activeModalProduct) {
          activeModalProduct.descStyle = Object.assign({}, styleObj);
          if (mieDescRichEl) applyDescStyleToElement(mieDescRichEl, activeModalProduct.descStyle);
          if (boxType === 'modal-direct') {
            refreshOpenProductModalView(activeModalProduct);
            saveStateEverywhere({ immediate: true });
          } else {
            applyInlineProductEditorChanges({ immediate: true });
          }
        }
      }

      document.addEventListener('mousedown', (e) => {
        const btn = e.target.closest(
          '[data-desc-btn-bold], [data-desc-btn-italic], [data-desc-btn-underline], [data-desc-btn-step], [data-desc-btn-reset]'
        );
        if (btn && btn.closest('[data-desc-rich-box]')) {
          e.preventDefault();
        }
      });

      document.addEventListener('click', (e) => {
        const box = e.target.closest('[data-desc-rich-box]');
        if (!box) return;
        const boxType = box.getAttribute('data-desc-rich-box');

        const boldBtn = e.target.closest('[data-desc-btn-bold]');
        if (boldBtn) {
          e.preventDefault();
          handleDescBoxAction(boxType, (st, editorEl) => {
            if (boxType !== 'modal-direct' && hasPartialSelectionInsideEditor(editorEl, boxType)) {
              document.execCommand('bold', false, null);
            } else {
              st.isBold = !st.isBold;
            }
          });
          return;
        }

        const italicBtn = e.target.closest('[data-desc-btn-italic]');
        if (italicBtn) {
          e.preventDefault();
          handleDescBoxAction(boxType, (st, editorEl) => {
            if (boxType !== 'modal-direct' && hasPartialSelectionInsideEditor(editorEl, boxType)) {
              document.execCommand('italic', false, null);
            } else {
              st.isItalic = !st.isItalic;
            }
          });
          return;
        }

        const underlineBtn = e.target.closest('[data-desc-btn-underline]');
        if (underlineBtn) {
          e.preventDefault();
          handleDescBoxAction(boxType, (st, editorEl) => {
            if (boxType !== 'modal-direct' && hasPartialSelectionInsideEditor(editorEl, boxType)) {
              document.execCommand('underline', false, null);
            } else {
              st.isUnderline = !st.isUnderline;
            }
          });
          return;
        }

        const stepBtn = e.target.closest('[data-desc-btn-step]');
        if (stepBtn) {
          e.preventDefault();
          const delta = Number(stepBtn.getAttribute('data-desc-btn-step')) || 2;
          handleDescBoxAction(boxType, (st, editorEl) => {
            const nextSize = Math.max(12, Math.min(48, (Number(st.fontSize) || 15) + delta));
            if (boxType !== 'modal-direct' && hasPartialSelectionInsideEditor(editorEl, boxType)) {
              wrapSelectedRangeWithFontSize(editorEl, nextSize, boxType);
            } else {
              st.fontSize = nextSize;
              if (editorEl) {
                editorEl.querySelectorAll('span').forEach((sp) => {
                  if (sp.style && sp.style.fontSize) sp.style.removeProperty('font-size');
                });
              }
            }
          });
          return;
        }

        const resetBtn = e.target.closest('[data-desc-btn-reset]');
        if (resetBtn) {
          e.preventDefault();
          handleDescBoxAction(boxType, (st, editorEl) => {
            st.fontSize = 15;
            st.isBold = false;
            st.isItalic = false;
            st.isUnderline = false;
            st.textColor = '';
            st.bgColor = '';
            savedDescEditorRanges.mie = null;
            savedDescEditorRanges.cp = null;
            if (editorEl) {
              const plain = (editorEl.innerText || '').replace(/\r\n/g, '\n').trim();
              editorEl.innerHTML = escapeDescPlainTextToHtml(plain);
            } else if (boxType === 'modal-direct' && activeModalProduct) {
              activeModalProduct.descHtml = escapeDescPlainTextToHtml(activeModalProduct.description || '');
            }
          });
        }
      });

      function applyDescColorInputEvent(e) {
        const textColorInput = e.target.closest('[data-desc-text-color]');
        if (textColorInput) {
          const box = textColorInput.closest('[data-desc-rich-box]');
          if (!box) return;
          const boxType = box.getAttribute('data-desc-rich-box');
          const chosenColor = String(textColorInput.value || '#18181b').trim();
          handleDescBoxAction(boxType, (st, editorEl) => {
            const editorKey = boxType === 'cp' ? 'cp' : 'mie';
            if (boxType !== 'modal-direct' && hasPartialSelectionInsideEditor(editorEl, editorKey)) {
              wrapSelectedRangeWithStyle(editorKey, editorEl, { color: chosenColor });
            } else {
              st.textColor = chosenColor;
              if (editorEl) {
                editorEl.querySelectorAll('span, font').forEach((sp) => {
                  if (sp.style && sp.style.color) sp.style.removeProperty('color');
                  if (sp.hasAttribute && sp.hasAttribute('color')) sp.removeAttribute('color');
                });
              }
            }
          });
          return;
        }

        const bgColorInput = e.target.closest('[data-desc-bg-color]');
        if (bgColorInput) {
          const box = bgColorInput.closest('[data-desc-rich-box]');
          if (!box) return;
          const boxType = box.getAttribute('data-desc-rich-box');
          const chosenBg = String(bgColorInput.value || '#ffffff').trim();
          handleDescBoxAction(boxType, (st, editorEl) => {
            const editorKey = boxType === 'cp' ? 'cp' : 'mie';
            if (boxType !== 'modal-direct' && hasPartialSelectionInsideEditor(editorEl, editorKey)) {
              wrapSelectedRangeWithStyle(editorKey, editorEl, {
                backgroundColor: chosenBg,
                padding: '1px 4px',
                borderRadius: '4px'
              });
            } else {
              st.bgColor = chosenBg;
            }
          });
        }
      }

      document.addEventListener('input', (e) => {
        if (e.target.closest('[data-desc-text-color]') || e.target.closest('[data-desc-bg-color]')) {
          applyDescColorInputEvent(e);
        }
      });

      document.addEventListener('change', (e) => {
        if (e.target.closest('[data-desc-text-color]') || e.target.closest('[data-desc-bg-color]')) {
          applyDescColorInputEvent(e);
          return;
        }
        const sizeSel = e.target.closest('[data-desc-size-select]');
        if (!sizeSel) return;
        const box = sizeSel.closest('[data-desc-rich-box]');
        if (!box) return;
        const boxType = box.getAttribute('data-desc-rich-box');
        const chosenSize = Math.max(12, Math.min(72, Number(sizeSel.value) || 15));
        handleDescBoxAction(boxType, (st, editorEl) => {
          if (boxType !== 'modal-direct' && hasPartialSelectionInsideEditor(editorEl, boxType)) {
            wrapSelectedRangeWithFontSize(editorEl, chosenSize, boxType);
          } else {
            st.fontSize = chosenSize;
            if (editorEl) {
              editorEl.querySelectorAll('span').forEach((sp) => {
                if (sp.style && sp.style.fontSize) sp.style.removeProperty('font-size');
              });
            }
          }
        });
      });

      [
        { key: 'mie', el: mieDescRichEl },
        { key: 'cp', el: cpDescRichEl }
      ].forEach(({ key, el: richEl }) => {
        if (!richEl) return;
        ['mouseup', 'keyup', 'touchend'].forEach((evName) => {
          richEl.addEventListener(evName, () => captureDescEditorSelection(key, richEl));
        });
        richEl.addEventListener('paste', (e) => {
          e.preventDefault();
          const text = (e.clipboardData || window.clipboardData)?.getData('text/plain') || '';
          if (text) {
            document.execCommand('insertText', false, text);
          }
        });
      });

      if (mieMultiPhotoInput) {
        mieMultiPhotoInput.addEventListener('change', async (e) => {
          if (!activeModalProduct) return;
          const files = Array.from(e.target.files || []).slice(0, 5);
          if (files.length === 0) return;
          ensureFiveImagesArray(activeModalProduct);
          let startSlot = 0;
          if (files.length === 1) {
            const emptyIdx = activeModalProduct.images.findIndex((x) => !x || x.length === 0);
            if (emptyIdx !== -1) startSlot = emptyIdx;
          }
          const count = await processAndInsertMultipleFiles(
            activeModalProduct.images,
            files,
            startSlot,
            activeModalProduct.id
          );
          mieMultiPhotoInput.value = '';
          if (count > 0) {
            for (let k = 0; k < count; k++) {
              const slotIdx = (startSlot + k) % 5;
              if (activeModalProduct.closedFields) {
                delete activeModalProduct.closedFields[`photo_${slotIdx}`];
              }
            }
            activeModalImageIdx = 0;
            renderMieFiveSlots(activeModalProduct);
            refreshOpenProductModalView(activeModalProduct);
            updateSingleProductCardInPlace(activeModalProduct);
            await saveStateEverywhere({ immediate: true });
            showWishlistToast(`✅ ${count} ფოტო აიტვირთა და შეინახა!`);
          }
        });
      }

      if (mieClearAllPhotosBtn) {
        mieClearAllPhotosBtn.addEventListener('click', async () => {
          if (!activeModalProduct) return;
          activeModalProduct.images = ['', '', '', '', ''];
          for (let i = 0; i < 5; i++) {
            recordProductSlotInLocalBackup(activeModalProduct.id, i, '');
          }
          renderMieFiveSlots(activeModalProduct);
          refreshOpenProductModalView(activeModalProduct);
          updateSingleProductCardInPlace(activeModalProduct);
          await saveStateEverywhere({
            immediate: true,
            forceClearProductId: activeModalProduct.id,
            forceClearSlot: -1
          });
          showWishlistToast('ყველა ატვირთული ფოტო გასუფთავდა.');
        });
      }

      if (mieFiveSlotsGrid) {
        mieFiveSlotsGrid.addEventListener('change', async (e) => {
          const fileInput = e.target.closest('[data-mie-slot-file]');
          if (!fileInput || !activeModalProduct) return;
          const slotIdx = Number(fileInput.getAttribute('data-mie-slot-file')) || 0;
          const files = fileInput.files;
          if (!files || files.length === 0) return;
          ensureFiveImagesArray(activeModalProduct);
          const startAt = files.length >= 5 ? 0 : slotIdx;
          const count = await processAndInsertMultipleFiles(
            activeModalProduct.images,
            files,
            startAt,
            activeModalProduct.id
          );
          fileInput.value = '';
          if (count > 0) {
            if (activeModalProduct.closedFields) {
              delete activeModalProduct.closedFields[`photo_${slotIdx}`];
            }
            activeModalImageIdx = 0;
            renderMieFiveSlots(activeModalProduct);
            refreshOpenProductModalView(activeModalProduct);
            updateSingleProductCardInPlace(activeModalProduct);
            await saveStateEverywhere({ immediate: true });
            showWishlistToast(`✅ სურათი #${slotIdx + 1} განახლდა და შეინახა!`);
          }
        });

        mieFiveSlotsGrid.addEventListener('click', async (e) => {
          if (!activeModalProduct) return;
          ensureFiveImagesArray(activeModalProduct);

          const clearBtn = e.target.closest('[data-mie-slot-clear]');
          if (clearBtn) {
            const slotIdx = Number(clearBtn.getAttribute('data-mie-slot-clear'));
            activeModalProduct.images[slotIdx] = '';
            if (activeModalProduct.closedFields) {
              activeModalProduct.closedFields[`photo_${slotIdx}`] = true;
            }
            recordProductSlotInLocalBackup(activeModalProduct.id, slotIdx, '');
            renderMieFiveSlots(activeModalProduct);
            refreshOpenProductModalView(activeModalProduct);
            updateSingleProductCardInPlace(activeModalProduct);
            await saveStateEverywhere({
              immediate: true,
              forceClearProductId: activeModalProduct.id,
              forceClearSlot: slotIdx
            });
            showWishlistToast(`🗑️ ფოტო #${slotIdx + 1} წაიშალა და უჯრა დაიხურა.`);
            return;
          }

          const mainBtn = e.target.closest('[data-mie-slot-main]');
          if (mainBtn) {
            const slotIdx = Number(mainBtn.getAttribute('data-mie-slot-main'));
            const temp = activeModalProduct.images[0];
            activeModalProduct.images[0] = activeModalProduct.images[slotIdx];
            activeModalProduct.images[slotIdx] = temp;
            activeModalProduct.images.forEach((img, idx) => {
              recordProductSlotInLocalBackup(activeModalProduct.id, idx, img || '');
            });
            activeModalImageIdx = 0;
            renderMieFiveSlots(activeModalProduct);
            refreshOpenProductModalView(activeModalProduct);
            updateSingleProductCardInPlace(activeModalProduct);
            await saveStateEverywhere({ immediate: true });
            showWishlistToast('მთავარი სურათი (#1) განახლდა!');
          }
        });
      }

      // Download Standalone Single-File HTML with Owner's 5 Photos & Custom Data Baked In
      document.getElementById('download-single-html-btn').addEventListener('click', () => {
        syncBakedStateTag();
        const cloneDoc = document.documentElement.cloneNode(true);
        const rootDiv = cloneDoc.querySelector('#root');
        const viteScript = cloneDoc.querySelector('script[src="/src/main.tsx"]');
        const cpModal = cloneDoc.querySelector('#control-panel-backdrop');
        if (rootDiv) rootDiv.remove();
        if (viteScript) viteScript.remove();
        if (cpModal) cpModal.classList.add('hidden');

        const htmlString = '<!doctype html>\n' + cloneDoc.outerHTML;
        const blob = new Blob([htmlString], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'volt-and-vox-store.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showCpToast('მზა HTML ფაილი თქვენი ფოტოებით და ფასებით ჩამოიტვირთა!');
      });

      function setCategoryFilter(category, skipUrlUpdate = false) {
        const prevCat = activeCategory;
        preserveScroll(() => {
          activeCategory = category;
          document.querySelectorAll('.category-tab-btn').forEach((btn) => {
            const btnCat = btn.getAttribute('data-category');
            if (btnCat === category) {
              btn.setAttribute('aria-selected', 'true');
              btn.classList.add('theme-bg', 'shadow-sm');
              btn.classList.remove('text-zinc-600');
            } else {
              btn.setAttribute('aria-selected', 'false');
              btn.classList.remove('theme-bg', 'shadow-sm');
              btn.classList.add('text-zinc-600');
            }
          });
          renderProducts();
          if (!skipUrlUpdate) {
            try {
              sessionStorage.setItem('vv_active_category', category);
              const url = new URL(window.location.href);
              if (category && category !== 'all') {
                url.searchParams.set('category', category);
                if (prevCat === 'all') {
                  const baseHomeUrl = new URL(window.location.href);
                  baseHomeUrl.searchParams.delete('category');
                  window.history.replaceState({ view: 'home' }, '', baseHomeUrl.toString());
                  window.history.pushState({ view: 'category', category }, '', url.toString());
                } else {
                  window.history.replaceState({ view: 'category', category }, '', url.toString());
                }
              } else {
                url.searchParams.delete('category');
                window.history.replaceState({ view: 'home' }, '', url.toString());
              }
            } catch (e) { }
          }
        });
      }

      // Direct 1-Click 5-Photo Upload inside the Product Detail Modal
      const modalDirect5PhotoInput = document.getElementById('modal-direct-5photo-input');
      if (modalDirect5PhotoInput) {
        modalDirect5PhotoInput.addEventListener('change', async (e) => {
          if (!activeModalProduct) return;
          ensureFiveImagesArray(activeModalProduct);
          const count = await processAndInsertMultipleFiles(
            activeModalProduct.images,
            e.target.files,
            0,
            activeModalProduct.id
          );
          modalDirect5PhotoInput.value = '';
          if (count > 0) {
            activeModalImageIdx = 0;
            renderModalGalleryState();
            updateSingleProductCardInPlace(activeModalProduct);
            await saveStateEverywhere({ immediate: true });
            showCpToast(`${count} ფოტო წარმატებით აიტვირთა და სამუდამოდ შეინახა სერვერზე!`);
          }
        });
      }

      // Event Listeners: Product Grid Click & Direct 1-Click 5-Photo Card Upload
      productGridEl.addEventListener('change', async (e) => {
        const cardPinToggle = e.target.closest('[data-card-pin-toggle]');
        if (cardPinToggle) {
          const prodId = cardPinToggle.getAttribute('data-card-pin-toggle');
          const idx = productsList.findIndex((p) => p.id === prodId);
          if (idx !== -1) {
            const prod = productsList[idx];
            prod.pinned = Boolean(cardPinToggle.checked);
            if (prod.pinned) {
              productsList.splice(idx, 1);
              productsList.unshift(prod);
            }
            renderProducts();
            if (typeof renderCpProductsList === 'function') renderCpProductsList();
            await saveStateEverywhere({ immediate: true });
            showCpToast(prod.pinned ? '📌 ნივთი ეგრევე ზევით ჩამაგრდა!' : '📌 ზევით ჩამაგრება მოიხსნა.');
          }
          return;
        }

        const cardVisToggle = e.target.closest('[data-card-visible-toggle]');
        if (cardVisToggle) {
          const prodId = cardVisToggle.getAttribute('data-card-visible-toggle');
          const prod = productsList.find((p) => p.id === prodId);
          if (prod) {
            prod.hidden = !cardVisToggle.checked;
            renderProducts();
            if (typeof renderCpProductsList === 'function') renderCpProductsList();
            await saveStateEverywhere({ immediate: true });
            showCpToast(prod.hidden ? '👁️‍🗨️ ნივთი დაიმალა (ჩანს მხოლოდ თქვენთან)!' : '✅ ნივთი გამოჩნდა საიტზე ყველასთვის!');
          }
          return;
        }

        const directCardUpload = e.target.closest('[data-direct-card-upload]');
        if (!directCardUpload) return;
        const prodId = directCardUpload.getAttribute('data-direct-card-upload');
        const prod = productsList.find((p) => p.id === prodId);
        if (!prod) return;

        ensureFiveImagesArray(prod);
        const count = await processAndInsertMultipleFiles(prod.images, directCardUpload.files, 0, prod.id);
        directCardUpload.value = '';
        if (count > 0) {
          updateSingleProductCardInPlace(prod);
          await saveStateEverywhere({ immediate: true });
          showCpToast(`${count} ფოტო წარმატებით აიტვირთა და სამუდამოდ შეინახა სერვერზე!`);
        }
      });

      productGridEl.addEventListener('click', (e) => {
        const wishlistToggleBtn = e.target.closest('[data-wishlist-toggle]');
        if (wishlistToggleBtn) {
          e.stopPropagation();
          const prodId = wishlistToggleBtn.getAttribute('data-wishlist-toggle');
          toggleWishlistProduct(prodId, e);
          return;
        }
        const phoneCallLink = e.target.closest('[data-card-phone-call]');
        if (phoneCallLink) {
          e.stopPropagation();
          return;
        }
        const directUploadLabel = e.target.closest('[data-direct-card-upload-label]');
        if (directUploadLabel) {
          e.stopPropagation();
          return;
        }
        const cardVisLabel = e.target.closest('[data-card-visibility-label]');
        if (cardVisLabel) {
          e.stopPropagation();
          return;
        }
        const cardChatBtn = e.target.closest('[data-card-chat]');
        if (cardChatBtn) {
          e.stopPropagation();
          const prodId = cardChatBtn.getAttribute('data-card-chat');
          openProductModal(prodId);
          setTimeout(() => {
            const modalChatEl = document.getElementById('modal-seller-chat-box');
            const modalChatInp = document.getElementById('modal-chat-text-input');
            if (modalChatEl) {
              modalChatEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            if (modalChatInp) {
              modalChatInp.focus();
            }
          }, 120);
          return;
        }
        const calcAddBtn = e.target.closest('[data-calc-add-id]');
        if (calcAddBtn) {
          e.stopPropagation();
          const prodId = calcAddBtn.getAttribute('data-calc-add-id');
          if (typeof addCalculatorItem === 'function') {
            addCalculatorItem(prodId);
          }
          return;
        }
        const cardScreenshotBtn = e.target.closest('[data-card-screenshot]');
        if (cardScreenshotBtn) {
          e.stopPropagation();
          const prodId = cardScreenshotBtn.getAttribute('data-card-screenshot');
          captureProductScreenshot(prodId);
          return;
        }
        const cardShareBtn = e.target.closest('[data-card-share]');
        if (cardShareBtn) {
          e.stopPropagation();
          const prodId = cardShareBtn.getAttribute('data-card-share');
          openShareModal(prodId);
          return;
        }
        const cardBogInstBtn = e.target.closest('[data-card-bog-inst]');
        if (cardBogInstBtn) {
          e.preventDefault();
          e.stopPropagation();
          const prodId = cardBogInstBtn.getAttribute('data-card-bog-inst');
          const targetProd = productsList.find((p) => p.id === prodId);
          if (targetProd && typeof openBogInstallmentCalculatorModal === 'function') {
            openBogInstallmentCalculatorModal(targetProd);
          }
          return;
        }
        const cardBogBuyBtn = e.target.closest('[data-card-bog-buy]');
        if (cardBogBuyBtn) {
          e.preventDefault();
          e.stopPropagation();
          const prodId = cardBogBuyBtn.getAttribute('data-card-bog-buy');
          const targetProd = productsList.find((p) => p.id === prodId);
          if (targetProd && typeof launchBogCheckoutForProduct === 'function') {
            launchBogCheckoutForProduct(targetProd, cardBogBuyBtn.querySelector('span:last-child'));
          }
          return;
        }
        const cardTbcBuyBtn = e.target.closest('[data-card-tbc-buy]');
        if (cardTbcBuyBtn) {
          e.preventDefault();
          e.stopPropagation();
          const prodId = cardTbcBuyBtn.getAttribute('data-card-tbc-buy');
          const targetProd = productsList.find((p) => p.id === prodId);
          if (targetProd && typeof launchTbcCardCheckoutForProduct === 'function') {
            launchTbcCardCheckoutForProduct(targetProd, cardTbcBuyBtn.querySelector('span:last-child'));
          }
          return;
        }
        const cardCredoCardBtn = e.target.closest('[data-card-credo-card]');
        if (cardCredoCardBtn) {
          e.preventDefault();
          e.stopPropagation();
          const prodId = cardCredoCardBtn.getAttribute('data-card-credo-card');
          const targetProd = productsList.find((p) => p.id === prodId);
          if (targetProd && typeof launchCredoCardCheckoutForProduct === 'function') {
            launchCredoCardCheckoutForProduct(targetProd);
          }
          return;
        }
        const cardCredoInstBtn = e.target.closest('[data-card-credo-inst]');
        if (cardCredoInstBtn) {
          e.preventDefault();
          e.stopPropagation();
          const prodId = cardCredoInstBtn.getAttribute('data-card-credo-inst');
          const targetProd = productsList.find((p) => p.id === prodId);
          if (targetProd && typeof launchCredoCheckoutForProduct === 'function') {
            launchCredoCheckoutForProduct(targetProd, cardCredoInstBtn.querySelector('span:last-child'));
          }
          return;
        }
        const cardTbcInstBtn = e.target.closest('[data-card-tbc-inst]');
        if (cardTbcInstBtn) {
          e.preventDefault();
          e.stopPropagation();
          const prodId = cardTbcInstBtn.getAttribute('data-card-tbc-inst');
          const targetProd = productsList.find((p) => p.id === prodId);
          if (targetProd && typeof launchTbcInstallmentForProduct === 'function') {
            launchTbcInstallmentForProduct(targetProd, cardTbcInstBtn.querySelector('span:last-child'));
          }
          return;
        }

        const quickOrderBtn = e.target.closest('[data-quick-order-id]');
        if (quickOrderBtn) {
          e.stopPropagation();
          const prodId = quickOrderBtn.getAttribute('data-quick-order-id');
          openQuickOrderModal(prodId);
          return;
        }
        if (e.target.closest('[data-card-pin-label]')) {
          e.stopPropagation();
          return;
        }
        const moveUpBtn = e.target.closest('[data-card-move-up-id]');
        if (moveUpBtn) {
          e.stopPropagation();
          const prodId = moveUpBtn.getAttribute('data-card-move-up-id');
          const idx = productsList.findIndex((p) => p.id === prodId);
          if (idx > 0) {
            const temp = productsList[idx - 1];
            productsList[idx - 1] = productsList[idx];
            productsList[idx] = temp;
            renderProducts();
            if (typeof renderCpProductsList === 'function') renderCpProductsList();
            saveStateEverywhere({ immediate: true });
            showCpToast('⬆️ ნივთი გადაადგილდა წინ!');
          }
          return;
        }
        const moveDownBtn = e.target.closest('[data-card-move-down-id]');
        if (moveDownBtn) {
          e.stopPropagation();
          const prodId = moveDownBtn.getAttribute('data-card-move-down-id');
          const idx = productsList.findIndex((p) => p.id === prodId);
          if (idx !== -1 && idx < productsList.length - 1) {
            const temp = productsList[idx + 1];
            productsList[idx + 1] = productsList[idx];
            productsList[idx] = temp;
            renderProducts();
            if (typeof renderCpProductsList === 'function') renderCpProductsList();
            saveStateEverywhere({ immediate: true });
            showCpToast('⬇️ ნივთი გადაადგილდა უკან!');
          }
          return;
        }
        const quickEditBtn = e.target.closest('[data-quick-edit-id]');
        if (quickEditBtn) {
          e.stopPropagation();
          const prodId = quickEditBtn.getAttribute('data-quick-edit-id');
          openProductModal(prodId);
          openInlineProductEditor();
          return;
        }
        const cardDeleteBtn = e.target.closest('[data-card-delete-id]');
        if (cardDeleteBtn) {
          e.stopPropagation();
          const prodId = cardDeleteBtn.getAttribute('data-card-delete-id');
          const prod = productsList.find((p) => p.id === prodId);
          if (!prod) return;
          const label = prod.name || prod.id;
          if (!confirm(`ნამდვილად გსურთ განცხადების წაშლა?\n\n„${label}“`)) return;
          productsList = productsList.filter((p) => p.id !== prodId);
          saveStateEverywhere({ immediate: true });
          preserveScroll(() => renderProducts());
          if (typeof renderCpProductsList === 'function') renderCpProductsList();
          showCpToast('🗑️ განცხადება წაიშალა!');
          return;
        }
        const card = e.target.closest('[data-product-id]');
        if (card) {
          openProductModal(card.getAttribute('data-product-id'));
        }
      });

      productGridEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          const card = e.target.closest('[data-product-id]');
          if (card) {
            e.preventDefault();
            openProductModal(card.getAttribute('data-product-id'));
          }
        }
      });

      // Wishlist button on Product Detail Modal
      const modalWishlistBtn = document.getElementById('modal-wishlist-btn');
      if (modalWishlistBtn) {
        modalWishlistBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (activeModalProduct) {
            toggleWishlistProduct(activeModalProduct.id, e);
          }
        });
      }

      // =========================================================================
      // 1-CLICK QUICK ORDER MODAL CONTROLLER (⚡ სწრაფი შეკვეთა 1 დაჭერით)
      // =========================================================================
      const quickOrderBackdrop = document.getElementById('quick-order-modal-backdrop');
      const closeQuickOrderBtn = document.getElementById('close-quick-order-modal-btn');
      const quickOrderForm = document.getElementById('quick-order-form');
      const modalQuickOrderBtn = document.getElementById('modal-quick-order-btn');
      const qoPaymentMethodSelect = document.getElementById('qo-payment-method');
      const qoInstallmentCalcBox = document.getElementById('qo-installment-calc-box');
      const qoInstallmentMonthlyEl = document.getElementById('qo-installment-monthly-amount');
      let quickOrderTargetProduct = null;
      let selectedInstallmentMonths = 4;

      function syncPaymentDropdownWithBankConfig() {
        if (!qoPaymentMethodSelect) return;
        const cfg = typeof getBankConfig === 'function' ? getBankConfig() : {};
        Array.from(qoPaymentMethodSelect.options).forEach((opt) => {
          const v = opt.value || '';
          if (v.includes('BOG')) {
            opt.hidden = cfg.bogEnabled === false;
            opt.disabled = cfg.bogEnabled === false;
          } else if (v.includes('TBC')) {
            opt.hidden = cfg.tbcEnabled === false;
            opt.disabled = cfg.tbcEnabled === false;
          } else if (v.includes('Credo')) {
            opt.hidden = cfg.credoEnabled === false;
            opt.disabled = cfg.credoEnabled === false;
          }
        });
      }

      function resolveSelectedBankDetails(val) {
        const cfg = typeof getBankConfig === 'function' ? getBankConfig() : {};
        if (val.includes('BOG')) {
          return {
            bankName: '🟧 საქართველოს ბანკი (BOG)',
            clientId: cfg.bogClientId,
            iban: cfg.bogIban,
            url: cfg.bogUrl,
            script: cfg.bogScript,
            receiverName: cfg.receiverName || 'გოჩა იასეშვილი',
            btnLabel: '🟧 საქართველოს ბანკის ონლაინ გვერდზე გადასვლა',
          };
        }
        if (val.includes('TBC')) {
          return {
            bankName: '🟦 თიბისი ბანკი (TBC)',
            clientId: cfg.tbcClientId,
            iban: cfg.tbcIban,
            url: cfg.tbcUrl,
            script: cfg.tbcScript,
            receiverName: cfg.receiverName || 'გოჩა იასეშვილი',
            btnLabel: '🟦 თიბისი ბანკის ონლაინ გვერდზე გადასვლა',
          };
        }
        if (val.includes('Credo')) {
          return {
            bankName: '🟥 კრედო ბანკი (Credo)',
            clientId: cfg.credoClientId,
            iban: '',
            url: cfg.credoUrl,
            script: cfg.credoScript,
            receiverName: cfg.receiverName || 'გოჩა იასეშვილი',
            btnLabel: '🟥 კრედო ბანკის განვადების გვერდზე გადასვლა',
          };
        }
        if (val.includes('Visa') || val.includes('ბარათით') || val.includes('გადარიცხვა')) {
          const combinedIban = [
            cfg.bogIban ? `BOG: ${cfg.bogIban}` : '',
            cfg.tbcIban ? `TBC: ${cfg.tbcIban}` : '',
          ].filter(Boolean).join('  |  ');
          return {
            bankName: '💳 ბარათით გადახდა / საბანკო გადარიცხვა',
            clientId: '',
            iban: combinedIban,
            url: cfg.cardUrl || cfg.bogUrl || cfg.tbcUrl || '',
            script: '',
            receiverName: cfg.receiverName || 'გოჩა იასეშვილი',
            btnLabel: '💳 ბარათით ონლაინ გადახდის გვერდზე გადასვლა',
          };
        }
        return null;
      }

      function updateQoInstallmentCalculator() {
        if (!qoPaymentMethodSelect || !qoInstallmentCalcBox) return;
        const val = qoPaymentMethodSelect.value || '';
        const isInstallment =
          val.includes('BOG') ||
          (val.includes('TBC') && !val.includes('ბარათით')) ||
          val.includes('Credo') ||
          val.includes('განვადება') ||
          val.includes('ნაწილ-ნაწილ') ||
          val.includes('განაწილება');

        if (isInstallment) {
          qoInstallmentCalcBox.classList.remove('hidden');
          const rawPrice = Number(quickOrderTargetProduct && quickOrderTargetProduct.newPrice) || 0;
          const monthly = selectedInstallmentMonths > 0 ? Math.ceil(rawPrice / selectedInstallmentMonths) : rawPrice;
          if (qoInstallmentMonthlyEl) {
            qoInstallmentMonthlyEl.textContent = `${monthly.toLocaleString('ka-GE')} ₾ / თვეში (${selectedInstallmentMonths} თვე)`;
          }
        } else {
          qoInstallmentCalcBox.classList.add('hidden');
        }

        document.querySelectorAll('.qo-inst-month-btn').forEach((btn) => {
          const m = Number(btn.getAttribute('data-inst-months')) || 4;
          if (m === selectedInstallmentMonths) {
            btn.className = 'qo-inst-month-btn px-2 py-1.5 rounded-lg border-2 border-amber-500 bg-amber-500 text-zinc-950 text-[11px] font-black cursor-pointer';
          } else {
            btn.className = 'qo-inst-month-btn px-2 py-1.5 rounded-lg border border-zinc-300 bg-white text-zinc-800 text-[11px] font-extrabold cursor-pointer';
          }
        });

        // Update Live Bank Portal / IBAN / Custom Widget Box
        const portalBox = document.getElementById('qo-bank-live-portal-box');
        const portalTitle = document.getElementById('qo-bank-portal-title');
        const merchantBadge = document.getElementById('qo-bank-merchant-badge');
        const ibanRow = document.getElementById('qo-bank-iban-row');
        const ibanText = document.getElementById('qo-bank-iban-text');
        const receiverText = document.getElementById('qo-bank-receiver-text');
        const directUrlBtn = document.getElementById('qo-bank-direct-url-btn');
        const directUrlLabel = document.getElementById('qo-bank-direct-url-label');
        const customWidgetSlot = document.getElementById('qo-bank-custom-widget-slot');

        const info = resolveSelectedBankDetails(val);
        const hasAnyBankData = Boolean(info && (info.iban || info.url || info.script || info.clientId));

        if (portalBox && info && hasAnyBankData) {
          portalBox.classList.remove('hidden');
          if (portalTitle) portalTitle.textContent = info.bankName;

          if (merchantBadge) {
            if (info.clientId) {
              merchantBadge.textContent = `ID: ${info.clientId}`;
              merchantBadge.classList.remove('hidden');
            } else {
              merchantBadge.classList.add('hidden');
            }
          }

          if (ibanRow && ibanText) {
            if (info.iban) {
              ibanRow.classList.remove('hidden');
              ibanText.textContent = info.iban;
              if (receiverText) receiverText.textContent = info.receiverName;
            } else {
              ibanRow.classList.add('hidden');
            }
          }

          const bogInstantBtn = document.getElementById('qo-bog-instant-checkout-btn');
          const submitBtnLbl = document.getElementById('qo-submit-btn-label');
          const isBogSelected = val.includes('BOG') || val.includes('Visa') || val.includes('ბარათით');
          if (bogInstantBtn) {
            if (isBogSelected) {
              bogInstantBtn.classList.remove('hidden');
            } else {
              bogInstantBtn.classList.add('hidden');
            }
          }
          if (submitBtnLbl) {
            submitBtnLbl.textContent = isBogSelected
              ? '🟧 საქართველოს ბანკით გადახდაზე გადასვლა'
              : 'შეკვეთის / განვადების გაგზავნა';
          }

          if (directUrlBtn) {
            if (info.url) {
              directUrlBtn.href = info.url;
              if (directUrlLabel) directUrlLabel.textContent = info.btnLabel;
              directUrlBtn.classList.remove('hidden');
            } else {
              directUrlBtn.classList.add('hidden');
            }
          }

          if (customWidgetSlot) {
            if (info.script) {
              customWidgetSlot.innerHTML = info.script;
              customWidgetSlot.classList.remove('hidden');
            } else {
              customWidgetSlot.innerHTML = '';
              customWidgetSlot.classList.add('hidden');
            }
          }
        } else if (portalBox) {
          portalBox.classList.add('hidden');
        }
      }

      const qoCopyIbanBtn = document.getElementById('qo-copy-iban-btn');
      if (qoCopyIbanBtn) {
        qoCopyIbanBtn.addEventListener('click', () => {
          const ibanEl = document.getElementById('qo-bank-iban-text');
          const rawText = ibanEl ? ibanEl.textContent.trim() : '';
          if (!rawText) return;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(rawText).catch(() => { });
          }
          qoCopyIbanBtn.textContent = '✅ დაკოპირდა!';
          setTimeout(() => {
            qoCopyIbanBtn.textContent = '📋 ანგარიშის კოპირება';
          }, 2200);
        });
      }

      if (qoPaymentMethodSelect) {
        qoPaymentMethodSelect.addEventListener('change', updateQoInstallmentCalculator);
      }

      document.querySelectorAll('.qo-inst-month-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedInstallmentMonths = Number(btn.getAttribute('data-inst-months')) || 4;
          updateQoInstallmentCalculator();
        });
      });

      function openQuickOrderModal(productId) {
        const prod = productsList.find((p) => p.id === productId) || activeModalProduct;
        if (!prod || !quickOrderBackdrop) return;
        quickOrderTargetProduct = prod;
        const loc = getLocalizedProduct(prod, currentLang);

        const imgEl = document.getElementById('qo-product-img');
        const nameEl = document.getElementById('qo-product-name');
        const priceEl = document.getElementById('qo-product-price');
        const oldPriceEl = document.getElementById('qo-product-old-price');
        const errEl = document.getElementById('qo-error-msg');

        if (imgEl) imgEl.src = getProductImageSrc(prod, activeThemeColor);
        if (nameEl) nameEl.textContent = loc.name;
        if (priceEl) priceEl.textContent = formatGel(prod.newPrice);
        if (oldPriceEl) oldPriceEl.textContent = formatGel(prod.oldPrice);
        if (errEl) errEl.classList.add('hidden');

        syncPaymentDropdownWithBankConfig();
        updateQoInstallmentCalculator();

        try {
          const savedName = localStorage.getItem('vv_qo_name') || '';
          const savedPhone = localStorage.getItem('vv_qo_phone') || '';
          const savedAddr = localStorage.getItem('vv_qo_addr') || '';
          const nInp = document.getElementById('qo-customer-name');
          const pInp = document.getElementById('qo-customer-phone');
          const aInp = document.getElementById('qo-customer-address');
          if (nInp && !nInp.value && savedName) nInp.value = savedName;
          if (pInp && !pInp.value && savedPhone) pInp.value = savedPhone;
          if (aInp && !aInp.value && savedAddr) aInp.value = savedAddr;
        } catch (e) { }

        quickOrderBackdrop.classList.remove('hidden');
        if (typeof fbq === 'function') {
          fbq('track', 'InitiateCheckout', {
            value: Number(prod.newPrice ?? prod.price ?? 0) || 0,
            currency: 'GEL'
          });
        }
        setTimeout(() => {
          const pInp = document.getElementById('qo-customer-phone');
          if (pInp) pInp.focus();
        }, 80);
      }

      function closeQuickOrderModal() {
        if (quickOrderBackdrop) {
          quickOrderBackdrop.classList.add('hidden');
        }
      }

      async function launchBogCheckoutForProduct(prod, statusEl) {
        if (!prod) return false;
        if (typeof fbq === 'function') {
          fbq('track', 'InitiateCheckout', {
            value: Number(prod.newPrice ?? prod.price ?? 0) || 0,
            currency: 'GEL'
          });
        }
        const bankCfg = typeof getBankConfig === 'function' ? getBankConfig() : {};
        const clientId = bankCfg.bogClientId || '10000576';
        const clientSecret = '';
        const rawPrice = Math.max(1, Number(prod.newPrice) || 1);
        const origText = statusEl ? statusEl.textContent : '';
        try {
          if (statusEl) statusEl.textContent = '🏦 იხსნება საქართველოს ბანკის გვერდი...';
          const bogRes = await fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              clientId,
              clientSecret,
              productName: prod.name,
              productId: prod.id,
              amount: rawPrice,
              months: selectedInstallmentMonths,
              originUrl: window.location.origin,
            }),
          });
          const bogJson = await bogRes.json();
          if (statusEl) statusEl.textContent = origText;
          if (bogJson && bogJson.ok && bogJson.redirectUrl) {
            closeQuickOrderModal();
            window.location.href = bogJson.redirectUrl;
            return true;
          } else {
            alert((bogJson && bogJson.error) || 'საქართველოს ბანკთან დაკავშირება ვერ მოხერხდა.');
            return true;
          }
        } catch (err) {
          if (statusEl) statusEl.textContent = origText;
          alert('საქართველოს ბანკის გვერდთან კავშირის შეცდომა.');
          return true;
        }
      }
      window.launchBogCheckoutForProduct = launchBogCheckoutForProduct;

      const BOG_MONTH_FACTORS = {
        3: 0.34050769, 4: 0.25809231, 5: 0.20866154, 6: 0.17572308, 7: 0.1522, 8: 0.13456923,
        9: 0.12087692, 10: 0.10992308, 11: 0.10096923, 12: 0.09350769, 13: 0.0872, 14: 0.0818,
        15: 0.07712308, 16: 0.07304615, 17: 0.06944615, 18: 0.06624615, 19: 0.0634, 20: 0.06083077,
        21: 0.05850769, 22: 0.0564, 23: 0.05449231, 24: 0.05273846, 25: 0.05112308, 26: 0.04963077,
        27: 0.04826154, 28: 0.04698462, 29: 0.04581538, 30: 0.04470769, 31: 0.04367692, 32: 0.04272308,
        33: 0.04183077, 34: 0.04098462, 35: 0.04018462, 36: 0.03943077, 37: 0.03872308, 38: 0.03806154,
        39: 0.03743077, 40: 0.03683077, 41: 0.03626154, 42: 0.03572308, 43: 0.03521538, 44: 0.03473846,
        45: 0.03426154, 46: 0.03383077, 47: 0.0334, 48: 0.033
      };

      let activeBogInstProduct = null;
      let activeBogInstDiscounts = [];
      let activeBogInstMonth = 3;

      function computeBogMonthlyForMonth(priceGel, monthNum) {
        const m = Math.min(48, Math.max(3, Number(monthNum) || 3));
        const found = activeBogInstDiscounts.find((d) => Number(d.month) === m);
        if (found && found.amount) {
          return Number(found.amount).toFixed(2);
        }
        const factor = BOG_MONTH_FACTORS[m] || (1 / m) * 1.12;
        return (Math.max(1, Number(priceGel) || 1) * factor).toFixed(2);
      }

      function updateBogInstModalUi(monthVal) {
        const m = Math.min(48, Math.max(3, Number(monthVal) || 3));
        activeBogInstMonth = m;
        const inpEl = document.getElementById('bog-inst-months-input');
        const sliderEl = document.getElementById('bog-inst-months-slider');
        const monthlyEl = document.getElementById('bog-inst-monthly-amount');
        if (inpEl && Number(inpEl.value) !== m) inpEl.value = String(m);
        if (sliderEl && Number(sliderEl.value) !== m) sliderEl.value = String(m);
        const priceGel = activeBogInstProduct ? Math.max(1, Number(activeBogInstProduct.newPrice) || 1) : 650;
        if (monthlyEl) {
          monthlyEl.textContent = computeBogMonthlyForMonth(priceGel, m) + '₾';
        }
      }

      async function openBogInstallmentCalculatorModal(prod) {
        if (!prod) return false;
        const gateRes = await askInstallmentPhone(prod, 'საქართველოს ბანკი');
        if (!gateRes) return false;
        activeBogInstProduct = prod;
        activeBogInstDiscounts = [];
        activeBogInstMonth = 3;
        updateBogInstModalUi(3);

        const phoneEl = document.getElementById('bog-inst-customer-phone');
        const nameEl = document.getElementById('bog-inst-customer-name');
        try {
          const savedPh = gateRes.phone || localStorage.getItem('vv_customer_phone') || '';
          const savedName = gateRes.name || localStorage.getItem('vv_customer_name') || '';
          if (phoneEl && savedPh) phoneEl.value = savedPh;
          if (nameEl && savedName) nameEl.value = savedName;
        } catch (e) { }
        const modalEl = document.getElementById('bog-installment-calc-modal');
        if (modalEl) modalEl.classList.remove('hidden');
        if (typeof fbq === 'function') {
          fbq('track', 'InitiateCheckout', {
            value: Number(prod.newPrice ?? prod.price ?? 0) || 0,
            currency: 'GEL'
          });
        }

        // Fetch live BOG installment table in background to ensure 100% exact BOG numbers
        try {
          const bankCfg = typeof getBankConfig === 'function' ? getBankConfig() : {};
          const clientId = bankCfg.bogClientId || '10000576';
          const rawPrice = Math.max(1, Number(prod.newPrice) || 1);
          const res = await fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'calculate_installment',
              clientId,
              amount: rawPrice,
            }),
          });
          const data = await res.json();
          if (data && Array.isArray(data.discounts) && data.discounts.length > 0) {
            activeBogInstDiscounts = data.discounts;
            updateBogInstModalUi(activeBogInstMonth);
          }
        } catch (e) { }
        return true;
      }
      window.openBogInstallmentCalculatorModal = openBogInstallmentCalculatorModal;

      // =========================================================================
      // APPROVED INSTALLMENTS, REJECTIONS & STATISTICS SYSTEM (🔔📊)
      // =========================================================================
      let allSalesNotifications = [];
      let knownSaleStates = new Map();
      let salesInitialLoadDone = false;
      let activeSalesFilter = 'all';

      function playSaleApprovedChime(isReject = false) {
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          const ctx = new AudioCtx();
          const notes = isReject ? [440, 349.23, 293.66] : [523.25, 659.25, 783.99, 1046.5];
          notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = isReject ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.12);
            gain.gain.setValueAtTime(0.18, ctx.currentTime + idx * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.12 + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + idx * 0.12);
            osc.stop(ctx.currentTime + idx * 0.12 + 0.36);
          });
        } catch (e) { }
      }

      function renderSalesNotificationsModalList() {
        const listEl = document.getElementById('sales-notifications-list');
        const badgeEl = document.getElementById('toolbar-sales-unread-badge');
        const unreadCount = allSalesNotifications.filter((s) => s.unread).length;
        if (badgeEl) {
          if (unreadCount > 0) {
            badgeEl.textContent = String(unreadCount);
            badgeEl.classList.remove('hidden');
          } else {
            badgeEl.classList.add('hidden');
          }
        }

        // Update 4-Card Live Statistics
        const totalCount = allSalesNotifications.length;
        const approvedItems = allSalesNotifications.filter((s) => s.status === 'approved' || !s.status);
        const rejectedItems = allSalesNotifications.filter((s) => s.status === 'rejected');
        const startedItems = allSalesNotifications.filter((s) => s.status === 'started');
        const approvedSum = approvedItems.reduce((acc, s) => acc + (Number(s.amount) || 0), 0);

        const elTotal = document.getElementById('stat-total-attempts');
        const elAppCount = document.getElementById('stat-approved-count');
        const elAppSum = document.getElementById('stat-approved-sum');
        const elRejCount = document.getElementById('stat-rejected-count');
        const elStartCount = document.getElementById('stat-started-count');
        if (elTotal) elTotal.textContent = String(totalCount);
        if (elAppCount) elAppCount.textContent = String(approvedItems.length);
        if (elAppSum) elAppSum.textContent = `ჯამი: ${approvedSum} ₾`;
        if (elRejCount) elRejCount.textContent = String(rejectedItems.length);
        if (elStartCount) elStartCount.textContent = String(startedItems.length);

        // Highlight active filter tab
        document.querySelectorAll('[data-sales-filter]').forEach((btn) => {
          const f = btn.getAttribute('data-sales-filter');
          if (f === activeSalesFilter) {
            btn.className = 'px-3 py-1.5 rounded-xl bg-zinc-900 text-white text-xs font-extrabold cursor-pointer';
          } else {
            btn.className = 'px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-zinc-700 text-xs font-extrabold cursor-pointer';
          }
        });

        if (!listEl) return;
        const filtered =
          activeSalesFilter === 'all'
            ? allSalesNotifications
            : allSalesNotifications.filter((s) => (s.status || 'approved') === activeSalesFilter);

        if (filtered.length === 0) {
          listEl.innerHTML = `
              <div class="rounded-2xl bg-white border border-zinc-200 p-8 text-center space-y-2">
                <div class="text-3xl">📊</div>
                <div class="text-sm font-black text-zinc-900">ამ კატეგორიაში ჩანაწერი ჯერ არ არის</div>
                <div class="text-xs text-zinc-500">როგორც კი მომხმარებელი განვადებას შეავსებს (დაუმტკიცდება ან უარი მოუვა), მაშინვე გამოჩნდება აქ!</div>
              </div>
            `;
          return;
        }

        listEl.innerHTML = filtered
          .map((s) => {
            const st = s.status || 'approved';
            const isCredo = s.bank === 'credo';
            const isTbc = s.bank === 'tbc';
            const isInst = s.mode !== 'card';
            const bankBadge = isCredo
              ? '<span class="px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-black">კრედო ბანკი</span>'
              : isTbc
                ? '<span class="px-2 py-0.5 rounded-md bg-sky-600 text-white text-[10px] font-black">თიბისი ბანკი</span>'
                : '<span class="px-2 py-0.5 rounded-md bg-[#FE5F00] text-white text-[10px] font-black">საქართველოს ბანკი</span>';

            let statusBadge = '';
            let borderClass = 'border-zinc-200';
            if (st === 'rejected') {
              statusBadge = '<span class="px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-black">❌ ბანკის უარი / არ დამტკიცდა</span>';
              borderClass = s.unread ? 'border-rose-500 bg-rose-50/30' : 'border-rose-200';
            } else if (st === 'started') {
              statusBadge = '<span class="px-2 py-0.5 rounded-md bg-amber-500 text-zinc-950 text-[10px] font-black">⏳ განაცხადი გაიხსნა (ავსებს ბანკში)</span>';
              borderClass = 'border-amber-300 bg-amber-50/20';
            } else {
              statusBadge = isInst
                ? '<span class="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-black">✅ განვადება დამტკიცდა</span>'
                : '<span class="px-2 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-black">💳 ბარათით გადახდილია</span>';
              borderClass = s.unread ? 'border-emerald-500 bg-emerald-50/20' : 'border-emerald-200';
            }

            const dateStr = (s.updatedAt || s.createdAt)
              ? new Date(s.updatedAt || s.createdAt).toLocaleString('ka-GE', { timeZone: 'Asia/Tbilisi' })
              : '';
            const phoneClean = String(s.customerPhone || '').replace(/[^0-9+]/g, '');
            const historyCount = Array.isArray(s.history) ? s.history.length : 0;
            return `
                <div data-open-sale-detail="${s.id}" class="rounded-2xl bg-white border-2 ${borderClass} hover:border-amber-400 hover:shadow-md transition p-4 shadow-xs space-y-2.5 cursor-pointer">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-1.5">
                      ${statusBadge}
                      ${bankBadge}
                      ${s.months ? `<span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-black">${s.months} თვე</span>` : ''}
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-[11px] font-semibold text-zinc-400">${dateStr}</span>
                      <button type="button" data-del-sale-id="${s.id}" class="text-xs text-rose-500 hover:text-rose-700 font-black px-1.5 py-0.5 rounded hover:bg-rose-50 cursor-pointer" title="წაშლა">✕</button>
                    </div>
                  </div>
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                    <div>
                      <div class="text-sm sm:text-base font-black text-zinc-950">${s.productName || 'პროდუქტი'}</div>
                      ${s.customerName ? `<div class="text-xs font-extrabold text-zinc-800 mt-0.5">👤 ${s.customerName}</div>` : ''}
                      ${s.customerPhone
                ? `<div class="text-xs font-extrabold ${st === 'rejected' ? 'text-rose-700' : 'text-emerald-800'} mt-0.5">📞 მყიდველის ტელეფონი: <span class="font-mono-num">${s.customerPhone}</span></div>`
                : '<div class="text-[11px] text-zinc-500">ტელეფონის ნომერი მითითებული არ არის</div>'}
                      ${st === 'rejected' && s.rejectReason ? `<div class="text-[11px] font-bold text-rose-600 mt-0.5">მიზეზი: ${s.rejectReason}</div>` : ''}
                      ${s.notes ? `<div class="text-[11px] font-semibold text-amber-800 bg-amber-50 inline-block px-2 py-0.5 rounded mt-1">📝 ${s.notes}</div>` : ''}
                    </div>
                    <div class="text-left sm:text-right">
                      <div class="text-lg sm:text-xl font-black ${st === 'rejected' ? 'text-rose-600 line-through' : 'text-emerald-700'} font-mono-num">${Number(s.amount) || 0} ₾</div>
                    </div>
                  </div>
                  <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-100">
                    <button type="button" data-open-sale-detail="${s.id}" class="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-2xs">
                      <span>🔍</span>
                      <span>დეტალები${historyCount ? ` (${historyCount})` : ''}</span>
                    </button>
                    ${s.diloTrackingCode ? `
                      <button type="button" data-dilo-track-code="${s.diloTrackingCode}" class="px-2.5 py-1.5 rounded-xl bg-orange-100 hover:bg-orange-200 text-orange-950 text-xs font-black flex items-center gap-1.5 border border-orange-300 cursor-pointer" title="ამანათის თვალთვალი">
                        <span>📦 Dilo:</span>
                        <span class="font-mono font-black text-orange-700">${s.diloTrackingCode}</span>
                        <span class="text-[10px] bg-orange-500 text-white px-1 rounded">თვალთვალი</span>
                      </button>
                    ` : ''}
                    <button type="button" data-dilo-dispatch-id="${s.id}" class="px-3 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-2xs">
                      <span>🚚</span>
                      <span>Dilo.ge-ზე გაფორმება & კოდი</span>
                    </button>
                    ${phoneClean ? `
                      <a href="tel:${phoneClean}" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5">
                        📞 დარეკვა: ${s.customerPhone}
                      </a>
                      <a href="https://wa.me/${phoneClean.replace(/^0/, '995').replace(/^5/, '9955')}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-extrabold flex items-center gap-1.5">
                        💬 WhatsApp
                      </a>
                    ` : ''}
                  </div>
                </div>
              `;
          })
          .join('');
      }

      function isOwnerSalesSession() {
        try {
          if (document.body.classList.contains('customer-view-mode')) return false;
          return true;
        } catch (e) {
          return false;
        }
      }

      async function fetchSalesNotifications(playAlertOnNew = true) {
        if (!isOwnerSalesSession()) return;
        let incoming = null;
        try {
          const res = await fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Iyidebaa-Owner': '1' },
            body: JSON.stringify({ action: 'get_sales_notifications' }),
          });
          if (res.ok) {
            const data = await res.json();
            if (data && Array.isArray(data.sales)) {
              incoming = data.sales;
            }
          }
        } catch (e) { }

        // Rock-solid fallback to saved sales-notifications.json so history is NEVER lost or blank
        if (!Array.isArray(incoming)) {
          try {
            const fbRes = await fetch('/sales-notifications.json?t=' + Date.now(), { cache: 'no-store' });
            if (fbRes.ok) {
              const fbData = await fbRes.json();
              if (fbData && Array.isArray(fbData.sales)) {
                incoming = fbData.sales;
              }
            }
          } catch (e) { }
        }

        if (!Array.isArray(incoming)) return;
        try {
          let foundNewEvent = null;
          incoming.forEach((item) => {
            if (!item || !item.id) return;
            const prevStatus = knownSaleStates.get(item.id);
            const currStatus = item.status || 'approved';
            if (prevStatus !== currStatus) {
              knownSaleStates.set(item.id, currStatus);
              if (salesInitialLoadDone && item.unread) {
                foundNewEvent = item;
              }
            }
          });
          salesInitialLoadDone = true;
          allSalesNotifications = incoming;
          renderSalesNotificationsModalList();

          if (foundNewEvent && playAlertOnNew) {
            const st = foundNewEvent.status || 'approved';
            playSaleApprovedChime(st === 'rejected');
            if (typeof showWishlistToast === 'function') {
              if (st === 'rejected') {
                showWishlistToast(`❌ ბანკის უარი განვადებაზე: ${foundNewEvent.productName} (${foundNewEvent.amount} ₾)`);
              } else if (st === 'started') {
                showWishlistToast(`⏳ მომხმარებელმა დაიწყო განვადება: ${foundNewEvent.productName}`);
              } else {
                showWishlistToast(`🎉 განვადება დამტკიცდა! ${foundNewEvent.productName} (${foundNewEvent.amount} ₾)`);
              }
            }
          }
        } catch (e) { }
      }

      function openSalesNotificationsModal() {
        const modalEl = document.getElementById('sales-notifications-modal');
        if (modalEl) modalEl.classList.remove('hidden');
        fetchSalesNotifications(false);
        fetch('/api/bog-pay', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Iyidebaa-Owner': '1' },
          body: JSON.stringify({ action: 'mark_sales_read' }),
        })
          .then((r) => r.json())
          .then((d) => {
            if (d && Array.isArray(d.sales)) {
              allSalesNotifications = d.sales;
              renderSalesNotificationsModalList();
            }
          })
          .catch(() => { });
      }
      window.openSalesNotificationsModal = openSalesNotificationsModal;

      const toolbarSalesBtn = document.getElementById('toolbar-sales-notifications-btn');
      if (toolbarSalesBtn) {
        toolbarSalesBtn.addEventListener('click', openSalesNotificationsModal);
      }
      const closeSalesModalBtn = document.getElementById('close-sales-notifications-modal-btn');
      const closeSalesFooterBtn = document.getElementById('close-sales-notifications-footer-btn');
      const salesModalBackdrop = document.getElementById('sales-notifications-modal');
      if (closeSalesModalBtn && salesModalBackdrop) {
        closeSalesModalBtn.addEventListener('click', () => salesModalBackdrop.classList.add('hidden'));
      }
      if (closeSalesFooterBtn && salesModalBackdrop) {
        closeSalesFooterBtn.addEventListener('click', () => salesModalBackdrop.classList.add('hidden'));
      }
      if (salesModalBackdrop) {
        salesModalBackdrop.addEventListener('click', (e) => {
          if (e.target === salesModalBackdrop) salesModalBackdrop.classList.add('hidden');
        });
      }
      const salesFilterTabsEl = document.getElementById('sales-filter-tabs');
      if (salesFilterTabsEl) {
        salesFilterTabsEl.addEventListener('click', (e) => {
          const fBtn = e.target.closest('[data-sales-filter]');
          if (!fBtn) return;
          activeSalesFilter = fBtn.getAttribute('data-sales-filter') || 'all';
          renderSalesNotificationsModalList();
        });
      }
      const salesSummaryCardsEl = document.getElementById('sales-summary-cards');
      if (salesSummaryCardsEl) {
        salesSummaryCardsEl.addEventListener('click', (e) => {
          const cBtn = e.target.closest('[data-sales-filter]');
          if (!cBtn) return;
          activeSalesFilter = cBtn.getAttribute('data-sales-filter') || 'all';
          renderSalesNotificationsModalList();
        });
      }
      const refreshSalesBtn = document.getElementById('refresh-sales-notifications-btn');
      if (refreshSalesBtn) {
        refreshSalesBtn.addEventListener('click', () => fetchSalesNotifications(true));
      }
      const testSaleBtn = document.getElementById('test-sale-notification-btn');
      if (testSaleBtn) {
        testSaleBtn.addEventListener('click', async () => {
          testSaleBtn.textContent = '⏳...';
          try {
            const r = await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                action: 'record_sale_event',
                bank: 'bog',
                mode: 'installment',
                status: 'approved',
                productName: '[ტესტი] კარაოკე დინამიკი 2 მიკროფონით',
                amount: 650,
                months: 12,
                customerPhone: '551 58 85 79',
              }),
            });
            const d = await r.json();
            if (d && Array.isArray(d.sales)) {
              allSalesNotifications = d.sales;
              renderSalesNotificationsModalList();
              playSaleApprovedChime(false);
              if (typeof showWishlistToast === 'function') {
                showWishlistToast('✅ დამტკიცების ტესტ-შეტყობინება მოვიდა!');
              }
            }
          } catch (e) { }
          testSaleBtn.textContent = '🔔 ტესტი: ✅ დამტკიცდა';
        });
      }
      const testRejectBtn = document.getElementById('test-reject-notification-btn');
      if (testRejectBtn) {
        testRejectBtn.addEventListener('click', async () => {
          testRejectBtn.textContent = '⏳...';
          try {
            const r = await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                action: 'record_sale_event',
                bank: 'bog',
                mode: 'installment',
                status: 'rejected',
                productName: '[ტესტი] კარაოკე დინამიკი 2 მიკროფონით',
                amount: 650,
                months: 12,
                customerPhone: '551 58 85 79',
              }),
            });
            const d = await r.json();
            if (d && Array.isArray(d.sales)) {
              allSalesNotifications = d.sales;
              renderSalesNotificationsModalList();
              playSaleApprovedChime(true);
              if (typeof showWishlistToast === 'function') {
                showWishlistToast('❌ ბანკის უარის ტესტ-შეტყობინება მოვიდა!');
              }
            }
          } catch (e) { }
          testRejectBtn.textContent = '🔔 ტესტი: ❌ უარი';
        });
      }
      const clearAllSalesBtn = document.getElementById('clear-all-sales-stats-btn');
      if (clearAllSalesBtn) {
        clearAllSalesBtn.addEventListener('click', async () => {
          try {
            const r = await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'X-Iyidebaa-Owner': '1' },
              body: JSON.stringify({ action: 'clear_all_sales_notifications' }),
            });
            const d = await r.json();
            if (d && Array.isArray(d.sales)) {
              allSalesNotifications = [];
              renderSalesNotificationsModalList();
            }
          } catch (e) { }
        });
      }
      const salesListEl = document.getElementById('sales-notifications-list');
      if (salesListEl) {
        salesListEl.addEventListener('click', async (e) => {
          // Delete sale notification
          const delBtn = e.target.closest('[data-del-sale-id]');
          if (delBtn) {
            const saleId = delBtn.getAttribute('data-del-sale-id');
            try {
              const r = await fetch('/api/bog-pay', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-Iyidebaa-Owner': '1' },
                body: JSON.stringify({ action: 'delete_sale_notification', saleId }),
              });
              const d = await r.json();
              if (d && Array.isArray(d.sales)) {
                allSalesNotifications = d.sales;
                renderSalesNotificationsModalList();
              }
            } catch (err) { }
            return;
          }

          // Open Dilo Dispatch modal
          const dispatchBtn = e.target.closest('[data-dilo-dispatch-id]');
          if (dispatchBtn) {
            const sId = dispatchBtn.getAttribute('data-dilo-dispatch-id');
            openDiloDispatchModal(sId);
            return;
          }

          // Track specific Dilo parcel code
          const trackBtn = e.target.closest('[data-dilo-track-code]');
          if (trackBtn) {
            const code = trackBtn.getAttribute('data-dilo-track-code');
            openDiloTrackingModal(code);
            return;
          }

          // Ignore other explicit links unless it's the detail button/card
          const clickedLink = e.target.closest('a');
          if (clickedLink) return;

          const detailTarget = e.target.closest('[data-open-sale-detail]');
          if (detailTarget) {
            const sId = detailTarget.getAttribute('data-open-sale-detail');
            openSaleDetailModal(sId);
            return;
          }
        });
      }

      const saleDetailModalEl = document.getElementById('sale-detail-modal');
      const saleDetailBodyEl = document.getElementById('sale-detail-body');
      const saleDetailSubtitleEl = document.getElementById('sale-detail-subtitle');
      const closeSaleDetailBtn = document.getElementById('close-sale-detail-modal-btn');
      const closeSaleDetailFooterBtn = document.getElementById('close-sale-detail-footer-btn');
      if (closeSaleDetailBtn && saleDetailModalEl) {
        closeSaleDetailBtn.addEventListener('click', () => saleDetailModalEl.classList.add('hidden'));
      }
      if (closeSaleDetailFooterBtn && saleDetailModalEl) {
        closeSaleDetailFooterBtn.addEventListener('click', () => saleDetailModalEl.classList.add('hidden'));
      }
      if (saleDetailModalEl) {
        saleDetailModalEl.addEventListener('click', (e) => {
          if (e.target === saleDetailModalEl) saleDetailModalEl.classList.add('hidden');
        });
      }

      function escapeSaleHtml(v) {
        return String(v || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function formatTbilisiDate(iso) {
        if (!iso) return '—';
        try {
          return new Date(iso).toLocaleString('ka-GE', { timeZone: 'Asia/Tbilisi' });
        } catch (e) {
          return String(iso);
        }
      }

      function buildFallbackHistory(s) {
        const st = s.status || 'approved';
        const bankLabel = s.bank === 'credo' ? 'კრედო ბანკი' : s.bank === 'tbc' ? 'თიბისი ბანკი' : 'საქართველოს ბანკი';
        const actorName = s.customerName || (s.customerPhone ? `მყიდველი (${s.customerPhone})` : 'მყიდველი');
        const list = [
          {
            at: s.createdAt || s.updatedAt,
            status: 'started',
            label: '⏳ განაცხადი გაიხსნა ბანკში',
            actor: actorName,
            detail: `${bankLabel}${s.months ? ` • ${s.months} თვე` : ''} • ${Number(s.amount) || 0} ₾`,
          },
        ];
        if (st === 'approved') {
          list.push({
            at: s.updatedAt || s.createdAt,
            status: 'approved',
            label: s.mode === 'card' ? '💳 ბარათით გადახდა დამტკიცდა' : '✅ განვადება დამტკიცდა',
            actor: bankLabel,
            detail: `${Number(s.amount) || 0} ₾${s.months ? ` (${s.months} თვე)` : ''}`,
          });
        } else if (st === 'rejected') {
          list.push({
            at: s.updatedAt || s.createdAt,
            status: 'rejected',
            label: '❌ ბანკის უარი / არ დამტკიცდა',
            actor: bankLabel,
            detail: s.rejectReason || 'ბანკმა განაცხადი არ დაამტკიცა',
          });
        }
        if (s.diloTrackingCode) {
          list.push({
            at: s.updatedAt || s.createdAt,
            status: 'dilo_dispatched',
            label: '🚚 Dilo.ge-ზე გაფორმდა ამანათი',
            actor: 'ადმინი',
            detail: `თრექინგი: ${s.diloTrackingCode}`,
          });
        }
        return list;
      }

      function openSaleDetailModal(saleId) {
        if (!saleDetailModalEl || !saleDetailBodyEl) return;
        const s = allSalesNotifications.find((item) => item.id === saleId || item.orderId === saleId);
        if (!s) return;

        const st = s.status || 'approved';
        const isCredo = s.bank === 'credo';
        const isTbc = s.bank === 'tbc';
        const isInst = s.mode !== 'card';
        const bankLabel = isCredo ? 'კრედო ბანკი' : isTbc ? 'თიბისი ბანკი' : 'საქართველოს ბანკი';
        const bankBadgeClass = isCredo ? 'bg-rose-600' : isTbc ? 'bg-sky-600' : 'bg-[#FE5F00]';
        const phoneClean = String(s.customerPhone || '').replace(/[^0-9+]/g, '');

        let statusText = '✅ განვადება დამტკიცდა';
        let statusPill = 'bg-emerald-600 text-white';
        if (st === 'rejected') {
          statusText = '❌ ბანკის უარი / არ დამტკიცდა';
          statusPill = 'bg-rose-600 text-white';
        } else if (st === 'started') {
          statusText = '⏳ განაცხადი გაიხსნა (ავსებს ბანკში)';
          statusPill = 'bg-amber-500 text-zinc-950';
        } else if (!isInst) {
          statusText = '💳 ბარათით გადახდილია';
          statusPill = 'bg-blue-600 text-white';
        }

        if (saleDetailSubtitleEl) {
          saleDetailSubtitleEl.textContent = `${bankLabel} • ${s.orderId ? `შეკვეთა #${s.orderId}` : `ID: ${s.id}`}`;
        }

        const historyItems = Array.isArray(s.history) && s.history.length > 0 ? s.history : buildFallbackHistory(s);

        const historyHtml = historyItems
          .map((h) => {
            let dotClass = 'bg-amber-500';
            let cardClass = 'border-amber-200 bg-amber-50/40';
            if (h.status === 'approved') {
              dotClass = 'bg-emerald-600';
              cardClass = 'border-emerald-200 bg-emerald-50/50';
            } else if (h.status === 'rejected') {
              dotClass = 'bg-rose-600';
              cardClass = 'border-rose-200 bg-rose-50/50';
            } else if (h.status === 'dilo_dispatched') {
              dotClass = 'bg-orange-500';
              cardClass = 'border-orange-200 bg-orange-50/50';
            } else if (h.status === 'note_updated') {
              dotClass = 'bg-zinc-700';
              cardClass = 'border-zinc-200 bg-zinc-50';
            }
            return `
              <div class="relative pl-6 pb-3 last:pb-0">
                <span class="absolute left-0 top-1.5 w-3 h-3 rounded-full ${dotClass} ring-4 ring-white"></span>
                <div class="rounded-xl border ${cardClass} p-3 space-y-1">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-black text-zinc-950">${escapeSaleHtml(h.label)}</span>
                    <span class="text-[11px] font-semibold text-zinc-500">${formatTbilisiDate(h.at)}</span>
                  </div>
                  <div class="text-xs font-bold text-zinc-700">
                    👤 შემსრულებელი: <span class="text-zinc-950">${escapeSaleHtml(h.actor || 'მომხმარებელი')}</span>
                  </div>
                  ${h.detail ? `<div class="text-xs text-zinc-600">${escapeSaleHtml(h.detail)}</div>` : ''}
                </div>
              </div>
            `;
          })
          .join('');

        saleDetailBodyEl.innerHTML = `
          <div class="rounded-2xl bg-white border-2 border-zinc-200 p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2.5 py-1 rounded-lg ${statusPill} text-xs font-black">${statusText}</span>
                <span class="px-2.5 py-1 rounded-lg ${bankBadgeClass} text-white text-xs font-black">${bankLabel}</span>
                ${s.months ? `<span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-950 text-xs font-black">${s.months} თვე</span>` : ''}
              </div>
              <div class="text-xl font-black ${st === 'rejected' ? 'text-rose-600 line-through' : 'text-emerald-700'} font-mono-num">
                ${Number(s.amount) || 0} ₾
              </div>
            </div>
            <div>
              <div class="text-xs font-bold text-zinc-400">პროდუქტი</div>
              <div class="text-base font-black text-zinc-950">${escapeSaleHtml(s.productName || 'პროდუქტი')}</div>
              ${s.productId ? `<div class="text-[11px] text-zinc-500 font-mono">კოდი / ID: ${escapeSaleHtml(s.productId)}</div>` : ''}
            </div>
            ${s.rejectReason ? `
              <div class="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800 font-bold">
                ❌ ბანკის უარის მიზეზი: ${escapeSaleHtml(s.rejectReason)}
              </div>
            ` : ''}
          </div>

          <div class="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2.5">
            <div class="text-xs font-black text-zinc-900 uppercase tracking-wide">👤 ვინ სცადა / მყიდველის მონაცემები</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div class="rounded-xl bg-stone-50 border border-zinc-200 p-2.5">
                <div class="text-[10px] font-bold text-zinc-400">სახელი / გვარი</div>
                <div class="font-black text-zinc-900 mt-0.5">${escapeSaleHtml(s.customerName || 'ბანკმა არ გადმოსცა / მითითებული არ არის')}</div>
              </div>
              <div class="rounded-xl bg-stone-50 border border-zinc-200 p-2.5">
                <div class="text-[10px] font-bold text-zinc-400">ტელეფონი</div>
                <div class="font-black text-zinc-900 font-mono-num mt-0.5">${escapeSaleHtml(s.customerPhone || 'მითითებული არ არის')}</div>
              </div>
              <div class="rounded-xl bg-stone-50 border border-zinc-200 p-2.5">
                <div class="text-[10px] font-bold text-zinc-400">მისამართი</div>
                <div class="font-bold text-zinc-800 mt-0.5">${escapeSaleHtml(s.recipientAddress || 'მითითებული არ არის')}</div>
              </div>
              <div class="rounded-xl bg-stone-50 border border-zinc-200 p-2.5">
                <div class="text-[10px] font-bold text-zinc-400">შეკვეთის ID / დრო</div>
                <div class="font-mono text-[11px] font-bold text-zinc-700 mt-0.5 break-all">${escapeSaleHtml(s.orderId || s.id)}</div>
                <div class="text-[10px] text-zinc-500 mt-0.5">დაიწყო: ${formatTbilisiDate(s.createdAt)}</div>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2 pt-1">
              ${phoneClean ? `
                <a href="tel:${phoneClean}" class="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5">
                  📞 დარეკვა: ${escapeSaleHtml(s.customerPhone)}
                </a>
                <a href="https://wa.me/${phoneClean.replace(/^0/, '995').replace(/^5/, '9955')}" target="_blank" rel="noopener noreferrer" class="px-3 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-extrabold flex items-center gap-1.5">
                  💬 WhatsApp
                </a>
              ` : ''}
              <button type="button" id="detail-open-dilo-btn" class="px-3 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer">
                🚚 Dilo.ge-ზე გაფორმება & კოდი
              </button>
              ${s.diloTrackingCode ? `
                <button type="button" id="detail-track-dilo-btn" class="px-3 py-2 rounded-xl bg-orange-100 hover:bg-orange-200 text-orange-950 border border-orange-300 text-xs font-black cursor-pointer">
                  📦 თრექინგი: ${escapeSaleHtml(s.diloTrackingCode)}
                </button>
              ` : ''}
            </div>
          </div>

          <div class="rounded-2xl bg-white border border-zinc-200 p-4 space-y-3">
            <div class="text-xs font-black text-zinc-900 uppercase tracking-wide">📜 მოქმედებების ისტორია (ვინ რა გააკეთა)</div>
            <div class="border-l-2 border-zinc-200 ml-1.5 space-y-1">
              ${historyHtml}
            </div>
          </div>

          <div class="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2.5">
            <div class="text-xs font-black text-zinc-900 uppercase tracking-wide">📝 ადმინის შენიშვნა (ვინ დაურეკა / რა შეთანხმდა)</div>
            <textarea id="sale-detail-note-input" rows="2" placeholder="მაგ: დავურეკე, ხვალ ვაგზავნით Dilo-თი..."
              class="w-full rounded-xl border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:outline-none focus:border-amber-500">${escapeSaleHtml(s.notes || '')}</textarea>
            <div class="flex justify-end">
              <button type="button" id="save-sale-detail-note-btn"
                class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-zinc-950 text-xs font-black cursor-pointer">
                💾 შენიშვნის შენახვა
              </button>
            </div>
          </div>
        `;

        const detailDiloBtn = document.getElementById('detail-open-dilo-btn');
        if (detailDiloBtn) {
          detailDiloBtn.addEventListener('click', () => {
            openDiloDispatchModal(s.id);
          });
        }
        const detailTrackBtn = document.getElementById('detail-track-dilo-btn');
        if (detailTrackBtn && s.diloTrackingCode) {
          detailTrackBtn.addEventListener('click', () => {
            openDiloTrackingModal(s.diloTrackingCode);
          });
        }
        const saveNoteBtn = document.getElementById('save-sale-detail-note-btn');
        const noteInput = document.getElementById('sale-detail-note-input');
        if (saveNoteBtn && noteInput) {
          saveNoteBtn.addEventListener('click', async () => {
            const notes = String(noteInput.value || '').trim();
            saveNoteBtn.textContent = '⏳ ინახება...';
            saveNoteBtn.disabled = true;
            try {
              const r = await fetch('/api/bog-pay', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-Iyidebaa-Owner': '1' },
                body: JSON.stringify({
                  action: 'update_sale_note',
                  saleId: s.id,
                  notes,
                }),
              });
              const d = await r.json();
              if (d && Array.isArray(d.sales)) {
                allSalesNotifications = d.sales;
                renderSalesNotificationsModalList();
                openSaleDetailModal(s.id);
                if (typeof showWishlistToast === 'function') {
                  showWishlistToast('💾 შენიშვნა შენახულია!');
                }
                return;
              }
            } catch (err) { }
            saveNoteBtn.textContent = '💾 შენიშვნის შენახვა';
            saveNoteBtn.disabled = false;
          });
        }

        saleDetailModalEl.classList.remove('hidden');
      }

      setTimeout(() => {
        if (!document.body.classList.contains('customer-view-mode')) fetchSalesNotifications(false);
      }, 1500);
      setInterval(() => {
        if (!document.hidden && !document.body.classList.contains('customer-view-mode')) fetchSalesNotifications(true);
      }, 45000);

      // =========================================================================
      // DILO DELIVERY (dilo.ge/send) LIVE PARTNER API INTEGRATION CONTROLLER
      // =========================================================================
      let activeDispatchSale = null;
      let activeDiloOrderType = 'Send';
      let diloCitiesCache = [];
      let diloDistrictsByCityCache = {};
      let diloPartnerOrdersCache = [];

      const diloTrackingModalEl = document.getElementById('dilo-tracking-modal');
      const diloDispatchModalEl = document.getElementById('dilo-dispatch-modal');

      const DILO_STATUS_INFO = {
        1: { label: '📝 შექმნილია (მოლოდინში)', badgeClass: 'bg-amber-100 text-amber-900', eta: 'კურიერი მალე წამოიღებს', progress: '20%', step: 1 },
        Created: { label: '📝 შექმნილია (მოლოდინში)', badgeClass: 'bg-amber-100 text-amber-900', eta: 'კურიერი მალე წამოიღებს', progress: '20%', step: 1 },
        2: { label: '✅ მიღებულია სისტემაში', badgeClass: 'bg-sky-100 text-sky-900', eta: 'მზადდება წამოსაღებად', progress: '35%', step: 1 },
        Accepted: { label: '✅ მიღებულია სისტემაში', badgeClass: 'bg-sky-100 text-sky-900', eta: 'მზადდება წამოსაღებად', progress: '35%', step: 1 },
        3: { label: '🚐 კურიერი მოდის წამოსაღებად', badgeClass: 'bg-indigo-100 text-indigo-900', eta: 'გამგზავნიდან წამოღების პროცესში', progress: '45%', step: 2 },
        PickupInProgress: { label: '🚐 კურიერი მოდის წამოსაღებად', badgeClass: 'bg-indigo-100 text-indigo-900', eta: 'გამგზავნიდან წამოღების პროცესში', progress: '45%', step: 2 },
        4: { label: '🏢 Dilo-ს დახარისხების ჰაბშია', badgeClass: 'bg-purple-100 text-purple-900', eta: '1-2 სამუშაო დღეში', progress: '55%', step: 2 },
        AtWarehouse: { label: '🏢 Dilo-ს დახარისხების ჰაბშია', badgeClass: 'bg-purple-100 text-purple-900', eta: '1-2 სამუშაო დღეში', progress: '55%', step: 2 },
        5: { label: '🚚 გზაშია მიმღების ქალაქისკენ', badgeClass: 'bg-amber-100 text-amber-900', eta: '1-2 სამუშაო დღეში', progress: '70%', step: 3 },
        InTransit: { label: '🚚 გზაშია მიმღების ქალაქისკენ', badgeClass: 'bg-amber-100 text-amber-900', eta: '1-2 სამუშაო დღეში', progress: '70%', step: 3 },
        6: { label: '🛵 კურიერს მოაქვს მისამართზე', badgeClass: 'bg-emerald-100 text-emerald-900', eta: 'დღეს ჩაბარდება მისამართზე', progress: '85%', step: 3 },
        OutForDelivery: { label: '🛵 კურიერს მოაქვს მისამართზე', badgeClass: 'bg-emerald-100 text-emerald-900', eta: 'დღეს ჩაბარდება მისამართზე', progress: '85%', step: 3 },
        7: { label: '🎉 ჩაბარებულია მიმღებზე ✓', badgeClass: 'bg-emerald-600 text-white', eta: 'წარმატებით ჩაბარდა', progress: '100%', step: 4 },
        Delivered: { label: '🎉 ჩაბარებულია მიმღებზე ✓', badgeClass: 'bg-emerald-600 text-white', eta: 'წარმატებით ჩაბარდა', progress: '100%', step: 4 },
        8: { label: '⏳ მიწოდება გადაიდო', badgeClass: 'bg-orange-100 text-orange-900', eta: 'დაგიკავშირდებათ კურიერი', progress: '60%', step: 3 },
        Postponed: { label: '⏳ მიწოდება გადაიდო', badgeClass: 'bg-orange-100 text-orange-900', eta: 'დაგიკავშირდებათ კურიერი', progress: '60%', step: 3 },
        9: { label: '❌ გაუქმებულია', badgeClass: 'bg-rose-100 text-rose-800', eta: 'შეკვეთა გაუქმებულია', progress: '0%', step: 1 },
        Cancelled: { label: '❌ გაუქმებულია', badgeClass: 'bg-rose-100 text-rose-800', eta: 'შეკვეთა გაუქმებულია', progress: '0%', step: 1 },
        10: { label: '↩️ უკან დაბრუნებულია', badgeClass: 'bg-slate-200 text-slate-800', eta: 'დაუბრუნდა გამგზავნს', progress: '100%', step: 2 },
        Returned: { label: '↩️ უკან დაბრუნებულია', badgeClass: 'bg-slate-200 text-slate-800', eta: 'დაუბრუნდა გამგზავნს', progress: '100%', step: 2 }
      };

      function updateDiloStepVisuals(activeStep) {
        for (let i = 1; i <= 4; i++) {
          const stepCircle = document.getElementById(`dilo-step-${i}`);
          if (!stepCircle) continue;
          if (i < activeStep || (activeStep === 4 && i === 4)) {
            stepCircle.className = 'w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-black shadow-xs ring-4 ring-white';
            stepCircle.textContent = '✓';
          } else if (i === activeStep) {
            stepCircle.className = 'w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-black shadow-xs ring-4 ring-amber-100';
            stepCircle.textContent = i === 3 ? '🚚' : String(i);
          } else {
            stepCircle.className = 'w-8 h-8 rounded-full bg-zinc-200 text-zinc-500 flex items-center justify-center text-xs font-black shadow-xs ring-4 ring-white';
            stepCircle.textContent = String(i);
          }
        }
      }

      function openDiloTrackingModal(initialCode = '') {
        if (!diloTrackingModalEl) return;
        if (diloDispatchModalEl) diloDispatchModalEl.classList.add('hidden');
        diloTrackingModalEl.classList.remove('hidden');
        const inputEl = document.getElementById('dilo-tracking-input');
        if (inputEl) {
          if (initialCode) {
            inputEl.value = initialCode;
            runDiloTrackingLookup(initialCode);
          } else if (!inputEl.value) {
            inputEl.value = 'DLACDEF';
            runDiloTrackingLookup('DLACDEF');
          } else {
            runDiloTrackingLookup(inputEl.value);
          }
        }
      }
      window.openDiloTrackingModal = openDiloTrackingModal;

      async function runDiloTrackingLookup(query) {
        const raw = String(query || '').trim();
        if (!raw) return;

        const codeEl = document.getElementById('dilo-res-code');
        const badgeEl = document.getElementById('dilo-res-badge');
        const etaEl = document.getElementById('dilo-res-eta');
        const lineEl = document.getElementById('dilo-progress-line');
        const errBox = document.getElementById('dilo-tracking-error');
        const detRecip = document.getElementById('dilo-det-recipient');
        const detLoc = document.getElementById('dilo-det-location');
        const detAddr = document.getElementById('dilo-det-address');
        const detCod = document.getElementById('dilo-det-cod');
        const detDate = document.getElementById('dilo-det-date');

        if (errBox) errBox.classList.add('hidden');
        if (codeEl) codeEl.textContent = raw.toUpperCase();
        if (badgeEl) {
          badgeEl.className = 'px-2.5 py-0.5 rounded-full bg-zinc-200 text-zinc-700 text-[11px] font-black';
          badgeEl.textContent = '⏳ მოწმდება Dilo.ge-ზე...';
        }

        let lookupQuery = raw;
        const matchedSale = allSalesNotifications.find(
          (s) =>
            (s.diloTrackingCode && s.diloTrackingCode.toLowerCase() === raw.toLowerCase()) ||
            (s.customerPhone && s.customerPhone.replace(/\s+/g, '').includes(raw.replace(/\s+/g, '')))
        );
        if (matchedSale && matchedSale.diloTrackingCode) {
          lookupQuery = matchedSale.diloTrackingCode;
        }

        try {
          const res = await fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'dilo_track_order', query: lookupQuery })
          });
          const data = await res.json();

          if (!res.ok || (!data.ok && !data.success) || !data.order) {
            if (errBox) {
              errBox.textContent = (data && (data.error || data.message)) || `ამანათი კოდით "${raw}" ვერ მოიძებნა Dilo.ge ბაზაში.`;
              errBox.classList.remove('hidden');
            }
            if (badgeEl) {
              badgeEl.className = 'px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-black';
              badgeEl.textContent = 'ვერ მოიძებნა';
            }
            return;
          }

          const ord = data.order;
          const stKey = ord.statusCode || ord.status || 1;
          const stInfo = DILO_STATUS_INFO[stKey] || DILO_STATUS_INFO[ord.status] || DILO_STATUS_INFO[1];

          if (codeEl) codeEl.textContent = ord.trackingNumber || lookupQuery.toUpperCase();
          if (badgeEl) {
            badgeEl.className = `px-2.5 py-0.5 rounded-full ${stInfo.badgeClass} text-[11px] font-black`;
            badgeEl.textContent = stInfo.label;
          }
          if (etaEl) {
            etaEl.textContent = ord.deliveredAt
              ? `ჩაბარდა: ${new Date(ord.deliveredAt).toLocaleString('ka-GE')}`
              : stInfo.eta;
          }
          if (lineEl) lineEl.style.width = stInfo.progress;
          updateDiloStepVisuals(stInfo.step);

          if (detRecip) {
            const phoneTxt = ord.recipientPhone ? ` (${ord.recipientPhone})` : '';
            detRecip.textContent = `${ord.recipientName || 'მიმღები'}${phoneTxt}`;
          }
          if (detLoc) {
            const cityTxt = ord.recipientCity || ord.recipientCityName || '';
            const distTxt = ord.recipientDistrict || ord.recipientDistrictName || '';
            detLoc.textContent = [cityTxt, distTxt].filter(Boolean).join(' — ') || 'საქართველო';
          }
          if (detAddr) {
            detAddr.textContent = ord.recipientAddress || 'მისამართი მითითებულია სისტემაში';
          }
          if (detCod) {
            const codVal = Number(ord.amountToCollectForPackage ?? ord.codAmount) || 0;
            const feeVal = Number(ord.companyServicePrice ?? ord.deliveryFee) || 0;
            detCod.textContent = codVal > 0
              ? `კურიერთან გადასახდელი: ${codVal} ₾ (ტარიფი: ${feeVal} ₾)`
              : `გადახდილია ✓ (ტარიფი: ${feeVal} ₾)`;
          }
          if (detDate) {
            const createdStr = ord.createdAt ? new Date(ord.createdAt).toLocaleString('ka-GE') : '';
            detDate.textContent = createdStr || '—';
          }
        } catch (err) {
          if (errBox) {
            errBox.textContent = 'დროებით ვერ მოხერხდა Dilo.ge სერვერთან დაკავშირება.';
            errBox.classList.remove('hidden');
          }
        }
      }

      const diloSearchBtn = document.getElementById('dilo-tracking-search-btn');
      if (diloSearchBtn) {
        diloSearchBtn.addEventListener('click', () => {
          const inputEl = document.getElementById('dilo-tracking-input');
          if (inputEl) runDiloTrackingLookup(inputEl.value);
        });
      }

      const diloTrackingInput = document.getElementById('dilo-tracking-input');
      if (diloTrackingInput) {
        diloTrackingInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            runDiloTrackingLookup(diloTrackingInput.value);
          }
        });
      }

      document.querySelectorAll('.dilo-sample-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          const code = chip.getAttribute('data-code');
          const inputEl = document.getElementById('dilo-tracking-input');
          if (inputEl && code) {
            inputEl.value = code;
            runDiloTrackingLookup(code);
          }
        });
      });

      // =========================================================================
      // DILO.GE/SEND BUTTONS -> OPEN OFFICIAL ORDER FORM IMMEDIATELY
      // =========================================================================
      function openDiloSendForProduct(rawProduct) {
        if (!rawProduct) {
          openDiloDispatchModal(null, 'create');
          return;
        }
        const prodTitle = (rawProduct.ka && rawProduct.ka.name) || rawProduct.name || 'პროდუქტი';
        const prodPrice = Number(rawProduct.newPrice ?? rawProduct.price) || 0;
        openDiloDispatchModal(null, 'create', {
          id: rawProduct.id || 'PRODUCT',
          productId: rawProduct.id || '',
          productName: prodTitle,
          amount: prodPrice,
          customerPhone: '',
          mode: 'cod'
        });
      }
      window.openDiloSendForProduct = openDiloSendForProduct;

      // Header & Footer buttons -> open Dilo.ge/send modal directly!
      const toolbarDiloBtn = document.getElementById('toolbar-dilo-tracking-btn');
      if (toolbarDiloBtn) {
        toolbarDiloBtn.addEventListener('click', () => openDiloDispatchModal(null, 'create'));
      }
      const footerDiloBtn = document.getElementById('footer-dilo-tracking-btn');
      if (footerDiloBtn) {
        footerDiloBtn.addEventListener('click', () => openDiloDispatchModal(null, 'create'));
      }

      // Product Details Modal Dilo Send & Track Buttons
      const modalDiloSendBtn = document.getElementById('modal-open-dilo-send-btn');
      if (modalDiloSendBtn) {
        modalDiloSendBtn.addEventListener('click', () => {
          openDiloSendForProduct(typeof activeModalProduct !== 'undefined' ? activeModalProduct : null);
        });
      }
      const modalDiloTrackBtn = document.getElementById('modal-open-dilo-track-btn');
      if (modalDiloTrackBtn) {
        modalDiloTrackBtn.addEventListener('click', () => openDiloTrackingModal());
      }
      const cpDiloTrackBtn = document.getElementById('cp-dilo-track-btn');
      if (cpDiloTrackBtn) {
        cpDiloTrackBtn.addEventListener('click', () => openDiloDispatchModal(null, 'create'));
      }

      // Buttons inside Tracking Modal to jump to Dilo.ge/send Order Form or Live Orders
      const openCreateFromTrackBtn = document.getElementById('open-dilo-create-from-track-btn');
      if (openCreateFromTrackBtn) {
        openCreateFromTrackBtn.addEventListener('click', () => {
          if (diloTrackingModalEl) diloTrackingModalEl.classList.add('hidden');
          openDiloDispatchModal(null, 'create');
        });
      }
      const openOrdersFromTrackBtn = document.getElementById('open-dilo-orders-from-track-btn');
      if (openOrdersFromTrackBtn) {
        openOrdersFromTrackBtn.addEventListener('click', () => {
          if (diloTrackingModalEl) diloTrackingModalEl.classList.add('hidden');
          openDiloDispatchModal(null, 'list');
        });
      }

      // Switch from Dispatch Modal to Tracking Modal
      const switchToTrackBtn = document.getElementById('dilo-tab-switch-track-btn');
      if (switchToTrackBtn) {
        switchToTrackBtn.addEventListener('click', () => {
          if (diloDispatchModalEl) diloDispatchModalEl.classList.add('hidden');
          openDiloTrackingModal();
        });
      }

      // Catalog Grid Card Dilo Send & Tracking Buttons delegation
      document.addEventListener('click', (e) => {
        const cardSendBtn = e.target.closest('[data-card-dilo-send]');
        if (cardSendBtn) {
          e.stopPropagation();
          e.preventDefault();
          const pid = cardSendBtn.getAttribute('data-card-dilo-send');
          const foundProd = Array.isArray(productsList)
            ? productsList.find((p) => String(p.id) === String(pid))
            : null;
          openDiloSendForProduct(foundProd);
          return;
        }
        const cardTrackBtn = e.target.closest('[data-card-dilo-track]');
        if (cardTrackBtn) {
          e.stopPropagation();
          e.preventDefault();
          openDiloTrackingModal();
        }
      });

      // Order Type buttons (გაგზავნა / დაბრუნება / გაცვლა)
      document.querySelectorAll('.dilo-order-type-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeDiloOrderType = btn.getAttribute('data-dilo-order-type') || 'Send';
          document.querySelectorAll('.dilo-order-type-btn').forEach((b) => {
            const isAct = b === btn;
            b.className = isAct
              ? 'dilo-order-type-btn py-2 px-3 rounded-xl border-2 border-[#F6AA02] bg-amber-50/80 text-zinc-950 font-black text-xs cursor-pointer transition-all'
              : 'dilo-order-type-btn py-2 px-3 rounded-xl border border-zinc-200 bg-white text-zinc-600 hover:bg-stone-50 font-bold text-xs cursor-pointer transition-all';
          });
        });
      });

      // Close Tracking Modal
      const closeDiloTrackTopBtn = document.getElementById('close-dilo-tracking-modal-btn');
      const closeDiloTrackFootBtn = document.getElementById('close-dilo-tracking-footer-btn');
      if (closeDiloTrackTopBtn && diloTrackingModalEl) {
        closeDiloTrackTopBtn.addEventListener('click', () => diloTrackingModalEl.classList.add('hidden'));
      }
      if (closeDiloTrackFootBtn && diloTrackingModalEl) {
        closeDiloTrackFootBtn.addEventListener('click', () => diloTrackingModalEl.classList.add('hidden'));
      }
      if (diloTrackingModalEl) {
        diloTrackingModalEl.addEventListener('click', (e) => {
          if (e.target === diloTrackingModalEl) diloTrackingModalEl.classList.add('hidden');
        });
      }

      // =========================================================================
      // DILO CITIES, DISTRICTS & OFFICIAL WEIGHT TIERS + 3-BOX FINANCIAL CALCULATOR
      // =========================================================================
      const DILO_WEIGHT_BRACKETS = [
        {
          key: '0-5',
          min: 0,
          max: 5,
          shortLabel: '0 – 5 კგ',
          label: '0 – 5 კგ (მსუბუქი / სტანდარტული)',
          capitalPrice: 6,
          cityPrice: 8,
          districtPrice: 12,
          capitalTierId: '05f2d433-0e1c-4efb-92bf-294fb0b9eef5',
          regionTierId: '366d49e5-3437-49b3-8def-9e9d710d7acf'
        },
        {
          key: '5-10',
          min: 5,
          max: 10,
          shortLabel: '5 – 10 კგ',
          label: '5 – 10 კგ (საშუალო)',
          capitalPrice: 10,
          cityPrice: 12,
          districtPrice: 18,
          capitalTierId: '9bbccb7f-1633-4196-87cf-8b301e9306fc',
          regionTierId: 'c78d9b5a-bf30-45c7-ae49-ba906b3abcf5'
        },
        {
          key: '10-15',
          min: 10,
          max: 15,
          shortLabel: '10 – 15 კგ',
          label: '10 – 15 კგ',
          capitalPrice: 15,
          cityPrice: 18,
          districtPrice: 24,
          capitalTierId: '9eeb439d-1538-4f61-9700-371bd14bbebd',
          regionTierId: '83b05ae1-c75c-4b80-94ab-b257010e0550'
        },
        {
          key: '15-20',
          min: 15,
          max: 20,
          shortLabel: '15 – 20 კგ',
          label: '15 – 20 კგ',
          capitalPrice: 18,
          cityPrice: 24,
          districtPrice: 30,
          capitalTierId: '392d013e-e8ed-4941-b39d-dab912f8170a',
          regionTierId: '392d013e-e8ed-4941-b39d-dab912f8170a'
        },
        {
          key: '20-30',
          min: 20,
          max: 30,
          shortLabel: '20 – 30 კგ',
          label: '20 – 30 კგ (მძიმე)',
          capitalPrice: 25,
          cityPrice: 35,
          districtPrice: 40,
          capitalTierId: 'ca064bd3-3068-4ba2-af29-936fbc79804f',
          regionTierId: 'ca064bd3-3068-4ba2-af29-936fbc79804f'
        },
        {
          key: '30-40',
          min: 30,
          max: 40,
          shortLabel: '30 – 40 კგ',
          label: '30 – 40 კგ',
          capitalPrice: 30,
          cityPrice: 40,
          districtPrice: 50,
          capitalTierId: 'c64fde14-a988-43e4-ac29-e6d3bb507e0c',
          regionTierId: 'c64fde14-a988-43e4-ac29-e6d3bb507e0c'
        },
        {
          key: '40-50',
          min: 40,
          max: 50,
          shortLabel: '40 – 50 კგ',
          label: '40 – 50 კგ',
          capitalPrice: 40,
          cityPrice: 50,
          districtPrice: 60,
          capitalTierId: '219f7496-1c5c-4207-a397-d9790e9a9f7e',
          regionTierId: '219f7496-1c5c-4207-a397-d9790e9a9f7e'
        },
        {
          key: '60-70',
          min: 60,
          max: 70,
          shortLabel: '60 – 70 კგ',
          label: '60 – 70 კგ (გაბარიტული)',
          capitalPrice: 50,
          cityPrice: 65,
          districtPrice: 75,
          capitalTierId: '957af1d1-5cd9-4f42-9c69-f4132d51af54',
          regionTierId: '957af1d1-5cd9-4f42-9c69-f4132d51af54'
        },
        {
          key: '70-80',
          min: 70,
          max: 80,
          shortLabel: '70 – 80 კგ',
          label: '70 – 80 კგ',
          capitalPrice: 70,
          cityPrice: 100,
          districtPrice: 120,
          capitalTierId: '1f8ca4e5-75d8-4dc9-81e0-e57b9f75039e',
          regionTierId: '1f8ca4e5-75d8-4dc9-81e0-e57b9f75039e'
        },
        {
          key: '80-100',
          min: 80,
          max: 100,
          shortLabel: '80 – 100 კგ',
          label: '80 – 100 კგ',
          capitalPrice: 80,
          cityPrice: 120,
          districtPrice: 150,
          capitalTierId: '414ecbcc-b64f-43fa-a3bc-2c41ec08abaa',
          regionTierId: '414ecbcc-b64f-43fa-a3bc-2c41ec08abaa'
        }
      ];

      let diloWeightTiersLoaded = false;

      async function loadDiloWeightTiers() {
        if (diloWeightTiersLoaded) return;
        try {
          const res = await fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'dilo_weight_tiers' })
          });
          const data = await res.json();
          if (data && Array.isArray(data.tiers) && data.tiers.length > 0) {
            data.tiers.forEach((t) => {
              const key = `${Number(t.minWeightKg)}-${Number(t.maxWeightKg)}`;
              const b = DILO_WEIGHT_BRACKETS.find((item) => item.key === key);
              if (!b) return;
              if (t.capitalPrice !== null && t.capitalPrice !== undefined) {
                b.capitalPrice = Number(t.capitalPrice);
                b.capitalTierId = t.id;
              }
              if (t.cityPrice !== null && t.cityPrice !== undefined) {
                b.cityPrice = Number(t.cityPrice);
                b.regionTierId = t.id;
              }
              if (t.districtPrice !== null && t.districtPrice !== undefined) {
                b.districtPrice = Number(t.districtPrice);
                b.regionTierId = t.id;
              }
            });
            diloWeightTiersLoaded = true;
          }
        } catch (e) { }
      }

      function getSelectedDiloTerritoryZone() {
        const distSelect = document.getElementById('dilo-form-district');
        const citySelect = document.getElementById('dilo-form-city');
        if (distSelect && distSelect.selectedIndex >= 0) {
          const opt = distSelect.options[distSelect.selectedIndex];
          if (opt && opt.hasAttribute('data-capital')) {
            const isCap = opt.getAttribute('data-capital') === '1';
            const isCity = opt.getAttribute('data-city') === '1';
            if (isCap) return 'capital';
            if (isCity) return 'city';
            return 'district';
          }
        }
        const cityName = citySelect ? citySelect.value.trim() : 'თბილისი';
        return cityName === 'თბილისი' ? 'capital' : 'city';
      }

      function getPriceForWeightBracketAndZone(bracket, zone) {
        if (!bracket) return 6;
        if (zone === 'capital') return bracket.capitalPrice;
        if (zone === 'city') return bracket.cityPrice;
        return bracket.districtPrice;
      }

      function resolveDiloWeightSelection() {
        const weightSelect = document.getElementById('dilo-form-weight-bracket');
        const selectedKey = weightSelect ? weightSelect.value : '0-5';
        const bracket =
          DILO_WEIGHT_BRACKETS.find((b) => b.key === selectedKey) || DILO_WEIGHT_BRACKETS[0];
        const zone = getSelectedDiloTerritoryZone();
        const price = getPriceForWeightBracketAndZone(bracket, zone);
        const weightPriceTierId =
          zone === 'capital' ? bracket.capitalTierId : bracket.regionTierId;
        const zoneLabel =
          zone === 'capital'
            ? 'თბილისი'
            : zone === 'city'
              ? 'ქალაქი'
              : 'რაიონი / სოფელი';
        return {
          bracket,
          bracketKey: bracket.key,
          shortLabel: bracket.shortLabel,
          label: bracket.label,
          price,
          weightPriceTierId,
          zone,
          zoneLabel
        };
      }

      function refreshDiloWeightDropdownAndDistrictPrices() {
        const zone = getSelectedDiloTerritoryZone();
        const weightSelect = document.getElementById('dilo-form-weight-bracket');
        const selectedKey = weightSelect ? weightSelect.value : '0-5';
        const activeBracket =
          DILO_WEIGHT_BRACKETS.find((b) => b.key === selectedKey) || DILO_WEIGHT_BRACKETS[0];

        if (weightSelect) {
          Array.from(weightSelect.options).forEach((opt) => {
            const b = DILO_WEIGHT_BRACKETS.find((item) => item.key === opt.value);
            if (b) {
              const p = getPriceForWeightBracketAndZone(b, zone);
              opt.textContent = `${b.label} — ${p} ₾`;
            }
          });
        }

        // Update quick weight pills
        document.querySelectorAll('.dilo-weight-pill').forEach((pill) => {
          const pKey = pill.getAttribute('data-dilo-weight-pill');
          const b = DILO_WEIGHT_BRACKETS.find((item) => item.key === pKey);
          const isAct = pKey === activeBracket.key;
          if (b) {
            const p = getPriceForWeightBracketAndZone(b, zone);
            pill.textContent = `${b.shortLabel} (${p} ₾)`;
          }
          pill.className = isAct
            ? 'dilo-weight-pill px-2.5 py-1 rounded-lg text-[11px] font-black border-2 border-zinc-900 bg-[#F6AA02] text-zinc-950 cursor-pointer transition-all shadow-2xs'
            : 'dilo-weight-pill px-2.5 py-1 rounded-lg text-[11px] font-bold border border-amber-300 bg-white hover:bg-amber-100 text-zinc-800 cursor-pointer transition-all';
        });

        // Update district option labels so each district displays the price for the currently selected weight!
        const distSelect = document.getElementById('dilo-form-district');
        if (distSelect) {
          Array.from(distSelect.options).forEach((opt) => {
            const geoName = opt.getAttribute('data-geo-name');
            if (!geoName) return;
            const isCap = opt.getAttribute('data-capital') === '1';
            const isCity = opt.getAttribute('data-city') === '1';
            const optZone = isCap ? 'capital' : isCity ? 'city' : 'district';
            const optPrice = getPriceForWeightBracketAndZone(activeBracket, optZone);
            opt.setAttribute('data-price', String(optPrice));
            opt.textContent = `${geoName} (${optPrice} ₾)`;
          });
        }
      }

      async function loadDiloCitiesAndDistricts() {
        const citySelect = document.getElementById('dilo-form-city');
        const distSelect = document.getElementById('dilo-form-district');
        if (!citySelect || !distSelect) return;

        await loadDiloWeightTiers();

        if (diloCitiesCache.length === 0) {
          try {
            const res = await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ action: 'dilo_cities' })
            });
            const data = await res.json();
            if (data && Array.isArray(data.cities) && data.cities.length > 0) {
              diloCitiesCache = data.cities;
            }
          } catch (e) { }
        }

        if (diloCitiesCache.length > 0) {
          const sorted = [...diloCitiesCache].sort((a, b) => {
            const nameA = a.cityNameGeo || a.cityName || '';
            const nameB = b.cityNameGeo || b.cityName || '';
            if (nameA === 'თბილისი') return -1;
            if (nameB === 'თბილისი') return 1;
            return nameA.localeCompare(nameB, 'ka');
          });
          citySelect.innerHTML = sorted
            .map(
              (c) =>
                `<option value="${c.cityNameGeo || c.cityName}" data-city-id="${c.id}">${c.cityNameGeo || c.cityName
                }</option>`
            )
            .join('');

          const firstOpt = citySelect.options[citySelect.selectedIndex];
          const firstCityId = firstOpt ? firstOpt.getAttribute('data-city-id') : '';
          if (firstCityId) {
            await loadDistrictsForDiloCity(firstCityId);
          }
        }
      }

      async function loadDistrictsForDiloCity(cityId) {
        const distSelect = document.getElementById('dilo-form-district');
        if (!distSelect || !cityId) return;

        distSelect.innerHTML = '<option value="">იტვირთება რაიონები / სოფლები...</option>';

        if (!diloDistrictsByCityCache[cityId]) {
          try {
            const res = await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ action: 'dilo_districts', cityId })
            });
            const data = await res.json();
            if (data && Array.isArray(data.districts)) {
              diloDistrictsByCityCache[cityId] = data.districts;
            }
          } catch (e) { }
        }

        const districts = diloDistrictsByCityCache[cityId] || [];
        if (districts.length === 0) {
          distSelect.innerHTML =
            '<option value="" data-geo-name="ცენტრი" data-capital="0" data-city="1" data-price="8">ცენტრი (8 ₾)</option>';
          recalculateDiloFinancials();
          return;
        }

        const sortedDist = [...districts].sort((a, b) =>
          String(a.districtNameGeo || a.districtName || '').localeCompare(
            String(b.districtNameGeo || b.districtName || ''),
            'ka'
          )
        );

        distSelect.innerHTML = sortedDist
          .map((d) => {
            const geoName = d.districtNameGeo || d.districtName || '';
            const isCap = d.isCapitalTerritory ? '1' : '0';
            const isCity = d.isCityTerritory ? '1' : '0';
            const basePrice = Number(d.companyServicePrice) || (d.isCapitalTerritory ? 6 : d.isCityTerritory ? 8 : 12);
            return `<option value="${geoName}" data-geo-name="${geoName}" data-capital="${isCap}" data-city="${isCity}" data-price="${basePrice}">${geoName} (${basePrice} ₾)</option>`;
          })
          .join('');

        recalculateDiloFinancials();
      }

      function getSelectedDiloServiceFee() {
        const resolved = resolveDiloWeightSelection();
        return resolved.price;
      }

      function recalculateDiloFinancials() {
        refreshDiloWeightDropdownAndDistrictPrices();

        const feeBadge = document.getElementById('dilo-district-fee-badge');
        const feeDisplay = document.getElementById('dilo-form-service-fee-display');
        const feeHint = document.getElementById('dilo-form-service-fee-hint');
        const totalDisplay = document.getElementById('dilo-form-total-collect-display');
        const codInput = document.getElementById('dilo-form-cod-amount');
        const payStatusEl = document.getElementById('dilo-form-payment-status');
        const whoPaysEl = document.getElementById('dilo-form-who-pays');
        const svcIncludedEl = document.getElementById('dilo-form-service-included');
        const weightBadge = document.getElementById('dilo-weight-territory-badge');
        const weightCompare = document.getElementById('dilo-weight-zones-compare');

        const resolved = resolveDiloWeightSelection();
        const fee = resolved.price;
        const isPaid = payStatusEl && payStatusEl.value === 'Paid';
        const recipientPaysFee = !whoPaysEl || whoPaysEl.value === 'Recipient';
        const isSvcIncluded = svcIncludedEl && svcIncludedEl.checked;
        const parcelCod = isPaid ? 0 : Math.max(0, Number(codInput ? codInput.value : 0) || 0);

        if (feeBadge) {
          feeBadge.textContent = `საკურიერო ტარიფი (${resolved.shortLabel}): ${fee} ₾`;
        }
        if (feeDisplay) {
          feeDisplay.textContent = `${fee} ₾`;
        }
        if (feeHint) {
          feeHint.textContent = `წონა: ${resolved.shortLabel} • ${resolved.zoneLabel}`;
        }
        if (weightBadge) {
          weightBadge.textContent = `${resolved.zoneLabel} • ${resolved.shortLabel} = ${fee} ₾`;
        }
        if (weightCompare && resolved.bracket) {
          weightCompare.innerHTML = `
              <span>ამ წონის (${resolved.shortLabel}) ტარიფი Dilo.ge-ზე:</span>
              <span class="font-mono font-black text-zinc-900">თბილისი: ${resolved.bracket.capitalPrice} ₾ • ქალაქი: ${resolved.bracket.cityPrice} ₾ • სოფელი/რაიონი: ${resolved.bracket.districtPrice} ₾</span>
            `;
        }

        let totalToCollect = parcelCod;
        if (recipientPaysFee && !isSvcIncluded) {
          totalToCollect += fee;
        }
        if (totalDisplay) {
          totalDisplay.textContent = `${totalToCollect} ₾`;
        }
      }

      const diloCitySelectEl = document.getElementById('dilo-form-city');
      if (diloCitySelectEl) {
        diloCitySelectEl.addEventListener('change', () => {
          const opt = diloCitySelectEl.options[diloCitySelectEl.selectedIndex];
          const cityId = opt ? opt.getAttribute('data-city-id') : '';
          if (cityId) loadDistrictsForDiloCity(cityId);
        });
      }
      const diloDistSelectEl = document.getElementById('dilo-form-district');
      if (diloDistSelectEl) {
        diloDistSelectEl.addEventListener('change', recalculateDiloFinancials);
      }
      const diloWeightSelectEl = document.getElementById('dilo-form-weight-bracket');
      if (diloWeightSelectEl) {
        diloWeightSelectEl.addEventListener('change', recalculateDiloFinancials);
      }
      document.querySelectorAll('.dilo-weight-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          const pKey = pill.getAttribute('data-dilo-weight-pill');
          if (diloWeightSelectEl && pKey) {
            diloWeightSelectEl.value = pKey;
            recalculateDiloFinancials();
          }
        });
      });

      const diloPayStatusEl = document.getElementById('dilo-form-payment-status');
      const diloCodInputEl = document.getElementById('dilo-form-cod-amount');
      const diloWhoPaysEl = document.getElementById('dilo-form-who-pays');
      const diloSvcIncludedEl = document.getElementById('dilo-form-service-included');

      if (diloPayStatusEl && diloCodInputEl) {
        diloPayStatusEl.addEventListener('change', () => {
          if (diloPayStatusEl.value === 'Paid') {
            diloCodInputEl.value = '0';
          } else if (activeDispatchSale && Number(activeDispatchSale.amount) > 0) {
            diloCodInputEl.value = String(Number(activeDispatchSale.amount));
          }
          recalculateDiloFinancials();
        });
      }
      if (diloCodInputEl) {
        diloCodInputEl.addEventListener('input', recalculateDiloFinancials);
      }
      if (diloWhoPaysEl) {
        diloWhoPaysEl.addEventListener('change', recalculateDiloFinancials);
      }
      if (diloSvcIncludedEl) {
        diloSvcIncludedEl.addEventListener('change', recalculateDiloFinancials);
      }

      // Tabs inside Dispatch Modal
      const tabCreateBtn = document.getElementById('dilo-tab-create-btn');
      const tabListBtn = document.getElementById('dilo-tab-list-btn');
      const tabCreatePanel = document.getElementById('dilo-panel-create');
      const tabListPanel = document.getElementById('dilo-panel-list');

      function switchDiloDispatchTab(mode = 'create') {
        if (!tabCreateBtn || !tabListBtn || !tabCreatePanel || !tabListPanel) return;
        if (mode === 'list') {
          tabCreatePanel.classList.add('hidden');
          tabListPanel.classList.remove('hidden');
          tabListBtn.className = 'py-2 px-3 rounded-xl bg-[#F6AA02] text-zinc-950 text-xs font-black cursor-pointer shadow-xs transition-all flex items-center justify-center gap-1.5';
          tabCreateBtn.className = 'flex-1 min-w-[150px] py-2 px-3 rounded-xl bg-white hover:bg-amber-50 text-zinc-800 border border-zinc-300 text-xs font-black cursor-pointer transition-all flex items-center justify-center gap-1.5';
          loadDiloPartnerOrdersList();
        } else {
          tabListPanel.classList.add('hidden');
          tabCreatePanel.classList.remove('hidden');
          tabCreateBtn.className = 'flex-1 min-w-[150px] py-2 px-3 rounded-xl bg-[#F6AA02] text-zinc-950 text-xs font-black cursor-pointer shadow-xs transition-all flex items-center justify-center gap-1.5';
          tabListBtn.className = 'py-2 px-3 rounded-xl bg-white hover:bg-amber-50 text-zinc-800 border border-zinc-300 text-xs font-black cursor-pointer transition-all flex items-center justify-center gap-1.5';
        }
      }

      if (tabCreateBtn) tabCreateBtn.addEventListener('click', () => switchDiloDispatchTab('create'));
      if (tabListBtn) tabListBtn.addEventListener('click', () => switchDiloDispatchTab('list'));

      // Open Dilo.ge/send Modal (for Customer or Admin)
      function openDiloDispatchModal(saleId = null, initialTab = 'create', customContext = null) {
        if (!diloDispatchModalEl) return;
        if (diloTrackingModalEl) diloTrackingModalEl.classList.add('hidden');

        let sale = null;
        if (customContext) {
          sale = customContext;
        } else if (saleId) {
          sale = allSalesNotifications.find((s) => String(s.id) === String(saleId)) || null;
        } else if (typeof activeModalProduct !== 'undefined' && activeModalProduct && !modalBackdrop.classList.contains('hidden')) {
          const pTitle = (activeModalProduct.ka && activeModalProduct.ka.name) || activeModalProduct.name || 'პროდუქტი';
          const pPrice = Number(activeModalProduct.newPrice ?? activeModalProduct.price) || 0;
          sale = {
            id: activeModalProduct.id || 'PRODUCT',
            productId: activeModalProduct.id || '',
            productName: pTitle,
            amount: pPrice,
            customerPhone: '',
            mode: 'cod'
          };
        }

        activeDispatchSale = sale || {
          id: 'NEW',
          productName: 'შეკვეთა — iyidebaa.ge',
          amount: 0,
          customerPhone: '',
          mode: 'cod'
        };

        const sBadge = document.getElementById('dispatch-sale-id-badge');
        const pName = document.getElementById('dispatch-product-name');
        const pAmount = document.getElementById('dispatch-amount');
        const pPhone = document.getElementById('dispatch-customer-phone');
        const pMode = document.getElementById('dispatch-payment-mode');
        const codeInput = document.getElementById('dispatch-tracking-code-input');

        const fName = document.getElementById('dilo-form-name');
        const fPhone = document.getElementById('dilo-form-phone');
        const fPayStatus = document.getElementById('dilo-form-payment-status');
        const fCod = document.getElementById('dilo-form-cod-amount');
        const fDesc = document.getElementById('dilo-form-desc');
        const fNote = document.getElementById('dilo-form-note');
        const createFeedback = document.getElementById('dilo-create-feedback');

        if (createFeedback) createFeedback.classList.add('hidden');

        const saleAmt = Number(activeDispatchSale.amount) || 0;
        if (sBadge) sBadge.textContent = activeDispatchSale.id === 'NEW' ? 'DILO.GE/SEND' : `#${activeDispatchSale.id}`;
        if (pName) pName.textContent = activeDispatchSale.productName || 'პროდუქტი';
        if (pAmount) pAmount.textContent = `${saleAmt} ₾`;
        if (pPhone) pPhone.textContent = activeDispatchSale.customerPhone || '—';
        if (pMode) pMode.textContent = activeDispatchSale.mode === 'card' ? 'გადახდილი' : 'ადგილზე გადახდა';

        if (codeInput) {
          codeInput.value = activeDispatchSale.diloTrackingCode || '';
        }
        if (fName && activeDispatchSale.customerName) {
          fName.value = activeDispatchSale.customerName;
        }
        if (fPhone && activeDispatchSale.customerPhone) {
          fPhone.value = activeDispatchSale.customerPhone;
        }

        // If opened from an already-paid card/installment sale, mark as Paid; if opened by a customer from a product card, default to NotPaid (COD) with product price
        const isAlreadyPaidSale = saleId && (activeDispatchSale.mode === 'card' || activeDispatchSale.mode === 'installment');
        if (fPayStatus) {
          fPayStatus.value = isAlreadyPaidSale ? 'Paid' : 'NotPaid';
        }
        if (fCod) {
          fCod.value = isAlreadyPaidSale ? '0' : String(saleAmt);
        }
        if (fDesc) {
          fDesc.value = activeDispatchSale.productName
            ? `${activeDispatchSale.productName}${saleAmt > 0 ? ` (${saleAmt} ₾)` : ''}`
            : '';
        }
        if (fNote && !fNote.value) {
          fNote.value = '';
        }

        diloDispatchModalEl.classList.remove('hidden');
        if (!saleId && typeof fbq === 'function') {
          fbq('track', 'InitiateCheckout', {
            value: Number(saleAmt) || 0,
            currency: 'GEL'
          });
        }
        loadDiloCitiesAndDistricts().then(() => recalculateDiloFinancials());
        switchDiloDispatchTab(initialTab);
      }
      window.openDiloDispatchModal = openDiloDispatchModal;

      // 1-Click Submit Parcel directly to Dilo.ge Partner API (dilo_create_order)
      const submitDiloApiBtn = document.getElementById('dilo-submit-api-order-btn');
      if (submitDiloApiBtn) {
        submitDiloApiBtn.addEventListener('click', async () => {
          const fName = document.getElementById('dilo-form-name');
          const fPhone = document.getElementById('dilo-form-phone');
          const fCity = document.getElementById('dilo-form-city');
          const fDist = document.getElementById('dilo-form-district');
          const fAddr = document.getElementById('dilo-form-address');
          const fPayStatus = document.getElementById('dilo-form-payment-status');
          const fCod = document.getElementById('dilo-form-cod-amount');
          const fWhoPays = document.getElementById('dilo-form-who-pays');
          const fFragile = document.getElementById('dilo-form-fragile');
          const fDesc = document.getElementById('dilo-form-desc');
          const fNote = document.getElementById('dilo-form-note');
          const resBox = document.getElementById('dilo-create-feedback');
          const codeInput = document.getElementById('dispatch-tracking-code-input');
          const btnLabel = document.getElementById('dilo-submit-api-order-label');

          const recipientName = fName ? fName.value.trim() : '';
          const recipientPhone = fPhone ? fPhone.value.trim() : '';
          const recipientCity = fCity ? fCity.value.trim() : 'თბილისი';
          const recipientDistrict = fDist ? fDist.value.trim() : '';
          const recipientAddress = fAddr ? fAddr.value.trim() : '';

          if (!recipientName || !recipientPhone || !recipientCity || !recipientAddress) {
            if (resBox) {
              resBox.className = 'rounded-2xl p-3.5 text-xs font-bold bg-rose-50 border border-rose-300 text-rose-800';
              resBox.textContent = '⚠️ გთხოვთ შეავსოთ სავალდებულო ველები: სახელი და გვარი, ტელეფონის ნომერი, ქალაქი და ქუჩის მისამართი.';
              resBox.classList.remove('hidden');
            }
            return;
          }

          const productPaymentStatus = fPayStatus && fPayStatus.value === 'Paid' ? 'Paid' : 'NotPaid';
          const whoPaysForCompanyService = fWhoPays && fWhoPays.value === 'Sender' ? 'Sender' : 'Recipient';
          const amountToCollectForPackage =
            productPaymentStatus === 'NotPaid' ? Math.max(0, Number(fCod ? fCod.value : 0) || 0) : 0;
          const description = fDesc ? fDesc.value.trim() : '';
          const note = fNote ? fNote.value.trim() : '';
          const weightInfo = resolveDiloWeightSelection();

          if (btnLabel) btnLabel.textContent = '⏳ შეკვეთა იგზავნება Dilo.ge-ზე...';
          submitDiloApiBtn.disabled = true;

          try {
            const res = await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                action: 'dilo_create_order',
                saleId:
                  activeDispatchSale &&
                    activeDispatchSale.id &&
                    activeDispatchSale.id !== 'NEW' &&
                    activeDispatchSale.id !== 'PRODUCT'
                    ? activeDispatchSale.id
                    : null,
                productId: (activeDispatchSale && activeDispatchSale.productId) || '',
                productPrice: (activeDispatchSale && activeDispatchSale.amount) || amountToCollectForPackage,
                recipientName,
                recipientPhone,
                recipientCity,
                recipientDistrict,
                recipientAddress,
                description:
                  activeDiloOrderType !== 'Send'
                    ? `[${activeDiloOrderType}] ${description}`
                    : description,
                isFragile: fFragile ? fFragile.checked : false,
                productPaymentStatus,
                whoPaysForCompanyService,
                amountToCollectForPackage,
                weightPriceTierId: weightInfo.weightPriceTierId,
                weightRangeLabel: weightInfo.shortLabel,
                note
              })
            });
            const data = await res.json();

            if (!res.ok || (!data.ok && !data.success)) {
              if (resBox) {
                resBox.className = 'rounded-2xl p-3.5 text-xs font-bold bg-rose-50 border border-rose-300 text-rose-800';
                resBox.textContent = `❌ შეცდომა: ${(data && (data.error || data.message)) || 'ვერ მოხერხდა შეკვეთის განთავსება Dilo.ge-ზე'}`;
                resBox.classList.remove('hidden');
              }
            } else {
              const newTrack = data.trackingNumber || (data.order && data.order.trackingNumber) || '';
              if (codeInput && newTrack) codeInput.value = newTrack;
              if (activeDispatchSale) activeDispatchSale.diloTrackingCode = newTrack;

              if (data.sales && Array.isArray(data.sales)) {
                allSalesNotifications = data.sales;
                renderSalesNotificationsModalList();
              }

              const feeShown = weightInfo.price;
              if (resBox) {
                resBox.className = 'rounded-2xl p-4 text-xs font-bold bg-emerald-50 border-2 border-emerald-500 text-emerald-950 shadow-xs';
                resBox.innerHTML = `
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                      <div>
                        <p class="font-black text-emerald-900 text-sm">🎉 შეკვეთა განთავსდა Dilo.ge-ზე!</p>
                        <p class="text-xs text-emerald-800 mt-1">თქვენი Tracking Number: <span class="font-mono font-black bg-emerald-200 px-2.5 py-0.5 rounded text-emerald-950">${newTrack}</span> (წონა: ${weightInfo.shortLabel} • ტარიფი: ${feeShown} ₾)</p>
                      </div>
                      <button type="button" onclick="window.openDiloTrackingModal('${newTrack}')" class="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs cursor-pointer shadow-2xs">🔍 თრექინგში ნახვა</button>
                    </div>
                  `;
                resBox.classList.remove('hidden');
              }
              if (typeof fbq === 'function') {
                fbq('track', 'Purchase', {
                  value: Number((activeDispatchSale && activeDispatchSale.amount) || amountToCollectForPackage || 0) || 0,
                  currency: 'GEL',
                  content_type: 'product'
                });
              }
              if (typeof showWishlistToast === 'function') {
                showWishlistToast(`🎉 შეკვეთა განთავსდა Dilo.ge-ზე! კოდი: ${newTrack}`);
              }
            }
          } catch (err) {
            if (resBox) {
              resBox.className = 'rounded-2xl p-3.5 text-xs font-bold bg-rose-50 border border-rose-300 text-rose-800';
              resBox.textContent = '❌ კავშირის შეცდომა Dilo.ge სერვერთან.';
              resBox.classList.remove('hidden');
            }
          } finally {
            submitDiloApiBtn.disabled = false;
            if (btnLabel) btnLabel.textContent = 'შეკვეთის განთავსება Dilo.ge-ში (Tracking Number-ის მიღება)';
          }
        });
      }

      // Copy Tracking Code Button
      const copyDispatchBtn = document.getElementById('copy-dispatch-info-btn');
      if (copyDispatchBtn) {
        copyDispatchBtn.addEventListener('click', async () => {
          const codeInput = document.getElementById('dispatch-tracking-code-input');
          const codeVal = codeInput && codeInput.value.trim() ? codeInput.value.trim() : '';
          const textToCopy = codeVal || `iyidebaa.ge — Dilo.ge შეკვეთა`;
          try {
            await navigator.clipboard.writeText(textToCopy);
            const lbl = document.getElementById('copy-dispatch-info-label');
            if (lbl) lbl.textContent = '✓ დაკოპირდა!';
            setTimeout(() => {
              if (lbl) lbl.textContent = 'კოდის კოპირება';
            }, 2000);
          } catch (e) { }
        });
      }

      // Load Live Partner Orders into Tab 2
      async function loadDiloPartnerOrdersList(searchQuery = '') {
        const container = document.getElementById('dilo-orders-live-container');
        const countBadge = document.getElementById('dilo-total-orders-count');
        if (!container) return;

        container.innerHTML = '<div class="text-center py-8 text-zinc-400 text-xs font-bold">⏳ იტვირთება ამანათები Dilo.ge-დან...</div>';

        try {
          const res = await fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'dilo_list_orders', pageSize: 50, search: searchQuery })
          });
          const data = await res.json();
          const items = (data && Array.isArray(data.items)) ? data.items : [];
          diloPartnerOrdersCache = items;

          if (countBadge) {
            countBadge.textContent = String(data.total || data.totalCount || items.length || 0);
          }

          if (items.length === 0) {
            container.innerHTML = '<div class="text-center py-8 text-zinc-400 text-xs font-bold">ამანათები ვერ მოიძებნა.</div>';
            return;
          }

          container.innerHTML = items
            .map((ord) => {
              const stKey = ord.statusCode || ord.status || 1;
              const st = DILO_STATUS_INFO[stKey] || DILO_STATUS_INFO[ord.status] || DILO_STATUS_INFO[1];
              const createdDate = ord.createdAt ? new Date(ord.createdAt).toLocaleDateString('ka-GE') : '';
              const codVal = Number(ord.amountToCollectForPackage ?? ord.codAmount) || 0;
              const feeVal = Number(ord.companyServicePrice ?? ord.deliveryFee) || 0;
              const cleanPhone = String(ord.recipientPhone || '').replace(/[^0-9]/g, '');
              const intlPhone = cleanPhone.startsWith('995') ? cleanPhone : '995' + cleanPhone;
              const waText = encodeURIComponent(
                `გამარჯობა ${ord.recipientName || ''}! თქვენი ამანათი გამოგზავნილია საკურიერო კომპანია Dilo Delivery-ით.\n📦 თრექინგ კოდი: ${ord.trackingNumber}\nსტატუსის შემოწმება შეგიძლიათ ჩვენს საიტზე: https://iyidebaa.ge`
              );
              const cityStr = ord.recipientCity || ord.recipientCityName || '';
              const distStr = ord.recipientDistrict || ord.recipientDistrictName || '';

              return `
                  <div class="rounded-xl border border-zinc-200 bg-white hover:border-amber-400 p-3 transition shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div class="space-y-1">
                      <div class="flex items-center gap-2 flex-wrap">
                        <span class="px-2 py-0.5 rounded-md bg-zinc-900 text-[#F6AA02] font-mono text-xs font-black">${ord.trackingNumber}</span>
                        <span class="px-2 py-0.5 rounded-full ${st.badgeClass} text-[10px] font-black">${st.label}</span>
                        <span class="text-[10px] font-bold text-zinc-400">${createdDate}</span>
                      </div>
                      <p class="text-xs font-black text-zinc-900">${ord.recipientName || 'მიმღები'} ${ord.recipientPhone ? `• <span class="text-orange-700 font-mono">${ord.recipientPhone}</span>` : ''}</p>
                      <p class="text-[11px] font-bold text-zinc-600">📍 ${[cityStr, distStr, ord.recipientAddress].filter(Boolean).join(', ')}</p>
                      <p class="text-[10px] font-bold text-zinc-500">
                        ${codVal > 0 ? `💰 ასაღები (COD): <strong class="text-amber-800">${codVal} ₾</strong>` : '✅ გადახდილია'}
                        • საკურიერო: <strong>${feeVal} ₾</strong>
                        ${ord.description ? ` • 📝 ${ord.description}` : ''}
                      </p>
                    </div>
                    <div class="flex sm:flex-col gap-1.5 shrink-0">
                      <button type="button" data-live-order-track="${ord.trackingNumber}" class="px-3 py-1.5 rounded-lg bg-[#F6AA02] hover:bg-amber-500 text-zinc-950 font-black text-[11px] transition cursor-pointer">
                        🔍 თრექინგი
                      </button>
                      ${cleanPhone
                  ? `<a href="https://wa.me/${intlPhone}?text=${waText}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[11px] text-center transition">💬 WhatsApp</a>`
                  : ''
                }
                    </div>
                  </div>
                `;
            })
            .join('');
        } catch (err) {
          container.innerHTML = '<div class="text-center py-8 text-rose-600 text-xs font-bold">ვერ მოხერხდა ამანათების ჩატვირთვა.</div>';
        }
      }

      // Pre-fetch order count badge quietly in background
      setTimeout(() => {
        fetch('/api/bog-pay', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'dilo_list_orders', pageSize: 1 })
        })
          .then((r) => r.json())
          .then((d) => {
            const countBadge = document.getElementById('dilo-total-orders-count');
            if (countBadge && d && typeof d.total === 'number') {
              countBadge.textContent = String(d.total);
            }
          })
          .catch(() => { });
      }, 2000);

      const refreshOrdersBtn = document.getElementById('dilo-orders-refresh-btn');
      const ordersSearchInput = document.getElementById('dilo-orders-search-input');
      if (refreshOrdersBtn) {
        refreshOrdersBtn.addEventListener('click', () => {
          loadDiloPartnerOrdersList(ordersSearchInput ? ordersSearchInput.value.trim() : '');
        });
      }
      if (ordersSearchInput) {
        ordersSearchInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            loadDiloPartnerOrdersList(ordersSearchInput.value.trim());
          }
        });
      }

      const ordersLiveContainer = document.getElementById('dilo-orders-live-container');
      if (ordersLiveContainer) {
        ordersLiveContainer.addEventListener('click', (e) => {
          const trkBtn = e.target.closest('[data-live-order-track]');
          if (trkBtn) {
            const code = trkBtn.getAttribute('data-live-order-track');
            if (diloDispatchModalEl) diloDispatchModalEl.classList.add('hidden');
            openDiloTrackingModal(code);
          }
        });
      }

      const closeDiloDispatchTopBtn = document.getElementById('close-dilo-dispatch-modal-btn');
      const closeDiloDispatchFootBtn = document.getElementById('close-dilo-dispatch-footer-btn');
      if (closeDiloDispatchTopBtn && diloDispatchModalEl) {
        closeDiloDispatchTopBtn.addEventListener('click', () => diloDispatchModalEl.classList.add('hidden'));
      }
      if (closeDiloDispatchFootBtn && diloDispatchModalEl) {
        closeDiloDispatchFootBtn.addEventListener('click', () => diloDispatchModalEl.classList.add('hidden'));
      }
      if (diloDispatchModalEl) {
        diloDispatchModalEl.addEventListener('click', (e) => {
          if (e.target === diloDispatchModalEl) diloDispatchModalEl.classList.add('hidden');
        });
      }

      // Save Tracking Code to Sale
      const saveTrackingBtn = document.getElementById('save-dispatch-tracking-btn');
      if (saveTrackingBtn) {
        saveTrackingBtn.addEventListener('click', async () => {
          if (!activeDispatchSale) return;
          const codeInput = document.getElementById('dispatch-tracking-code-input');
          const code = codeInput ? codeInput.value.trim() : '';
          saveTrackingBtn.textContent = '⏳ ინახება...';
          try {
            const res = await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'X-Iyidebaa-Owner': '1' },
              body: JSON.stringify({
                action: 'update_sale_tracking',
                saleId: activeDispatchSale.id,
                diloTrackingCode: code
              })
            });
            const data = await res.json();
            if (data && Array.isArray(data.sales)) {
              allSalesNotifications = data.sales;
              renderSalesNotificationsModalList();
            }
            activeDispatchSale.diloTrackingCode = code;
            saveTrackingBtn.textContent = '✓ შენახულია!';
            if (typeof showWishlistToast === 'function') {
              showWishlistToast(`✓ Dilo თრექინგ კოდი (${code}) შენახულია შეკვეთაზე!`);
            }
            setTimeout(() => {
              saveTrackingBtn.textContent = '💾 შენახვა';
            }, 2000);
          } catch (e) {
            saveTrackingBtn.textContent = '💾 შენახვა';
          }
        });
      }

      // Send Tracking Code to Customer via WhatsApp
      const sendTrackingWhatsAppBtn = document.getElementById('send-tracking-whatsapp-btn');
      if (sendTrackingWhatsAppBtn) {
        sendTrackingWhatsAppBtn.addEventListener('click', () => {
          const codeInput = document.getElementById('dispatch-tracking-code-input');
          const fPhone = document.getElementById('dilo-form-phone');
          const code = (codeInput && codeInput.value.trim()) || (activeDispatchSale && activeDispatchSale.diloTrackingCode) || 'DL-';
          const phoneSource = (fPhone && fPhone.value.trim()) || (activeDispatchSale && activeDispatchSale.customerPhone) || '551588579';
          const rawPhone = String(phoneSource).replace(/[^0-9]/g, '');
          const intlPhone = rawPhone.startsWith('995')
            ? rawPhone
            : rawPhone.startsWith('5')
              ? '995' + rawPhone
              : rawPhone.replace(/^0/, '995');

          const prodTitle = (activeDispatchSale && activeDispatchSale.productName) || 'შეკვეთა';
          const message = `გამარჯობა! თქვენი შეკვეთა "${prodTitle}" გაფორმდა საკურიერო კომპანია Dilo Delivery-ში (dilo.ge).\n\n📦 თქვენი ამანათის თრექინგ კოდია: ${code}\n\nთვალყურის დევნება შეგიძლიათ პირდაპირ ჩვენს საიტზე: https://iyidebaa.ge („🚚 Dilo.ge შეკვეთა / გაგზავნა“ ღილაკით) ან Dilo Delivery-ს ცხელ ხაზზე: 595 304 000.\n\nმადლობა რომ გვენდობით!`;

          const url = `https://wa.me/${intlPhone}?text=${encodeURIComponent(message)}`;
          window.open(url, '_blank', 'noopener,noreferrer');
        });
      }

      // =========================================================================
      // VISITORS & GEOLOCATION ANALYTICS SYSTEM (საქართველო: რეგიონები/ქალაქები + მსოფლიო)
      // =========================================================================
      const COUNTRY_MAP_KA = {
        GE: { name: 'საქართველო', flag: '🇬🇪' },
        IT: { name: 'იტალია', flag: '🇮🇹' },
        GR: { name: 'საბერძნეთი', flag: '🇬🇷' },
        DE: { name: 'გერმანია', flag: '🇩🇪' },
        US: { name: 'აშშ', flag: '🇺🇸' },
        FR: { name: 'საფრანგეთი', flag: '🇫🇷' },
        ES: { name: 'ესპანეთი', flag: '🇪🇸' },
        TR: { name: 'თურქეთი', flag: '🇹🇷' },
        PL: { name: 'პოლონეთი', flag: '🇵🇱' },
        IL: { name: 'ისრაელი', flag: '🇮🇱' },
        GB: { name: 'დიდი ბრიტანეთი', flag: '🇬🇧' },
        UK: { name: 'დიდი ბრიტანეთი', flag: '🇬🇧' },
        UA: { name: 'უკრაინა', flag: '🇺🇦' },
        AZ: { name: 'აზერბაიჯანი', flag: '🇦🇿' },
        AM: { name: 'სომხეთი', flag: '🇦🇲' },
        RU: { name: 'რუსეთი', flag: '🇷🇺' },
        AT: { name: 'ავსტრია', flag: '🇦🇹' },
        BE: { name: 'ბელგია', flag: '🇧🇪' },
        NL: { name: 'ნიდერლანდები', flag: '🇳🇱' },
        CA: { name: 'კანადა', flag: '🇨🇦' },
        CY: { name: 'კვიპროსი', flag: '🇨🇾' },
        CZ: { name: 'ჩეხეთი', flag: '🇨🇿' },
        PT: { name: 'პორტუგალია', flag: '🇵🇹' },
        SE: { name: 'შვედეთი', flag: '🇸🇪' },
        CH: { name: 'შვეიცარია', flag: '🇨🇭' },
        IE: { name: 'ირლანდია', flag: '🇮🇪' },
        AE: { name: 'არაბთა გაერთიანებული საამიროები', flag: '🇦🇪' },
        CN: { name: 'ჩინეთი', flag: '🇨🇳' },
        JP: { name: 'იაპონია', flag: '🇯🇵' }
      };

      const GEORGIAN_CITIES_AND_REGIONS = {
        // თბილისი
        tbilisi: { city: 'თბილისი', region: 'თბილისი' },
        "t'bilisi": { city: 'თბილისი', region: 'თბილისი' },
        // აჭარა
        batumi: { city: 'ბათუმი', region: 'აჭარა' },
        kobuleti: { city: 'ქობულეთი', region: 'აჭარა' },
        khelvachauri: { city: 'ხელვაჩაური', region: 'აჭარა' },
        khulo: { city: 'ხულო', region: 'აჭარა' },
        shuakhevi: { city: 'შუახევი', region: 'აჭარა' },
        keda: { city: 'ქედა', region: 'აჭარა' },
        chakvi: { city: 'ჩაქვი', region: 'აჭარა' },
        sarpi: { city: 'სარფი', region: 'აჭარა' },
        // სამეგრელო-ზემო სვანეთი
        zugdidi: { city: 'ზუგდიდი', region: 'სამეგრელო-ზემო სვანეთი' },
        poti: { city: 'ფოთი', region: 'სამეგრელო-ზემო სვანეთი' },
        "p'ot'i": { city: 'ფოთი', region: 'სამეგრელო-ზემო სვანეთი' },
        senaki: { city: 'სენაკი', region: 'სამეგრელო-ზემო სვანეთი' },
        abasha: { city: 'აბაშა', region: 'სამეგრელო-ზემო სვანეთი' },
        martvili: { city: 'მარტვილი', region: 'სამეგრელო-ზემო სვანეთი' },
        khobi: { city: 'ხობი', region: 'სამეგრელო-ზემო სვანეთი' },
        tsalenjikha: { city: 'წალენჯიხა', region: 'სამეგრელო-ზემო სვანეთი' },
        chkhorotsku: { city: 'ჩხოროწყუ', region: 'სამეგრელო-ზემო სვანეთი' },
        mestia: { city: 'მესტია', region: 'სამეგრელო-ზემო სვანეთი' },
        anaklia: { city: 'ანაკლია', region: 'სამეგრელო-ზემო სვანეთი' },
        // კახეთი
        telavi: { city: 'თელავი', region: 'კახეთი' },
        "t'elavi": { city: 'თელავი', region: 'კახეთი' },
        sighnaghi: { city: 'სიღნაღი', region: 'კახეთი' },
        signagi: { city: 'სიღნაღი', region: 'კახეთი' },
        snighnaghi: { city: 'სიღნაღი', region: 'კახეთი' },
        gurjaani: { city: 'გურჯაანი', region: 'კახეთი' },
        sagarejo: { city: 'საგარეჯო', region: 'კახეთი' },
        kvareli: { city: 'ყვარელი', region: 'კახეთი' },
        qvareli: { city: 'ყვარელი', region: 'კახეთი' },
        lagodekhi: { city: 'ლაგოდეხი', region: 'კახეთი' },
        dedoplistskaro: { city: 'დედოფლისწყარო', region: 'კახეთი' },
        akhmeta: { city: 'ახმეტა', region: 'კახეთი' },
        tsinandali: { city: 'წინანდალი', region: 'კახეთი' },
        // იმერეთი
        kutaisi: { city: 'ქუთაისი', region: 'იმერეთი' },
        "k'ut'aisi": { city: 'ქუთაისი', region: 'იმერეთი' },
        zestafoni: { city: 'ზესტაფონი', region: 'იმერეთი' },
        zestaponi: { city: 'ზესტაფონი', region: 'იმერეთი' },
        samtredia: { city: 'სამტრედია', region: 'იმერეთი' },
        chiatura: { city: 'ჭიათურა', region: 'იმერეთი' },
        tskaltubo: { city: 'წყალტუბო', region: 'იმერეთი' },
        tsqaltubo: { city: 'წყალტუბო', region: 'იმერეთი' },
        sachkhere: { city: 'საჩხერე', region: 'იმერეთი' },
        tkibuli: { city: 'ტყიბული', region: 'იმერეთი' },
        khoni: { city: 'ხონი', region: 'იმერეთი' },
        vani: { city: 'ვანი', region: 'იმერეთი' },
        baghdati: { city: 'ბაღდათი', region: 'იმერეთი' },
        terjola: { city: 'თერჯოლა', region: 'იმერეთი' },
        kharagauli: { city: 'ხარაგაული', region: 'იმერეთი' },
        // ქვემო ქართლი
        rustavi: { city: 'რუსთავი', region: 'ქვემო ქართლი' },
        marneuli: { city: 'მარნეული', region: 'ქვემო ქართლი' },
        gardabani: { city: 'გარდაბანი', region: 'ქვემო ქართლი' },
        bolnisi: { city: 'ბოლნისი', region: 'ქვემო ქართლი' },
        dmanisi: { city: 'დმანისი', region: 'ქვემო ქართლი' },
        tsalka: { city: 'წალკა', region: 'ქვემო ქართლი' },
        tetritskaro: { city: 'თეთრიწყარო', region: 'ქვემო ქართლი' },
        // შიდა ქართლი
        gori: { city: 'გორი', region: 'შიდა ქართლი' },
        khashuri: { city: 'ხაშური', region: 'შიდა ქართლი' },
        kaspi: { city: 'კასპი', region: 'შიდა ქართლი' },
        kareli: { city: 'ქარელი', region: 'შიდა ქართლი' },
        surami: { city: 'სურამი', region: 'შიდა ქართლი' },
        // გურია
        ozurgeti: { city: 'ოზურგეთი', region: 'გურია' },
        lanchkhuti: { city: 'ლანჩხუთი', region: 'გურია' },
        chokhatauri: { city: 'ჩოხატაური', region: 'გურია' },
        ureki: { city: 'ურეკი', region: 'გურია' },
        // სამცხე-ჯავახეთი
        akhaltzikhe: { city: 'ახალციხე', region: 'სამცხე-ჯავახეთი' },
        akhaltsikhe: { city: 'ახალციხე', region: 'სამცხე-ჯავახეთი' },
        borjomi: { city: 'ბორჯომი', region: 'სამცხე-ჯავახეთი' },
        akhalkalaki: { city: 'ახალქალაქი', region: 'სამცხე-ჯავახეთი' },
        ninotsminda: { city: 'ნინოწმინდა', region: 'სამცხე-ჯავახეთი' },
        bakuriani: { city: 'ბაკურიანი', region: 'სამცხე-ჯავახეთი' },
        abastumani: { city: 'აბასთუმანი', region: 'სამცხე-ჯავახეთი' },
        // მცხეთა-მთიანეთი
        mtskheta: { city: 'მცხეთა', region: 'მცხეთა-მთიანეთი' },
        dusheti: { city: 'დუშეთი', region: 'მცხეთა-მთიანეთი' },
        stepantsminda: { city: 'სტეფანწმინდა (ყაზბეგი)', region: 'მცხეთა-მთიანეთი' },
        kazbegi: { city: 'ყაზბეგი', region: 'მცხეთა-მთიანეთი' },
        tianeti: { city: 'თიანეთი', region: 'მცხეთა-მთიანეთი' },
        gudauri: { city: 'გუდაური', region: 'მცხეთა-მთიანეთი' },
        // რაჭა-ლეჩხუმი და ქვემო სვანეთი
        ambrolauri: { city: 'ამბროლაური', region: 'რაჭა-ლეჩხუმი' },
        oni: { city: 'ონი', region: 'რაჭა-ლეჩხუმი' },
        tsageri: { city: 'ცაგერი', region: 'რაჭა-ლეჩხუმი' },
        lentekhi: { city: 'ლენტეხი', region: 'რაჭა-ლეჩხუმი' },
        // აფხაზეთი
        sukhumi: { city: 'სოხუმი', region: 'აფხაზეთი' },
        gagra: { city: 'გაგრა', region: 'აფხაზეთი' }
      };

      const GEORGIAN_REGIONS_MAP = {
        tb: 'თბილისი',
        tbilisi: 'თბილისი',
        aj: 'აჭარა',
        adjara: 'აჭარა',
        ajara: 'აჭარა',
        'autonomous republic of adjara': 'აჭარა',
        sz: 'სამეგრელო-ზემო სვანეთი',
        samegrelo: 'სამეგრელო-ზემო სვანეთი',
        'samegrelo and zemo svaneti': 'სამეგრელო-ზემო სვანეთი',
        'samegrelo-zemo svaneti': 'სამეგრელო-ზემო სვანეთი',
        ka: 'კახეთი',
        kakheti: 'კახეთი',
        im: 'იმერეთი',
        imereti: 'იმერეთი',
        kk: 'ქვემო ქართლი',
        'kvemo kartli': 'ქვემო ქართლი',
        sk: 'შიდა ქართლი',
        'shida kartli': 'შიდა ქართლი',
        gu: 'გურია',
        guria: 'გურია',
        sj: 'სამცხე-ჯავახეთი',
        'samtskhe-javakheti': 'სამცხე-ჯავახეთი',
        mm: 'მცხეთა-მთიანეთი',
        'mtskheta-mtianeti': 'მცხეთა-მთიანეთი',
        rl: 'რაჭა-ლეჩხუმი',
        'racha-lechkhumi and kvemo svaneti': 'რაჭა-ლეჩხუმი',
        ab: 'აფხაზეთი',
        abkhazia: 'აფხაზეთი'
      };

      const WORLD_CITIES_KA = {
        rome: 'რომი',
        roma: 'რომი',
        milan: 'მილანი',
        milano: 'მილანი',
        bari: 'ბარი',
        naples: 'ნეაპოლი',
        napoli: 'ნეაპოლი',
        florence: 'ფლორენცია',
        venice: 'ვენეცია',
        athens: 'ათენი',
        thessaloniki: 'სალონიკი',
        berlin: 'ბერლინი',
        munich: 'მიუნხენი',
        frankfurt: 'ფრანკფურტი',
        hamburg: 'ჰამბურგი',
        paris: 'პარიზი',
        lyon: 'ლიონი',
        nice: 'ნიცა',
        madrid: 'მადრიდი',
        barcelona: 'ბარსელონა',
        valencia: 'ვალენსია',
        istanbul: 'სტამბოლი',
        ankara: 'ანკარა',
        antalya: 'ანტალია',
        trabzon: 'ტრაპიზონი',
        rize: 'რიზე',
        'new york': 'ნიუ-იორკი',
        'los angeles': 'ლოს-ანჯელესი',
        chicago: 'ჩიკაგო',
        miami: 'მაიამი',
        washington: 'ვაშინგტონი',
        london: 'ლონდონი',
        manchester: 'მანჩესტერი',
        warsaw: 'ვარშავა',
        krakow: 'კრაკოვი',
        'tel aviv': 'თელ-ავივი',
        jerusalem: 'იერუსალიმი',
        haifa: 'ჰაიფა',
        vienna: 'ვენა',
        brussels: 'ბრიუსელი',
        amsterdam: 'ამსტერდამი',
        prague: 'პრაღა',
        kyiv: 'კიევი',
        kiev: 'კიევი',
        baku: 'ბაქო',
        yerevan: 'ერევანი',
        moscow: 'მოსკოვი',
        dubai: 'დუბაი',
        limassol: 'ლიმასოლი',
        nicosia: 'ნიქოზია',
        toronto: 'ტორონტო'
      };

      function normalizeGeoToGeorgian(rawGeo) {
        const code = String(rawGeo.countryCode || 'GE').toUpperCase();
        const cInfo = COUNTRY_MAP_KA[code] || {
          name: rawGeo.countryName || code || 'უცხოეთი',
          flag: code === 'GE' ? '🇬🇪' : '🌍'
        };
        const rawCityLower = String(rawGeo.city || '').trim().toLowerCase();
        const rawRegLower = String(rawGeo.region || '').trim().toLowerCase();

        if (code === 'GE') {
          const matchedCity = GEORGIAN_CITIES_AND_REGIONS[rawCityLower];
          if (matchedCity) {
            return {
              countryCode: 'GE',
              countryName: 'საქართველო',
              flag: '🇬🇪',
              region: matchedCity.region,
              city: matchedCity.city,
              isGeorgia: true
            };
          }
          const matchedRegion = GEORGIAN_REGIONS_MAP[rawRegLower] || (rawGeo.region ? rawGeo.region : 'თბილისი');
          const displayCity = rawGeo.city ? rawGeo.city : matchedRegion;
          return {
            countryCode: 'GE',
            countryName: 'საქართველო',
            flag: '🇬🇪',
            region: matchedRegion,
            city: displayCity === 'Tbilisi' ? 'თბილისი' : displayCity,
            isGeorgia: true
          };
        } else {
          const worldCityKa = WORLD_CITIES_KA[rawCityLower] || rawGeo.city || 'უცნობი ქალაქი';
          return {
            countryCode: code,
            countryName: cInfo.name,
            flag: cInfo.flag,
            region: rawGeo.region || cInfo.name,
            city: worldCityKa,
            isGeorgia: false
          };
        }
      }

      function getOrCreateVisitorSessionId() {
        const KEY = 'iyidebaa_visitor_id_v1';
        try {
          let vid = localStorage.getItem(KEY);
          if (!vid) {
            vid = 'vis_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
            localStorage.setItem(KEY, vid);
          }
          return vid;
        } catch (e) {
          return 'vis_' + Date.now();
        }
      }

      let activeVisitorsFilter = 'all';
      let cachedAllVisitorsList = [];

      function updateVisitorKpiActiveStyles() {
        document.querySelectorAll('[data-vstat-filter]').forEach((card) => {
          const f = card.getAttribute('data-vstat-filter');
          const isActive = f === activeVisitorsFilter;
          card.classList.remove(
            'ring-2', 'ring-zinc-900/20', 'ring-emerald-500/40', 'ring-blue-500/40', 'ring-purple-500/40',
            'border-zinc-900', 'border-emerald-500', 'border-blue-500', 'border-purple-500',
            'border-zinc-200', 'border-emerald-200', 'border-blue-200', 'border-purple-200'
          );
          if (f === 'all') {
            card.classList.add(isActive ? 'border-zinc-900' : 'border-zinc-200');
            if (isActive) card.classList.add('ring-2', 'ring-zinc-900/20');
          } else if (f === 'online') {
            card.classList.add(isActive ? 'border-emerald-500' : 'border-emerald-200');
            if (isActive) card.classList.add('ring-2', 'ring-emerald-500/40');
          } else if (f === 'georgia') {
            card.classList.add(isActive ? 'border-blue-500' : 'border-blue-200');
            if (isActive) card.classList.add('ring-2', 'ring-blue-500/40');
          } else if (f === 'abroad') {
            card.classList.add(isActive ? 'border-purple-500' : 'border-purple-200');
            if (isActive) card.classList.add('ring-2', 'ring-purple-500/40');
          }
        });
      }

      function renderVisitorsAnalyticsModal(visitorsList) {
        cachedAllVisitorsList = Array.isArray(visitorsList) ? visitorsList : [];
        const list = Array.isArray(visitorsList) ? visitorsList : [];
        const totalVisitors = list.length;
        const totalViews = list.reduce((acc, v) => acc + (Number(v.visitsCount) || 1), 0);
        const nowMs = Date.now();
        const onlineNow = Math.max(
          1,
          list.filter((v) => {
            const t = new Date(v.lastSeenAt || v.firstSeenAt || 0).getTime();
            return nowMs - t <= 15 * 60 * 1000;
          }).length
        );

        const georgiaVisitors = list.filter((v) => v.isGeorgia !== false && String(v.countryCode || 'GE').toUpperCase() === 'GE');
        const abroadVisitors = list.filter((v) => v.isGeorgia === false || String(v.countryCode || 'GE').toUpperCase() !== 'GE');

        const georgiaPct = totalVisitors > 0 ? Math.round((georgiaVisitors.length / totalVisitors) * 100) : 0;
        const abroadPct = totalVisitors > 0 ? Math.round((abroadVisitors.length / totalVisitors) * 100) : 0;

        const badgeEl = document.getElementById('toolbar-visitors-count-badge');
        if (badgeEl) badgeEl.textContent = String(totalVisitors || 1);

        const totalVisEl = document.getElementById('vstat-total-visitors');
        const totalViewsEl = document.getElementById('vstat-total-views');
        const onlineNowEl = document.getElementById('vstat-online-now');
        const geoCountEl = document.getElementById('vstat-georgia-count');
        const geoPctEl = document.getElementById('vstat-georgia-pct');
        const abrCountEl = document.getElementById('vstat-abroad-count');
        const abrPctEl = document.getElementById('vstat-abroad-pct');

        if (totalVisEl) totalVisEl.textContent = String(totalVisitors);
        if (totalViewsEl) totalViewsEl.textContent = String(totalViews);
        if (onlineNowEl) onlineNowEl.textContent = String(onlineNow);
        if (geoCountEl) geoCountEl.textContent = String(georgiaVisitors.length);
        if (geoPctEl) geoPctEl.textContent = `${georgiaPct}% ვიზიტორების`;
        if (abrCountEl) abrCountEl.textContent = String(abroadVisitors.length);
        if (abrPctEl) abrPctEl.textContent = `${abroadPct}% ვიზიტორების`;

        // 1. Aggregate Georgian Regions
        const regionsCountMap = {};
        georgiaVisitors.forEach((v) => {
          const reg = v.region || 'თბილისი';
          regionsCountMap[reg] = (regionsCountMap[reg] || 0) + 1;
        });
        const sortedRegions = Object.entries(regionsCountMap).sort((a, b) => b[1] - a[1]);
        const regContainer = document.getElementById('vstat-georgia-regions-list');
        if (regContainer) {
          if (sortedRegions.length === 0) {
            regContainer.innerHTML = '<div class="text-xs text-zinc-400 py-4 text-center">ჯერ მონაცემები არ არის</div>';
          } else {
            regContainer.innerHTML = sortedRegions
              .map(([regName, count]) => {
                const pct = georgiaVisitors.length > 0 ? Math.round((count / georgiaVisitors.length) * 100) : 0;
                return `
                    <div class="p-2.5 rounded-xl bg-stone-50 border border-zinc-200/80">
                      <div class="flex items-center justify-between text-xs font-extrabold text-zinc-800">
                        <span>📍 ${regName}</span>
                        <span class="px-2 py-0.5 rounded-lg bg-blue-100 text-blue-800 font-black">${count} ვიზიტორი (${pct}%)</span>
                      </div>
                      <div class="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden mt-1.5">
                        <div class="h-full bg-blue-600 rounded-full" style="width: ${Math.max(6, pct)}%"></div>
                      </div>
                    </div>
                  `;
              })
              .join('');
          }
        }

        // 2. Aggregate Georgian Cities
        const citiesCountMap = {};
        georgiaVisitors.forEach((v) => {
          const cityKey = `${v.city || 'თბილისი'} (${v.region || 'საქართველო'})`;
          citiesCountMap[cityKey] = (citiesCountMap[cityKey] || 0) + 1;
        });
        const sortedCities = Object.entries(citiesCountMap).sort((a, b) => b[1] - a[1]);
        const citiesContainer = document.getElementById('vstat-georgia-cities-list');
        if (citiesContainer) {
          if (sortedCities.length === 0) {
            citiesContainer.innerHTML = '<div class="text-xs text-zinc-400 py-4 text-center">ჯერ მონაცემები არ არის</div>';
          } else {
            citiesContainer.innerHTML = sortedCities
              .map(([cityLabel, count]) => {
                const pct = georgiaVisitors.length > 0 ? Math.round((count / georgiaVisitors.length) * 100) : 0;
                return `
                    <div class="p-2.5 rounded-xl bg-stone-50 border border-zinc-200/80">
                      <div class="flex items-center justify-between text-xs font-extrabold text-zinc-800">
                        <span>🏙️ ${cityLabel}</span>
                        <span class="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 font-black">${count} (${pct}%)</span>
                      </div>
                      <div class="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden mt-1.5">
                        <div class="h-full bg-emerald-600 rounded-full" style="width: ${Math.max(6, pct)}%"></div>
                      </div>
                    </div>
                  `;
              })
              .join('');
          }
        }

        // 3. Aggregate World / Abroad Locations
        const worldCountMap = {};
        abroadVisitors.forEach((v) => {
          const flag = v.flag || '🌍';
          const country = v.countryName || v.countryCode || 'უცხოეთი';
          const city = v.city || 'უცნობი ქალაქი';
          const key = `${flag} ${country} — ${city}`;
          worldCountMap[key] = (worldCountMap[key] || 0) + 1;
        });
        const sortedWorld = Object.entries(worldCountMap).sort((a, b) => b[1] - a[1]);
        const worldContainer = document.getElementById('vstat-world-locations-list');
        if (worldContainer) {
          if (sortedWorld.length === 0) {
            worldContainer.innerHTML = '<div class="text-xs text-zinc-400 py-4 text-center">უცხოეთიდან ჯერ არავინ შემოსულა</div>';
          } else {
            worldContainer.innerHTML = sortedWorld
              .map(([worldLabel, count]) => {
                const pct = abroadVisitors.length > 0 ? Math.round((count / abroadVisitors.length) * 100) : 0;
                return `
                    <div class="p-2.5 rounded-xl bg-purple-50/60 border border-purple-200/80">
                      <div class="flex items-center justify-between text-xs font-extrabold text-zinc-800">
                        <span>${worldLabel}</span>
                        <span class="px-2 py-0.5 rounded-lg bg-purple-100 text-purple-800 font-black">${count} (${pct}%)</span>
                      </div>
                      <div class="w-full h-1.5 bg-purple-100 rounded-full overflow-hidden mt-1.5">
                        <div class="h-full bg-purple-600 rounded-full" style="width: ${Math.max(6, pct)}%"></div>
                      </div>
                    </div>
                  `;
              })
              .join('');
          }
        }

        // 4. Recent Visitors Detailed List (with exact timestamps & viewed products chronology)
        const recentContainer = document.getElementById('vstat-recent-visitors-list');
        if (recentContainer) {
          let localTimeline = [];
          try {
            const rawLocal = localStorage.getItem('iyidebaa_visitor_timeline_v1');
            if (rawLocal) {
              const parsed = JSON.parse(rawLocal);
              if (Array.isArray(parsed)) localTimeline = parsed;
            }
          } catch (e) { }
          const currentVid = typeof getOrCreateVisitorSessionId === 'function' ? getOrCreateVisitorSessionId() : '';
          const nowMsForFilter = Date.now();
          let displayList = list.map((item) => ({ ...item }));
          if (currentVid && localTimeline.length > 0) {
            const meIdx = displayList.findIndex((v) => v.visitorId === currentVid);
            if (meIdx !== -1) {
              const merged = [...localTimeline, ...(Array.isArray(displayList[meIdx].viewedProducts) ? displayList[meIdx].viewedProducts : [])];
              displayList[meIdx].viewedProducts = merged.slice(0, 30);
            } else {
              displayList.unshift({
                visitorId: currentVid,
                countryCode: 'GE',
                countryName: 'საქართველო',
                regionName: 'TB',
                cityName: 'Tbilisi',
                deviceType: /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent || '') ? 'mobile' : 'desktop',
                currentPage: localTimeline[0].productName || 'მთავარი გვერდი',
                visitsCount: 1,
                viewedProducts: localTimeline.slice(0, 30),
                firstSeenAt: localTimeline[localTimeline.length - 1].viewedAt,
                lastSeenAt: localTimeline[0].viewedAt
              });
            }
          }

          // Apply active KPI card filter (all / online / georgia / abroad) — show FULL list!
          if (activeVisitorsFilter === 'online') {
            displayList = displayList.filter((v) => {
              const t = v.lastSeenAt ? new Date(v.lastSeenAt).getTime() : 0;
              return nowMsForFilter - t <= 15 * 60 * 1000;
            });
          } else if (activeVisitorsFilter === 'georgia') {
            displayList = displayList.filter((v) => v.isGeorgia !== false && String(v.countryCode || 'GE').toUpperCase() === 'GE');
          } else if (activeVisitorsFilter === 'abroad') {
            displayList = displayList.filter((v) => v.isGeorgia === false || String(v.countryCode || 'GE').toUpperCase() !== 'GE');
          }
          updateVisitorKpiActiveStyles();

          const filterLabels = {
            all: `👥 ყველა ვიზიტორი (${displayList.length})`,
            online: `🟢 ახლა საიტზეა — ბოლო 15 წთ (${displayList.length})`,
            georgia: `🇬🇪 ვიზიტორები საქართველოდან (${displayList.length})`,
            abroad: `🌍 ვიზიტორები უცხოეთიდან (${displayList.length})`
          };
          const activeBannerHtml = `<div class="px-3 py-2 rounded-xl bg-zinc-900 text-white text-xs font-extrabold flex items-center justify-between gap-2 mb-2">
            <span>${filterLabels[activeVisitorsFilter] || filterLabels.all}</span>
            ${activeVisitorsFilter !== 'all' ? `<button type="button" onclick="window.__setVstatFilter && window.__setVstatFilter('all')" class="px-2 py-0.5 rounded-lg bg-white/15 hover:bg-white/25 text-[10px] font-bold cursor-pointer">ყველას ჩვენება</button>` : ''}
          </div>`;

          if (displayList.length === 0) {
            recentContainer.innerHTML = activeBannerHtml + '<div class="text-xs text-zinc-400 py-4 text-center">ამ ფილტრით ვიზიტორები არ მოიძებნა</div>';
          } else {
            recentContainer.innerHTML = activeBannerHtml + displayList
              .map((v) => {
                const isGeo = v.isGeorgia !== false && String(v.countryCode || 'GE').toUpperCase() === 'GE';
                const flag = v.flag || (isGeo ? '🇬🇪' : '🌍');
                const dtLast = v.lastSeenAt ? new Date(v.lastSeenAt).toLocaleString('ka-GE') : '';
                const dtFirst = v.firstSeenAt ? new Date(v.firstSeenAt).toLocaleString('ka-GE') : '';
                const regionTxt = v.region || v.regionName || (isGeo ? 'თბილისი' : '-');
                const cityTxt = v.city || v.cityName || (isGeo ? 'თბილისი' : '-');
                const rawDev = String(v.device || v.deviceType || '').toLowerCase();
                const devLabel = rawDev.includes('mob') ? '📱 მობილური' : rawDev.includes('desk') ? '💻 კომპიუტერი' : (v.device || 'Browser');
                const badgeClass = isGeo
                  ? 'bg-blue-100 text-blue-800 border-blue-200'
                  : 'bg-purple-100 text-purple-800 border-purple-200';
                const isMe = currentVid && v.visitorId === currentVid;
                const locationTitle = isGeo
                  ? `${flag} საქართველო • რეგიონი: ${regionTxt} • ქალაქი: ${cityTxt}${isMe ? ' (თქვენ)' : ''}`
                  : `${flag} ${v.countryName || v.countryCode} • ქალაქი: ${cityTxt} (${regionTxt})${isMe ? ' (თქვენ)' : ''}`;
                const viewed = Array.isArray(v.viewedProducts) ? v.viewedProducts : [];
                const safeCurrentPage = String(v.currentPage || 'მთავარი გვერდი').replace(/</g, '&lt;');
                const safeVid = String(v.visitorId || '').replace(/</g, '&lt;');
                const timelinePreview = viewed.length > 0
                  ? `<div class="mt-1.5 flex flex-wrap gap-1.5">
                      ${viewed
                        .slice(0, 4)
                        .map((vp) => {
                          const t = vp.viewedAt
                            ? new Date(vp.viewedAt).toLocaleTimeString('ka-GE', { hour: '2-digit', minute: '2-digit' })
                            : '';
                          const pName = String(vp.productName || vp.productId || '').replace(/</g, '&lt;');
                          return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-amber-200 text-[10px] font-bold text-zinc-800 shadow-2xs">
                            <span class="text-amber-700 font-mono-num">${t}</span>
                            <span>•</span>
                            <span class="max-w-[150px] truncate">${pName}</span>
                          </span>`;
                        })
                        .join('')}
                      ${viewed.length > 4 ? `<span class="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-[10px] font-black">+${viewed.length - 4} კიდევ</span>` : ''}
                    </div>`
                  : '';
                const fullTimelineRows = viewed.length > 0
                  ? viewed
                      .map((vp, i) => {
                        const dt = vp.viewedAt ? new Date(vp.viewedAt).toLocaleString('ka-GE') : '';
                        const pName = String(vp.productName || vp.productId || '').replace(/</g, '&lt;');
                        const safePid = String(vp.productId || '').replace(/"/g, '&quot;');
                        return `<div class="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white border border-zinc-200 text-[11px]">
                          <div class="flex items-center gap-2 min-w-0">
                            <span class="w-5 h-5 rounded-full bg-amber-100 text-amber-900 font-black text-[10px] flex items-center justify-center shrink-0">${i + 1}</span>
                            <span class="font-bold text-zinc-900 truncate">${pName}</span>
                          </div>
                          <div class="flex items-center gap-2 shrink-0">
                            <span class="font-mono-num text-[10px] text-zinc-500">${dt}</span>
                            ${safePid ? `<button type="button" onclick="window.openProductModal && window.openProductModal('${safePid}')" class="px-2 py-0.5 rounded-md bg-zinc-900 hover:bg-zinc-700 text-white text-[10px] font-bold cursor-pointer">ნივთის ნახვა →</button>` : ''}
                          </div>
                        </div>`;
                      })
                      .join('')
                  : `<div class="text-[11px] text-zinc-400 italic px-1">დათვალიერებული ნივთების ჩანაწერი ჯერ არ აქვს.</div>`;

                return `
                    <details class="group rounded-xl bg-stone-50 border ${isMe ? 'border-emerald-300 ring-1 ring-emerald-200' : 'border-zinc-200'} overflow-hidden">
                      <summary class="p-3 cursor-pointer list-none hover:bg-stone-100/80 fast-transition">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <div class="flex items-center gap-2 min-w-0">
                            <span class="px-2 py-1 rounded-lg text-[11px] font-black border shrink-0 ${badgeClass}">
                              ${isGeo ? '🇬🇪 საქართველო' : '🌍 უცხოეთი'}
                            </span>
                            <div class="min-w-0">
                              <div class="text-xs font-extrabold text-zinc-900 truncate">${locationTitle}</div>
                              <div class="text-[11px] text-zinc-500">
                                შემოსვლა: <b>${v.visitsCount || 1}-ჯერ</b> • ${devLabel}
                              </div>
                            </div>
                          </div>
                          <div class="flex items-center gap-2 shrink-0">
                            <span class="text-[11px] font-bold text-zinc-600">${dtLast}</span>
                            <span class="px-2 py-0.5 rounded-md bg-zinc-900 text-white text-[10px] font-extrabold group-open:bg-amber-600">დეტალები ▾</span>
                          </div>
                        </div>
                        ${timelinePreview}
                      </summary>
                      <div class="px-3 pb-3 pt-2 border-t border-zinc-200 bg-white/70 space-y-2.5">
                        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                          <div class="p-2 rounded-lg bg-stone-50 border border-zinc-200">
                            <div class="text-[10px] text-zinc-500 font-bold">ქვეყანა / ქალაქი</div>
                            <div class="font-extrabold text-zinc-900">${flag} ${cityTxt} (${regionTxt})</div>
                          </div>
                          <div class="p-2 rounded-lg bg-stone-50 border border-zinc-200">
                            <div class="text-[10px] text-zinc-500 font-bold">მოწყობილობა</div>
                            <div class="font-extrabold text-zinc-900">${devLabel}</div>
                          </div>
                          <div class="p-2 rounded-lg bg-stone-50 border border-zinc-200">
                            <div class="text-[10px] text-zinc-500 font-bold">ვიზიტები</div>
                            <div class="font-extrabold text-zinc-900">${v.visitsCount || 1}-ჯერ</div>
                          </div>
                          <div class="p-2 rounded-lg bg-stone-50 border border-zinc-200">
                            <div class="text-[10px] text-zinc-500 font-bold">პირველად შემოვიდა</div>
                            <div class="font-mono-num font-bold text-zinc-800">${dtFirst || '-'}</div>
                          </div>
                          <div class="p-2 rounded-lg bg-stone-50 border border-zinc-200">
                            <div class="text-[10px] text-zinc-500 font-bold">ბოლოს შემოვიდა</div>
                            <div class="font-mono-num font-bold text-zinc-800">${dtLast || '-'}</div>
                          </div>
                          <div class="p-2 rounded-lg bg-stone-50 border border-zinc-200">
                            <div class="text-[10px] text-zinc-500 font-bold">ბოლო გვერდი</div>
                            <div class="font-bold text-zinc-900 truncate">${safeCurrentPage}</div>
                          </div>
                        </div>
                        <div class="space-y-1.5">
                          <div class="text-[11px] font-black text-zinc-700">🕒 დათვალიერებული ნივთების სრული ქრონოლოგია (${viewed.length}):</div>
                          <div class="space-y-1 max-h-[220px] overflow-y-auto pr-1">${fullTimelineRows}</div>
                        </div>
                        <div class="text-[10px] text-zinc-400 font-mono-num">ID: ${safeVid}</div>
                      </div>
                    </details>
                  `;
              })
              .join('');
          }
        }
      }

      async function detectAndRecordCurrentVisitor() {
        let detectedRaw = {
          countryCode: 'GE',
          countryName: 'Georgia',
          region: 'Tbilisi',
          city: 'Tbilisi'
        };
        try {
          const geoRes = await fetch('https://ipwho.is/');
          if (geoRes.ok) {
            const g = await geoRes.json();
            if (g && g.success !== false && g.country_code) {
              detectedRaw = {
                countryCode: g.country_code,
                countryName: g.country,
                region: g.region,
                city: g.city
              };
            }
          }
        } catch (e) {
          try {
            const backupRes = await fetch('https://freeipapi.com/api/json');
            if (backupRes.ok) {
              const b = await backupRes.json();
              if (b && b.countryCode) {
                detectedRaw = {
                  countryCode: b.countryCode,
                  countryName: b.countryName,
                  region: b.regionName,
                  city: b.cityName
                };
              }
            }
          } catch (e2) { }
        }

        const norm = normalizeGeoToGeorgian(detectedRaw);
        const myLocEl = document.getElementById('vstat-my-detected-location');
        if (myLocEl) {
          myLocEl.textContent = norm.isGeorgia
            ? `${norm.flag} საქართველო — ${norm.region}, ${norm.city}`
            : `${norm.flag} ${norm.countryName} — ${norm.city}`;
        }

        const isMobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent || '');
        const deviceLabel = isMobile ? '📱 მობილური' : '💻 კომპიუტერი';

        try {
          const r = await fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'record_visitor',
              visitorId: getOrCreateVisitorSessionId(),
              countryCode: norm.countryCode,
              countryName: norm.countryName,
              flag: norm.flag,
              region: norm.region,
              city: norm.city,
              isGeorgia: norm.isGeorgia,
              device: deviceLabel
            })
          });
          const d = await r.json();
          if (d && Array.isArray(d.visitors)) {
            renderVisitorsAnalyticsModal(d.visitors);
          }
        } catch (err) { }
      }

      async function fetchVisitorsStats() {
        let visitors = null;
        try {
          const r = await fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'get_visitor_stats' })
          });
          if (r.ok) {
            const d = await r.json();
            if (d && Array.isArray(d.visitors)) {
              visitors = d.visitors;
            }
          }
        } catch (err) { }

        if (!Array.isArray(visitors)) {
          try {
            const fb = await fetch('/visitors-stats.json?t=' + Date.now(), { cache: 'no-store' });
            if (fb.ok) {
              const fbData = await fb.json();
              if (fbData && Array.isArray(fbData.visitors)) {
                visitors = fbData.visitors;
              }
            }
          } catch (err) { }
        }

        if (Array.isArray(visitors)) {
          renderVisitorsAnalyticsModal(visitors);
        }
      }

      window.__setVstatFilter = function (filterKey) {
        activeVisitorsFilter = filterKey || 'all';
        renderVisitorsAnalyticsModal(cachedAllVisitorsList);
        const listEl = document.getElementById('vstat-recent-visitors-list');
        if (listEl) listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };

      document.addEventListener('click', (e) => {
        const kpiBtn = e.target.closest('[data-vstat-filter]');
        if (!kpiBtn) return;
        const f = kpiBtn.getAttribute('data-vstat-filter') || 'all';
        window.__setVstatFilter(f);
      });

      const openVisitorsBtn = document.getElementById('toolbar-visitors-stats-btn');
      const visitorsModalEl = document.getElementById('visitors-analytics-modal');
      const closeVisitorsTopBtn = document.getElementById('close-visitors-analytics-modal-btn');
      const closeVisitorsFooterBtn = document.getElementById('close-visitors-analytics-footer-btn');

      if (openVisitorsBtn && visitorsModalEl) {
        openVisitorsBtn.addEventListener('click', () => {
          visitorsModalEl.classList.remove('hidden');
          fetchVisitorsStats();
        });
      }
      if (closeVisitorsTopBtn && visitorsModalEl) {
        closeVisitorsTopBtn.addEventListener('click', () => visitorsModalEl.classList.add('hidden'));
      }
      if (closeVisitorsFooterBtn && visitorsModalEl) {
        closeVisitorsFooterBtn.addEventListener('click', () => visitorsModalEl.classList.add('hidden'));
      }
      if (visitorsModalEl) {
        visitorsModalEl.addEventListener('click', (e) => {
          if (e.target === visitorsModalEl) visitorsModalEl.classList.add('hidden');
        });
      }

      const refreshVisitorsBtn = document.getElementById('refresh-visitors-stats-btn');
      if (refreshVisitorsBtn) {
        refreshVisitorsBtn.addEventListener('click', () => fetchVisitorsStats());
      }

      const testGeoSamples = [
        { city: 'ზუგდიდი', region: 'სამეგრელო-ზემო სვანეთი' },
        { city: 'სიღნაღი', region: 'კახეთი' },
        { city: 'ბათუმი', region: 'აჭარა' },
        { city: 'ქუთაისი', region: 'იმერეთი' },
        { city: 'თელავი', region: 'კახეთი' },
        { city: 'სენაკი', region: 'სამეგრელო-ზემო სვანეთი' },
        { city: 'ქობულეთი', region: 'აჭარა' }
      ];
      let testGeoIdx = 0;
      const testVisitorGeoBtn = document.getElementById('test-visitor-georgia-btn');
      if (testVisitorGeoBtn) {
        testVisitorGeoBtn.addEventListener('click', async () => {
          const sample = testGeoSamples[testGeoIdx % testGeoSamples.length];
          testGeoIdx++;
          testVisitorGeoBtn.textContent = '⏳ ემატება...';
          try {
            const r = await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                action: 'record_visitor',
                visitorId: 'test_geo_' + Date.now(),
                countryCode: 'GE',
                countryName: 'საქართველო',
                flag: '🇬🇪',
                region: sample.region,
                city: sample.city,
                isGeorgia: true,
                device: '📱 მობილური (ტესტი)'
              })
            });
            const d = await r.json();
            if (d && Array.isArray(d.visitors)) {
              renderVisitorsAnalyticsModal(d.visitors);
            }
          } catch (e) { }
          testVisitorGeoBtn.textContent = '🇬🇪 ტესტი: რეგიონი (ზუგდიდი / სიღნაღი)';
        });
      }

      const testAbroadSamples = [
        { countryCode: 'IT', countryName: 'იტალია', flag: '🇮🇹', region: 'Lazio', city: 'რომი' },
        { countryCode: 'IT', countryName: 'იტალია', flag: '🇮🇹', region: 'Puglia', city: 'ბარი' },
        { countryCode: 'GR', countryName: 'საბერძნეთი', flag: '🇬🇷', region: 'Attica', city: 'ათენი' },
        { countryCode: 'DE', countryName: 'გერმანია', flag: '🇩🇪', region: 'Berlin', city: 'ბერლინი' },
        { countryCode: 'US', countryName: 'აშშ', flag: '🇺🇸', region: 'New York', city: 'ნიუ-იორკი' },
        { countryCode: 'FR', countryName: 'საფრანგეთი', flag: '🇫🇷', region: 'Île-de-France', city: 'პარიზი' }
      ];
      let testAbroadIdx = 0;
      const testVisitorAbroadBtn = document.getElementById('test-visitor-abroad-btn');
      if (testVisitorAbroadBtn) {
        testVisitorAbroadBtn.addEventListener('click', async () => {
          const sample = testAbroadSamples[testAbroadIdx % testAbroadSamples.length];
          testAbroadIdx++;
          testVisitorAbroadBtn.textContent = '⏳ ემატება...';
          try {
            const r = await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                action: 'record_visitor',
                visitorId: 'test_abr_' + Date.now(),
                countryCode: sample.countryCode,
                countryName: sample.countryName,
                flag: sample.flag,
                region: sample.region,
                city: sample.city,
                isGeorgia: false,
                device: '💻 კომპიუტერი (ტესტი)'
              })
            });
            const d = await r.json();
            if (d && Array.isArray(d.visitors)) {
              renderVisitorsAnalyticsModal(d.visitors);
            }
          } catch (e) { }
          testVisitorAbroadBtn.textContent = '🌍 ტესტი: უცხოეთი (რომი, იტალია)';
        });
      }

      const clearVisitorsBtn = document.getElementById('clear-visitors-stats-btn');
      if (clearVisitorsBtn) {
        clearVisitorsBtn.addEventListener('click', async () => {
          try {
            const r = await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ action: 'clear_visitor_stats' })
            });
            const d = await r.json();
            if (d && Array.isArray(d.visitors)) {
              renderVisitorsAnalyticsModal(d.visitors);
            }
          } catch (e) { }
        });
      }

      setTimeout(() => detectAndRecordCurrentVisitor(), 2000);
      setInterval(() => {
        if (!document.hidden && !document.body.classList.contains('customer-view-mode')) fetchVisitorsStats();
      }, 60000);

      // =========================================================================
      // PRODUCT SPECIFIC ANALYTICS SYSTEM (Views: Day, Month, Year & Sales: Card, Installment)
      // =========================================================================
      let productAnalyticsStore = {};

      function getTodayDateKey() {
        return new Date().toISOString().slice(0, 10);
      }
      function getMonthDateKey() {
        return new Date().toISOString().slice(0, 7);
      }
      function getYearDateKey() {
        return new Date().toISOString().slice(0, 4);
      }

      function loadLocalCachedProductAnalytics() {
        try {
          const raw = localStorage.getItem('iyidebaa_product_analytics_v1');
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
              productAnalyticsStore = parsed;
            }
          }
        } catch (e) { }
      }

      function saveLocalCachedProductAnalytics() {
        try {
          localStorage.setItem('iyidebaa_product_analytics_v1', JSON.stringify(productAnalyticsStore));
        } catch (e) { }
      }

      async function fetchServerProductAnalytics() {
        let products = null;
        try {
          const res = await fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'get_product_analytics' })
          });
          if (res.ok) {
            const data = await res.json();
            if (data && data.stats && data.stats.products) {
              products = data.stats.products;
            }
          }
        } catch (e) { }

        if (!products) {
          try {
            const fb = await fetch('/product-analytics.json?t=' + Date.now(), { cache: 'no-store' });
            if (fb.ok) {
              const fbData = await fb.json();
              if (fbData && fbData.products) {
                products = fbData.products;
              }
            }
          } catch (e) { }
        }

        if (products) {
          productAnalyticsStore = products;
          saveLocalCachedProductAnalytics();
          const cpFormEl = document.getElementById('cp-product-form');
          const cpProdId = document.getElementById('cp-prod-id');
          if (cpFormEl && !cpFormEl.classList.contains('hidden') && cpProdId && cpProdId.value) {
            renderProductAnalyticsUI(cpProdId.value, 'cp');
          }
          if (activeModalProduct) {
            renderProductAnalyticsUI(activeModalProduct.id, 'mie');
          }
        }
      }

      function getProductAnalytics(productId) {
        if (!productId) {
          return { today: 0, month: 0, year: 0, total: 0, cardSales: 0, installmentSales: 0, totalSales: 0 };
        }
        const pId = String(productId).trim();
        const prodData = productAnalyticsStore[pId] || {};
        const views = prodData.views || {};
        const days = views.days || {};
        const months = views.months || {};
        const years = views.years || {};

        const todayKey = getTodayDateKey();
        const monthKey = getMonthDateKey();
        const yearKey = getYearDateKey();

        const today = Number(days[todayKey]) || 0;
        const month = Number(months[monthKey]) || 0;
        const year = Number(years[yearKey]) || 0;
        const total = Number(views.total) || (today > 0 ? today : 0);

        let cardSales = Number(prodData.sales?.card) || 0;
        let installmentSales = Number(prodData.sales?.installment) || 0;

        if (Array.isArray(allSalesNotifications)) {
          const targetProd = (typeof productsList !== 'undefined' && Array.isArray(productsList))
            ? productsList.find((p) => p.id === pId)
            : null;
          const targetName = targetProd ? targetProd.name : '';

          let notifCardCount = 0;
          let notifInstCount = 0;
          allSalesNotifications.forEach((s) => {
            if (s.status === 'approved') {
              const matchesId = s.productId && String(s.productId).trim() === pId;
              const matchesName = targetName && s.productName && s.productName.includes(targetName);
              if (matchesId || matchesName) {
                if (s.mode === 'card') notifCardCount++;
                else notifInstCount++;
              }
            }
          });
          cardSales = Math.max(cardSales, notifCardCount);
          installmentSales = Math.max(installmentSales, notifInstCount);
        }

        const totalSales = cardSales + installmentSales;

        return {
          today,
          month,
          year,
          total,
          cardSales,
          installmentSales,
          totalSales
        };
      }
      window.getProductAnalytics = getProductAnalytics;

      function renderProductAnalyticsUI(productId, targetPrefix = 'cp') {
        const stats = getProductAnalytics(productId);
        const vTodayEl = document.getElementById(`${targetPrefix}-stat-views-today`);
        const vMonthEl = document.getElementById(`${targetPrefix}-stat-views-month`);
        const vYearEl = document.getElementById(`${targetPrefix}-stat-views-year`);
        const vTotalEl = document.getElementById(`${targetPrefix}-stat-views-total`);

        const sCardEl = document.getElementById(`${targetPrefix}-stat-sales-card`);
        const sInstEl = document.getElementById(`${targetPrefix}-stat-sales-installment`);
        const sTotalEl = document.getElementById(`${targetPrefix}-stat-sales-total`);

        const badgeEl = document.getElementById(`${targetPrefix}-stats-prod-badge`);

        if (vTodayEl) vTodayEl.textContent = String(stats.today);
        if (vMonthEl) vMonthEl.textContent = String(stats.month);
        if (vYearEl) vYearEl.textContent = String(stats.year);
        if (vTotalEl) vTotalEl.textContent = String(stats.total);

        if (sCardEl) sCardEl.textContent = String(stats.cardSales);
        if (sInstEl) sInstEl.textContent = String(stats.installmentSales);
        if (sTotalEl) sTotalEl.textContent = String(stats.totalSales);

        if (badgeEl) {
          badgeEl.textContent = productId ? `#${productId}` : 'ახალი';
        }
      }
      window.renderProductAnalyticsUI = renderProductAnalyticsUI;

      async function recordProductView(productId, productName = '') {
        if (!productId) return;
        const pId = String(productId).trim();
        const todayKey = getTodayDateKey();
        const monthKey = getMonthDateKey();
        const yearKey = getYearDateKey();

        if (!productAnalyticsStore[pId]) {
          productAnalyticsStore[pId] = {
            productId: pId,
            productName: productName || pId,
            views: { days: {}, months: {}, years: {}, total: 0 },
            sales: { card: 0, installment: 0, total: 0, revenue: 0 },
            lastViewedAt: null,
            lastSoldAt: null
          };
        }
        const prod = productAnalyticsStore[pId];
        if (!prod.views) prod.views = { days: {}, months: {}, years: {}, total: 0 };
        if (!prod.views.days) prod.views.days = {};
        if (!prod.views.months) prod.views.months = {};
        if (!prod.views.years) prod.views.years = {};

        prod.views.days[todayKey] = (Number(prod.views.days[todayKey]) || 0) + 1;
        prod.views.months[monthKey] = (Number(prod.views.months[monthKey]) || 0) + 1;
        prod.views.years[yearKey] = (Number(prod.views.years[yearKey]) || 0) + 1;
        prod.views.total = (Number(prod.views.total) || 0) + 1;
        prod.lastViewedAt = new Date().toISOString();
        if (productName) prod.productName = productName;

        saveLocalCachedProductAnalytics();

        const cpProdId = document.getElementById('cp-prod-id');
        if (cpProdId && cpProdId.value === pId) {
          renderProductAnalyticsUI(pId, 'cp');
        }
        if (activeModalProduct && activeModalProduct.id === pId) {
          renderProductAnalyticsUI(pId, 'mie');
        }

        // Save to local chronological visitor timeline immediately
        try {
          const rawTl = localStorage.getItem('iyidebaa_visitor_timeline_v1');
          const tl = rawTl ? JSON.parse(rawTl) : [];
          const listTl = Array.isArray(tl) ? tl : [];
          const prev = listTl[0];
          const prevMs = prev && prev.viewedAt ? new Date(prev.viewedAt).getTime() : 0;
          if (!prev || prev.productId !== pId || Date.now() - prevMs > 15000) {
            listTl.unshift({
              productId: pId,
              productName: productName || pId,
              viewedAt: new Date().toISOString()
            });
            localStorage.setItem('iyidebaa_visitor_timeline_v1', JSON.stringify(listTl.slice(0, 30)));
          }
        } catch (e) { }

        try {
          fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'record_product_view',
              productId: pId,
              productName: productName || pId,
              visitorId: typeof getOrCreateVisitorSessionId === 'function' ? getOrCreateVisitorSessionId() : ''
            })
          }).catch(() => { });
        } catch (e) { }
      }
      window.recordProductView = recordProductView;

      async function recordProductSaleManual(productId, mode = 'card', count = 1) {
        if (!productId) return;
        const pId = String(productId).trim();
        const targetProd = (typeof productsList !== 'undefined' && Array.isArray(productsList))
          ? productsList.find((p) => p.id === pId)
          : null;
        const pName = targetProd ? targetProd.name : '';
        const pPrice = targetProd ? Number(targetProd.newPrice) || 0 : 0;

        if (!productAnalyticsStore[pId]) {
          productAnalyticsStore[pId] = {
            productId: pId,
            productName: pName || pId,
            views: { days: {}, months: {}, years: {}, total: 0 },
            sales: { card: 0, installment: 0, total: 0, revenue: 0 },
            lastViewedAt: null,
            lastSoldAt: null
          };
        }
        const prod = productAnalyticsStore[pId];
        if (!prod.sales) prod.sales = { card: 0, installment: 0, total: 0, revenue: 0 };
        const cleanMode = mode === 'installment' ? 'installment' : 'card';
        if (cleanMode === 'installment') {
          prod.sales.installment = (Number(prod.sales.installment) || 0) + count;
        } else {
          prod.sales.card = (Number(prod.sales.card) || 0) + count;
        }
        prod.sales.total = (Number(prod.sales.card) || 0) + (Number(prod.sales.installment) || 0);
        prod.sales.revenue = (Number(prod.sales.revenue) || 0) + (pPrice * count);
        prod.lastSoldAt = new Date().toISOString();

        saveLocalCachedProductAnalytics();

        renderProductAnalyticsUI(pId, 'cp');
        renderProductAnalyticsUI(pId, 'mie');

        if (typeof showWishlistToast === 'function') {
          showWishlistToast(
            cleanMode === 'installment'
              ? `🏦 +${count} განვადებით გაყიდვა დაფიქსირდა (სულ: ${prod.sales.installment} ცალი)!`
              : `💳 +${count} ბარათით გაყიდვა დაფიქსირდა (სულ: ${prod.sales.card} ცალი)!`
          );
        }

        try {
          fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'record_product_sale_manual',
              productId: pId,
              mode: cleanMode,
              count: count,
              amount: pPrice * count,
              productName: pName
            })
          }).catch(() => { });
        } catch (e) { }
      }
      window.recordProductSaleManual = recordProductSaleManual;

      // Hook up CP & MIE interactive stats test & reset buttons
      const cpTestViewBtn = document.getElementById('cp-stat-test-view-btn');
      if (cpTestViewBtn) {
        cpTestViewBtn.addEventListener('click', () => {
          const pId = fId ? fId.value : '';
          if (pId) {
            recordProductView(pId, fName ? fName.value : '');
            if (typeof showWishlistToast === 'function') {
              showWishlistToast('👁️ +1 სატესტო ნახვა დაემატა!');
            }
          }
        });
      }
      const cpTestCardBtn = document.getElementById('cp-stat-test-card-btn');
      if (cpTestCardBtn) {
        cpTestCardBtn.addEventListener('click', () => {
          const pId = fId ? fId.value : '';
          if (pId) recordProductSaleManual(pId, 'card', 1);
        });
      }
      const cpTestInstBtn = document.getElementById('cp-stat-test-inst-btn');
      if (cpTestInstBtn) {
        cpTestInstBtn.addEventListener('click', () => {
          const pId = fId ? fId.value : '';
          if (pId) recordProductSaleManual(pId, 'installment', 1);
        });
      }
      const cpStatResetBtn = document.getElementById('cp-stat-reset-btn');
      if (cpStatResetBtn) {
        cpStatResetBtn.addEventListener('click', async () => {
          const pId = fId ? fId.value : '';
          if (!pId) return;
          if (!confirm(`ნამდვილად გსურთ #${pId} პროდუქტის სტატისტიკის განულება?`)) return;
          delete productAnalyticsStore[pId];
          saveLocalCachedProductAnalytics();
          renderProductAnalyticsUI(pId, 'cp');
          try {
            await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ action: 'reset_product_stats', productId: pId })
            });
          } catch (e) { }
          if (typeof showWishlistToast === 'function') {
            showWishlistToast('🗑️ ამ ნივთის სტატისტიკა განულდა!');
          }
        });
      }
      const cpStatRefreshBtn = document.getElementById('cp-stat-refresh-btn');
      if (cpStatRefreshBtn) {
        cpStatRefreshBtn.addEventListener('click', () => fetchServerProductAnalytics());
      }

      const mieTestViewBtn = document.getElementById('mie-stat-test-view-btn');
      if (mieTestViewBtn) {
        mieTestViewBtn.addEventListener('click', () => {
          if (activeModalProduct) {
            recordProductView(activeModalProduct.id, activeModalProduct.name);
            if (typeof showWishlistToast === 'function') {
              showWishlistToast('👁️ +1 სატესტო ნახვა დაემატა!');
            }
          }
        });
      }
      const mieTestCardBtn = document.getElementById('mie-stat-test-card-btn');
      if (mieTestCardBtn) {
        mieTestCardBtn.addEventListener('click', () => {
          if (activeModalProduct) recordProductSaleManual(activeModalProduct.id, 'card', 1);
        });
      }
      const mieTestInstBtn = document.getElementById('mie-stat-test-inst-btn');
      if (mieTestInstBtn) {
        mieTestInstBtn.addEventListener('click', () => {
          if (activeModalProduct) recordProductSaleManual(activeModalProduct.id, 'installment', 1);
        });
      }

      loadLocalCachedProductAnalytics();
      setTimeout(() => {
        if (!document.hidden && !document.body.classList.contains('customer-view-mode')) fetchServerProductAnalytics();
      }, 2500);
      setInterval(() => {
        if (!document.hidden && !document.body.classList.contains('customer-view-mode')) fetchServerProductAnalytics();
      }, 60000);

      const closeBogInstCalcBtn = document.getElementById('close-bog-inst-calc-btn');
      const bogInstCalcModalEl = document.getElementById('bog-installment-calc-modal');
      if (closeBogInstCalcBtn && bogInstCalcModalEl) {
        closeBogInstCalcBtn.addEventListener('click', () => bogInstCalcModalEl.classList.add('hidden'));
        bogInstCalcModalEl.addEventListener('click', (ev) => {
          if (ev.target === bogInstCalcModalEl) bogInstCalcModalEl.classList.add('hidden');
        });
      }
      const bogInstSliderEl = document.getElementById('bog-inst-months-slider');
      const bogInstInputEl = document.getElementById('bog-inst-months-input');
      if (bogInstSliderEl) {
        bogInstSliderEl.addEventListener('input', (e) => {
          updateBogInstModalUi(e.target.value);
        });
      }
      if (bogInstInputEl) {
        bogInstInputEl.addEventListener('input', (e) => {
          const val = Number(e.target.value);
          if (val >= 3 && val <= 48) {
            updateBogInstModalUi(val);
          }
        });
        bogInstInputEl.addEventListener('change', (e) => {
          updateBogInstModalUi(e.target.value);
        });
      }
      const bogInstPhoneInputEl = document.getElementById('bog-inst-customer-phone');
      const bogInstNameInputEl = document.getElementById('bog-inst-customer-name');
      const bogInstPhoneErrEl = document.getElementById('bog-inst-phone-error');
      const bogInstPhoneBoxEl = document.getElementById('bog-inst-phone-box');
      if (bogInstPhoneInputEl) {
        bogInstPhoneInputEl.addEventListener('input', () => {
          if (bogInstPhoneErrEl) bogInstPhoneErrEl.classList.add('hidden');
          if (bogInstPhoneBoxEl) bogInstPhoneBoxEl.classList.remove('border-rose-500', 'bg-rose-50/40');
        });
      }
      const bogInstContinueBtn = document.getElementById('bog-inst-continue-btn');
      if (bogInstContinueBtn) {
        bogInstContinueBtn.addEventListener('click', async () => {
          if (!activeBogInstProduct) return;
          const rawPhone = (bogInstPhoneInputEl?.value || '').trim();
          const rawName = (bogInstNameInputEl?.value || '').trim();
          if (rawName.length < 2) {
            if (bogInstPhoneBoxEl) bogInstPhoneBoxEl.classList.add('border-rose-500', 'bg-rose-50/40');
            if (bogInstNameInputEl) bogInstNameInputEl.focus();
            return;
          }
          if (rawPhone.replace(/\D/g, '').length < 9) {
            if (bogInstPhoneErrEl) bogInstPhoneErrEl.classList.remove('hidden');
            if (bogInstPhoneBoxEl) bogInstPhoneBoxEl.classList.add('border-rose-500', 'bg-rose-50/40');
            if (bogInstPhoneInputEl) bogInstPhoneInputEl.focus();
            return;
          }
          try {
            localStorage.setItem('vv_customer_phone', rawPhone);
            if (rawName) localStorage.setItem('vv_customer_name', rawName);
          } catch (e) { }
          const lblEl = document.getElementById('bog-inst-continue-label');
          const origText = lblEl ? lblEl.textContent : 'გაგრძელება';
          const bankCfg = typeof getBankConfig === 'function' ? getBankConfig() : {};
          const clientId = bankCfg.bogClientId || '10000576';
          const clientSecret = '';
          const rawPrice = Math.max(1, Number(activeBogInstProduct.newPrice) || 1);
          const m = Math.min(48, Math.max(3, Number(activeBogInstMonth) || 3));
          const foundDisc = activeBogInstDiscounts.find((d) => Number(d.month) === m);
          const discountCode = (foundDisc && foundDisc.discount_code) || 'STANDARD';
          try {
            if (lblEl) lblEl.textContent = 'იხსნება განვადება...';
            const bogRes = await fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                clientId,
                clientSecret,
                mode: 'installment',
                discountCode,
                month: m,
                months: m,
                productName: activeBogInstProduct.name,
                productId: activeBogInstProduct.id,
                amount: rawPrice,
                customerPhone: rawPhone,
                customerName: rawName,
                originUrl: window.location.origin,
              }),
            });
            const bogJson = await bogRes.json();
            if (lblEl) lblEl.textContent = origText;
            if (bogJson && bogJson.ok && bogJson.redirectUrl) {
              if (bogInstCalcModalEl) bogInstCalcModalEl.classList.add('hidden');
              closeQuickOrderModal();
              window.location.href = bogJson.redirectUrl;
            } else {
              alert((bogJson && bogJson.error) || 'საქართველოს ბანკის განვადების გახსნა ვერ მოხერხდა.');
            }
          } catch (err) {
            if (lblEl) lblEl.textContent = origText;
            alert('საქართველოს ბანკთან კავშირის შეცდომა.');
          }
        });
      }

      function openBankLoadingTab(title, accentColor = '#00A3E0') {
        try {
          const tab = window.open('', '_blank');
          if (tab && tab.document) {
            tab.document.open();
            tab.document.write(
              '<!DOCTYPE html><html lang="ka"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
              '<title>' + (title || 'ბანკის განვადება') + '</title>' +
              '<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;background:#f8fafc;color:#0f172a;text-align:center;padding:24px;}' +
              '.box{max-width:340px;padding:28px 24px;background:#fff;border-radius:18px;box-shadow:0 10px 30px rgba(15,23,42,.08);border:1px solid #e2e8f0;}' +
              '.spin{width:34px;height:34px;border:3px solid #e2e8f0;border-top-color:' + accentColor + ';border-radius:50%;margin:0 auto 14px;animation:s .8s linear infinite;}' +
              '@keyframes s{to{transform:rotate(360deg)}}</style></head>' +
              '<body><div class="box"><div class="spin"></div><div style="font-weight:800;font-size:15px;">' +
              (title || 'იხსნება ბანკის განვადება...') +
              '</div><div style="font-size:12px;color:#64748b;margin-top:6px;">გთხოვთ დაელოდოთ რამდენიმე წამი</div></div></body></html>'
            );
            tab.document.close();
          }
          return tab;
        } catch (e) {
          return null;
        }
      }

      function askInstallmentPhone(prod, bankLabel, tabConfig = null) {
        return new Promise((resolve) => {
          const modalEl = document.getElementById('installment-phone-gate-modal');
          const inputEl = document.getElementById('inst-phone-gate-input');
          const nameInputEl = document.getElementById('inst-phone-gate-name');
          const errEl = document.getElementById('inst-phone-gate-error');
          const nameErrEl = document.getElementById('inst-phone-gate-name-error');
          const submitBtn = document.getElementById('inst-phone-gate-submit-btn');
          const closeBtn = document.getElementById('close-inst-phone-gate-btn');
          const bankEl = document.getElementById('inst-phone-gate-bank');
          const prodEl = document.getElementById('inst-phone-gate-prod');
          const priceEl = document.getElementById('inst-phone-gate-price');
          if (!modalEl || !inputEl || !submitBtn) {
            const tab = tabConfig ? openBankLoadingTab(tabConfig.title, tabConfig.color) : null;
            resolve({ phone: '', name: '', bankTab: tab });
            return;
          }
          if (bankEl) bankEl.textContent = `${bankLabel} • შეიყვანეთ სახელი და ნომერი`;
          if (prodEl) prodEl.textContent = prod?.name || 'პროდუქტი';
          if (priceEl) priceEl.textContent = `${Math.max(1, Number(prod?.newPrice) || 1)} ₾`;
          if (errEl) errEl.classList.add('hidden');
          if (nameErrEl) nameErrEl.classList.add('hidden');
          try {
            const savedPh = localStorage.getItem('vv_customer_phone') || '';
            const savedName = localStorage.getItem('vv_customer_name') || '';
            inputEl.value = savedPh;
            if (nameInputEl) nameInputEl.value = savedName;
          } catch (e) { }

          let settled = false;
          const finish = (val) => {
            if (settled) return;
            settled = true;
            modalEl.classList.add('hidden');
            submitBtn.removeEventListener('click', onSubmit);
            if (closeBtn) closeBtn.removeEventListener('click', onCancel);
            modalEl.removeEventListener('click', onBackdrop);
            inputEl.removeEventListener('keydown', onKey);
            if (nameInputEl) nameInputEl.removeEventListener('keydown', onKey);
            resolve(val);
          };
          const onSubmit = () => {
            const raw = String(inputEl.value || '').trim();
            const rawName = String(nameInputEl ? nameInputEl.value : '').trim();
            if (nameErrEl) nameErrEl.classList.add('hidden');
            if (errEl) errEl.classList.add('hidden');
            if (nameInputEl && rawName.length < 2) {
              if (nameErrEl) nameErrEl.classList.remove('hidden');
              nameInputEl.focus();
              return;
            }
            if (raw.replace(/\D/g, '').length < 9) {
              if (errEl) errEl.classList.remove('hidden');
              inputEl.focus();
              return;
            }
            try {
              localStorage.setItem('vv_customer_phone', raw);
              if (rawName) localStorage.setItem('vv_customer_name', rawName);
            } catch (e) { }
            const tab = tabConfig ? openBankLoadingTab(tabConfig.title, tabConfig.color) : null;
            finish({ phone: raw, name: rawName, bankTab: tab });
          };
          const onCancel = () => finish(null);
          const onBackdrop = (ev) => { if (ev.target === modalEl) finish(null); };
          const onKey = (ev) => {
            if (errEl) errEl.classList.add('hidden');
            if (nameErrEl) nameErrEl.classList.add('hidden');
            if (ev.key === 'Escape') { ev.preventDefault(); finish(null); return; }
            if (ev.key === 'Enter') { ev.preventDefault(); onSubmit(); }
          };

          submitBtn.addEventListener('click', onSubmit);
          if (closeBtn) closeBtn.addEventListener('click', onCancel);
          modalEl.addEventListener('click', onBackdrop);
          inputEl.addEventListener('keydown', onKey);
          if (nameInputEl) nameInputEl.addEventListener('keydown', onKey);
          modalEl.classList.remove('hidden');
          setTimeout(() => (nameInputEl && !nameInputEl.value ? nameInputEl : inputEl).focus(), 60);
        });
      }

      async function launchCredoCheckoutForProduct(prod, statusEl) {
        if (!prod) return false;
        const gateRes = await askInstallmentPhone(prod, 'კრედო ბანკი', {
          title: 'იხსნება კრედო ბანკის განვადება...',
          color: '#E11D48',
        });
        if (!gateRes) return false;
        const { phone: customerPhone, name: customerName, bankTab } = gateRes;
        if (typeof fbq === 'function') {
          fbq('track', 'InitiateCheckout', {
            value: Number(prod.newPrice ?? prod.price ?? 0) || 0,
            currency: 'GEL'
          });
        }
        const bankCfg = typeof getBankConfig === 'function' ? getBankConfig() : {};
        if (bankCfg.credoUrl && String(bankCfg.credoUrl).trim().startsWith('http')) {
          const targetUrl = String(bankCfg.credoUrl).trim();
          closeQuickOrderModal();
          if (bankTab && !bankTab.closed) {
            try { bankTab.opener = null; } catch (e) { }
            bankTab.location.href = targetUrl;
          } else {
            const opened = window.open(targetUrl, '_blank', 'noopener,noreferrer');
            if (!opened) window.location.href = targetUrl;
          }
          return true;
        }
        const merchantId = bankCfg.credoClientId || '125694';
        const password = '';
        const rawPrice = Math.max(1, Number(prod.newPrice) || 1);
        const origText = statusEl ? statusEl.textContent : '';
        try {
          if (statusEl) statusEl.textContent = '🟥 იხსნება კრედო...';
          const credoRes = await fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              bank: 'credo',
              merchantId,
              password,
              productName: prod.name,
              productId: prod.id,
              amount: rawPrice,
              customerPhone,
              customerName,
              originUrl: window.location.origin,
            }),
          });
          const credoJson = await credoRes.json();
          if (statusEl) statusEl.textContent = origText;
          if (credoJson && credoJson.ok && credoJson.redirectUrl) {
            closeQuickOrderModal();
            if (bankTab && !bankTab.closed) {
              try { bankTab.opener = null; } catch (e) { }
              bankTab.location.href = credoJson.redirectUrl;
            } else {
              const opened = window.open(credoJson.redirectUrl, '_blank', 'noopener,noreferrer');
              if (!opened) window.location.href = credoJson.redirectUrl;
            }
            return true;
          } else {
            if (bankTab && !bankTab.closed) try { bankTab.close(); } catch (e) { }
            alert((credoJson && credoJson.error) || 'კრედო ბანკთან დაკავშირება ვერ მოხერხდა.');
            return true;
          }
        } catch (err) {
          if (bankTab && !bankTab.closed) try { bankTab.close(); } catch (e) { }
          if (statusEl) statusEl.textContent = origText;
          alert('კრედო ბანკის გვერდთან კავშირის შეცდომა.');
          return true;
        }
      }
      window.launchCredoCheckoutForProduct = launchCredoCheckoutForProduct;

      function openTbcBankTab(title) {
        return openBankLoadingTab(title, '#00A3E0');
      }

      async function launchTbcInstallmentForProduct(prod, statusEl) {
        if (!prod) return false;
        const gateRes = await askInstallmentPhone(prod, 'თიბისი ბანკი', {
          title: 'იხსნება თიბისი ბანკის განვადება...',
          color: '#00A3E0',
        });
        if (!gateRes) return false;
        const { phone: customerPhone, name: customerName, bankTab } = gateRes;
        if (typeof fbq === 'function') {
          fbq('track', 'InitiateCheckout', {
            value: Number(prod.newPrice ?? prod.price ?? 0) || 0,
            currency: 'GEL'
          });
        }
        const origText = statusEl ? statusEl.textContent : '';
        try {
          fetch('/api/bog-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'record_sale_event',
              orderId: 'tbc_' + Date.now(),
              bank: 'tbc',
              mode: 'installment',
              status: 'started',
              productName: prod.name,
              productId: prod.id,
              amount: Math.max(1, Number(prod.newPrice) || 1),
              customerPhone,
              customerName,
            }),
          }).catch(() => { });
          if (statusEl) statusEl.textContent = '🟦 იხსნება თიბისის განვადება...';
          const tbcRes = await fetch('/api/tbc-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              productName: prod.name,
              productId: prod.id,
              customerPhone,
              customerName,
              amount: Math.max(0.01, Number(prod.newPrice) || 0),
              products: [
                {
                  name: prod.name || 'პროდუქტი — iyidebaa.ge',
                  unitPrice: Math.max(0.01, Number(prod.newPrice) || 0),
                  quantity: 1,
                },
              ],
              originUrl: window.location.origin,
            }),
          });
          const tbcJson = await tbcRes.json();
          if (statusEl) statusEl.textContent = origText;
          if (tbcJson && tbcJson.ok && tbcJson.redirectUrl) {
            closeQuickOrderModal();
            if (bankTab && !bankTab.closed) {
              try { bankTab.opener = null; } catch (e) { }
              bankTab.location.href = tbcJson.redirectUrl;
            } else {
              const opened = window.open(tbcJson.redirectUrl, '_blank', 'noopener,noreferrer');
              if (!opened) window.location.href = tbcJson.redirectUrl;
            }
            return true;
          } else {
            if (bankTab && !bankTab.closed) try { bankTab.close(); } catch (e) { }
            alert((tbcJson && tbcJson.error) || 'თიბისი ბანკის განვადების გვერდთან დაკავშირება ვერ მოხერხდა.');
            return true;
          }
        } catch (err) {
          if (bankTab && !bankTab.closed) try { bankTab.close(); } catch (e) { }
          if (statusEl) statusEl.textContent = origText;
          alert('თიბისი ბანკის განვადების სერვერთან კავშირის შეცდომა.');
          return true;
        }
      }
      window.launchTbcInstallmentForProduct = launchTbcInstallmentForProduct;

      function openBankAppOrWebByDevice(bankType) {
        const ua = navigator.userAgent || '';
        const isAndroid = /Android/i.test(ua);
        const isIOS = /iPhone|iPad|iPod/i.test(ua);
        if (bankType === 'tbc') {
          if (isAndroid) {
            window.location.href = 'intent://#Intent;package=com.icomvision.bsc.tbc;scheme=tbcbank;S.browser_fallback_url=https%3A%2F%2Ftbconline.ge;end';
          } else if (isIOS) {
            window.location.href = 'tbcbank://';
            setTimeout(() => { window.open('https://tbconline.ge', '_blank'); }, 1100);
          } else {
            window.open('https://tbconline.ge', '_blank', 'noopener,noreferrer');
          }
        } else if (bankType === 'credo') {
          if (isAndroid) {
            window.location.href = 'intent://#Intent;package=ge.credo.mycredo;scheme=mycredo;S.browser_fallback_url=https%3A%2F%2Fmycredo.ge;end';
          } else if (isIOS) {
            window.location.href = 'mycredo://';
            setTimeout(() => { window.open('https://mycredo.ge', '_blank'); }, 1100);
          } else {
            window.open('https://mycredo.ge', '_blank', 'noopener,noreferrer');
          }
        }
      }

      let activeTbcCheckoutProduct = null;
      function launchTbcCardCheckoutForProduct(prod) {
        if (!prod) return false;
        if (typeof fbq === 'function') {
          fbq('track', 'InitiateCheckout', {
            value: Number(prod.newPrice ?? prod.price ?? 0) || 0,
            currency: 'GEL'
          });
        }
        const bankCfg = typeof getBankConfig === 'function' ? getBankConfig() : {};
        if (bankCfg.tbcUrl && String(bankCfg.tbcUrl).trim().startsWith('http')) {
          window.location.href = String(bankCfg.tbcUrl).trim();
          return true;
        }
        activeTbcCheckoutProduct = prod;
        const tbcModal = document.getElementById('tbc-blue-checkout-modal');
        const nameEl = document.getElementById('tbc-modal-prod-name');
        const priceEl = document.getElementById('tbc-modal-prod-price');
        const ibanEl = document.getElementById('tbc-modal-iban-text');
        const recEl = document.getElementById('tbc-modal-receiver-name');
        const copyStat = document.getElementById('tbc-modal-copy-status');
        if (nameEl) nameEl.textContent = prod.name || 'პროდუქტი';
        if (priceEl) priceEl.textContent = formatGel(prod.newPrice);
        const targetIban = (bankCfg.tbcIban && String(bankCfg.tbcIban).trim()) || bankCfg.bogIban || 'GE84BG0000000345895672GEL';
        if (ibanEl) ibanEl.textContent = targetIban;
        if (recEl) recEl.textContent = bankCfg.receiverName || 'ი.მ. გოჩა იასეშვილი';
        if (targetIban && navigator.clipboard) {
          navigator.clipboard.writeText(targetIban).catch(() => { });
        }
        if (copyStat) copyStat.classList.remove('hidden');
        if (tbcModal) tbcModal.classList.remove('hidden');
        openBankAppOrWebByDevice('tbc');
        return true;
      }

      let activeCredoCardProduct = null;
      function launchCredoCardCheckoutForProduct(prod) {
        if (!prod) return false;
        if (typeof fbq === 'function') {
          fbq('track', 'InitiateCheckout', {
            value: Number(prod.newPrice ?? prod.price ?? 0) || 0,
            currency: 'GEL'
          });
        }
        const bankCfg = typeof getBankConfig === 'function' ? getBankConfig() : {};
        activeCredoCardProduct = prod;
        const credoModal = document.getElementById('credo-red-checkout-modal');
        const nameEl = document.getElementById('credo-modal-prod-name');
        const priceEl = document.getElementById('credo-modal-prod-price');
        const ibanEl = document.getElementById('credo-modal-iban-text');
        const recEl = document.getElementById('credo-modal-receiver-name');
        const copyStat = document.getElementById('credo-modal-copy-status');
        if (nameEl) nameEl.textContent = prod.name || 'პროდუქტი';
        if (priceEl) priceEl.textContent = formatGel(prod.newPrice);
        const targetIban = bankCfg.bogIban || 'GE84BG0000000345895672GEL';
        if (ibanEl) ibanEl.textContent = targetIban;
        if (recEl) recEl.textContent = bankCfg.receiverName || 'ი.მ. გოჩა იასეშვილი';
        if (targetIban && navigator.clipboard) {
          navigator.clipboard.writeText(targetIban).catch(() => { });
        }
        if (copyStat) copyStat.classList.remove('hidden');
        if (credoModal) credoModal.classList.remove('hidden');
        openBankAppOrWebByDevice('credo');
        return true;
      }
      window.launchCredoCardCheckoutForProduct = launchCredoCardCheckoutForProduct;
      window.launchTbcCardCheckoutForProduct = launchTbcCardCheckoutForProduct;

      // Wire up TBC Blue Modal buttons and Modal Bank Action buttons
      const closeTbcBlueBtn = document.getElementById('close-tbc-blue-modal-btn');
      const tbcBlueModalEl = document.getElementById('tbc-blue-checkout-modal');
      if (closeTbcBlueBtn && tbcBlueModalEl) {
        closeTbcBlueBtn.addEventListener('click', () => tbcBlueModalEl.classList.add('hidden'));
        tbcBlueModalEl.addEventListener('click', (ev) => {
          if (ev.target === tbcBlueModalEl) tbcBlueModalEl.classList.add('hidden');
        });
      }
      const tbcCopyIbanBtn = document.getElementById('tbc-modal-copy-iban-btn');
      if (tbcCopyIbanBtn) {
        tbcCopyIbanBtn.addEventListener('click', () => {
          const ibanTxt = (document.getElementById('tbc-modal-iban-text')?.textContent || '').trim();
          if (ibanTxt && navigator.clipboard) navigator.clipboard.writeText(ibanTxt).catch(() => { });
          const st = document.getElementById('tbc-modal-copy-status');
          if (st) st.classList.remove('hidden');
        });
      }
      const tbcOpenAppBtn = document.getElementById('tbc-modal-open-app-btn');
      if (tbcOpenAppBtn) {
        tbcOpenAppBtn.addEventListener('click', () => {
          const ibanTxt = (document.getElementById('tbc-modal-iban-text')?.textContent || '').trim();
          if (ibanTxt && navigator.clipboard) navigator.clipboard.writeText(ibanTxt).catch(() => { });
          const st = document.getElementById('tbc-modal-copy-status');
          if (st) st.classList.remove('hidden');
          const ua = navigator.userAgent || '';
          const isAndroid = /Android/i.test(ua);
          const isIOS = /iPhone|iPad|iPod/i.test(ua);
          if (isAndroid) {
            window.location.href = 'intent://#Intent;package=com.icomvision.bsc.tbc;scheme=tbcbank;S.browser_fallback_url=https%3A%2F%2Ftbconline.ge;end';
          } else if (isIOS) {
            window.location.href = 'tbcbank://';
            setTimeout(() => { window.open('https://tbconline.ge', '_blank'); }, 1200);
          } else {
            window.open('https://tbconline.ge', '_blank', 'noopener,noreferrer');
          }
        });
      }
      const tbcCardGatewayBtn = document.getElementById('tbc-modal-card-gateway-btn');
      if (tbcCardGatewayBtn) {
        tbcCardGatewayBtn.addEventListener('click', async () => {
          if (activeTbcCheckoutProduct) {
            const lbl = document.getElementById('tbc-modal-card-gateway-label');
            await launchBogCheckoutForProduct(activeTbcCheckoutProduct, lbl);
          }
        });
      }

      const closeCredoRedBtn = document.getElementById('close-credo-red-modal-btn');
      const credoRedModalEl = document.getElementById('credo-red-checkout-modal');
      if (closeCredoRedBtn && credoRedModalEl) {
        closeCredoRedBtn.addEventListener('click', () => credoRedModalEl.classList.add('hidden'));
        credoRedModalEl.addEventListener('click', (ev) => {
          if (ev.target === credoRedModalEl) credoRedModalEl.classList.add('hidden');
        });
      }
      const credoCopyIbanBtn = document.getElementById('credo-modal-copy-iban-btn');
      if (credoCopyIbanBtn) {
        credoCopyIbanBtn.addEventListener('click', () => {
          const ibanTxt = (document.getElementById('credo-modal-iban-text')?.textContent || '').trim();
          if (ibanTxt && navigator.clipboard) navigator.clipboard.writeText(ibanTxt).catch(() => { });
          const st = document.getElementById('credo-modal-copy-status');
          if (st) st.classList.remove('hidden');
        });
      }
      const credoOpenAppBtn = document.getElementById('credo-modal-open-app-btn');
      if (credoOpenAppBtn) {
        credoOpenAppBtn.addEventListener('click', () => {
          const ibanTxt = (document.getElementById('credo-modal-iban-text')?.textContent || '').trim();
          if (ibanTxt && navigator.clipboard) navigator.clipboard.writeText(ibanTxt).catch(() => { });
          openBankAppOrWebByDevice('credo');
        });
      }
      const credoOpenInstBtn = document.getElementById('credo-modal-open-installment-btn');
      if (credoOpenInstBtn) {
        credoOpenInstBtn.addEventListener('click', async () => {
          if (activeCredoCardProduct) {
            const lbl = document.getElementById('credo-modal-open-inst-label');
            await launchCredoCheckoutForProduct(activeCredoCardProduct, lbl);
          }
        });
      }
      const credoCardGatewayBtn = document.getElementById('credo-modal-card-gateway-btn');
      if (credoCardGatewayBtn) {
        credoCardGatewayBtn.addEventListener('click', async () => {
          if (activeCredoCardProduct) {
            const lbl = document.getElementById('credo-modal-card-gateway-label');
            await launchBogCheckoutForProduct(activeCredoCardProduct, lbl);
          }
        });
      }

      document.addEventListener('click', async (e) => {
        const modalBankBtn = e.target && e.target.closest ? e.target.closest('[data-modal-bank-action]') : null;
        if (!modalBankBtn) return;
        e.preventDefault();
        e.stopPropagation();
        if (!activeModalProduct) return;
        const act = modalBankBtn.getAttribute('data-modal-bank-action');
        const spanEl = modalBankBtn.querySelector('span:last-child');
        if (act === 'credo-inst') {
          await launchCredoCheckoutForProduct(activeModalProduct, spanEl);
        } else if (act === 'credo-card') {
          launchCredoCardCheckoutForProduct(activeModalProduct);
        } else if (act === 'tbc-card') {
          launchTbcCardCheckoutForProduct(activeModalProduct);
        } else if (act === 'tbc-inst') {
          await launchTbcInstallmentForProduct(activeModalProduct, spanEl);
        } else if (act === 'bog-inst') {
          await openBogInstallmentCalculatorModal(activeModalProduct);
        } else if (act === 'bog-card') {
          await launchBogCheckoutForProduct(activeModalProduct, spanEl);
        }
      });

      if (modalQuickOrderBtn) {
        modalQuickOrderBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (activeModalProduct) {
            openQuickOrderModal(activeModalProduct.id);
          }
        });
      }

      if (modalInstallmentBtn) {
        modalInstallmentBtn.addEventListener('click', async (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (activeModalProduct) {
            await openBogInstallmentCalculatorModal(activeModalProduct);
          }
        });
      }

      if (modalCardPaymentBtn) {
        modalCardPaymentBtn.addEventListener('click', async (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (activeModalProduct) {
            const txtEl = document.getElementById('modal-card-btn-text');
            await launchBogCheckoutForProduct(activeModalProduct, txtEl);
          }
        });
      }

      const modalBogDirectPayBtn = document.getElementById('modal-bog-direct-pay-btn');
      if (modalBogDirectPayBtn) {
        modalBogDirectPayBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          if (activeModalProduct) {
            const txtEl = document.getElementById('modal-bog-direct-pay-text');
            await launchBogCheckoutForProduct(activeModalProduct, txtEl);
          }
        });
      }

      const qoBogInstantBtn = document.getElementById('qo-bog-instant-checkout-btn');
      if (qoBogInstantBtn) {
        qoBogInstantBtn.addEventListener('click', async () => {
          if (quickOrderTargetProduct) {
            const lblEl = document.getElementById('qo-bog-instant-checkout-label');
            await launchBogCheckoutForProduct(quickOrderTargetProduct, lblEl);
          }
        });
      }

      if (closeQuickOrderBtn) {
        closeQuickOrderBtn.addEventListener('click', closeQuickOrderModal);
      }
      if (quickOrderBackdrop) {
        quickOrderBackdrop.addEventListener('click', (e) => {
          if (e.target === quickOrderBackdrop) closeQuickOrderModal();
        });
      }

      if (quickOrderForm) {
        quickOrderForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          if (!quickOrderTargetProduct) return;
          const nInp = document.getElementById('qo-customer-name');
          const pInp = document.getElementById('qo-customer-phone');
          const aInp = document.getElementById('qo-customer-address');
          const mInp = document.getElementById('qo-payment-method');
          const pidInp = document.getElementById('qo-customer-pid');
          const errEl = document.getElementById('qo-error-msg');
          const submitBtnLabel = document.getElementById('qo-submit-btn-label');

          const customerName = (nInp ? nInp.value : '').trim() || 'მყიდველი';
          const customerPhone = (pInp ? pInp.value : '').trim();
          const customerAddr = (aInp ? aInp.value : '').trim() || 'დაზუსტდება ზარით';
          const paymentMethod = (mInp ? mInp.value : '').trim() || 'კურიერთან გადახდა';
          const customerPid = (pidInp ? pidInp.value : '').trim();

          const isBogOrCardMethod = paymentMethod.includes('BOG') || paymentMethod.includes('Visa') || paymentMethod.includes('ბარათით') || paymentMethod.includes('კრედო') || paymentMethod.includes('Credo');
          if (!isBogOrCardMethod && (!customerPhone || customerPhone.replace(/\D/g, '').length < 6)) {
            if (errEl) errEl.classList.remove('hidden');
            if (pInp) pInp.focus();
            return;
          }
          if (errEl) errEl.classList.add('hidden');

          try {
            localStorage.setItem('vv_qo_name', customerName);
            localStorage.setItem('vv_qo_phone', customerPhone);
            localStorage.setItem('vv_qo_addr', customerAddr);
          } catch (err) { }

          const isInst =
            paymentMethod.includes('BOG') ||
            paymentMethod.includes('TBC') ||
            paymentMethod.includes('Credo') ||
            paymentMethod.includes('განვადება');
          const rawPrice = Number(quickOrderTargetProduct.newPrice) || 0;
          const monthlyAmt = selectedInstallmentMonths > 0 ? Math.ceil(rawPrice / selectedInstallmentMonths) : rawPrice;
          const bankDetails = resolveSelectedBankDetails(paymentMethod);
          const bankCfg = typeof getBankConfig === 'function' ? getBankConfig() : {};

          if (paymentMethod.includes('კრედო') || paymentMethod.includes('Credo')) {
            await launchCredoCheckoutForProduct(quickOrderTargetProduct, submitBtnLabel);
            return;
          }
          const isBogOrCard = paymentMethod.includes('BOG') || paymentMethod.includes('Visa') || paymentMethod.includes('ბარათით');
          if (isBogOrCard) {
            await launchBogCheckoutForProduct(quickOrderTargetProduct, submitBtnLabel);
            return;
          }

          const cleanDigits = String(storeSettings.phoneDigits || '995551588579').replace(/\D/g, '') || '995551588579';
          const orderLines = [
            `⚡ *ახალი შეკვეთა საიტიდან (iyidebaa.ge)*`,
            `📦 *პროდუქტი:* ${quickOrderTargetProduct.name}`,
            `💰 *ფასი:* ${formatGel(quickOrderTargetProduct.newPrice)}`,
            `👤 *მყიდველი:* ${customerName}`,
            `📞 *ტელეფონი:* ${customerPhone}`,
            `📍 *მისამართი:* ${customerAddr}`,
            `💳 *გადახდა:* ${paymentMethod}`,
          ];
          if (isInst) {
            orderLines.push(`🏦 *განვადების ვადა:* ${selectedInstallmentMonths} თვე (≈ ${monthlyAmt} ₾/თვეში)`);
            if (customerPid) {
              orderLines.push(`🆔 *პირადი ნომერი:* ${customerPid}`);
            }
          }
          if (bankDetails && bankDetails.clientId) {
            orderLines.push(`🔑 *მერჩანტის კოდი:* ${bankDetails.clientId}`);
          }
          const orderText = orderLines.join('\n');

          const waUrl = `https://wa.me/${cleanDigits}?text=${encodeURIComponent(orderText)}`;
          if (typeof fbq === 'function') {
            fbq('track', 'Purchase', {
              value: Number(quickOrderTargetProduct.newPrice ?? quickOrderTargetProduct.price ?? 0) || 0,
              currency: 'GEL',
              content_type: 'product'
            });
          }
          closeQuickOrderModal();
          if (bankCfg.autoRedirect !== false && bankDetails && bankDetails.url) {
            window.open(bankDetails.url, '_blank', 'noopener,noreferrer');
          }
          window.open(waUrl, '_blank', 'noopener,noreferrer');
        });
      }

      // =========================================================================
      // PRICE DROP ALERT BUTTONS & NOTIFICATION SIGNUP CONTROLLER
      // =========================================================================
      const priceDropToggleBtn = document.getElementById('price-drop-toggle-btn');
      const priceDropCloseFormBtn = document.getElementById('price-drop-close-form-btn');
      const priceDropFormBox = document.getElementById('price-drop-form-box');
      const priceDropPhoneInput = document.getElementById('price-drop-phone-input');
      const priceDropErrorMsg = document.getElementById('price-drop-error-msg');
      const priceDropEditBtn = document.getElementById('price-drop-edit-btn');
      const priceDropCancelBtn = document.getElementById('price-drop-cancel-btn');

      if (priceDropToggleBtn) {
        priceDropToggleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!priceDropFormBox) return;
          priceDropFormBox.classList.remove('hidden');
          priceDropToggleBtn.classList.add('hidden');
          if (priceDropPhoneInput) {
            if (!priceDropPhoneInput.value) {
              const remembered = localStorage.getItem('vv_price_drop_phone') || '';
              if (remembered) priceDropPhoneInput.value = remembered;
            }
            priceDropPhoneInput.focus();
          }
        });
      }

      if (priceDropCloseFormBtn) {
        priceDropCloseFormBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!priceDropFormBox || !priceDropToggleBtn) return;
          priceDropFormBox.classList.add('hidden');
          priceDropToggleBtn.classList.remove('hidden');
          if (priceDropErrorMsg) {
            priceDropErrorMsg.textContent = '';
            priceDropErrorMsg.classList.add('hidden');
          }
        });
      }

      if (priceDropEditBtn) {
        priceDropEditBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const subscribedBanner = document.getElementById('price-drop-subscribed-banner');
          if (subscribedBanner) subscribedBanner.classList.add('hidden');
          if (priceDropFormBox) {
            priceDropFormBox.classList.remove('hidden');
            if (priceDropPhoneInput && activeModalProduct && priceDropAlerts[activeModalProduct.id]) {
              priceDropPhoneInput.value = priceDropAlerts[activeModalProduct.id].phone || '';
              priceDropPhoneInput.focus();
            }
          }
        });
      }

      if (priceDropCancelBtn) {
        priceDropCancelBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!activeModalProduct) return;
          const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
          if (priceDropAlerts[activeModalProduct.id]) {
            delete priceDropAlerts[activeModalProduct.id];
            savePriceDropAlertsToStorage();
            syncPriceDropUI(activeModalProduct.id);
            showPriceDropToast(strings.priceDropCancelToast || 'შეტყობინება გაუქმებულია');
          }
        });
      }

      if (priceDropFormBox) {
        priceDropFormBox.addEventListener('submit', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!activeModalProduct) return;

          const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
          const phoneVal = (priceDropPhoneInput ? priceDropPhoneInput.value : '').trim();
          const digitsOnly = phoneVal.replace(/\D/g, '');

          if (!phoneVal || digitsOnly.length < 6) {
            if (priceDropErrorMsg) {
              priceDropErrorMsg.textContent = strings.priceDropErrorEmpty || 'გთხოვთ შეიყვანოთ სწორი WhatsApp ნომერი';
              priceDropErrorMsg.classList.remove('hidden');
            }
            if (priceDropPhoneInput) priceDropPhoneInput.focus();
            return;
          }

          // Save signup in local storage mapping product ID to alert info
          priceDropAlerts[activeModalProduct.id] = {
            phone: phoneVal,
            targetPrice: Number(activeModalProduct.newPrice) || 0,
            productName: activeModalProduct.name,
            timestamp: Date.now()
          };
          savePriceDropAlertsToStorage();
          try {
            localStorage.setItem('vv_price_drop_phone', phoneVal);
          } catch (err) { }

          syncPriceDropUI(activeModalProduct.id);
          showPriceDropToast(strings.priceDropSuccessToast || 'ფასის კლების შეტყობინება წარმატებით გააქტიურდა WhatsApp-ზე! 🔔');
        });
      }

      // =========================================================================
      // WISHLIST MODAL DIALOG CONTROLLER & ACTIONS
      // =========================================================================
      const wishlistModalBackdrop = document.getElementById('wishlist-modal-backdrop');
      const closeWishlistModalBtn = document.getElementById('close-wishlist-modal-btn');
      const headerWishlistBtn = document.getElementById('header-wishlist-btn');
      const toolbarWishlistBtn = document.getElementById('toolbar-wishlist-btn');
      const wishlistClearAllBtn = document.getElementById('wishlist-clear-all-btn');
      const wishlistOrderAllWaBtn = document.getElementById('wishlist-order-all-wa-btn');
      const wishlistModalBody = document.getElementById('wishlist-modal-body');
      const wishlistTotalSum = document.getElementById('wishlist-total-sum');

      function openWishlistModal() {
        savedWindowScrollY = window.scrollY;
        renderWishlistModalContent();
        if (wishlistModalBackdrop) {
          wishlistModalBackdrop.classList.remove('hidden');
        }
        document.body.classList.add('overflow-hidden');
      }

      function closeWishlistModal() {
        if (wishlistModalBackdrop) {
          wishlistModalBackdrop.classList.add('hidden');
        }
        if (modalBackdrop && !modalBackdrop.classList.contains('hidden')) {
          document.body.classList.add('overflow-hidden');
        } else {
          document.body.classList.remove('overflow-hidden');
        }
      }

      function renderWishlistModalContent() {
        if (!wishlistModalBody) return;
        const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
        const wishlistedProducts = productsList.filter((p) => wishlistIds.has(p.id));
        const totalCount = wishlistedProducts.length;

        // Update badges
        document.querySelectorAll('.wishlist-count-badge').forEach((b) => {
          b.textContent = String(totalCount);
        });

        // Calculate total price sum
        const totalSum = wishlistedProducts.reduce((acc, p) => acc + (Number(p.newPrice) || 0), 0);
        if (wishlistTotalSum) {
          wishlistTotalSum.textContent = formatGel(totalSum);
        }

        // Build bulk WhatsApp link
        const cleanDigits = String(storeSettings.phoneDigits || '995551588579').replace(/\D/g, '') || '995551588579';
        if (wishlistOrderAllWaBtn) {
          if (totalCount === 0) {
            wishlistOrderAllWaBtn.classList.add('opacity-50', 'pointer-events-none');
            wishlistOrderAllWaBtn.href = '#';
          } else {
            wishlistOrderAllWaBtn.classList.remove('opacity-50', 'pointer-events-none');
            const lines = wishlistedProducts.map((p, i) => {
              const loc = getLocalizedProduct(p, currentLang);
              return `${i + 1}. ${loc.name} — ${formatGel(p.newPrice)}`;
            });
            let waMsg = '';
            if (currentLang === 'en') {
              waMsg = `Hello! I would like to order my saved Wishlist (${totalCount} items):\n\n${lines.join('\n')}\n\nTotal: ${formatGel(totalSum)}`;
            } else if (currentLang === 'ru') {
              waMsg = `Здравствуйте! Хочу заказать товары из Избранного (${totalCount} шт.):\n\n${lines.join('\n')}\n\nИтого: ${formatGel(totalSum)}`;
            } else {
              waMsg = `გამარჯობა! მსურს შევუკვეთო ჩემი შენახული პროდუქტები (${totalCount} ერთეული):\n\n${lines.join('\n')}\n\nსულ ჯამი: ${formatGel(totalSum)}`;
            }
            wishlistOrderAllWaBtn.href = `https://wa.me/${cleanDigits}?text=${encodeURIComponent(waMsg)}`;
          }
        }

        if (wishlistClearAllBtn) {
          if (totalCount === 0) {
            wishlistClearAllBtn.classList.add('opacity-50', 'pointer-events-none');
          } else {
            wishlistClearAllBtn.classList.remove('opacity-50', 'pointer-events-none');
          }
        }

        if (totalCount === 0) {
          wishlistModalBody.innerHTML = `
              <div class="py-12 px-4 text-center space-y-3">
                <div class="w-14 h-14 mx-auto rounded-2xl bg-rose-50 border border-rose-200 text-rose-500 flex items-center justify-center text-2xl shadow-sm">
                  ❤️
                </div>
                <h4 class="font-bold text-zinc-950 text-base sm:text-lg">${strings.wishlistEmptyTitle}</h4>
                <p class="text-xs sm:text-sm text-zinc-500 max-w-md mx-auto leading-relaxed">
                  ${strings.wishlistEmptyDesc}
                </p>
                <button
                  type="button"
                  id="wishlist-modal-explore-btn"
                  class="mt-2 theme-bg px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-sm active:scale-95 fast-transition cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>${strings.wishlistExploreBtn}</span>
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                  </svg>
                </button>
              </div>
            `;
          const exploreBtn = document.getElementById('wishlist-modal-explore-btn');
          if (exploreBtn) {
            exploreBtn.addEventListener('click', () => {
              closeWishlistModal();
              setCategoryFilter('all');
              const catalogEl = document.getElementById('catalog');
              if (catalogEl) {
                catalogEl.scrollIntoView({ behavior: 'smooth' });
              }
            });
          }
          return;
        }

        wishlistModalBody.innerHTML = wishlistedProducts
          .map((rawProd) => {
            const loc = getLocalizedProduct(rawProd, currentLang);
            const imgSrc = getProductImageSrc(rawProd, activeThemeColor);
            const savings = Math.max(0, Number(rawProd.oldPrice) - Number(rawProd.newPrice));
            const itemWaText = encodeURIComponent(
              currentLang === 'en'
                ? `Hello, I want to order from my wishlist: ${loc.name} (${formatGel(rawProd.newPrice)})`
                : currentLang === 'ru'
                  ? `Здравствуйте, хочу заказать из избранного: ${loc.name} (${formatGel(rawProd.newPrice)})`
                  : `გამარჯობა, მსურს შენახულებიდან შევუკვეთო: ${loc.name} (${formatGel(rawProd.newPrice)})`
            );
            const itemWaHref = `https://wa.me/${cleanDigits}?text=${itemWaText}`;

            return `
                <div class="p-3 sm:p-4 rounded-2xl bg-white border border-zinc-200 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 hover:border-zinc-300 fast-transition">
                  <div class="flex items-center gap-3.5 min-w-0">
                    <div
                      data-wishlist-open-prod="${rawProd.id}"
                      class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-stone-100 border border-zinc-200/80 p-1 shrink-0 flex items-center justify-center overflow-hidden cursor-pointer"
                      title="${loc.name}"
                    >
                      <img src="${imgSrc}" alt="${loc.name}" class="w-full h-full object-contain pointer-events-none" />
                    </div>
                    <div class="min-w-0 flex-1">
                      <div class="flex items-center gap-1.5 text-[11px] text-zinc-500">
                        <span class="font-medium text-zinc-700">${loc.categoryLabel}</span>
                        <span>•</span>
                        <span class="theme-text font-semibold">${loc.badgeText}</span>
                      </div>
                      <h4
                        data-wishlist-open-prod="${rawProd.id}"
                        class="text-xs sm:text-sm font-bold text-zinc-950 truncate hover:underline cursor-pointer"
                        title="${loc.name}"
                      >
                        ${loc.name}
                      </h4>
                      <div class="flex items-center gap-2 mt-1">
                        <span class="font-mono-num text-sm sm:text-base font-extrabold theme-text">
                          ${formatGel(rawProd.newPrice)}
                        </span>
                        <span class="font-mono-num text-xs text-zinc-600 line-through">
                          ${formatGel(rawProd.oldPrice)}
                        </span>
                        ${savings > 0 ? `<span class="text-[11px] font-bold text-emerald-600">-${formatGel(savings)}</span>` : ''}
                      </div>
                    </div>
                  </div>

                  <div class="flex items-center justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-100">
                    <a
                      href="${itemWaHref}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="min-h-[38px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 fast-transition"
                      title="WhatsApp შეკვეთა"
                    >
                      <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.124.556 4.119 1.528 5.847l-1.528 5.581 5.714-1.499c1.693.903 3.621 1.419 5.672 1.419 6.627 0 12-5.373 12-12s-5.373-11.348-11.386-11.348z" />
                      </svg>
                      <span>${strings.cardOrderBtn}</span>
                    </a>

                    <button
                      type="button"
                      data-wishlist-remove-id="${rawProd.id}"
                      class="min-h-[38px] min-w-[38px] rounded-xl bg-stone-100 hover:bg-rose-50 text-zinc-600 hover:text-rose-600 border border-zinc-200/90 flex items-center justify-center active:scale-95 fast-transition cursor-pointer"
                      title="${strings.wishlistRemoveTip}"
                      aria-label="${strings.wishlistRemoveTip}"
                    >
                      <svg class="w-4 h-4 fill-current pointer-events-none" viewBox="0 0 24 24">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              `;
          })
          .join('');
      }

      if (wishlistModalBody) {
        wishlistModalBody.addEventListener('click', (e) => {
          const removeBtn = e.target.closest('[data-wishlist-remove-id]');
          if (removeBtn) {
            e.stopPropagation();
            const prodId = removeBtn.getAttribute('data-wishlist-remove-id');
            toggleWishlistProduct(prodId);
            return;
          }
          const openProd = e.target.closest('[data-wishlist-open-prod]');
          if (openProd) {
            e.stopPropagation();
            const prodId = openProd.getAttribute('data-wishlist-open-prod');
            closeWishlistModal();
            openProductModal(prodId);
          }
        });
      }

      if (closeWishlistModalBtn) {
        closeWishlistModalBtn.addEventListener('click', closeWishlistModal);
      }
      if (wishlistModalBackdrop) {
        wishlistModalBackdrop.addEventListener('click', (e) => {
          if (e.target === wishlistModalBackdrop) closeWishlistModal();
        });
      }
      if (headerWishlistBtn) {
        headerWishlistBtn.addEventListener('click', openWishlistModal);
      }
      if (toolbarWishlistBtn) {
        toolbarWishlistBtn.addEventListener('click', openWishlistModal);
      }
      if (wishlistClearAllBtn) {
        wishlistClearAllBtn.addEventListener('click', () => {
          const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
          if (wishlistIds.size === 0) return;
          wishlistIds.clear();
          saveWishlistToLocalStorage();
          showWishlistToast(strings.wishlistRemovedToast);
          renderWishlistModalContent();
          if (activeCategory === 'wishlist') {
            preserveScroll(() => renderProducts());
          }
        });
      }

      // =========================================================================
      // SHARE MODAL LOGIC (Copy Link #1, Facebook, Messenger, Viber, WhatsApp, Telegram)
      // =========================================================================
      const shareModalBackdrop = document.getElementById('share-modal-backdrop');
      const closeShareModalBtn = document.getElementById('close-share-modal-btn');
      const shareModalSubtitle = document.getElementById('share-modal-subtitle');
      const shareCopyLinkBtn = document.getElementById('share-copy-link-btn');
      const shareCopyLinkLabel = document.getElementById('share-copy-link-label');
      const shareUrlReadonly = document.getElementById('share-url-readonly');
      const shareFbLink = document.getElementById('share-fb-link');
      const shareMessengerBtn = document.getElementById('share-messenger-btn');
      const shareViberLink = document.getElementById('share-viber-link');
      const shareWaLink = document.getElementById('share-wa-link');
      const shareTgLink = document.getElementById('share-tg-link');
      let currentShareUrl = window.location.href;
      let currentShareTitle = '';

      function buildShareUrlForProduct(product) {
        const origin = window.location.origin;
        if (!product) return origin + window.location.pathname;
        return `${origin}/p/${encodeURIComponent(product.id)}`;
      }

      function copyTextToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          return navigator.clipboard.writeText(text).catch(() => {
            shareUrlReadonly.select();
            document.execCommand('copy');
          });
        }
        shareUrlReadonly.select();
        document.execCommand('copy');
        return Promise.resolve();
      }

      function openShareModal(productId) {
        const rawProd = productId
          ? productsList.find((p) => p.id === productId)
          : activeModalProduct;
        const prod = rawProd ? getLocalizedProduct(rawProd, currentLang) : null;
        const cleanDigits = String(storeSettings.phoneDigits || '995551588579').replace(/\D/g, '') || '995551588579';
        const contactName = String(storeSettings.contactName || 'გოჩა').trim() || 'გოჩა';
        const displayPhone = formatPhoneDisplay(cleanDigits);

        currentShareUrl = buildShareUrlForProduct(rawProd);
        if (currentLang === 'en') {
          currentShareTitle = prod
            ? `${prod.name} — Sale Price: ${formatGel(rawProd.newPrice)} (Contact: ${contactName} ${displayPhone})`
            : `${storeSettings.brandName} — Karaoke Speakers & Solar Generators (${contactName}: ${displayPhone})`;
        } else {
          currentShareTitle = prod
            ? `${prod.name} — აქციის ფასი: ${formatGel(rawProd.newPrice)} (საკონტაქტო: ${contactName} ${displayPhone})`
            : `${storeSettings.brandName} — კარაოკე დინამიკები და სოლარ გენერატორები (${contactName}: ${displayPhone})`;
        }

        shareModalSubtitle.textContent = currentShareTitle;
        shareUrlReadonly.value = currentShareUrl;
        const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
        shareCopyLinkLabel.textContent = strings.shareCopyLink;

        const encUrl = encodeURIComponent(currentShareUrl);
        const encText = encodeURIComponent(`${currentShareTitle}\n${currentShareUrl}`);
        const encTitleOnly = encodeURIComponent(currentShareTitle);

        shareFbLink.href = `https://www.facebook.com/sharer/sharer.php?u=${encUrl}`;
        shareViberLink.href = `viber://forward?text=${encText}`;
        shareWaLink.href = `https://api.whatsapp.com/send?text=${encText}`;
        shareTgLink.href = `https://t.me/share/url?url=${encUrl}&text=${encTitleOnly}`;

        if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
          navigator
            .share({
              title: currentShareTitle,
              text: currentShareTitle,
              url: currentShareUrl
            })
            .catch((err) => {
              if (!err || err.name !== 'AbortError') {
                shareModalBackdrop.classList.remove('hidden');
              }
            });
          return;
        }

        shareModalBackdrop.classList.remove('hidden');
      }

      function closeShareModal() {
        shareModalBackdrop.classList.add('hidden');
      }

      shareCopyLinkBtn.addEventListener('click', () => {
        copyTextToClipboard(currentShareUrl).then(() => {
          const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
          shareCopyLinkLabel.textContent = `${strings.shareCopiedBtn} ✓`;
          setTimeout(() => {
            shareCopyLinkLabel.textContent = strings.shareCopyLink;
          }, 2500);
        });
      });

      shareMessengerBtn.addEventListener('click', () => {
        copyTextToClipboard(currentShareUrl);
        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        if (isMobile) {
          window.location.href = `fb-messenger://share/?link=${encodeURIComponent(currentShareUrl)}`;
        } else {
          window.open(`https://www.messenger.com/`, '_blank', 'noopener,noreferrer');
        }
      });

      closeShareModalBtn.addEventListener('click', closeShareModal);
      shareModalBackdrop.addEventListener('click', (e) => {
        if (e.target === shareModalBackdrop) closeShareModal();
      });

      const headerShareBtn = document.getElementById('header-share-btn');
      const modalShareBtn = document.getElementById('modal-share-btn');
      const modalBodyShareBtn = document.getElementById('modal-body-share-btn');
      if (headerShareBtn) headerShareBtn.addEventListener('click', () => openShareModal(null));
      if (modalShareBtn) modalShareBtn.addEventListener('click', () => openShareModal(activeModalProduct ? activeModalProduct.id : null));
      if (modalBodyShareBtn) modalBodyShareBtn.addEventListener('click', () => openShareModal(activeModalProduct ? activeModalProduct.id : null));

      // =========================================================================
      // 1-CLICK FULL PRODUCT SCREENSHOT GENERATOR (With 5 Photos + Gocha's Phone)
      // =========================================================================
      const screenshotModalBackdrop = document.getElementById('screenshot-modal-backdrop');
      const closeScreenshotModalBtn = document.getElementById('close-screenshot-modal-btn');
      const screenshotCloseBottomBtn = document.getElementById('screenshot-close-bottom-btn');
      const screenshotPreviewImg = document.getElementById('screenshot-preview-img');
      const screenshotDownloadLink = document.getElementById('screenshot-download-link');

      function loadImageForCanvas(src) {
        return new Promise((resolve) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = src;
        });
      }

      function drawRoundedRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
      }

      function drawContainedImage(ctx, img, x, y, w, h) {
        if (!img) return;
        const scale = Math.min(w / img.width, h / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        const dx = x + (w - dw) / 2;
        const dy = y + (h - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);
      }

      async function captureProductScreenshot(productId) {
        const rawProd = productId
          ? productsList.find((p) => p.id === productId)
          : activeModalProduct;
        if (!rawProd) return;

        const prod = getLocalizedProduct(rawProd, currentLang);
        const cleanDigits = String(storeSettings.phoneDigits || '995551588579').replace(/\D/g, '') || '995551588579';
        const contactName = String(storeSettings.contactName || 'გოჩა').trim() || 'გოჩა';
        const displayPhone = formatPhoneDisplay(cleanDigits);
        const savings = Math.max(0, Number(rawProd.oldPrice) - Number(rawProd.newPrice));

        const galleryUrls = getProductFiveGalleryUrls(rawProd, activeThemeColor);
        const loadedImgs = await Promise.all(galleryUrls.map((u) => loadImageForCanvas(u)));

        const canvas = document.createElement('canvas');
        const W = 1200;
        const H = 1620;
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');

        // Background
        ctx.fillStyle = '#fafaf9';
        ctx.fillRect(0, 0, W, H);

        // 1. Top Dark Header Bar with Store Name & Gocha's Phone Number
        ctx.fillStyle = '#09090b';
        ctx.fillRect(0, 0, W, 130);

        ctx.fillStyle = activeThemeColor || '#d97706';
        drawRoundedRect(ctx, 45, 28, 74, 74, 18);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('V&V', 54, 77);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText(storeSettings.brandName || 'იყიდება საინტერესო ნივთები', 140, 65);
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '22px sans-serif';
        ctx.fillText(
          currentLang === 'en'
            ? 'Professional Karaoke Acoustics & Portable Solar Generators'
            : currentLang === 'ru'
              ? 'Профессиональная караоке акустика и портативные солнечные станции'
              : 'პროფესიონალური კარაოკე დინამიკები და სოლარ გენერატორები',
          140,
          100
        );

        // Top Right Phone Pill
        ctx.fillStyle = '#dc2626';
        drawRoundedRect(ctx, W - 470, 28, 425, 74, 18);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 28px monospace';
        ctx.fillText(`${contactName}: ${displayPhone}`, W - 445, 75);

        // 2. Main Product Image Stage
        ctx.fillStyle = '#ffffff';
        drawRoundedRect(ctx, 45, 155, W - 90, 520, 28);
        ctx.fill();
        ctx.strokeStyle = '#e4e4e7';
        ctx.lineWidth = 2;
        ctx.stroke();

        const mainIdx = activeModalProduct && activeModalProduct.id === rawProd.id ? activeModalImageIdx : 0;
        drawContainedImage(ctx, loadedImgs[mainIdx] || loadedImgs[0], 75, 175, W - 150, 480);

        // 3. All 5 Product Gallery Thumbnails Strip
        const thumbW = 206;
        const thumbH = 145;
        const thumbGap = 20;
        for (let i = 0; i < 5; i++) {
          const tx = 45 + i * (thumbW + thumbGap);
          const ty = 695;
          ctx.fillStyle = '#ffffff';
          drawRoundedRect(ctx, tx, ty, thumbW, thumbH, 18);
          ctx.fill();
          ctx.strokeStyle = i === mainIdx ? activeThemeColor || '#d97706' : '#d4d4d8';
          ctx.lineWidth = i === mainIdx ? 4 : 2;
          ctx.stroke();
          drawContainedImage(ctx, loadedImgs[i], tx + 10, ty + 10, thumbW - 20, thumbH - 20);
        }

        // 4. Product Title & Category
        ctx.fillStyle = activeThemeColor || '#d97706';
        ctx.font = 'bold 24px sans-serif';
        const catLabel = prod.categoryLabel || (currentLang === 'en' ? 'Product' : currentLang === 'ru' ? 'Товар' : 'პროდუქტი');
        const badgeLabel = prod.badgeText || (currentLang === 'en' ? 'Special Offer' : currentLang === 'ru' ? 'Акция' : 'აქცია');
        const codePrefix = currentLang === 'en' ? 'Code:' : currentLang === 'ru' ? 'Код:' : 'კოდი:';
        ctx.fillText(`${catLabel} • ${codePrefix} ${rawProd.sku || ''} • ${badgeLabel}`, 45, 885);

        ctx.fillStyle = '#09090b';
        ctx.font = 'bold 36px sans-serif';
        const titleWords = (prod.name || '').split(' ');
        let line1 = '';
        let line2 = '';
        for (const w of titleWords) {
          if ((line1 + ' ' + w).length < 52) {
            line1 = (line1 + ' ' + w).trim();
          } else {
            line2 = (line2 + ' ' + w).trim();
          }
        }
        ctx.fillText(line1, 45, 935);
        if (line2) {
          ctx.fillText(line2, 45, 980);
        }

        // 5. Pricing Box (Sale Price, Old Price with red strikethrough, Discount in green)
        const priceBoxY = line2 ? 1005 : 965;
        ctx.fillStyle = '#ffffff';
        drawRoundedRect(ctx, 45, priceBoxY, W - 90, 175, 24);
        ctx.fill();
        ctx.strokeStyle = '#e4e4e7';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Sale Price
        ctx.fillStyle = '#71717a';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText(currentLang === 'en' ? 'Sale Price:' : currentLang === 'ru' ? 'Цена по акции:' : 'აქციის ფასი:', 75, priceBoxY + 50);
        ctx.fillStyle = activeThemeColor || '#d97706';
        ctx.font = 'bold 58px monospace';
        ctx.fillText(formatGel(rawProd.newPrice), 75, priceBoxY + 125);

        // Old Price
        const oldX = 500;
        ctx.fillStyle = '#52525b';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText(currentLang === 'en' ? 'Old Price:' : currentLang === 'ru' ? 'Старая цена:' : 'ძველი ფასი:', oldX, priceBoxY + 50);

        const oldPriceText = formatGel(rawProd.oldPrice);
        ctx.fillStyle = '#52525b';
        ctx.font = 'bold 42px monospace';
        ctx.fillText(oldPriceText, oldX, priceBoxY + 120);
        const oldMetrics = ctx.measureText(oldPriceText);
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(oldX - 4, priceBoxY + 106);
        ctx.lineTo(oldX + oldMetrics.width + 6, priceBoxY + 106);
        ctx.stroke();

        // Discount
        const discX = 830;
        ctx.fillStyle = '#059669';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText(currentLang === 'en' ? 'Discount:' : currentLang === 'ru' ? 'Скидка:' : 'ფასდაკლება:', discX, priceBoxY + 50);
        ctx.font = 'bold 44px monospace';
        ctx.fillText(`-${formatGel(savings)}`, discX, priceBoxY + 120);

        // 6. Technical Specs Grid (Up to 6 specs)
        const specsStartY = priceBoxY + 200;
        const specs = Array.isArray(prod.specs) ? prod.specs.slice(0, 6) : [];
        const specColW = (W - 110) / 2;
        specs.forEach((sp, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const sx = 45 + col * (specColW + 20);
          const sy = specsStartY + row * 78;
          ctx.fillStyle = '#ffffff';
          drawRoundedRect(ctx, sx, sy, specColW, 66, 14);
          ctx.fill();
          ctx.strokeStyle = '#e4e4e7';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = '#71717a';
          ctx.font = '20px sans-serif';
          ctx.fillText(`${sp.label || ''}:`, sx + 20, sy + 28);
          ctx.fillStyle = '#18181b';
          ctx.font = 'bold 22px sans-serif';
          ctx.fillText(`${sp.value || ''}`, sx + 20, sy + 54);
        });

        // 7. Prominent Bottom Contact Call Strip with Gocha's Name & Phone Number
        ctx.fillStyle = '#09090b';
        drawRoundedRect(ctx, 45, H - 150, W - 90, 115, 24);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText(
          currentLang === 'en' ? `Contact Person: ${contactName}` : currentLang === 'ru' ? `Контактное лицо: ${contactName}` : `საკონტაქტო პირი: ${contactName}`,
          80,
          H - 98
        );
        ctx.fillStyle = '#fbbf24';
        ctx.font = '22px sans-serif';
        ctx.fillText(
          currentLang === 'en'
            ? 'Fast Delivery • Official Warranty • Installment Available'
            : currentLang === 'ru'
              ? 'Быстрая доставка • Официальная гарантия • Рассрочка'
              : 'სწრაფი მიწოდება • ოფიციალური გარანტია • განვადება',
          80,
          H - 62
        );

        ctx.fillStyle = '#dc2626';
        drawRoundedRect(ctx, W - 520, H - 130, 445, 75, 18);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 34px monospace';
        ctx.fillText(displayPhone, W - 490, H - 81);

        const dataUrl = canvas.toDataURL('image/png');
        const safeFileName = `screenshot-${rawProd.id || 'product'}-${cleanDigits}.png`;

        screenshotPreviewImg.src = dataUrl;
        screenshotDownloadLink.href = dataUrl;
        screenshotDownloadLink.download = safeFileName;
        screenshotModalBackdrop.classList.remove('hidden');

        // Trigger automatic 1-click download
        const tempLink = document.createElement('a');
        tempLink.href = dataUrl;
        tempLink.download = safeFileName;
        document.body.appendChild(tempLink);
        tempLink.click();
        document.body.removeChild(tempLink);
      }

      function closeScreenshotModal() {
        screenshotModalBackdrop.classList.add('hidden');
      }

      closeScreenshotModalBtn.addEventListener('click', closeScreenshotModal);
      screenshotCloseBottomBtn.addEventListener('click', closeScreenshotModal);
      screenshotModalBackdrop.addEventListener('click', (e) => {
        if (e.target === screenshotModalBackdrop) closeScreenshotModal();
      });

      const modalScreenshotBtn = document.getElementById('modal-screenshot-btn');
      const modalBodyScreenshotBtn = document.getElementById('modal-body-screenshot-btn');
      if (modalScreenshotBtn) {
        modalScreenshotBtn.addEventListener('click', () => {
          if (activeModalProduct) captureProductScreenshot(activeModalProduct.id);
        });
      }
      if (modalBodyScreenshotBtn) {
        modalBodyScreenshotBtn.addEventListener('click', () => {
          if (activeModalProduct) captureProductScreenshot(activeModalProduct.id);
        });
      }

      // Event Listeners: Full-Page Product View Close & Back Arrow Buttons
      closeModalBtn.addEventListener('click', closeProductModal);
      const backArrowNearCloseBtn = document.getElementById('back-arrow-near-close-btn');
      const backToHomeLeftBtn = document.getElementById('back-to-home-left-btn');
      if (backArrowNearCloseBtn) {
        backArrowNearCloseBtn.addEventListener('click', closeProductModal);
      }
      if (backToHomeLeftBtn) {
        backToHomeLeftBtn.addEventListener('click', closeProductModal);
      }
      modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
          closeProductModal();
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const bogInstModalEsc = document.getElementById('bog-installment-calc-modal');
          if (bogInstModalEsc && !bogInstModalEsc.classList.contains('hidden')) {
            bogInstModalEsc.classList.add('hidden');
            return;
          }
          if (typeof quickOrderBackdrop !== 'undefined' && quickOrderBackdrop && !quickOrderBackdrop.classList.contains('hidden')) {
            closeQuickOrderModal();
            return;
          }
          if (lightboxModalBackdrop && !lightboxModalBackdrop.classList.contains('hidden')) {
            closeLightbox();
            return;
          }
          if (typeof screenshotModalBackdrop !== 'undefined' && screenshotModalBackdrop && !screenshotModalBackdrop.classList.contains('hidden')) {
            closeScreenshotModal();
            return;
          }
          if (typeof shareModalBackdrop !== 'undefined' && shareModalBackdrop && !shareModalBackdrop.classList.contains('hidden')) {
            closeShareModal();
            return;
          }
          if (typeof aboutModalBackdrop !== 'undefined' && aboutModalBackdrop && !aboutModalBackdrop.classList.contains('hidden')) {
            closeAboutModal();
            return;
          }
          if (typeof warrantyModalBackdrop !== 'undefined' && warrantyModalBackdrop && !warrantyModalBackdrop.classList.contains('hidden')) {
            closeWarrantyModal();
            return;
          }
          if (typeof privacyModalBackdrop !== 'undefined' && privacyModalBackdrop && !privacyModalBackdrop.classList.contains('hidden')) {
            closePrivacyModal();
            return;
          }
          if (wishlistModalBackdrop && !wishlistModalBackdrop.classList.contains('hidden')) {
            closeWishlistModal();
            return;
          }
          if (!modalBackdrop.classList.contains('hidden')) closeProductModal();
          if (!cpBackdrop.classList.contains('hidden')) closeControlPanel();
        } else if (e.key === 'ArrowLeft') {
          if (lightboxModalBackdrop && !lightboxModalBackdrop.classList.contains('hidden')) {
            lightboxPrev();
          }
        } else if (e.key === 'ArrowRight') {
          if (lightboxModalBackdrop && !lightboxModalBackdrop.classList.contains('hidden')) {
            lightboxNext();
          }
        }
      });

      // Video Review Tabs inside Modal (1. TikTok, 2. Facebook, 3. YouTube, 4. Instagram)
      const videoTabBoth = document.getElementById('video-tab-both');
      const videoTabTiktok = document.getElementById('video-tab-tiktok');
      const videoTabFacebook = document.getElementById('video-tab-facebook');
      const videoTabYoutube = document.getElementById('video-tab-youtube');
      const videoTabInstagram = document.getElementById('video-tab-instagram');
      const tiktokCard = document.getElementById('tiktok-review-card');
      const facebookCard = document.getElementById('facebook-review-card');
      const youtubeCard = document.getElementById('youtube-review-card');
      const instagramCard = document.getElementById('instagram-review-card');
      const videoReviewsGrid = document.getElementById('video-reviews-grid');

      function setVideoTab(mode) {
        const cf = (activeModalProduct && activeModalProduct.closedFields) || {};
        const allowTt = !cf.tiktok;
        const allowFb = !cf.facebook;
        const allowYt = !cf.youtube;
        const allowIg = !cf.instagram;

        const modalSecVideo = document.getElementById('modal-sec-video');
        const visibleCount = [allowTt, allowFb, allowYt, allowIg].filter(Boolean).length;
        if (modalSecVideo) {
          modalSecVideo.classList.toggle('hidden', visibleCount === 0);
        }

        if (videoTabTiktok) videoTabTiktok.classList.toggle('hidden', !allowTt);
        if (videoTabFacebook) videoTabFacebook.classList.toggle('hidden', !allowFb);
        if (videoTabYoutube) videoTabYoutube.classList.toggle('hidden', !allowYt);
        if (videoTabInstagram) videoTabInstagram.classList.toggle('hidden', !allowIg);

        [videoTabBoth, videoTabTiktok, videoTabFacebook, videoTabYoutube, videoTabInstagram].forEach((btn) => {
          if (!btn) return;
          btn.classList.remove('theme-bg');
          btn.classList.add('text-zinc-600');
        });

        if (mode === 'both') {
          if (videoTabBoth) {
            videoTabBoth.classList.add('theme-bg');
            videoTabBoth.classList.remove('text-zinc-600');
          }
          if (tiktokCard) tiktokCard.classList.toggle('hidden', !allowTt);
          if (facebookCard) facebookCard.classList.toggle('hidden', !allowFb);
          if (youtubeCard) youtubeCard.classList.toggle('hidden', !allowYt);
          if (instagramCard) instagramCard.classList.toggle('hidden', !allowIg);
          const colsClass =
            visibleCount === 1
              ? 'grid grid-cols-1 max-w-xs mx-auto gap-2'
              : visibleCount === 2
                ? 'grid grid-cols-2 max-w-lg mx-auto gap-2'
                : visibleCount === 3
                  ? 'grid grid-cols-2 sm:grid-cols-3 max-w-2xl mx-auto gap-2'
                  : 'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2';
          videoReviewsGrid.className = colsClass;
        } else if (mode === 'tiktok' && allowTt) {
          if (videoTabTiktok) {
            videoTabTiktok.classList.add('theme-bg');
            videoTabTiktok.classList.remove('text-zinc-600');
          }
          if (tiktokCard) tiktokCard.classList.remove('hidden');
          if (facebookCard) facebookCard.classList.add('hidden');
          if (youtubeCard) youtubeCard.classList.add('hidden');
          if (instagramCard) instagramCard.classList.add('hidden');
          videoReviewsGrid.className = 'grid grid-cols-1 max-w-xs mx-auto gap-2';
        } else if (mode === 'facebook' && allowFb) {
          if (videoTabFacebook) {
            videoTabFacebook.classList.add('theme-bg');
            videoTabFacebook.classList.remove('text-zinc-600');
          }
          if (tiktokCard) tiktokCard.classList.add('hidden');
          if (facebookCard) facebookCard.classList.remove('hidden');
          if (youtubeCard) youtubeCard.classList.add('hidden');
          if (instagramCard) instagramCard.classList.add('hidden');
          videoReviewsGrid.className = 'grid grid-cols-1 max-w-xs mx-auto gap-2';
        } else if (mode === 'youtube' && allowYt) {
          if (videoTabYoutube) {
            videoTabYoutube.classList.add('theme-bg');
            videoTabYoutube.classList.remove('text-zinc-600');
          }
          if (tiktokCard) tiktokCard.classList.add('hidden');
          if (facebookCard) facebookCard.classList.add('hidden');
          if (youtubeCard) youtubeCard.classList.remove('hidden');
          if (instagramCard) instagramCard.classList.add('hidden');
          videoReviewsGrid.className = 'grid grid-cols-1 max-w-xs mx-auto gap-2';
        } else if (mode === 'instagram' && allowIg) {
          if (videoTabInstagram) {
            videoTabInstagram.classList.add('theme-bg');
            videoTabInstagram.classList.remove('text-zinc-600');
          }
          if (tiktokCard) tiktokCard.classList.add('hidden');
          if (facebookCard) facebookCard.classList.add('hidden');
          if (youtubeCard) youtubeCard.classList.add('hidden');
          if (instagramCard) instagramCard.classList.remove('hidden');
          videoReviewsGrid.className = 'grid grid-cols-1 max-w-xs mx-auto gap-2';
        }
      }

      if (videoTabBoth) videoTabBoth.addEventListener('click', () => setVideoTab('both'));
      if (videoTabTiktok) videoTabTiktok.addEventListener('click', () => setVideoTab('tiktok'));
      if (videoTabFacebook) videoTabFacebook.addEventListener('click', () => setVideoTab('facebook'));
      if (videoTabYoutube) videoTabYoutube.addEventListener('click', () => setVideoTab('youtube'));
      if (videoTabInstagram) {
        videoTabInstagram.addEventListener('click', () => setVideoTab('instagram'));
      }

      // Category Tabs (Delegated so dynamically added categories work immediately) & Nav Links
      const categoryTabsBarEl = document.getElementById('category-tabs-bar');
      if (categoryTabsBarEl) {
        categoryTabsBarEl.addEventListener('click', (e) => {
          const btn = e.target.closest('.category-tab-btn');
          if (!btn) return;
          const cat = btn.getAttribute('data-category');
          if (cat) setCategoryFilter(cat);
        });
      }

      document.querySelectorAll('[data-nav-cat]').forEach((link) => {
        link.addEventListener('click', () => {
          setCategoryFilter(link.getAttribute('data-nav-cat'));
        });
      });

      // Dynamic Category / Section Creation, Renaming, Deletion, Custom Colors & Upload Handlers
      function addCustomStoreCategory(rawLabel, opts = {}) {
        const cleanLabel = String(rawLabel || '').trim();
        if (!cleanLabel) {
          showCpToast('გთხოვთ ჩაწეროთ ახალი გრაფის / კატეგორიის სახელი (მაგ: მიკროფონი)');
          if (typeof showWishlistToast === 'function') {
            showWishlistToast('⚠️ ჩაწერეთ ახალი გრაფის სახელი (მაგ: მიკროფონი)');
          }
          return null;
        }
        const cats = ensureStoreCategories();
        const existing = cats.find((c) => c.label.toLowerCase() === cleanLabel.toLowerCase());
        if (existing) {
          if (opts.textColor) existing.textColor = String(opts.textColor).trim();
          if (opts.bgColor) existing.bgColor = String(opts.bgColor).trim();
          updateCategoryTabCounts();
          if (opts.activateFilter !== false) {
            setCategoryFilter(existing.id);
          }
          saveStateEverywhere({ immediate: true });
          if (typeof showWishlistToast === 'function') {
            showWishlistToast(`📂 არჩეულია გრაფა: „${existing.label}“`);
          }
          return existing.id;
        }

        let newId = 'cat_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5);
        if (
          (cleanLabel === 'მიკროფონი' || cleanLabel === 'მიკროფონები') &&
          !cats.some((c) => c.id === 'microphone')
        ) {
          newId = 'microphone';
        }

        if (Array.isArray(storeSettings.deletedCategoryIds)) {
          storeSettings.deletedCategoryIds = storeSettings.deletedCategoryIds.filter((id) => id !== newId);
        }

        storeSettings.customCategories.push({
          id: newId,
          label: cleanLabel,
          textColor: opts.textColor ? String(opts.textColor).trim() : '',
          bgColor: opts.bgColor ? String(opts.bgColor).trim() : ''
        });
        updateCategoryTabCounts();
        if (opts.activateFilter !== false) {
          setCategoryFilter(newId);
        }
        saveStateEverywhere({ immediate: true });
        showCpToast(`✅ ახალი გრაფა „${cleanLabel}“ დაემატა!`);
        if (typeof showWishlistToast === 'function') {
          showWishlistToast(`✅ ახალი გრაფა „${cleanLabel}“ დაემატა!`);
        }
        return newId;
      }

      function renameCustomStoreCategory(catId, rawNewLabel) {
        const cleanLabel = String(rawNewLabel || '').trim();
        if (!cleanLabel) return;
        if (catId === 'all') {
          storeSettings.catAll = cleanLabel;
          const cpCatAllInp = document.getElementById('cp-cat-all');
          if (cpCatAllInp) cpCatAllInp.value = cleanLabel;
          updateCategoryTabCounts();
          saveStateEverywhere({ immediate: true });
          return;
        }
        const cats = ensureStoreCategories();
        const target = cats.find((c) => c.id === catId);
        if (!target) return;
        target.label = cleanLabel;
        if (catId === 'karaoke') storeSettings.catKaraoke = cleanLabel;
        if (catId === 'solar') storeSettings.catSolar = cleanLabel;
        if (catId === 'bundle') storeSettings.catBundle = cleanLabel;

        productsList.forEach((p) => {
          if (p && p.category === catId) {
            p.categoryLabel = cleanLabel;
          }
        });
        updateCategoryTabCounts();
        preserveScroll(() => renderProducts());
        saveStateEverywhere({ immediate: true });
      }

      function setCustomStoreCategoryColor(catId, { textColor, bgColor, fontSize, isBold, isUnderline, reset = false } = {}) {
        if (catId === 'all') {
          if (reset) {
            storeSettings.catAllTextColor = '';
            storeSettings.catAllBgColor = '';
            storeSettings.catAllFontSize = 0;
            storeSettings.catAllBold = false;
            storeSettings.catAllUnderline = false;
          } else {
            if (textColor !== undefined) storeSettings.catAllTextColor = String(textColor || '').trim();
            if (bgColor !== undefined) storeSettings.catAllBgColor = String(bgColor || '').trim();
            if (fontSize !== undefined) storeSettings.catAllFontSize = Number(fontSize) || 0;
            if (isBold !== undefined) storeSettings.catAllBold = Boolean(isBold);
            if (isUnderline !== undefined) storeSettings.catAllUnderline = Boolean(isUnderline);
          }
        } else if (catId === 'wishlist') {
          if (reset) {
            storeSettings.catWishlistTextColor = '';
            storeSettings.catWishlistBgColor = '';
            storeSettings.catWishlistFontSize = 0;
            storeSettings.catWishlistBold = false;
            storeSettings.catWishlistUnderline = false;
          } else {
            if (textColor !== undefined) storeSettings.catWishlistTextColor = String(textColor || '').trim();
            if (bgColor !== undefined) storeSettings.catWishlistBgColor = String(bgColor || '').trim();
            if (fontSize !== undefined) storeSettings.catWishlistFontSize = Number(fontSize) || 0;
            if (isBold !== undefined) storeSettings.catWishlistBold = Boolean(isBold);
            if (isUnderline !== undefined) storeSettings.catWishlistUnderline = Boolean(isUnderline);
          }
        } else {
          const cats = ensureStoreCategories();
          const target = cats.find((c) => c.id === catId);
          if (!target) return;
          if (reset) {
            target.textColor = '';
            target.bgColor = '';
            target.fontSize = 0;
            target.isBold = false;
            target.isUnderline = false;
          } else {
            if (textColor !== undefined) target.textColor = String(textColor || '').trim();
            if (bgColor !== undefined) target.bgColor = String(bgColor || '').trim();
            if (fontSize !== undefined) target.fontSize = Number(fontSize) || 0;
            if (isBold !== undefined) target.isBold = Boolean(isBold);
            if (isUnderline !== undefined) target.isUnderline = Boolean(isUnderline);
          }
        }
        updateCategoryTabCounts();
        preserveScroll(() => renderProducts());
        saveStateEverywhere({ immediate: true });
      }

      function deleteCustomStoreCategory(catId) {
        const cats = ensureStoreCategories();
        if (cats.length <= 1) {
          showCpToast('მინიმუმ 1 კატეგორიის გრაფა უნდა დარჩეს საიტზე.');
          return;
        }
        const target = cats.find((c) => c.id === catId);
        const removedLabel = target ? target.label : '';
        storeSettings.customCategories = cats.filter((c) => c.id !== catId);
        if (!Array.isArray(storeSettings.deletedCategoryIds)) {
          storeSettings.deletedCategoryIds = [];
        }
        if (!storeSettings.deletedCategoryIds.includes(catId)) {
          storeSettings.deletedCategoryIds.push(catId);
        }
        if (activeCategory === catId) {
          setCategoryFilter('all');
        } else {
          updateCategoryTabCounts();
          preserveScroll(() => renderProducts());
        }
        saveStateEverywhere({ immediate: true });
        showCpToast(`გრაფა „${removedLabel}“ წაიშალა.`);
        if (typeof showWishlistToast === 'function') {
          showWishlistToast(`🗑️ გრაფა „${removedLabel}“ წაიშალა`);
        }
      }

      ['cp-new-cat-text-color', 'cp-new-cat-bg-color'].forEach((cid) => {
        const el = document.getElementById(cid);
        if (el) {
          el.addEventListener('input', () => el.setAttribute('data-touched', 'true'));
          el.addEventListener('change', () => el.setAttribute('data-touched', 'true'));
        }
      });

      const bindNewCatInputAndBtn = (inputId, btnId, afterCreate, textColorPickerId, bgColorPickerId) => {
        const inp = document.getElementById(inputId);
        const btn = document.getElementById(btnId);
        if (!inp || !btn) return;
        const handleAdd = () => {
          const txtPicker = textColorPickerId ? document.getElementById(textColorPickerId) : null;
          const bgPicker = bgColorPickerId ? document.getElementById(bgColorPickerId) : null;
          const pickedText = txtPicker && txtPicker.getAttribute('data-touched') === 'true' ? txtPicker.value : '';
          const pickedBg = bgPicker && bgPicker.getAttribute('data-touched') === 'true' ? bgPicker.value : '';
          const createdId = addCustomStoreCategory(inp.value, {
            activateFilter: !afterCreate,
            textColor: pickedText,
            bgColor: pickedBg
          });
          if (createdId) {
            inp.value = '';
            if (txtPicker) txtPicker.setAttribute('data-touched', 'false');
            if (bgPicker) bgPicker.setAttribute('data-touched', 'false');
            if (typeof afterCreate === 'function') {
              afterCreate(createdId);
            }
          }
        };
        btn.addEventListener('click', handleAdd);
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleAdd();
          }
        });
      };

      bindNewCatInputAndBtn('cp-new-cat-input', 'cp-add-cat-btn', null, 'cp-new-cat-text-color', 'cp-new-cat-bg-color');
      bindNewCatInputAndBtn('cp-form-new-cat-input', 'cp-form-add-cat-btn', (newCatId) => {
        populateCategorySelectOptions(fCategory, newCatId);
        if (fCategoryLabel) fCategoryLabel.value = getCategoryLabelById(newCatId);
        autoSaveFormProductLive({ immediate: true });
      });
      bindNewCatInputAndBtn('mie-new-cat-input', 'mie-add-cat-btn', (newCatId) => {
        populateCategorySelectOptions(mieCategorySelect, newCatId);
        applyInlineProductEditorChanges({ immediate: true });
      });

      [
        document.getElementById('cp-cat-manager-list'),
        document.getElementById('theme-cat-colors-list')
      ].forEach((listEl) => {
        if (!listEl) return;
        listEl.addEventListener('input', (e) => {
          const renameInp = e.target.closest('[data-cat-rename-id]');
          if (renameInp) {
            const catId = renameInp.getAttribute('data-cat-rename-id');
            renameCustomStoreCategory(catId, renameInp.value);
            return;
          }
          const textColInp = e.target.closest('[data-cat-text-color]');
          if (textColInp) {
            const catId = textColInp.getAttribute('data-cat-text-color');
            setCustomStoreCategoryColor(catId, { textColor: textColInp.value });
            return;
          }
          const bgColInp = e.target.closest('[data-cat-bg-color]');
          if (bgColInp) {
            const catId = bgColInp.getAttribute('data-cat-bg-color');
            setCustomStoreCategoryColor(catId, { bgColor: bgColInp.value });
            return;
          }
        });
        listEl.addEventListener('change', (e) => {
          const fontSizeSel = e.target.closest('[data-cat-font-size]');
          if (fontSizeSel) {
            const catId = fontSizeSel.getAttribute('data-cat-font-size');
            setCustomStoreCategoryColor(catId, { fontSize: Number(fontSizeSel.value) || 12 });
            return;
          }
          if (e.target.closest('[data-cat-text-color]') || e.target.closest('[data-cat-bg-color]')) {
            renderCategoryManagerLists();
          }
        });
        listEl.addEventListener('click', (e) => {
          const fontStepBtn = e.target.closest('[data-cat-font-step]');
          if (fontStepBtn) {
            const catId = fontStepBtn.getAttribute('data-cat-font-step');
            const dir = Number(fontStepBtn.getAttribute('data-step')) || 1;
            const cur = getCategoryColorsById(catId).fontSize || 12;
            const idx = WORD_FONT_SIZES_LIST.findIndex((s) => s >= cur);
            const baseIdx = idx === -1 ? WORD_FONT_SIZES_LIST.length - 1 : idx;
            const nextIdx = Math.max(0, Math.min(WORD_FONT_SIZES_LIST.length - 1, baseIdx + dir));
            setCustomStoreCategoryColor(catId, { fontSize: WORD_FONT_SIZES_LIST[nextIdx] });
            return;
          }
          const toggleBoldBtn = e.target.closest('[data-cat-toggle-bold]');
          if (toggleBoldBtn) {
            const catId = toggleBoldBtn.getAttribute('data-cat-toggle-bold');
            const cur = getCategoryColorsById(catId).isBold;
            setCustomStoreCategoryColor(catId, { isBold: !cur });
            return;
          }
          const toggleUnderlineBtn = e.target.closest('[data-cat-toggle-underline]');
          if (toggleUnderlineBtn) {
            const catId = toggleUnderlineBtn.getAttribute('data-cat-toggle-underline');
            const cur = getCategoryColorsById(catId).isUnderline;
            setCustomStoreCategoryColor(catId, { isUnderline: !cur });
            return;
          }
          const quickTxtBtn = e.target.closest('[data-cat-quick-text]');
          if (quickTxtBtn) {
            const catId = quickTxtBtn.getAttribute('data-cat-quick-text');
            const hex = quickTxtBtn.getAttribute('data-color-hex');
            setCustomStoreCategoryColor(catId, { textColor: hex });
            return;
          }
          const quickBgBtn = e.target.closest('[data-cat-quick-bg]');
          if (quickBgBtn) {
            const catId = quickBgBtn.getAttribute('data-cat-quick-bg');
            const hex = quickBgBtn.getAttribute('data-color-hex');
            setCustomStoreCategoryColor(catId, { bgColor: hex });
            return;
          }
          const resetColBtn = e.target.closest('[data-cat-reset-color]');
          if (resetColBtn) {
            const catId = resetColBtn.getAttribute('data-cat-reset-color');
            setCustomStoreCategoryColor(catId, { reset: true });
            return;
          }
          const delBtn = e.target.closest('[data-cat-delete-id]');
          if (delBtn) {
            deleteCustomStoreCategory(delBtn.getAttribute('data-cat-delete-id'));
            return;
          }
          const uploadBtn = e.target.closest('[data-cat-upload-into]');
          if (uploadBtn) {
            const targetCat = uploadBtn.getAttribute('data-cat-upload-into');
            setCategoryFilter(targetCat);
            resetProductForm(targetCat);
            openControlPanel('form');
            return;
          }
          const viewBtn = e.target.closest('[data-cat-view-tab]');
          if (viewBtn) {
            const targetCat = viewBtn.getAttribute('data-cat-view-tab');
            setCategoryFilter(targetCat);
            if (cpBackdrop && !cpBackdrop.classList.contains('hidden')) {
              closeControlPanel();
            }
          }
        });
      });

      // Search Input & Sort
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        if (searchQuery.trim().length > 0) {
          clearSearchBtn.classList.remove('hidden');
          clearSearchBtn.classList.add('flex');
        } else {
          clearSearchBtn.classList.add('hidden');
          clearSearchBtn.classList.remove('flex');
        }
        preserveScroll(() => renderProducts());
      });

      clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearSearchBtn.classList.add('hidden');
        clearSearchBtn.classList.remove('flex');
        preserveScroll(() => renderProducts());
        searchInput.focus();
      });

      resetFiltersBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearSearchBtn.classList.add('hidden');
        clearSearchBtn.classList.remove('flex');
        setCategoryFilter('all');
      });

      sortSelect.addEventListener('change', (e) => {
        sortMode = e.target.value;
        preserveScroll(() => renderProducts());
      });

      // Theme & Full Site Color Customization Panel
      if (themeToggleBtn && themePanel) {
        themeToggleBtn.addEventListener('click', () => {
          const isHidden = themePanel.classList.contains('hidden');
          if (isHidden) {
            themePanel.classList.remove('hidden');
            themeToggleBtn.setAttribute('aria-expanded', 'true');
            if (themeChevron) themeChevron.style.transform = 'rotate(180deg)';
            applyExtendedColorSettings(false);
          } else {
            themePanel.classList.add('hidden');
            themeToggleBtn.setAttribute('aria-expanded', 'false');
            if (themeChevron) themeChevron.style.transform = 'rotate(0deg)';
          }
        });
      }

      const closeThemePanelBtn = document.getElementById('close-theme-panel-btn');
      if (closeThemePanelBtn && themePanel) {
        closeThemePanelBtn.addEventListener('click', () => {
          themePanel.classList.add('hidden');
          if (themeToggleBtn) themeToggleBtn.setAttribute('aria-expanded', 'false');
          if (themeChevron) themeChevron.style.transform = 'rotate(0deg)';
        });
      }

      function resetAllSiteColorsToDefault() {
        storeSettings.pageBgColor = '#fafaf9';
        storeSettings.cardBgColor = '#ffffff';
        storeSettings.headerBgColor = '#ffffff';
        storeSettings.priceTextColor = '#d97706';
        storeSettings.titleTextColor = '#09090b';
        storeSettings.cardFrameStyle = 'default';
        applyThemeColor('#d97706', '#b45309', true);
        showWishlistToast('🎨 საწყისი ფერები აღდგენილია!');
      }

      const resetAllColorsBtn = document.getElementById('reset-all-colors-btn');
      if (resetAllColorsBtn) {
        resetAllColorsBtn.addEventListener('click', resetAllSiteColorsToDefault);
      }
      const mieResetColorsBtn = document.getElementById('mie-reset-colors-btn');
      if (mieResetColorsBtn) {
        mieResetColorsBtn.addEventListener('click', resetAllSiteColorsToDefault);
      }

      document.querySelectorAll('.theme-preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const hex = btn.getAttribute('data-theme-color');
          const hoverHex = btn.getAttribute('data-theme-hover');
          const pageBg = btn.getAttribute('data-preset-page-bg');
          const cardBg = btn.getAttribute('data-preset-card-bg');
          const headerBg = btn.getAttribute('data-preset-header-bg');
          const priceCol = btn.getAttribute('data-preset-price-color');
          const titleCol = btn.getAttribute('data-preset-title-color');
          const frame = btn.getAttribute('data-preset-frame');
          if (pageBg) storeSettings.pageBgColor = pageBg;
          if (cardBg) storeSettings.cardBgColor = cardBg;
          if (headerBg) storeSettings.headerBgColor = headerBg;
          if (priceCol) storeSettings.priceTextColor = priceCol;
          if (titleCol) storeSettings.titleTextColor = titleCol;
          if (frame) storeSettings.cardFrameStyle = frame;
          applyThemeColor(hex, hoverHex, true);
        });
      });

      if (customColorPicker) {
        customColorPicker.addEventListener('input', (e) => {
          storeSettings.priceTextColor = e.target.value;
          applyThemeColor(e.target.value, null, true);
        });
      }

      const bindZoneColorPicker = (pickerId, settingKey) => {
        const el = document.getElementById(pickerId);
        if (!el) return;
        el.addEventListener('input', (e) => {
          if (settingKey === 'primary') {
            storeSettings.priceTextColor = e.target.value;
            applyThemeColor(e.target.value, null, true);
          } else {
            storeSettings[settingKey] = e.target.value;
            applyExtendedColorSettings(true);
          }
        });
      };

      bindZoneColorPicker('custom-page-bg-picker', 'pageBgColor');
      bindZoneColorPicker('custom-card-bg-picker', 'cardBgColor');
      bindZoneColorPicker('custom-header-bg-picker', 'headerBgColor');
      bindZoneColorPicker('custom-price-color-picker', 'priceTextColor');
      bindZoneColorPicker('custom-title-color-picker', 'titleTextColor');

      bindZoneColorPicker('mie-color-primary', 'primary');
      bindZoneColorPicker('mie-color-page-bg', 'pageBgColor');
      bindZoneColorPicker('mie-color-card-bg', 'cardBgColor');
      bindZoneColorPicker('mie-color-header-bg', 'headerBgColor');
      bindZoneColorPicker('mie-color-price', 'priceTextColor');
      bindZoneColorPicker('mie-color-title', 'titleTextColor');

      document.querySelectorAll('[data-quick-color-target]').forEach((swatchBtn) => {
        swatchBtn.addEventListener('click', () => {
          const target = swatchBtn.getAttribute('data-quick-color-target');
          const hex = swatchBtn.getAttribute('data-quick-color-hex');
          if (!target || !hex) return;
          if (target === 'primary') {
            storeSettings.priceTextColor = hex;
            applyThemeColor(hex, null, true);
          } else if (target === 'pageBg') {
            storeSettings.pageBgColor = hex;
            applyExtendedColorSettings(true);
          } else if (target === 'cardBg') {
            storeSettings.cardBgColor = hex;
            applyExtendedColorSettings(true);
          } else if (target === 'headerBg') {
            storeSettings.headerBgColor = hex;
            applyExtendedColorSettings(true);
          } else if (target === 'priceColor') {
            storeSettings.priceTextColor = hex;
            applyExtendedColorSettings(true);
          } else if (target === 'titleColor') {
            storeSettings.titleTextColor = hex;
            applyExtendedColorSettings(true);
          }
        });
      });

      document.querySelectorAll('[data-card-frame-btn]').forEach((fBtn) => {
        fBtn.addEventListener('click', () => {
          const style = fBtn.getAttribute('data-card-frame-btn') || 'default';
          storeSettings.cardFrameStyle = style;
          applyExtendedColorSettings(true);
        });
      });

      function setCustomerViewMode(enabled) {
        if (enabled) {
          document.body.classList.add('customer-view-mode');
          chatActiveRole = 'customer';
          if (typeof setMoveBlocksMode === 'function' && isMoveBlocksModeActive) {
            setMoveBlocksMode(false);
          }
          if (typeof renderAllChatWidgets === 'function') {
            renderAllChatWidgets();
          }
        } else {
          document.body.classList.remove('customer-view-mode');
        }
        if (typeof renderProducts === 'function') {
          renderProducts();
        }
      }

      const enterCustomerViewBtn = document.getElementById('enter-customer-view-btn');
      if (enterCustomerViewBtn) {
        enterCustomerViewBtn.addEventListener('click', () => {
          try {
            sessionStorage.removeItem('vv_owner_unlocked');
            localStorage.removeItem('vv_owner_unlocked');
            sessionStorage.setItem('vv_forced_customer_preview', '1');
          } catch (e) { }
          setCustomerViewMode(true);
          try {
            const url = new URL(window.location.href);
            url.searchParams.delete('admin');
            window.history.replaceState({}, '', url.toString());
          } catch (e) { }
        });
      }

      // Save scroll position inside product detail modal and window so refresh stays at exact spot
      if (modalBackdrop) {
        modalBackdrop.addEventListener(
          'scroll',
          () => {
            if (!modalBackdrop.classList.contains('hidden')) {
              try {
                sessionStorage.setItem('vv_modal_scroll_y', String(Math.round(modalBackdrop.scrollTop)));
              } catch (e) { }
            }
          },
          { passive: true }
        );
      }

      function checkSharedProductUrlParam() {
        try {
          const params = new URLSearchParams(window.location.search);
          const adminParam = params.get('admin');
          const isAiStudioOrLocal =
            window.location.hostname.includes('run.app') ||
            window.location.hostname === 'localhost' ||
            window.location.hostname === '127.0.0.1';
          const forcedCustomerPreview = sessionStorage.getItem('vv_forced_customer_preview') === '1';

          if (adminParam === '8579' || adminParam === '1') {
            sessionStorage.setItem('vv_owner_unlocked', '1');
            sessionStorage.removeItem('vv_forced_customer_preview');
            setCustomerViewMode(false);
          } else if (
            sessionStorage.getItem('vv_owner_unlocked') === '1' && !forcedCustomerPreview && params.get('view') !== 'customer'
          ) {
            setCustomerViewMode(false);
          } else {
            localStorage.removeItem('vv_owner_unlocked');
            setCustomerViewMode(true);
          }

          // Restore active category filter across page refresh
          const savedCat = params.get('category') || sessionStorage.getItem('vv_active_category');
          const validCatIds = ['all', 'wishlist', ...ensureStoreCategories().map((c) => c.id)];
          if (savedCat && validCatIds.includes(savedCat) && savedCat !== activeCategory) {
            setCategoryFilter(savedCat, true);
          }

          // Restore open product page across page refresh (URL ?product=... or sessionStorage)
          const sharedProdId = params.get('product') || sessionStorage.getItem('vv_open_product_id');
          if (sharedProdId && productsList.some((p) => p.id === sharedProdId)) {
            const savedModalScroll = Number(sessionStorage.getItem('vv_modal_scroll_y')) || 0;
            openProductModal(sharedProdId, { isInitialRestore: true });
            if (savedModalScroll > 0 && modalBackdrop) {
              modalBackdrop.scrollTop = savedModalScroll;
            }
          }

          // Handle return from Bank of Georgia / Credo with ?payment=success or ?payment=fail
          const paymentStatus = params.get('payment');
          if (paymentStatus === 'success' || paymentStatus === 'fail') {
            const isApproved = paymentStatus === 'success';
            const saleMode = params.get('mode') || 'installment';
            const saleBank = params.get('bank') || 'bog';
            const saleOrderId = params.get('orderId') || ('ord_' + Date.now());
            const saleProdId = params.get('prodId') || '';
            const saleProdName = params.get('prodName') || 'პროდუქტი — iyidebaa.ge';
            const saleAmount = Number(params.get('amount')) || 0;
            const saleMonths = Number(params.get('months')) || 0;
            const salePhone = params.get('phone') || localStorage.getItem('vv_customer_phone') || '';
            if (isApproved && typeof fbq === 'function') {
              fbq('track', 'Purchase', {
                value: Number(saleAmount) || 0,
                currency: 'GEL',
                content_type: 'product'
              });
            }
            fetch('/api/bog-pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                action: 'record_sale_event',
                orderId: saleOrderId,
                bank: saleBank,
                mode: saleMode,
                status: isApproved ? 'approved' : 'rejected',
                productId: saleProdId,
                productName: saleProdName,
                amount: saleAmount,
                months: saleMonths,
                customerPhone: salePhone,
              }),
            }).then(() => {
              if (typeof fetchSalesNotifications === 'function') fetchSalesNotifications(true);
            }).catch(() => { });
            // Also post to Seller Chat so Gocha sees both Approvals and Rejections in Chat Inbox immediately
            fetch('/api/chat/message', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                sessionId: 'bank_sale_' + saleOrderId,
                sender: 'customer',
                senderName: saleBank === 'credo' ? '🏦 კრედო განვადება' : '🏦 საქართველოს ბანკი',
                customerName: saleBank === 'credo' ? '🏦 კრედო განვადება' : '🏦 საქართველოს ბანკი',
                customerPhone: salePhone,
                productId: saleProdId,
                productName: saleProdName,
                text: isApproved
                  ? `🎉 დამტკიცდა ${saleMode === 'installment' ? 'განვადება' : 'ბარათით გადახდა'}! ნივთი: ${saleProdName} | თანხა: ${saleAmount} ₾${saleMonths ? ` (${saleMonths} თვე)` : ''}${salePhone ? ` | ტელ: ${salePhone}` : ''}`
                  : `❌ ბანკის უარი / არ დასრულდა ${saleMode === 'installment' ? 'განვადება' : 'გადახდა'}: ${saleProdName} | თანხა: ${saleAmount} ₾${saleMonths ? ` (${saleMonths} თვე)` : ''}${salePhone ? ` | ტელ: ${salePhone}` : ''}`,
              }),
            }).catch(() => { });
          }
          if (paymentStatus === 'success' || paymentStatus === 'fail') {
            setTimeout(() => {
              const banner = document.createElement('div');
              banner.className = 'fixed inset-0 z-[120] bg-black/70 flex items-center justify-center p-4';
              const isOk = paymentStatus === 'success';
              banner.innerHTML = `
                  <div class="bg-white max-w-md w-full rounded-3xl p-6 text-center space-y-4 shadow-2xl border ${isOk ? 'border-emerald-300' : 'border-amber-300'}">
                    <div class="w-16 h-16 mx-auto rounded-2xl ${isOk ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'} flex items-center justify-center text-3xl font-black">
                      ${isOk ? '✅' : '⚠️'}
                    </div>
                    <h3 class="text-xl font-black text-zinc-950">
                      ${isOk ? 'გადახდა წარმატებით შესრულდა!' : 'გადახდა არ დასრულებულა'}
                    </h3>
                    <p class="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      ${isOk
                  ? 'მადლობას გიხდით შეკვეთისთვის! ჩვენი წარმომადგენელი (გოჩა • +995 551 58 85 79) მალე დაგიკავშირდებათ ნივთის მოსაწოდებლად.'
                  : 'საბანკო ტრანზაქცია გაუქმდა ან ვერ დასრულდა. შეგიძლიათ სცადოთ თავიდან ან შეუკვეთოთ კურიერთან გადახდით.'}
                    </p>
                    <div class="flex flex-col sm:flex-row gap-2 pt-2">
                      <a href="tel:+995551588579" class="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5">
                        📞 დარეკვა: 551 58 85 79
                      </a>
                      <button type="button" id="close-payment-status-modal-btn" class="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-extrabold cursor-pointer">
                        დახურვა
                      </button>
                    </div>
                  </div>
                `;
              document.body.appendChild(banner);
              const closeBtn = banner.querySelector('#close-payment-status-modal-btn');
              if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                  banner.remove();
                  const cleanUrl = new URL(window.location.href);
                  cleanUrl.searchParams.delete('payment');
                  window.history.replaceState({}, '', cleanUrl.toString());
                });
              }
            }, 200);
          }

          // Restore open About Us, Warranties, or Privacy Policy page across page refresh (?page=about / ?page=warranty / ?page=privacy)
          const pageParam = params.get('page');
          if (pageParam === 'about') {
            openAboutModal({ isInitialRestore: true });
          } else if (pageParam === 'warranty' || pageParam === 'delivery') {
            openWarrantyModal({ isInitialRestore: true });
          } else if (pageParam === 'privacy') {
            openPrivacyModal({ isInitialRestore: true });
          } else if (pageParam === 'returns' || pageParam === 'return-policy') {
            openReturnPolicyModal({ isInitialRestore: true });
          }
        } catch (e) { }
      }

      // =========================================================================
      // DEDICATED PAGES CONTROLLER: ABOUT US, WARRANTIES & PRIVACY POLICY
      // =========================================================================
      const aboutModalBackdrop = document.getElementById('about-modal-backdrop');
      const warrantyModalBackdrop = document.getElementById('warranty-modal-backdrop');
      const privacyModalBackdrop = document.getElementById('privacy-modal-backdrop');
      const returnPolicyModalBackdrop = document.getElementById('return-policy-modal-backdrop');

      function openReturnPolicyModal(opts = {}) {
        if (!returnPolicyModalBackdrop) return;
        if (aboutModalBackdrop && !aboutModalBackdrop.classList.contains('hidden')) closeAboutModal({ immediate: true });
        if (warrantyModalBackdrop && !warrantyModalBackdrop.classList.contains('hidden')) closeWarrantyModal({ immediate: true });
        if (privacyModalBackdrop && !privacyModalBackdrop.classList.contains('hidden')) closePrivacyModal({ immediate: true });
        if (typeof closeQuickOrderModal === 'function') closeQuickOrderModal();
        if (typeof closeShareModal === 'function') closeShareModal();
        if (typeof closeScreenshotModal === 'function') closeScreenshotModal();
        if (typeof closeWishlistModal === 'function') closeWishlistModal();

        returnPolicyModalBackdrop.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        returnPolicyModalBackdrop.scrollTop = 0;

        if (!opts.fromPopState && !opts.isInitialRestore) {
          try {
            const u = new URL(window.location.href);
            u.searchParams.set('page', 'returns');
            u.searchParams.delete('product');
            window.history.pushState({ page: 'returns' }, '', u.toString());
          } catch (e) { }
        }
      }

      function closeReturnPolicyModal(opts = {}) {
        if (!returnPolicyModalBackdrop) return;
        returnPolicyModalBackdrop.classList.add('hidden');
        const anyOtherModalOpen =
          (modalBackdrop && !modalBackdrop.classList.contains('hidden')) ||
          (aboutModalBackdrop && !aboutModalBackdrop.classList.contains('hidden')) ||
          (warrantyModalBackdrop && !warrantyModalBackdrop.classList.contains('hidden')) ||
          (privacyModalBackdrop && !privacyModalBackdrop.classList.contains('hidden')) ||
          (cpBackdrop && !cpBackdrop.classList.contains('hidden'));
        if (!anyOtherModalOpen) {
          document.body.classList.remove('overflow-hidden');
        }
        if (!opts.fromPopState && !opts.immediate) {
          try {
            const u = new URL(window.location.href);
            if (u.searchParams.get('page') === 'returns' || u.searchParams.get('page') === 'return-policy') {
              u.searchParams.delete('page');
              window.history.pushState({}, '', u.toString());
            }
          } catch (e) { }
        }
      }
      window.openReturnPolicyModal = openReturnPolicyModal;
      window.closeReturnPolicyModal = closeReturnPolicyModal;

      function openAboutModal(opts = {}) {
        if (!aboutModalBackdrop) return;
        if (warrantyModalBackdrop && !warrantyModalBackdrop.classList.contains('hidden')) {
          closeWarrantyModal({ immediate: true });
        }
        if (privacyModalBackdrop && !privacyModalBackdrop.classList.contains('hidden')) {
          closePrivacyModal({ immediate: true });
        }
        if (typeof returnPolicyModalBackdrop !== 'undefined' && returnPolicyModalBackdrop && !returnPolicyModalBackdrop.classList.contains('hidden')) {
          closeReturnPolicyModal({ immediate: true });
        }
        if (typeof closeQuickOrderModal === 'function') closeQuickOrderModal();
        if (typeof closeShareModal === 'function') closeShareModal();
        if (typeof closeScreenshotModal === 'function') closeScreenshotModal();
        if (typeof closeWishlistModal === 'function') closeWishlistModal();

        aboutModalBackdrop.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        aboutModalBackdrop.scrollTop = 0;

        if (!opts.fromPopState && !opts.isInitialRestore) {
          try {
            const u = new URL(window.location.href);
            u.searchParams.set('page', 'about');
            u.searchParams.delete('product');
            window.history.pushState({ page: 'about' }, '', u.toString());
          } catch (e) { }
        }
      }

      function closeAboutModal(opts = {}) {
        if (!aboutModalBackdrop) return;
        aboutModalBackdrop.classList.add('hidden');

        const anyOtherModalOpen =
          (modalBackdrop && !modalBackdrop.classList.contains('hidden')) ||
          (warrantyModalBackdrop && !warrantyModalBackdrop.classList.contains('hidden')) ||
          (privacyModalBackdrop && !privacyModalBackdrop.classList.contains('hidden')) ||
          (cpBackdrop && !cpBackdrop.classList.contains('hidden'));

        if (!anyOtherModalOpen) {
          document.body.classList.remove('overflow-hidden');
        }

        if (!opts.fromPopState && !opts.immediate) {
          try {
            const u = new URL(window.location.href);
            if (u.searchParams.get('page') === 'about') {
              u.searchParams.delete('page');
              window.history.pushState({}, '', u.toString());
            }
          } catch (e) { }
        }
      }

      function openWarrantyModal(opts = {}) {
        if (!warrantyModalBackdrop) return;
        if (aboutModalBackdrop && !aboutModalBackdrop.classList.contains('hidden')) {
          closeAboutModal({ immediate: true });
        }
        if (privacyModalBackdrop && !privacyModalBackdrop.classList.contains('hidden')) {
          closePrivacyModal({ immediate: true });
        }
        if (typeof returnPolicyModalBackdrop !== 'undefined' && returnPolicyModalBackdrop && !returnPolicyModalBackdrop.classList.contains('hidden')) {
          closeReturnPolicyModal({ immediate: true });
        }
        if (typeof closeQuickOrderModal === 'function') closeQuickOrderModal();
        if (typeof closeShareModal === 'function') closeShareModal();
        if (typeof closeScreenshotModal === 'function') closeScreenshotModal();
        if (typeof closeWishlistModal === 'function') closeWishlistModal();

        warrantyModalBackdrop.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        warrantyModalBackdrop.scrollTop = 0;

        if (!opts.fromPopState && !opts.isInitialRestore) {
          try {
            const u = new URL(window.location.href);
            u.searchParams.set('page', 'warranty');
            u.searchParams.delete('product');
            window.history.pushState({ page: 'warranty' }, '', u.toString());
          } catch (e) { }
        }
      }

      function closeWarrantyModal(opts = {}) {
        if (!warrantyModalBackdrop) return;
        warrantyModalBackdrop.classList.add('hidden');

        const anyOtherModalOpen =
          (modalBackdrop && !modalBackdrop.classList.contains('hidden')) ||
          (aboutModalBackdrop && !aboutModalBackdrop.classList.contains('hidden')) ||
          (privacyModalBackdrop && !privacyModalBackdrop.classList.contains('hidden')) ||
          (cpBackdrop && !cpBackdrop.classList.contains('hidden'));

        if (!anyOtherModalOpen) {
          document.body.classList.remove('overflow-hidden');
        }

        if (!opts.fromPopState && !opts.immediate) {
          try {
            const u = new URL(window.location.href);
            if (u.searchParams.get('page') === 'warranty' || u.searchParams.get('page') === 'delivery') {
              u.searchParams.delete('page');
              window.history.pushState({}, '', u.toString());
            }
          } catch (e) { }
        }
      }

      function openPrivacyModal(opts = {}) {
        if (!privacyModalBackdrop) return;
        if (aboutModalBackdrop && !aboutModalBackdrop.classList.contains('hidden')) {
          closeAboutModal({ immediate: true });
        }
        if (warrantyModalBackdrop && !warrantyModalBackdrop.classList.contains('hidden')) {
          closeWarrantyModal({ immediate: true });
        }
        if (typeof closeQuickOrderModal === 'function') closeQuickOrderModal();
        if (typeof closeShareModal === 'function') closeShareModal();
        if (typeof closeScreenshotModal === 'function') closeScreenshotModal();
        if (typeof closeWishlistModal === 'function') closeWishlistModal();

        privacyModalBackdrop.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        privacyModalBackdrop.scrollTop = 0;

        if (!opts.fromPopState && !opts.isInitialRestore) {
          try {
            const u = new URL(window.location.href);
            u.searchParams.set('page', 'privacy');
            u.searchParams.delete('product');
            window.history.pushState({ page: 'privacy' }, '', u.toString());
          } catch (e) { }
        }
      }

      function closePrivacyModal(opts = {}) {
        if (!privacyModalBackdrop) return;
        privacyModalBackdrop.classList.add('hidden');

        const anyOtherModalOpen =
          (modalBackdrop && !modalBackdrop.classList.contains('hidden')) ||
          (aboutModalBackdrop && !aboutModalBackdrop.classList.contains('hidden')) ||
          (warrantyModalBackdrop && !warrantyModalBackdrop.classList.contains('hidden')) ||
          (cpBackdrop && !cpBackdrop.classList.contains('hidden'));

        if (!anyOtherModalOpen) {
          document.body.classList.remove('overflow-hidden');
        }

        if (!opts.fromPopState && !opts.immediate) {
          try {
            const u = new URL(window.location.href);
            if (u.searchParams.get('page') === 'privacy') {
              u.searchParams.delete('page');
              window.history.pushState({}, '', u.toString());
            }
          } catch (e) { }
        }
      }

      function jumpToStoreChat() {
        closeAboutModal({ immediate: true });
        closeWarrantyModal({ immediate: true });
        closePrivacyModal({ immediate: true });
        const chatSec =
          document.getElementById('home-seller-chat-box') ||
          document.getElementById('home-community-chat-section');
        if (chatSec) {
          chatSec.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => {
            const chatInput = document.getElementById('home-chat-text-input');
            if (chatInput) chatInput.focus();
          }, 350);
        }
      }

      // Expose globally so inline onclick handlers and external scripts always work
      window.openAboutModal = openAboutModal;
      window.closeAboutModal = closeAboutModal;
      window.openWarrantyModal = openWarrantyModal;
      window.closeWarrantyModal = closeWarrantyModal;
      window.openPrivacyModal = openPrivacyModal;
      window.closePrivacyModal = closePrivacyModal;
      window.jumpToStoreChat = jumpToStoreChat;

      function initPagesNavigation() {
        // Delegated click listener for any [data-open-info-page] or [data-close-info-page]
        document.addEventListener('click', (e) => {
          const openTrigger = e.target && e.target.closest ? e.target.closest('[data-open-info-page]') : null;
          if (openTrigger) {
            e.preventDefault();
            const targetPage = openTrigger.getAttribute('data-open-info-page');
            const profileDropdown = document.getElementById('header-user-dropdown') || document.getElementById('user-profile-dropdown');
            if (profileDropdown) profileDropdown.classList.add('hidden');
            if (targetPage === 'about') openAboutModal();
            else if (targetPage === 'warranty') openWarrantyModal();
            else if (targetPage === 'privacy') openPrivacyModal();
            else if (targetPage === 'returns' || targetPage === 'return-policy') openReturnPolicyModal();
            return;
          }

          const closeTrigger = e.target && e.target.closest ? e.target.closest('[data-close-info-page]') : null;
          if (closeTrigger) {
            e.preventDefault();
            const closePage = closeTrigger.getAttribute('data-close-info-page');
            if (closePage === 'about') closeAboutModal();
            else if (closePage === 'warranty') closeWarrantyModal();
            else if (closePage === 'privacy') closePrivacyModal();
            else if (closePage === 'returns' || closePage === 'return-policy') closeReturnPolicyModal();
          }
        });

        // Close and Back buttons for About Us, Warranty, and Privacy Policy
        const backFromAboutBtn = document.getElementById('back-from-about-btn');
        if (backFromAboutBtn) backFromAboutBtn.addEventListener('click', () => closeAboutModal());
        const closeAboutModalBtn = document.getElementById('close-about-modal-btn');
        if (closeAboutModalBtn) closeAboutModalBtn.addEventListener('click', () => closeAboutModal());

        const backFromWarrantyBtn = document.getElementById('back-from-warranty-btn');
        if (backFromWarrantyBtn) backFromWarrantyBtn.addEventListener('click', () => closeWarrantyModal());
        const closeWarrantyModalBtn = document.getElementById('close-warranty-modal-btn');
        if (closeWarrantyModalBtn) closeWarrantyModalBtn.addEventListener('click', () => closeWarrantyModal());

        const backFromPrivacyBtn = document.getElementById('back-from-privacy-btn');
        if (backFromPrivacyBtn) backFromPrivacyBtn.addEventListener('click', () => closePrivacyModal());
        const closePrivacyModalBtn = document.getElementById('close-privacy-modal-btn');
        if (closePrivacyModalBtn) closePrivacyModalBtn.addEventListener('click', () => closePrivacyModal());

        // About Us CTA buttons
        const aboutCtaCatalogBtn = document.getElementById('about-cta-catalog-btn');
        if (aboutCtaCatalogBtn) {
          aboutCtaCatalogBtn.addEventListener('click', () => {
            closeAboutModal();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        }
        const aboutCtaChatBtn = document.getElementById('about-cta-chat-btn');
        if (aboutCtaChatBtn) {
          aboutCtaChatBtn.addEventListener('click', () => {
            jumpToStoreChat();
          });
        }

        // Footer additional jump buttons (services, chat, wishlist)
        const footerServicesBtn = document.getElementById('footer-services-btn');
        if (footerServicesBtn) {
          footerServicesBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openWarrantyModal();
          });
        }

        const footerChatJumpBtn = document.getElementById('footer-chat-jump-btn');
        if (footerChatJumpBtn) {
          footerChatJumpBtn.addEventListener('click', (e) => {
            e.preventDefault();
            jumpToStoreChat();
          });
        }

        const footerWishlistJumpBtn = document.getElementById('footer-wishlist-jump-btn');
        if (footerWishlistJumpBtn) {
          footerWishlistJumpBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (typeof openWishlistModal === 'function') {
              openWishlistModal();
            }
          });
        }
      }

      // Handle Phone Hardware Back Button & Desktop Browser Back/Forward Button (popstate)
      window.addEventListener('popstate', (e) => {
        // 0. If About, Warranty, or Privacy modal is open, close it
        if (aboutModalBackdrop && !aboutModalBackdrop.classList.contains('hidden')) {
          closeAboutModal({ fromPopState: true });
          return;
        }
        if (warrantyModalBackdrop && !warrantyModalBackdrop.classList.contains('hidden')) {
          closeWarrantyModal({ fromPopState: true });
          return;
        }
        if (privacyModalBackdrop && !privacyModalBackdrop.classList.contains('hidden')) {
          closePrivacyModal({ fromPopState: true });
          return;
        }

        // 1. If Lightbox fullscreen photo is open, close Lightbox first and stay on Product Page
        if (lightboxModalBackdrop && !lightboxModalBackdrop.classList.contains('hidden')) {
          closeLightbox({ fromPopState: true });
          return;
        }

        // 2. If any secondary overlay modal (Quick Order, Share, Screenshot, Wishlist, PIN) is open, close it
        if (typeof quickOrderBackdrop !== 'undefined' && quickOrderBackdrop && !quickOrderBackdrop.classList.contains('hidden')) {
          closeQuickOrderModal();
          return;
        }
        if (typeof shareModalBackdrop !== 'undefined' && shareModalBackdrop && !shareModalBackdrop.classList.contains('hidden')) {
          closeShareModal();
          return;
        }
        if (typeof screenshotModalBackdrop !== 'undefined' && screenshotModalBackdrop && !screenshotModalBackdrop.classList.contains('hidden')) {
          closeScreenshotModal();
          return;
        }
        if (typeof wishlistModalBackdrop !== 'undefined' && wishlistModalBackdrop && !wishlistModalBackdrop.classList.contains('hidden')) {
          closeWishlistModal();
          return;
        }
        if (typeof ownerPinModal !== 'undefined' && ownerPinModal && !ownerPinModal.classList.contains('hidden')) {
          ownerPinModal.classList.add('hidden');
          if (floatingQuickContactEl) floatingQuickContactEl.classList.remove('hidden');
          return;
        }

        // 3. If Control Panel is open, close Control Panel
        if (cpBackdrop && !cpBackdrop.classList.contains('hidden')) {
          closeControlPanel();
          return;
        }

        // 4. If Product Page (#product-modal-backdrop) is open, close it in 1 single click and return to Main Catalog
        if (modalBackdrop && !modalBackdrop.classList.contains('hidden')) {
          closeProductModal({ fromPopState: true });
          return;
        }

        // 5. If navigated forward/back to a page or product state
        const statePage = (e.state && e.state.page) || new URLSearchParams(window.location.search).get('page');
        if (statePage === 'about') {
          openAboutModal({ fromPopState: true });
          return;
        }
        if (statePage === 'warranty' || statePage === 'delivery') {
          openWarrantyModal({ fromPopState: true });
          return;
        }
        if (statePage === 'privacy') {
          openPrivacyModal({ fromPopState: true });
          return;
        }

        const stateProdId = (e.state && e.state.productId) || new URLSearchParams(window.location.search).get('product');
        if (stateProdId && productsList.some((p) => p.id === stateProdId)) {
          openProductModal(stateProdId, { fromPopState: true });
          return;
        }

        // 6. If on Home page with a category filter active, return to 'all' products
        if (activeCategory && activeCategory !== 'all') {
          setCategoryFilter('all');
        }
      });

      // Language Switcher Event Listeners
      const headerLangSelect = document.getElementById('header-lang-select');
      if (headerLangSelect) {
        headerLangSelect.addEventListener('change', (e) => {
          const val = e.target.value;
          if (val === 'ka' || val === 'en' || val === 'ru') {
            setLanguage(val);
          }
        });
      }
      const langBtnKa = document.getElementById('lang-btn-ka');
      const langBtnEn = document.getElementById('lang-btn-en');
      const langBtnRu = document.getElementById('lang-btn-ru');
      if (langBtnKa) {
        langBtnKa.addEventListener('click', () => setLanguage('ka'));
      }
      if (langBtnEn) {
        langBtnEn.addEventListener('click', () => setLanguage('en'));
      }
      if (langBtnRu) {
        langBtnRu.addEventListener('click', () => setLanguage('ru'));
      }

      // =========================================================================
      // REAL-TIME IN-SITE CHAT & SOCIAL USER AUTHENTICATION ENGINE
      // =========================================================================
      let currentUser = null;
      try {
        const rawUser = localStorage.getItem('vv_user_profile_v1');
        if (rawUser) {
          currentUser = JSON.parse(rawUser);
        }
      } catch (e) {
        currentUser = null;
      }

      let chatCustomerSessionId = '';
      try {
        if (currentUser && currentUser.sessionId) {
          chatCustomerSessionId = currentUser.sessionId;
        } else {
          chatCustomerSessionId = localStorage.getItem('vv_chat_session_id') || '';
        }
        if (!chatCustomerSessionId) {
          chatCustomerSessionId = 'cust_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
          localStorage.setItem('vv_chat_session_id', chatCustomerSessionId);
        }
      } catch (e) {
        chatCustomerSessionId = 'cust_' + Date.now();
      }

      let chatActiveRole = 'customer';
      let chatCustomerName = '';
      let chatCustomerPhone = '';
      try {
        if (currentUser && currentUser.name) {
          chatCustomerName = currentUser.name;
        } else {
          chatCustomerName = localStorage.getItem('vv_chat_cust_name') || '';
        }
        if (currentUser && currentUser.phone) {
          chatCustomerPhone = currentUser.phone;
        } else {
          chatCustomerPhone = localStorage.getItem('vv_chat_cust_phone') || '';
        }
      } catch (e) { }

      function renderUserAuthUI() {
        const loginBtn = document.getElementById('header-user-login-btn');
        const loggedWrap = document.getElementById('header-user-logged-wrap');
        const userAvatarEl = document.getElementById('header-user-avatar');
        const userNameEl = document.getElementById('header-user-name');

        const dropAvatar = document.getElementById('dropdown-user-avatar');
        const dropName = document.getElementById('dropdown-user-name');
        const dropInfo = document.getElementById('dropdown-user-info');
        const dropBadge = document.getElementById('dropdown-user-badge');
        const dropChatCount = document.getElementById('dropdown-chat-count');
        const dropWishCount = document.getElementById('dropdown-wishlist-count');

        const homeRibbonUnauth = document.getElementById('home-chat-unauth-msg');
        const homeRibbonAuth = document.getElementById('home-chat-auth-msg');
        const homeBadgeAvatar = document.getElementById('home-chat-user-badge-avatar');
        const homeBadgeName = document.getElementById('home-chat-user-badge-name');
        const homeProviderTag = document.getElementById('home-chat-user-provider-tag');

        const profileAvatar = document.getElementById('profile-modal-avatar');
        const profileSubtitle = document.getElementById('profile-modal-subtitle');
        const profileChatBadge = document.getElementById('profile-chat-count-badge');
        const profileWishBadge = document.getElementById('profile-wishlist-count-badge');
        const editNameInp = document.getElementById('profile-edit-name');
        const editPhoneInp = document.getElementById('profile-edit-phone');
        const editEmailInp = document.getElementById('profile-edit-email');

        const msgCount = (chatCustomerConversation && Array.isArray(chatCustomerConversation.messages))
          ? chatCustomerConversation.messages.length
          : 0;
        const wishCount = (typeof wishlistIds !== 'undefined' && wishlistIds.size) ? wishlistIds.size : 0;

        if (dropChatCount) dropChatCount.textContent = String(msgCount);
        if (dropWishCount) dropWishCount.textContent = String(wishCount);
        if (profileChatBadge) profileChatBadge.textContent = String(msgCount);
        if (profileWishBadge) profileWishBadge.textContent = String(wishCount);

        if (currentUser) {
          if (loginBtn) loginBtn.classList.add('hidden');
          if (loggedWrap) loggedWrap.classList.remove('hidden');

          const avatarUrl = currentUser.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(currentUser.name || 'User')}`;
          if (userAvatarEl) userAvatarEl.src = avatarUrl;
          if (userNameEl) userNameEl.textContent = currentUser.name || 'მომხმარებელი';

          if (dropAvatar) dropAvatar.src = avatarUrl;
          if (dropName) dropName.textContent = currentUser.name || 'მომხმარებელი';
          if (dropInfo) dropInfo.textContent = currentUser.email || currentUser.phone || 'შენახული პროფილი';
          if (dropBadge) {
            const provName = currentUser.provider === 'google' ? 'Google' : currentUser.provider === 'facebook' ? 'Facebook' : 'პროფილი';
            dropBadge.textContent = provName;
          }

          if (homeRibbonUnauth) homeRibbonUnauth.classList.add('hidden');
          if (homeRibbonAuth) {
            homeRibbonAuth.classList.remove('hidden');
            homeRibbonAuth.classList.add('flex');
          }
          if (homeBadgeAvatar) homeBadgeAvatar.src = avatarUrl;
          if (homeBadgeName) homeBadgeName.textContent = currentUser.name || 'მომხმარებელი';
          if (homeProviderTag) {
            homeProviderTag.textContent = currentUser.provider ? currentUser.provider.toUpperCase() : 'USER';
          }

          if (profileAvatar) profileAvatar.src = avatarUrl;
          if (profileSubtitle) {
            profileSubtitle.textContent = `${currentUser.name || ''} • ${currentUser.provider ? currentUser.provider.toUpperCase() : 'შესული'}`;
          }
          if (editNameInp && document.activeElement !== editNameInp) {
            editNameInp.value = currentUser.name || '';
          }
          if (editPhoneInp && document.activeElement !== editPhoneInp) {
            editPhoneInp.value = currentUser.phone || '';
          }
          if (editEmailInp && document.activeElement !== editEmailInp) {
            editEmailInp.value = currentUser.email || '';
          }
        } else {
          if (loginBtn) loginBtn.classList.remove('hidden');
          if (loggedWrap) loggedWrap.classList.add('hidden');

          if (homeRibbonUnauth) {
            homeRibbonUnauth.classList.remove('hidden');
            homeRibbonUnauth.classList.add('flex');
          }
          if (homeRibbonAuth) {
            homeRibbonAuth.classList.add('hidden');
            homeRibbonAuth.classList.remove('flex');
          }
        }
      }

      function openUserAuthModal() {
        const m = document.getElementById('user-auth-modal');
        const err = document.getElementById('auth-error-msg');
        const socialPanel = document.getElementById('auth-social-input-panel');
        if (err) {
          err.textContent = '';
          err.classList.add('hidden');
        }
        if (socialPanel) {
          socialPanel.classList.add('hidden');
        }
        if (m) {
          m.classList.remove('hidden');
          document.body.classList.add('overflow-hidden');
        }
      }

      function closeUserAuthModal() {
        const m = document.getElementById('user-auth-modal');
        if (m) {
          m.classList.add('hidden');
          document.body.classList.remove('overflow-hidden');
        }
      }

      function openUserProfileModal() {
        renderUserAuthUI();
        const m = document.getElementById('user-profile-modal');
        if (m) {
          m.classList.remove('hidden');
          document.body.classList.add('overflow-hidden');
        }
      }

      function closeUserProfileModal() {
        const m = document.getElementById('user-profile-modal');
        if (m) {
          m.classList.add('hidden');
          document.body.classList.remove('overflow-hidden');
        }
      }

      function showUserAuthToast(msg) {
        const existing = document.getElementById('vv-auth-toast');
        if (existing) existing.remove();
        const toast = document.createElement('div');
        toast.id = 'vv-auth-toast';
        toast.className = 'fixed bottom-5 right-5 z-[100] px-4 py-3 rounded-2xl bg-zinc-950 text-white font-extrabold text-xs shadow-2xl border border-violet-500/50 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-3 duration-200';
        toast.innerHTML = `<span>🛡️</span><span>${escapeHtmlSafe(msg)}</span>`;
        document.body.appendChild(toast);
        setTimeout(() => {
          toast.style.opacity = '0';
          toast.style.transition = 'opacity 300ms ease';
          setTimeout(() => toast.remove(), 300);
        }, 3500);
      }

      async function executeSocialLogin(authPayload) {
        const preLoginMessages =
          chatCustomerConversation && Array.isArray(chatCustomerConversation.messages)
            ? [...chatCustomerConversation.messages]
            : [];
        const payloadWithMessages = {
          ...authPayload,
          localMessages: preLoginMessages
        };

        let data = null;
        try {
          const resp = await fetch('/api/auth/social-login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payloadWithMessages)
          });
          if (resp.ok) {
            const json = await resp.json();
            if (json && json.ok && json.user) {
              data = json;
            }
          }
        } catch (e) { }

        if (!data) {
          const nowIso = new Date().toISOString();
          const fallbackName = String(authPayload.name || '').trim() || 'მომხმარებელი';
          const fallbackSessionId = authPayload.currentSessionId || chatCustomerSessionId || ('sess_' + Date.now());
          data = {
            ok: true,
            user: {
              id: 'usr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
              name: fallbackName,
              email: authPayload.email || '',
              phone: authPayload.phone || '',
              avatar: authPayload.avatar || '',
              socialProvider: authPayload.provider || 'google',
              socialId: authPayload.socialId || '',
              sessionId: fallbackSessionId,
              createdAt: nowIso,
              lastLoginAt: nowIso
            },
            conversation: chatCustomerConversation || null
          };
        }

        try {
          currentUser = data.user;
          chatCustomerSessionId = data.user.sessionId || chatCustomerSessionId;
          try {
            localStorage.setItem('vv_user_profile_v1', JSON.stringify(currentUser));
            localStorage.setItem('vv_chat_session_id', chatCustomerSessionId);
          } catch (e) { }

          if (currentUser.name) {
            chatCustomerName = currentUser.name;
            try { localStorage.setItem('vv_chat_cust_name', chatCustomerName); } catch (e) { }
          }
          if (currentUser.phone) {
            chatCustomerPhone = currentUser.phone;
            try { localStorage.setItem('vv_chat_cust_phone', chatCustomerPhone); } catch (e) { }
          }

          if (data.conversation) {
            const mergedMsgs = Array.isArray(data.conversation.messages) ? [...data.conversation.messages] : [];
            const seenIds = new Set(mergedMsgs.map((m) => m.id));
            for (const m of preLoginMessages) {
              if (m && !seenIds.has(m.id)) {
                mergedMsgs.push(m);
                seenIds.add(m.id);
              }
            }
            mergedMsgs.sort((a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime());
            data.conversation.messages = mergedMsgs;
            chatCustomerConversation = data.conversation;
          }

          closeUserAuthModal();
          renderUserAuthUI();
          renderAllChatWidgets();

          const hName = document.getElementById('home-chat-name-input');
          const hPhone = document.getElementById('home-chat-phone-input');
          if (hName && currentUser.name) hName.value = currentUser.name;
          if (hPhone && currentUser.phone) hPhone.value = currentUser.phone;

          showUserAuthToast(`🟢 მოგესალმებით, ${currentUser.name}! თქვენი მიმოწერა დაცულია.`);
          fetchChatStateFromServer();
        } catch (err) {
          const errEl = document.getElementById('auth-error-msg');
          if (errEl) {
            errEl.textContent = err.message || 'ავტორიზაცია ვერ შესრულდა, გთხოვთ სცადოთ ხელახლა.';
            errEl.classList.remove('hidden');
          }
        }
      }

      async function handleUserLogout() {
        try {
          await fetch('/api/auth/logout', { method: 'POST' });
        } catch (e) { }

        currentUser = null;
        try {
          localStorage.removeItem('vv_user_profile_v1');
        } catch (e) { }

        chatCustomerSessionId = 'cust_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
        try {
          localStorage.setItem('vv_chat_session_id', chatCustomerSessionId);
        } catch (e) { }

        chatCustomerConversation = null;

        const drop = document.getElementById('header-user-dropdown');
        if (drop) drop.classList.add('hidden');
        closeUserProfileModal();
        renderUserAuthUI();
        renderAllChatWidgets();
        showUserAuthToast('🚪 თქვენ გამოხვედით სისტემიდან.');
      }

      function initUserAuthEngine() {
        const loginBtn = document.getElementById('header-user-login-btn');
        const homeTriggerBtn = document.getElementById('home-chat-login-trigger-btn');
        const closeAuthBtn = document.getElementById('close-user-auth-modal-btn');
        const authModalBackdrop = document.getElementById('user-auth-modal');

        if (loginBtn) loginBtn.addEventListener('click', openUserAuthModal);
        if (homeTriggerBtn) homeTriggerBtn.addEventListener('click', openUserAuthModal);
        if (closeAuthBtn) closeAuthBtn.addEventListener('click', closeUserAuthModal);
        if (authModalBackdrop) {
          authModalBackdrop.addEventListener('click', (e) => {
            if (e.target === authModalBackdrop) closeUserAuthModal();
          });
        }

        // Real Gmail & Facebook Sign-In Input Flow
        const socialPanel = document.getElementById('auth-social-input-panel');
        const socialPanelTitle = document.getElementById('auth-social-panel-title');
        const socialPanelBackBtn = document.getElementById('auth-social-panel-back-btn');
        const socialNameLabel = document.getElementById('auth-social-name-label');
        const socialNameInput = document.getElementById('auth-social-name-input');
        const socialContactLabel = document.getElementById('auth-social-contact-label');
        const socialContactInput = document.getElementById('auth-social-contact-input');
        const socialSubmitLabel = document.getElementById('auth-social-submit-label');
        let activeSocialProvider = 'google';
        let oauthConfig = { googleClientId: '', facebookAppId: '', facebookLive: false };

        fetch('/api/auth/config')
          .then((r) => (r.ok ? r.json() : null))
          .then((cfg) => {
            if (cfg && cfg.ok) {
              oauthConfig.googleClientId = String(cfg.googleClientId || '').trim();
              oauthConfig.facebookAppId = String(cfg.facebookAppId || '').trim();
              oauthConfig.facebookLive = Boolean(cfg.facebookLive);
            }
          })
          .catch(() => { });

        function ensureFacebookSdkLoaded(appId) {
          return new Promise((resolve, reject) => {
            if (window.FB) {
              try {
                window.FB.init({ appId, cookie: true, xfbml: false, version: 'v19.0' });
              } catch (e) { }
              resolve(window.FB);
              return;
            }
            window.fbAsyncInit = function () {
              window.FB.init({ appId, cookie: true, xfbml: false, version: 'v19.0' });
              resolve(window.FB);
            };
            const existing = document.getElementById('facebook-jssdk');
            if (!existing) {
              const js = document.createElement('script');
              js.id = 'facebook-jssdk';
              js.src = 'https://connect.facebook.net/en_US/sdk.js';
              js.async = true;
              js.defer = true;
              js.onerror = () => reject(new Error('Facebook SDK load failed'));
              document.head.appendChild(js);
            }
          });
        }

        function openSocialInputPanel(provider) {
          activeSocialProvider = provider === 'facebook' ? 'facebook' : 'google';
          const errEl = document.getElementById('auth-error-msg');
          if (errEl) {
            errEl.textContent = '';
            errEl.classList.add('hidden');
          }
          if (socialPanel) {
            socialPanel.classList.remove('hidden');
          }
          if (activeSocialProvider === 'google') {
            if (socialPanelTitle) socialPanelTitle.textContent = '✉️ შეიყვანეთ თქვენი ნამდვილი Gmail';
            if (socialNameLabel) socialNameLabel.textContent = 'თქვენი სახელი და გვარი:';
            if (socialNameInput) socialNameInput.placeholder = 'მაგ: გიორგი ბერიძე';
            if (socialContactLabel) socialContactLabel.textContent = 'თქვენი Gmail მისამართი (აუცილებელია):';
            if (socialContactInput) {
              socialContactInput.type = 'email';
              socialContactInput.placeholder = 'example@gmail.com';
            }
            if (socialSubmitLabel) socialSubmitLabel.textContent = 'Gmail-ით შესვლა';
          } else {
            if (socialPanelTitle) socialPanelTitle.textContent = '📘 შეიყვანეთ თქვენი Facebook მონაცემები';
            if (socialNameLabel) socialNameLabel.textContent = 'Facebook სახელი და გვარი (აუცილებელია):';
            if (socialNameInput) socialNameInput.placeholder = 'მაგ: Giorgi Beridze';
            if (socialContactLabel) socialContactLabel.textContent = 'Facebook ელ-ფოსტა, პროფილის ლინკი ან ტელეფონი:';
            if (socialContactInput) {
              socialContactInput.type = 'text';
              socialContactInput.placeholder = 'მაგ: name@gmail.com ან facebook.com/profile';
            }
            if (socialSubmitLabel) socialSubmitLabel.textContent = 'Facebook-ით შესვლა';
          }
          if (socialNameInput && !socialNameInput.value && chatCustomerName && !chatCustomerName.includes('მომხმარებელი')) {
            socialNameInput.value = chatCustomerName;
          }
          setTimeout(() => {
            if (socialNameInput && !socialNameInput.value.trim()) socialNameInput.focus();
            else if (socialContactInput) socialContactInput.focus();
          }, 50);
        }

        if (socialPanelBackBtn && socialPanel) {
          socialPanelBackBtn.addEventListener('click', () => {
            socialPanel.classList.add('hidden');
          });
        }

        const googleBtn = document.getElementById('auth-login-google-btn');
        if (googleBtn) {
          googleBtn.addEventListener('click', () => {
            if (
              oauthConfig.googleClientId &&
              window.google &&
              window.google.accounts &&
              window.google.accounts.oauth2
            ) {
              try {
                const tokenClient = window.google.accounts.oauth2.initTokenClient({
                  client_id: oauthConfig.googleClientId,
                  scope: 'openid email profile',
                  prompt: 'select_account',
                  callback: async (tokenResp) => {
                    if (!tokenResp || !tokenResp.access_token) {
                      openSocialInputPanel('google');
                      return;
                    }
                    try {
                      const uResp = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                        headers: { Authorization: `Bearer ${tokenResp.access_token}` }
                      });
                      const u = await uResp.json();
                      if (u && (u.email || u.name)) {
                        executeSocialLogin({
                          provider: 'google',
                          socialId: 'goog_' + (u.sub || u.email),
                          name: u.name || u.email.split('@')[0],
                          email: u.email || '',
                          phone: chatCustomerPhone || '',
                          avatar: u.picture || 'https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png',
                          currentSessionId: chatCustomerSessionId
                        });
                        return;
                      }
                    } catch (err) { }
                    openSocialInputPanel('google');
                  }
                });
                tokenClient.requestAccessToken({ prompt: 'select_account' });
                return;
              } catch (err) { }
            }
            openSocialInputPanel('google');
          });
        }

        const fbBtn = document.getElementById('auth-login-fb-btn');
        if (fbBtn) {
          fbBtn.addEventListener('click', async () => {
            if (oauthConfig.facebookAppId && oauthConfig.facebookLive) {
              try {
                const FB = await ensureFacebookSdkLoaded(oauthConfig.facebookAppId);
                FB.login(
                  (loginResp) => {
                    if (loginResp && loginResp.authResponse) {
                      FB.api('/me', { fields: 'id,name,email,picture.type(square)' }, (profile) => {
                        if (profile && profile.id) {
                          const picUrl =
                            (profile.picture && profile.picture.data && profile.picture.data.url) ||
                            'https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg';
                          executeSocialLogin({
                            provider: 'facebook',
                            socialId: 'fb_' + profile.id,
                            name: profile.name || 'Facebook მომხმარებელი',
                            email: profile.email || '',
                            phone: chatCustomerPhone || '',
                            avatar: picUrl,
                            currentSessionId: chatCustomerSessionId
                          });
                        } else {
                          openSocialInputPanel('facebook');
                        }
                      });
                    } else {
                      openSocialInputPanel('facebook');
                    }
                  },
                  { scope: 'public_profile,email' }
                );
                return;
              } catch (err) { }
            }
            openSocialInputPanel('facebook');
          });
        }

        if (socialPanel) {
          socialPanel.addEventListener('submit', (e) => {
            e.preventDefault();
            const errEl = document.getElementById('auth-error-msg');
            const nameVal = (socialNameInput ? socialNameInput.value : '').trim();
            const contactVal = (socialContactInput ? socialContactInput.value : '').trim();

            if (!nameVal || nameVal.length < 2) {
              if (errEl) {
                errEl.textContent = 'გთხოვთ ჩაწეროთ თქვენი ნამდვილი სახელი და გვარი.';
                errEl.classList.remove('hidden');
              }
              if (socialNameInput) socialNameInput.focus();
              return;
            }

            if (activeSocialProvider === 'google') {
              const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
              if (!isValidEmail) {
                if (errEl) {
                  errEl.textContent = 'გთხოვთ ჩაწეროთ სწორი Gmail / ელ-ფოსტის მისამართი (მაგ: name@gmail.com).';
                  errEl.classList.remove('hidden');
                }
                if (socialContactInput) socialContactInput.focus();
                return;
              }
              executeSocialLogin({
                provider: 'google',
                socialId: 'goog_' + contactVal.toLowerCase(),
                name: nameVal,
                email: contactVal.toLowerCase(),
                phone: chatCustomerPhone || '',
                avatar: 'https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png',
                currentSessionId: chatCustomerSessionId
              });
            } else {
              if (!contactVal || contactVal.length < 3) {
                if (errEl) {
                  errEl.textContent = 'გთხოვთ ჩაწეროთ თქვენი Facebook ელ-ფოსტა, პროფილის ლინკი ან ტელეფონი.';
                  errEl.classList.remove('hidden');
                }
                if (socialContactInput) socialContactInput.focus();
                return;
              }
              const isEmail = contactVal.includes('@');
              const isPhone = /^[+\d\s()-]{6,}$/.test(contactVal);
              executeSocialLogin({
                provider: 'facebook',
                socialId: 'fb_' + contactVal.toLowerCase(),
                name: nameVal,
                email: isEmail ? contactVal.toLowerCase() : '',
                phone: isPhone ? contactVal : (chatCustomerPhone || ''),
                avatar: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg',
                currentSessionId: chatCustomerSessionId
              });
            }
          });
        }

        // Quick Phone / Email / Name Registration Form
        const quickForm = document.getElementById('auth-quick-form');
        if (quickForm) {
          quickForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInp = document.getElementById('auth-input-name');
            const phoneInp = document.getElementById('auth-input-phone');
            const emailInp = document.getElementById('auth-input-email');
            const errEl = document.getElementById('auth-error-msg');

            const nVal = (nameInp ? nameInp.value : '').trim();
            const pVal = (phoneInp ? phoneInp.value : '').trim();
            const eVal = (emailInp ? emailInp.value : '').trim();

            if (!nVal && !pVal && !eVal) {
              if (errEl) {
                errEl.textContent = 'გთხოვთ შეიყვანოთ თქვენი სახელი, ტელეფონი ან ელ-ფოსტა';
                errEl.classList.remove('hidden');
              }
              return;
            }

            const provider = pVal ? 'phone' : (eVal ? 'email' : 'social');
            executeSocialLogin({
              provider: provider,
              name: nVal || (pVal ? `კლიენტი ${pVal}` : 'მომხმარებელი'),
              phone: pVal,
              email: eVal,
              currentSessionId: chatCustomerSessionId
            });
          });
        }

        // Dropdown & Logged User Button
        const userLoggedBtn = document.getElementById('header-user-logged-btn');
        const userDropdown = document.getElementById('header-user-dropdown');
        if (userLoggedBtn && userDropdown) {
          userLoggedBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            userDropdown.classList.toggle('hidden');
          });
        }

        document.addEventListener('click', (e) => {
          if (userDropdown && !userDropdown.classList.contains('hidden')) {
            if (!userDropdown.contains(e.target) && !userLoggedBtn?.contains(e.target)) {
              userDropdown.classList.add('hidden');
            }
          }
        });

        // Dropdown Actions
        const dropChatBtn = document.getElementById('dropdown-open-chat-btn');
        if (dropChatBtn) {
          dropChatBtn.addEventListener('click', () => {
            if (userDropdown) userDropdown.classList.add('hidden');
            const box = document.getElementById('home-seller-chat-box');
            if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
            const inp = document.getElementById('home-chat-text-input');
            if (inp) setTimeout(() => inp.focus(), 200);
          });
        }

        const dropWishBtn = document.getElementById('dropdown-open-wishlist-btn');
        if (dropWishBtn) {
          dropWishBtn.addEventListener('click', () => {
            if (userDropdown) userDropdown.classList.add('hidden');
            const wlBtn = document.getElementById('header-wishlist-btn');
            if (wlBtn) wlBtn.click();
          });
        }

        const dropProfBtn = document.getElementById('dropdown-open-profile-btn');
        if (dropProfBtn) {
          dropProfBtn.addEventListener('click', () => {
            if (userDropdown) userDropdown.classList.add('hidden');
            openUserProfileModal();
          });
        }

        const dropLogoutBtn = document.getElementById('dropdown-logout-btn');
        if (dropLogoutBtn) dropLogoutBtn.addEventListener('click', handleUserLogout);

        // Profile Modal Handlers
        const closeProfBtn = document.getElementById('close-user-profile-modal-btn');
        const profModalBackdrop = document.getElementById('user-profile-modal');
        if (closeProfBtn) closeProfBtn.addEventListener('click', closeUserProfileModal);
        if (profModalBackdrop) {
          profModalBackdrop.addEventListener('click', (e) => {
            if (e.target === profModalBackdrop) closeUserProfileModal();
          });
        }

        const profChatBtn = document.getElementById('profile-view-chat-btn');
        if (profChatBtn) {
          profChatBtn.addEventListener('click', () => {
            closeUserProfileModal();
            const box = document.getElementById('home-seller-chat-box');
            if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
            const inp = document.getElementById('home-chat-text-input');
            if (inp) setTimeout(() => inp.focus(), 200);
          });
        }

        const profWishBtn = document.getElementById('profile-view-wishlist-btn');
        if (profWishBtn) {
          profWishBtn.addEventListener('click', () => {
            closeUserProfileModal();
            const wlBtn = document.getElementById('header-wishlist-btn');
            if (wlBtn) wlBtn.click();
          });
        }

        const profForm = document.getElementById('profile-edit-form');
        if (profForm) {
          profForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!currentUser) return;
            const saveBtn = document.getElementById('profile-save-btn');
            if (saveBtn) saveBtn.disabled = true;

            const nVal = (document.getElementById('profile-edit-name')?.value || '').trim();
            const pVal = (document.getElementById('profile-edit-phone')?.value || '').trim();
            const eVal = (document.getElementById('profile-edit-email')?.value || '').trim();

            try {
              const resp = await fetch('/api/auth/update-profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  userId: currentUser.id,
                  name: nVal,
                  phone: pVal,
                  email: eVal
                })
              });
              const data = await resp.json();
              if (resp.ok && data.ok) {
                currentUser = data.user;
                try {
                  localStorage.setItem('vv_user_profile_v1', JSON.stringify(currentUser));
                } catch (e) { }
                if (currentUser.name) {
                  chatCustomerName = currentUser.name;
                  try { localStorage.setItem('vv_chat_cust_name', chatCustomerName); } catch (e) { }
                }
                if (currentUser.phone) {
                  chatCustomerPhone = currentUser.phone;
                  try { localStorage.setItem('vv_chat_cust_phone', chatCustomerPhone); } catch (e) { }
                }
                renderUserAuthUI();
                renderAllChatWidgets();
                showUserAuthToast('✅ პროფილი წარმატებით განახლდა!');
                closeUserProfileModal();
              }
            } catch (err) {
              showUserAuthToast('❌ შეცდომა პროფილის განახლებისას');
            } finally {
              if (saveBtn) saveBtn.disabled = false;
            }
          });
        }

        const profLogoutBtn = document.getElementById('profile-logout-btn');
        if (profLogoutBtn) profLogoutBtn.addEventListener('click', handleUserLogout);
      }

      let chatCustomerConversation = null;
      let chatAllConversations = [];
      let chatSellerSelectedSessionId = chatCustomerSessionId;
      const stagedChatMedia = {
        home: null,
        modal: null
      };

      function escapeHtmlSafe(str) {
        return String(str || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function formatChatTime(isoStr) {
        try {
          const d = new Date(isoStr);
          return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } catch (e) {
          return '';
        }
      }

      function getActiveConversationForCurrentRole() {
        if (chatActiveRole === 'seller') {
          if (chatSellerSelectedSessionId) {
            const found = chatAllConversations.find((c) => c.sessionId === chatSellerSelectedSessionId);
            if (found) return found;
          }
          if (chatAllConversations.length > 0) {
            chatSellerSelectedSessionId = chatAllConversations[0].sessionId;
            return chatAllConversations[0];
          }
          chatSellerSelectedSessionId = chatCustomerSessionId;
          return chatCustomerConversation;
        }
        return chatCustomerConversation;
      }

      function renderChatMediaPreview(prefix) {
        const previewBar = document.getElementById(`${prefix}-chat-media-preview`);
        const previewContent = document.getElementById(`${prefix}-chat-media-preview-content`);
        if (!previewBar || !previewContent) return;

        const item = stagedChatMedia[prefix];
        if (!item) {
          previewBar.classList.add('hidden');
          previewContent.innerHTML = '';
          return;
        }

        previewBar.classList.remove('hidden');
        if (item.mediaType === 'video') {
          previewContent.innerHTML = `
              <video src="${item.dataUrl}" class="w-14 h-10 object-cover rounded-lg bg-black border border-zinc-300 shrink-0" muted playsinline></video>
              <div class="truncate">
                <div class="text-xs font-extrabold text-zinc-900">🎬 ${currentLang === 'en' ? 'Video ready to send' : currentLang === 'ru' ? 'Видео готово к отправке' : 'ვიდეო მზადაა გასაგზავნად'}</div>
                <div class="text-[11px] text-zinc-500 truncate">${escapeHtmlSafe(item.fileName || 'video.mp4')}</div>
              </div>
            `;
        } else {
          previewContent.innerHTML = `
              <img src="${item.dataUrl}" alt="" class="w-12 h-12 object-contain rounded-lg bg-white border border-zinc-300 p-0.5 shrink-0" />
              <div class="truncate">
                <div class="text-xs font-extrabold text-zinc-900">📷 ${currentLang === 'en' ? 'Photo ready to send' : currentLang === 'ru' ? 'Фото готово к отправке' : 'სურათი მზადაა გასაგზავნად'}</div>
                <div class="text-[11px] text-zinc-500 truncate">${escapeHtmlSafe(item.fileName || 'photo.jpg')}</div>
              </div>
            `;
        }
      }

      function renderSingleChatWidget(prefix) {
        const strings = UI_STRINGS[currentLang] || UI_STRINGS.ka;
        const roleCustBtn = document.getElementById(`${prefix}-chat-role-customer`);
        const roleSellerBtn = document.getElementById(`${prefix}-chat-role-seller`);
        const custBar = document.getElementById(`${prefix}-chat-customer-bar`);
        const sellerBar = document.getElementById(`${prefix}-chat-seller-bar`);
        const threadsList = document.getElementById(`${prefix}-chat-threads-list`);
        const messagesEl = document.getElementById(`${prefix}-chat-messages`);
        const textInput = document.getElementById(`${prefix}-chat-text-input`);
        const custUnreadEl = document.getElementById(`${prefix}-chat-cust-unread`);
        const sellerUnreadEl = document.getElementById(`${prefix}-chat-seller-unread`);
        const nameInput = document.getElementById(`${prefix}-chat-name-input`);
        const phoneInput = document.getElementById(`${prefix}-chat-phone-input`);

        if (!messagesEl) return;

        if (nameInput && document.activeElement !== nameInput) {
          nameInput.value = chatCustomerName;
        }
        if (phoneInput && document.activeElement !== phoneInput) {
          phoneInput.value = chatCustomerPhone;
        }

        // Calculate unread counts
        const totalSellerUnread = chatAllConversations.reduce((sum, c) => sum + (Number(c.unreadForSeller) || 0), 0);
        const totalCustomerUnread = Number(chatCustomerConversation?.unreadForCustomer) || 0;

        if (custUnreadEl) {
          if (totalCustomerUnread > 0) {
            custUnreadEl.textContent = String(totalCustomerUnread);
            custUnreadEl.classList.remove('hidden');
          } else {
            custUnreadEl.classList.add('hidden');
          }
        }
        if (sellerUnreadEl) {
          if (totalSellerUnread > 0) {
            sellerUnreadEl.textContent = String(totalSellerUnread);
            sellerUnreadEl.classList.remove('hidden');
          } else {
            sellerUnreadEl.classList.add('hidden');
          }
        }

        const toolbarBadge = document.getElementById('toolbar-chat-unread-badge');
        const floatingBadge = document.getElementById('floating-chat-unread-badge');
        const combinedUnread = chatActiveRole === 'seller' ? totalSellerUnread : totalCustomerUnread;
        if (toolbarBadge) {
          if (combinedUnread > 0) {
            toolbarBadge.textContent = String(combinedUnread);
            toolbarBadge.classList.remove('hidden');
          } else {
            toolbarBadge.classList.add('hidden');
          }
        }
        if (floatingBadge) {
          if (combinedUnread > 0) {
            floatingBadge.textContent = String(combinedUnread);
            floatingBadge.classList.remove('hidden');
          } else {
            floatingBadge.classList.add('hidden');
          }
        }

        // Role button active state
        if (roleCustBtn && roleSellerBtn) {
          const sizeClasses =
            prefix === 'home'
              ? 'min-h-[24px] px-2 py-0.5 rounded-md text-[10px]'
              : 'min-h-[32px] px-2.5 py-1 rounded-lg text-[11px]';
          if (chatActiveRole === 'customer') {
            roleCustBtn.className = `${sizeClasses} font-bold theme-bg text-white flex items-center gap-1 cursor-pointer fast-transition`;
            roleSellerBtn.className = `${sizeClasses} font-bold text-zinc-300 hover:text-white flex items-center gap-1 cursor-pointer fast-transition`;
          } else {
            roleSellerBtn.className = `${sizeClasses} font-bold bg-amber-500 text-zinc-950 flex items-center gap-1 cursor-pointer fast-transition`;
            roleCustBtn.className = `${sizeClasses} font-bold text-zinc-300 hover:text-white flex items-center gap-1 cursor-pointer fast-transition`;
          }
        }

        if (custBar && sellerBar) {
          if (chatActiveRole === 'customer') {
            custBar.classList.remove('hidden');
            sellerBar.classList.add('hidden');
          } else {
            custBar.classList.add('hidden');
            sellerBar.classList.remove('hidden');
          }
        }

        if (textInput) {
          textInput.placeholder =
            chatActiveRole === 'seller'
              ? strings.chatInputPlaceholderSeller
              : strings.chatInputPlaceholderCustomer;
        }

        // Render Seller Customer Threads Bar
        if (chatActiveRole === 'seller' && threadsList) {
          if (chatAllConversations.length === 0) {
            threadsList.innerHTML = `
                <span class="text-xs text-amber-900/80 py-1">
                  ${currentLang === 'en' ? 'No customer conversations yet — write below to start or reply.' : currentLang === 'ru' ? 'Пока нет сообщений от клиентов — напишите ниже, чтобы начать общение или ответить.' : 'ჯერ კლიენტის მიმოწერა არ არის — შეგიძლიათ პირდაპირ ქვემოთ დაწეროთ ან გააგზავნოთ ფოტო/ვიდეო.'}
                </span>
              `;
          } else {
            threadsList.innerHTML = chatAllConversations
              .map((conv) => {
                const isSel = conv.sessionId === chatSellerSelectedSessionId;
                const unread = Number(conv.unreadForSeller) || 0;
                const labelName = escapeHtmlSafe(conv.customerName || (currentLang === 'en' ? 'Customer' : currentLang === 'ru' ? 'Покупатель' : 'მომხმარებელი'));
                const labelPhone = conv.customerPhone ? ` • ${escapeHtmlSafe(conv.customerPhone)}` : '';
                const labelProd = conv.lastProductName ? ` (${escapeHtmlSafe(conv.lastProductName.slice(0, 22))})` : '';
                return `
                    <div class="inline-flex items-center rounded-xl border ${isSel
                    ? 'bg-zinc-950 text-white border-zinc-950 shadow-sm'
                    : 'bg-white text-zinc-800 border-amber-300 hover:bg-amber-100/60'
                  } overflow-hidden shrink-0 fast-transition">
                      <button
                        type="button"
                        data-select-chat-session="${escapeHtmlSafe(conv.sessionId)}"
                        class="px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>👤 ${labelName}${labelPhone}${labelProd}</span>
                        ${unread > 0
                    ? `<span class="px-1.5 py-0.2 rounded-full bg-red-600 text-white text-[10px] font-black">${unread}</span>`
                    : ''
                  }
                      </button>
                      <button
                        type="button"
                        data-delete-chat-session="${escapeHtmlSafe(conv.sessionId)}"
                        class="px-2 py-1.5 text-[11px] opacity-60 hover:opacity-100 hover:text-red-500 cursor-pointer border-l border-zinc-700/20"
                        title="${currentLang === 'en' ? 'Delete conversation' : currentLang === 'ru' ? 'Удалить диалог' : 'მიმოწერის წაშლა'}"
                      >✕</button>
                    </div>
                  `;
              })
              .join('');
          }
        }

        // Render Messages
        const activeConv = getActiveConversationForCurrentRole();
        const msgs = activeConv && Array.isArray(activeConv.messages) ? activeConv.messages : [];

        if (msgs.length === 0) {
          const custEmptyText =
            currentLang === 'ka'
              ? storeSettings.chatEmptyCustomer || strings.chatEmptyCustomer
              : strings.chatEmptyCustomer;
          const emptyPadClass = prefix === 'home' ? 'py-1.5 px-2.5 text-[11px]' : 'py-3 px-3 text-xs';
          messagesEl.innerHTML = `
              <div class="${emptyPadClass} text-center text-zinc-500 bg-white/80 rounded-lg border border-dashed border-zinc-200">
                ${chatActiveRole === 'seller' ? strings.chatEmptySeller : escapeHtmlSafe(custEmptyText)}
              </div>
            `;
        } else {
          messagesEl.innerHTML = msgs
            .map((m) => {
              const isSeller = m.sender === 'seller';
              const alignRight =
                (chatActiveRole === 'customer' && !isSeller) ||
                (chatActiveRole === 'seller' && isSeller);

              const isAiBotMsg = Boolean(m.isAiBot);
              const bubbleClass = isSeller
                ? isAiBotMsg
                  ? 'bg-gradient-to-br from-zinc-900 via-indigo-950 to-emerald-950 text-white border border-emerald-500/40 shadow-sm'
                  : 'bg-zinc-900 text-white border border-zinc-800'
                : 'theme-bg text-white shadow-sm';

              const roleBadge = isSeller
                ? isAiBotMsg
                  ? `<span class="px-1.5 py-0.5 rounded bg-emerald-400 text-zinc-950 text-[10px] font-black">${escapeHtmlSafe(m.senderName || aiBotConfig.botName || '🤖 AI ასისტენტი')}</span>`
                  : `<span class="px-1.5 py-0.5 rounded bg-amber-400 text-zinc-950 text-[10px] font-black">გამყიდველი • ${escapeHtmlSafe(storeSettings.contactName || 'გოჩა')}</span>`
                : m.customerAvatar
                  ? `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/20 text-white text-[10px] font-bold"><img src="${escapeHtmlSafe(m.customerAvatar)}" class="w-3.5 h-3.5 rounded-full object-cover inline" /> ${escapeHtmlSafe(m.senderName || 'კლიენტი')}</span>`
                  : `<span class="px-1.5 py-0.5 rounded bg-black/20 text-white text-[10px] font-bold">👤 ${escapeHtmlSafe(m.senderName || 'კლიენტი')}</span>`;

              const productTagHtml = m.productName
                ? `<button type="button" data-chat-open-prod="${escapeHtmlSafe(m.productId || '')}" class="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/25 hover:bg-black/40 text-[11px] font-semibold text-amber-200 cursor-pointer max-w-full truncate">
                       <span>📦</span>
                       <span class="truncate underline">${escapeHtmlSafe(m.productName)}</span>
                     </button>`
                : '';

              let mediaHtml = '';
              if (m.mediaUrl) {
                if (m.mediaType === 'video') {
                  mediaHtml = `
                      <div class="mt-2">
                        <video
                          src="${escapeHtmlSafe(m.mediaUrl)}"
                          controls
                          playsinline
                          preload="metadata"
                          class="rounded-xl max-h-[240px] w-full max-w-[300px] bg-black border border-white/20 shadow"
                        ></video>
                      </div>
                    `;
                } else {
                  mediaHtml = `
                      <div class="mt-2">
                        <img
                          src="${escapeHtmlSafe(m.mediaUrl)}"
                          alt="Chat photo"
                          data-chat-zoom-img="${escapeHtmlSafe(m.mediaUrl)}"
                          class="rounded-xl max-h-[220px] max-w-[260px] object-contain bg-white p-1 border border-white/20 shadow cursor-zoom-in hover:opacity-95 fast-transition"
                        />
                      </div>
                    `;
                }
              }

              const textHtml = m.text
                ? `<div class="mt-1.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words">${escapeHtmlSafe(m.text)}</div>`
                : '';

              return `
                  <div class="flex ${alignRight ? 'justify-end' : 'justify-start'}">
                    <div class="max-w-[88%] sm:max-w-[78%] rounded-2xl px-3.5 py-2.5 ${bubbleClass}">
                      <div class="flex items-center justify-between gap-2 text-[10px] opacity-90">
                        ${roleBadge}
                        <span class="font-mono-num opacity-75">${formatChatTime(m.createdAt)}</span>
                      </div>
                      ${productTagHtml}
                      ${mediaHtml}
                      ${textHtml}
                    </div>
                  </div>
                `;
            })
            .join('');

          messagesEl.scrollTop = messagesEl.scrollHeight;
        }

        renderChatMediaPreview(prefix);
      }

      function renderAllChatWidgets() {
        renderSingleChatWidget('home');
        renderSingleChatWidget('modal');
      }

      async function fetchChatStateFromServer() {
        try {
          const custUrl = currentUser && currentUser.id
            ? `/api/chat?userId=${encodeURIComponent(currentUser.id)}&sessionId=${encodeURIComponent(chatCustomerSessionId)}`
            : `/api/chat?sessionId=${encodeURIComponent(chatCustomerSessionId)}`;
          const [custResp, sellerResp] = await Promise.all([
            fetch(custUrl),
            fetch('/api/chat?role=seller')
          ]);
          if (custResp.ok) {
            const custData = await custResp.json();
            if (custData && custData.ok) {
              const prevMsgs =
                chatCustomerConversation && Array.isArray(chatCustomerConversation.messages)
                  ? chatCustomerConversation.messages
                  : [];
              if (custData.conversation) {
                const srvMsgs = Array.isArray(custData.conversation.messages) ? [...custData.conversation.messages] : [];
                const srvIds = new Set(srvMsgs.map((m) => m.id));
                for (const m of prevMsgs) {
                  if (m && !srvIds.has(m.id)) {
                    srvMsgs.push(m);
                    srvIds.add(m.id);
                  }
                }
                srvMsgs.sort((a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime());
                custData.conversation.messages = srvMsgs;
                chatCustomerConversation = custData.conversation;
              }
              if (custData.sessionId && custData.sessionId !== chatCustomerSessionId) {
                chatCustomerSessionId = custData.sessionId;
                try {
                  localStorage.setItem('vv_chat_session_id', chatCustomerSessionId);
                } catch (e) { }
              }
            }
          }
          if (sellerResp.ok) {
            const sellerData = await sellerResp.json();
            if (sellerData && sellerData.ok && Array.isArray(sellerData.conversations)) {
              chatAllConversations = sellerData.conversations;
              if (
                chatAllConversations.length > 0 &&
                !chatAllConversations.some((c) => c.sessionId === chatSellerSelectedSessionId)
              ) {
                chatSellerSelectedSessionId = chatAllConversations[0].sessionId;
              }
            }
          }
          renderAllChatWidgets();
          renderUserAuthUI();
        } catch (err) {
          console.warn('Chat fetch warning:', err);
        }
      }

      function markCurrentChatAsRead() {
        const targetSessionId =
          chatActiveRole === 'seller' ? chatSellerSelectedSessionId : chatCustomerSessionId;
        if (!targetSessionId) return;
        fetch('/api/chat/read', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: targetSessionId,
            readerRole: chatActiveRole
          })
        }).catch(() => { });
      }

      async function sendChatMessageFromWidget(prefix) {
        const textInput = document.getElementById(`${prefix}-chat-text-input`);
        const sendBtn = document.getElementById(`${prefix}-chat-send-btn`);
        const nameInput = document.getElementById(`${prefix}-chat-name-input`);
        const phoneInput = document.getElementById(`${prefix}-chat-phone-input`);

        if (nameInput && nameInput.value.trim()) {
          chatCustomerName = nameInput.value.trim();
          try {
            localStorage.setItem('vv_chat_cust_name', chatCustomerName);
          } catch (e) { }
        }
        if (phoneInput && phoneInput.value.trim()) {
          chatCustomerPhone = phoneInput.value.trim();
          try {
            localStorage.setItem('vv_chat_cust_phone', chatCustomerPhone);
          } catch (e) { }
        }

        const rawText = textInput ? textInput.value.trim() : '';
        const staged = stagedChatMedia[prefix];

        if (!rawText && !staged) {
          if (textInput) textInput.focus();
          return;
        }

        const targetSessionId =
          chatActiveRole === 'seller'
            ? chatSellerSelectedSessionId || chatCustomerSessionId
            : chatCustomerSessionId;

        const contextProduct =
          prefix === 'modal' && activeModalProduct
            ? getLocalizedProduct(activeModalProduct, currentLang)
            : null;

        if (sendBtn) sendBtn.disabled = true;

        try {
          const payload = {
            sessionId: targetSessionId,
            userId: (chatActiveRole === 'customer' && currentUser) ? currentUser.id : undefined,
            customerAvatar: (chatActiveRole === 'customer' && currentUser) ? currentUser.avatar : undefined,
            customerEmail: (chatActiveRole === 'customer' && currentUser) ? currentUser.email : undefined,
            sender: chatActiveRole,
            senderName:
              chatActiveRole === 'seller'
                ? `${storeSettings.contactName || 'გოჩა'} (${currentLang === 'en' ? 'Seller' : currentLang === 'ru' ? 'Продавец' : 'გამყიდველი'})`
                : chatCustomerName || (currentLang === 'en' ? 'Customer' : currentLang === 'ru' ? 'Покупатель' : 'მომხმარებელი'),
            customerName: chatCustomerName || (currentLang === 'en' ? 'Customer' : currentLang === 'ru' ? 'Покупатель' : 'მომხმარებელი'),
            customerPhone: chatCustomerPhone,
            text: rawText,
            mediaData: staged ? staged.dataUrl : undefined,
            mediaType: staged ? staged.mediaType : undefined,
            productId: activeModalProduct ? activeModalProduct.id : undefined,
            productName: contextProduct ? contextProduct.name : undefined
          };

          const resp = await fetch('/api/chat/message', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });

          if (resp.ok) {
            const data = await resp.json();
            if (data && data.ok) {
              if (textInput) textInput.value = '';
              stagedChatMedia[prefix] = null;
              if (data.conversation && data.conversation.sessionId === chatCustomerSessionId) {
                chatCustomerConversation = data.conversation;
              }
              if (Array.isArray(data.conversations)) {
                chatAllConversations = data.conversations;
              }
              renderAllChatWidgets();
              if (data.aiAutoReplyScheduled) {
                setTimeout(() => {
                  fetchChatStateFromServer();
                }, 1500);
                setTimeout(() => {
                  fetchChatStateFromServer();
                }, 3200);
              }
            }
          } else {
            throw new Error('Chat API non-200');
          }
        } catch (err) {
          // Offline / Static Hosting Fallback (e.g., GitHub Pages / iyidebaa.ge static) with Local Trained AI Bot
          if (textInput) textInput.value = '';
          stagedChatMedia[prefix] = null;
          const nowIso = new Date().toISOString();
          if (!chatCustomerConversation) {
            chatCustomerConversation = {
              sessionId: targetSessionId,
              customerName: chatCustomerName || 'მომხმარებელი',
              customerPhone: chatCustomerPhone,
              updatedAt: nowIso,
              unreadForSeller: 0,
              unreadForCustomer: 0,
              messages: []
            };
          }
          chatCustomerConversation.messages.push({
            id: 'local_' + Date.now(),
            sender: chatActiveRole,
            senderName:
              chatActiveRole === 'seller'
                ? `${storeSettings.contactName || 'გოჩა'} (გამყიდველი)`
                : chatCustomerName || 'მომხმარებელი',
            text: rawText,
            productId: activeModalProduct ? activeModalProduct.id : undefined,
            productName: contextProduct ? contextProduct.name : undefined,
            createdAt: nowIso
          });
          renderAllChatWidgets();

          if (chatActiveRole === 'customer' && shouldClientBotReplyNow()) {
            setTimeout(() => {
              const replyText = generateClientFallbackBotReply(
                rawText,
                contextProduct ? contextProduct.name : ''
              );
              chatCustomerConversation.messages.push({
                id: 'local_bot_' + Date.now(),
                sender: 'seller',
                senderName: aiBotConfig.botName || '🤖 AI ასისტენტი',
                text: replyText,
                productId: activeModalProduct ? activeModalProduct.id : undefined,
                productName: contextProduct ? contextProduct.name : undefined,
                createdAt: new Date().toISOString(),
                isAiBot: true
              });
              renderAllChatWidgets();
            }, 700);
          }
        } finally {
          if (sendBtn) sendBtn.disabled = false;
        }
      }

      function openSingleChatImageInLightbox(imgUrl) {
        if (!imgUrl || !lightboxModalBackdrop || !lightboxImg) return;
        lightboxImg.src = imgUrl;
        lightboxImg.alt = 'Chat Photo';
        if (lightboxProductTitle) {
          lightboxProductTitle.textContent =
            currentLang === 'en' ? 'Photo from Chat' : currentLang === 'ru' ? 'Фото из чата' : 'ჩატში გამოგზავნილი სურათი';
        }
        if (lightboxCounterBadge) {
          lightboxCounterBadge.textContent = '📷';
        }
        lightboxModalBackdrop.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
      }

      // Rich Smiley / Emoji Sets for Chat
      const QUICK_CHAT_EMOJIS = [
        '😊', '😂', '❤️', '👍', '🔥', '🎉', '🙏', '🎤', '🔊', '☀️', '⚡', '💯', '🤝', '🚚', '✨'
      ];
      const FULL_CHAT_EMOJIS = [
        '😊', '😀', '😃', '😄', '😁', '😆', '😂', '🤣', '😉', '😍', '🥰', '😘',
        '😎', '🤩', '🥳', '🤗', '🤔', '😮', '😲', '🙌', '👏', '👍', '👌', '✌️',
        '🤞', '🤝', '🙏', '💪', '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '💖',
        '💯', '🔥', '✨', '⭐', '🌟', '⚡', '☀️', '🌤️', '🌧️', '❄️', '🌈', '🎉',
        '🎊', '🎁', '🎈', '🎤', '🎧', '🔊', '🎶', '🎵', '🎸', '🥁', '🔋', '🔌',
        '💡', '📦', '🚚', '🏠', '🏕️', '⛰️', '🇬🇪', '✅', '💬', '📞', '📱', '💰'
      ];

      function insertEmojiIntoChatInput(textInput, emoji) {
        if (!textInput) return;
        const start = typeof textInput.selectionStart === 'number' ? textInput.selectionStart : textInput.value.length;
        const end = typeof textInput.selectionEnd === 'number' ? textInput.selectionEnd : textInput.value.length;
        const before = textInput.value.slice(0, start);
        const after = textInput.value.slice(end);
        textInput.value = before + emoji + after;
        const nextPos = start + emoji.length;
        textInput.focus();
        try {
          textInput.setSelectionRange(nextPos, nextPos);
        } catch (e) { }
      }

      function bindChatWidgetEvents(prefix) {
        const roleCustBtn = document.getElementById(`${prefix}-chat-role-customer`);
        const roleSellerBtn = document.getElementById(`${prefix}-chat-role-seller`);
        const nameInput = document.getElementById(`${prefix}-chat-name-input`);
        const phoneInput = document.getElementById(`${prefix}-chat-phone-input`);
        const threadsList = document.getElementById(`${prefix}-chat-threads-list`);
        const messagesEl = document.getElementById(`${prefix}-chat-messages`);
        const photoBtn = document.getElementById(`${prefix}-chat-attach-photo-btn`);
        const videoBtn = document.getElementById(`${prefix}-chat-attach-video-btn`);
        const photoFile = document.getElementById(`${prefix}-chat-photo-file`);
        const videoFile = document.getElementById(`${prefix}-chat-video-file`);
        const clearMediaBtn = document.getElementById(`${prefix}-chat-media-clear-btn`);
        const textInput = document.getElementById(`${prefix}-chat-text-input`);
        const sendBtn = document.getElementById(`${prefix}-chat-send-btn`);

        // Smiley / Emoji UI Elements
        const quickEmojisEl = document.getElementById(`${prefix}-chat-quick-emojis`);
        const emojiToggleBtn = document.getElementById(`${prefix}-chat-emoji-toggle-btn`);
        const emojiPanelEl = document.getElementById(`${prefix}-chat-emoji-panel`);
        const emojiGridEl = document.getElementById(`${prefix}-chat-emoji-grid`);
        const emojiCloseBtn = document.getElementById(`${prefix}-chat-emoji-close-btn`);

        if (quickEmojisEl) {
          const emojiBtnSize = prefix === 'home' ? 'w-6 h-6 text-xs rounded-md' : 'w-7 h-7 sm:w-8 sm:h-8 text-sm sm:text-base rounded-lg';
          quickEmojisEl.innerHTML = QUICK_CHAT_EMOJIS.map(
            (em) => `
                <button
                  type="button"
                  data-chat-emoji="${em}"
                  class="${emojiBtnSize} bg-white hover:bg-amber-50 border border-zinc-200 hover:border-amber-300 flex items-center justify-center cursor-pointer active:scale-90 fast-transition shrink-0"
                  title="სმაილის ჩასმა ${em}"
                >${em}</button>
              `
          ).join('');

          quickEmojisEl.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-chat-emoji]');
            if (!btn) return;
            insertEmojiIntoChatInput(textInput, btn.getAttribute('data-chat-emoji'));
          });
        }

        if (prefix === 'home') {
          const collapseBtn = document.getElementById('home-chat-collapse-btn');
          const collapseIcon = document.getElementById('home-chat-collapse-icon');
          const chatBody = document.getElementById('home-chat-body');
          if (collapseBtn && chatBody) {
            collapseBtn.addEventListener('click', () => {
              const isHidden = chatBody.classList.toggle('hidden');
              if (collapseIcon) collapseIcon.textContent = isHidden ? '▸' : '▾';
            });
          }
        }

        if (emojiGridEl) {
          emojiGridEl.innerHTML = FULL_CHAT_EMOJIS.map(
            (em) => `
                <button
                  type="button"
                  data-chat-emoji="${em}"
                  class="h-8 rounded-lg hover:bg-amber-50 border border-transparent hover:border-amber-200 flex items-center justify-center text-base sm:text-lg cursor-pointer active:scale-90 fast-transition"
                >${em}</button>
              `
          ).join('');

          emojiGridEl.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-chat-emoji]');
            if (!btn) return;
            insertEmojiIntoChatInput(textInput, btn.getAttribute('data-chat-emoji'));
          });
        }

        if (emojiToggleBtn && emojiPanelEl) {
          emojiToggleBtn.addEventListener('click', () => {
            emojiPanelEl.classList.toggle('hidden');
          });
        }

        if (emojiCloseBtn && emojiPanelEl) {
          emojiCloseBtn.addEventListener('click', () => {
            emojiPanelEl.classList.add('hidden');
          });
        }

        if (roleCustBtn) {
          roleCustBtn.addEventListener('click', () => {
            chatActiveRole = 'customer';
            markCurrentChatAsRead();
            renderAllChatWidgets();
          });
        }

        if (roleSellerBtn) {
          roleSellerBtn.addEventListener('click', () => {
            chatActiveRole = 'seller';
            if (
              chatAllConversations.length > 0 &&
              !chatAllConversations.some((c) => c.sessionId === chatSellerSelectedSessionId)
            ) {
              chatSellerSelectedSessionId = chatAllConversations[0].sessionId;
            }
            markCurrentChatAsRead();
            renderAllChatWidgets();
          });
        }

        if (nameInput) {
          nameInput.addEventListener('input', (e) => {
            chatCustomerName = e.target.value;
            try {
              localStorage.setItem('vv_chat_cust_name', chatCustomerName);
            } catch (err) { }
          });
        }

        if (phoneInput) {
          phoneInput.addEventListener('input', (e) => {
            chatCustomerPhone = e.target.value;
            try {
              localStorage.setItem('vv_chat_cust_phone', chatCustomerPhone);
            } catch (err) { }
          });
        }

        if (threadsList) {
          threadsList.addEventListener('click', async (e) => {
            const delBtn = e.target.closest('[data-delete-chat-session]');
            if (delBtn) {
              e.stopPropagation();
              const sessId = delBtn.getAttribute('data-delete-chat-session');
              if (sessId) {
                try {
                  const r = await fetch(`/api/chat/${encodeURIComponent(sessId)}`, {
                    method: 'DELETE'
                  });
                  if (r.ok) {
                    const d = await r.json();
                    if (d && Array.isArray(d.conversations)) {
                      chatAllConversations = d.conversations;
                    }
                    if (sessId === chatCustomerSessionId) {
                      chatCustomerConversation = null;
                    }
                    chatSellerSelectedSessionId =
                      chatAllConversations[0]?.sessionId || chatCustomerSessionId;
                    renderAllChatWidgets();
                  }
                } catch (err) { }
              }
              return;
            }

            const selBtn = e.target.closest('[data-select-chat-session]');
            if (selBtn) {
              const sessId = selBtn.getAttribute('data-select-chat-session');
              if (sessId) {
                chatSellerSelectedSessionId = sessId;
                markCurrentChatAsRead();
                renderAllChatWidgets();
              }
            }
          });
        }

        if (messagesEl) {
          messagesEl.addEventListener('click', (e) => {
            const zoomImg = e.target.closest('[data-chat-zoom-img]');
            if (zoomImg) {
              openSingleChatImageInLightbox(zoomImg.getAttribute('data-chat-zoom-img'));
              return;
            }
            const prodBtn = e.target.closest('[data-chat-open-prod]');
            if (prodBtn) {
              const pid = prodBtn.getAttribute('data-chat-open-prod');
              if (pid && productsList.some((p) => p.id === pid)) {
                openProductModal(pid);
              }
            }
          });
        }

        if (photoBtn && photoFile) {
          photoBtn.addEventListener('click', () => photoFile.click());
          photoFile.addEventListener('change', async (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            try {
              const compressed = await compressImageFileToDataUrl(file);
              stagedChatMedia[prefix] = {
                dataUrl: compressed,
                mediaType: 'image',
                fileName: file.name
              };
              renderChatMediaPreview(prefix);
              if (textInput) textInput.focus();
            } catch (err) {
              console.error('Chat photo read error:', err);
            }
            photoFile.value = '';
          });
        }

        if (videoBtn && videoFile) {
          videoBtn.addEventListener('click', () => videoFile.click());
          videoFile.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              if (typeof reader.result === 'string') {
                stagedChatMedia[prefix] = {
                  dataUrl: reader.result,
                  mediaType: 'video',
                  fileName: file.name
                };
                renderChatMediaPreview(prefix);
                if (textInput) textInput.focus();
              }
            };
            reader.readAsDataURL(file);
            videoFile.value = '';
          });
        }

        if (clearMediaBtn) {
          clearMediaBtn.addEventListener('click', () => {
            stagedChatMedia[prefix] = null;
            renderChatMediaPreview(prefix);
          });
        }

        if (sendBtn) {
          sendBtn.addEventListener('click', () => sendChatMessageFromWidget(prefix));
        }

        if (textInput) {
          textInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendChatMessageFromWidget(prefix);
            }
          });
          textInput.addEventListener('focus', () => {
            markCurrentChatAsRead();
          });
        }
      }

      // Toolbar & Modal Quick Jump Buttons to Chat
      const toolbarOpenChatBtn = document.getElementById('toolbar-open-chat-btn');
      if (toolbarOpenChatBtn) {
        toolbarOpenChatBtn.addEventListener('click', () => {
          const homeChatEl = document.getElementById('home-seller-chat-box');
          const homeChatInp = document.getElementById('home-chat-text-input');
          if (homeChatEl) {
            homeChatEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          if (homeChatInp) {
            setTimeout(() => homeChatInp.focus(), 200);
          }
        });
      }

      const modalJumpToChatBtn = document.getElementById('modal-jump-to-chat-btn');
      if (modalJumpToChatBtn) {
        modalJumpToChatBtn.addEventListener('click', () => {
          const modalChatEl = document.getElementById('modal-seller-chat-box');
          const modalChatInp = document.getElementById('modal-chat-text-input');
          if (modalChatEl) {
            modalChatEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          if (modalChatInp) {
            setTimeout(() => modalChatInp.focus(), 200);
          }
        });
      }

      let wsEverConnected = false;
      function connectChatWebSocket() {
        try {
          const host = window.location.hostname || '';
          if (host.endsWith('github.io') || host === 'iyidebaa.ge' || host === 'www.iyidebaa.ge') {
            return;
          }
          const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
          const wsUrl = `${proto}//${window.location.host}/ws-chat`;
          const ws = new WebSocket(wsUrl);

          ws.addEventListener('open', () => {
            wsEverConnected = true;
          });

          ws.addEventListener('message', (event) => {
            try {
              const data = JSON.parse(event.data);
              if (
                data.type === 'chat:message' ||
                data.type === 'chat:read' ||
                data.type === 'chat:deleted'
              ) {
                if (Array.isArray(data.conversations)) {
                  chatAllConversations = data.conversations;
                }
                if (data.sessionId === chatCustomerSessionId) {
                  chatCustomerConversation =
                    data.type === 'chat:deleted' ? null : data.conversation || chatCustomerConversation;
                }
                if (
                  chatActiveRole === 'seller' &&
                  data.sessionId &&
                  (!chatSellerSelectedSessionId || data.type === 'chat:message')
                ) {
                  if (!chatAllConversations.some((c) => c.sessionId === chatSellerSelectedSessionId)) {
                    chatSellerSelectedSessionId = data.sessionId;
                  }
                }
                renderAllChatWidgets();
              }

              if (data.type === 'aibot:config' && data.config) {
                aiBotConfig = Object.assign({}, aiBotConfig, data.config);
                saveAiBotConfigToLocal(aiBotConfig);
                renderAiBotStatusUI();
              }

              // Real-time synchronization of products & photos across devices (Phone, PC 1, PC 2)
              if (data.type === 'store:sync') {
                if (Array.isArray(data.productsList) && data.productsList.length > 0) {
                  productsList = data.productsList;
                  productsList.forEach(ensureFiveImagesArray);
                  mergeImagesMapIntoProductsList(productsList, data.imagesMap || null);
                  try {
                    localStorage.setItem('vv_store_products_v1', JSON.stringify(productsList));
                  } catch (e) { }
                } else if (data.imagesMap) {
                  mergeImagesMapIntoProductsList(productsList, data.imagesMap);
                }
                if (data.storeSettings) {
                  storeSettings = Object.assign({}, DEFAULT_SETTINGS, data.storeSettings);
                  try {
                    localStorage.setItem('vv_store_settings_v1', JSON.stringify(storeSettings));
                  } catch (e) { }
                }
                if (data.themeColor && /^#[0-9a-fA-F]{6}$/.test(data.themeColor)) {
                  activeThemeColor = data.themeColor;
                  try {
                    localStorage.setItem('vv_theme_color', activeThemeColor);
                  } catch (e) { }
                }
                preserveScroll(() => {
                  renderProducts();
                  applyStoreSettingsToDOM();
                  updateCategoryTabCounts();
                  if (activeModalProduct) {
                    const updated = productsList.find((p) => p.id === activeModalProduct.id);
                    if (updated) {
                      activeModalProduct = updated;
                      renderModalGalleryState();
                    }
                  }
                  if (cpBackdrop && !cpBackdrop.classList.contains('hidden')) {
                    renderCpProductsList();
                  }
                });
                showCpToast('🔄 მონაცემები და ფოტოები განახლდა მეორე მოწყობილობიდან!');
              }
            } catch (e) { }
          });

          ws.addEventListener('close', () => {
            if (wsEverConnected) {
              setTimeout(connectChatWebSocket, 3500);
            }
          });
        } catch (e) { }
      }

      // =========================================================================
      // AI ASSISTANT BOT & OWNER TRAINING STUDIO ENGINE
      // =========================================================================
      const DEFAULT_CLIENT_AI_BOT_CONFIG = {
        enabled: false,
        mode: 'off',
        sellerAway: false,
        universalGeminiMode: false,
        botName: '💬 ონლაინ ჩატი',
        greetingMessage:
          'გამარჯობა! მე ვარ მაღაზია „იყიდება საინტერესო ნივთები“-ს ხელოვნური ინტელექტის ასისტენტი. გოჩა ამ წუთას საიტზე არ იმყოფება, თუმცა მე შემიძლია გაგცეთ ზუსტი პასუხი ნებისმიერ პროდუქტზე, ფასზე, მიწოდებასა და გარანტიაზე!',
        customInstructions:
          'მაღაზიის სახელია „იყიდება საინტერესო ნივთები“ (iyidebaa.ge). მფლობელი და საკონტაქტო პირია გოჩა, ტელეფონი / WhatsApp / Viber: +995 551 58 85 79.\n' +
          'ჩვენ ვყიდით პროფესიონალურ კარაოკე დინამიკებს, LiFePO4 სოლარ გენერატორებს, დასაკეც მზის პანელებს და სცენის აპარატურას.\n' +
          'მიწოდება თბილისში ხდება იმავე დღეს, ხოლო რეგიონებში — 24-48 საათში.\n' +
          'ყველა პროდუქტზე ვრცელდება 12-თვიანი ოფიციალური გარანტია და განვადება (BOG, TBC, Credo).',
        qaPairs: [
          {
            id: 'qa_1',
            question: 'ადგილზე მიტანა გაქვთ? რა ღირს მიწოდება?',
            answer:
              'დიახ! თბილისში გვაქვს სწრაფი საკურიერო მიწოდება შეკვეთის დღესვე (ადგილზე შემოწმებით), ხოლო საქართველოს ყველა რეგიონში ვაგზავნით 24–48 საათში.'
          },
          {
            id: 'qa_2',
            question: 'განვადება თუ მოქმედებს და რომელ ბანკებთან?',
            answer:
              'დიახ, მოქმედებს ონლაინ და ადგილზე განვადება საქართველოს ბანკში, თიბისი ბანკში და კრედო ბანკში.'
          },
          {
            id: 'qa_3',
            question: 'გარანტია რამდენი ხანი აქვს პროდუქციას?',
            answer:
              'ყველა კარაოკე დინამიკსა და სოლარ გენერატორს მოყვება 12-თვიანი (1 წლიანი) ოფიციალური გარანტია.'
          },
          {
            id: 'qa_4',
            question: 'დინამიკებს მიკროფონები მოყვება?',
            answer:
              'დიახ, ჩვენს კარაოკე დინამიკებს კომპლექტში მოყვება 2 უკაბელო UHF მიკროფონი, სამართავი პულტი და დამტენი კაბელი.'
          },
          {
            id: 'qa_5',
            question: 'როგორ შევუკვეთო ან როგორ დაგიკავშირდეთ?',
            answer:
              'შეკვეთისთვის შეგიძლიათ პირდაპირ აქ ჩატში დაგვიტოვოთ თქვენი ტელეფონის ნომერი და სასურველი ნივთის სახელი, ან დაუკავშირდეთ გოჩას ნომერზე: +995 551 58 85 79 (ზარი, WhatsApp, Viber).'
          }
        ]
      };

      let aiBotConfig = Object.assign({}, DEFAULT_CLIENT_AI_BOT_CONFIG);
      try {
        const savedBotRaw = localStorage.getItem('vv_ai_bot_config_v1');
        if (savedBotRaw) {
          const parsedBot = JSON.parse(savedBotRaw);
          if (parsedBot && typeof parsedBot === 'object') {
            aiBotConfig = Object.assign({}, DEFAULT_CLIENT_AI_BOT_CONFIG, parsedBot);
          }
        }
      } catch (e) { }

      function saveAiBotConfigToLocal(cfg) {
        try {
          localStorage.setItem('vv_ai_bot_config_v1', JSON.stringify(cfg));
        } catch (e) { }
      }

      function shouldClientBotReplyNow() {
        if (!aiBotConfig.enabled || aiBotConfig.mode === 'off') return false;
        if (aiBotConfig.mode === 'always') return true;
        return Boolean(aiBotConfig.sellerAway);
      }

      function generateClientFallbackBotReply(questionText, productName) {
        const qLower = String(questionText || '').toLowerCase();
        const phone = storeSettings.phoneDisplay || '+995 551 58 85 79';
        const seller = storeSettings.contactName || 'გოჩა';

        const STOP_WORDS = new Set([
          'როგორ', 'რამდენი', 'არის', 'რა', 'თუ', 'და', 'ან', 'მაქვს', 'გაქვთ',
          'ხართ', 'ვარ', 'ხდება', 'მინდა', 'გვაქვს', 'ჩემი', 'თქვენი', 'გთხოვთ'
        ]);

        if (Array.isArray(aiBotConfig.qaPairs)) {
          for (const pair of aiBotConfig.qaPairs) {
            if (!pair || !pair.question || !pair.answer) continue;
            const qClean = pair.question.toLowerCase().trim();
            if (qLower === qClean || (qClean.length >= 10 && qLower.includes(qClean))) {
              return pair.answer;
            }
            const words = qClean
              .split(/[\s,?.!-]+/)
              .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
            if (words.length >= 2) {
              const matchCount = words.filter((w) => qLower.includes(w)).length;
              if (matchCount >= 2 && matchCount >= Math.ceil(words.length * 0.5)) {
                return pair.answer;
              }
            }
          }
        }

        if (productName) {
          const p = productsList.find((item) => {
            const loc = getLocalizedProduct(item, 'ka');
            return loc.name && loc.name.toLowerCase() === productName.toLowerCase();
          });
          if (p) {
            const loc = getLocalizedProduct(p, 'ka');
            return `📦 „${loc.name}“ მარაგშია! ფასი: ${p.price} ₾. მოყვება 12-თვიანი გარანტია და მიწოდება თბილისში (რეგიონებში 24-48 სთ). შეკვეთისთვის დაგვიტოვეთ ნომერი ან დარეკეთ: ${phone} (${seller}).`;
          }
        }

        for (const item of productsList) {
          const loc = getLocalizedProduct(item, 'ka');
          const title = String(loc.name || '');
          const tokens = title
            .toLowerCase()
            .split(/[\s,/-]+/)
            .filter((t) => t.length >= 4);
          if (tokens.some((t) => qLower.includes(t))) {
            return `📦 „${title}“ ხელმისაწვდომია — ფასი: ${item.price} ₾. მოქმედებს 12-თვიანი გარანტია, მიწოდება თბილისში და განვადება. დაგვიტოვეთ ტელეფონის ნომერი ან დაუკავშირდით ${seller}-ს: ${phone}.`;
          }
        }

        if (qLower.includes('მიტან') || qLower.includes('მიწოდებ') || qLower.includes('კურიერ')) {
          return `🚚 მიწოდება თბილისში სწრაფია შეკვეთის დღესვე, ხოლო რეგიონებში — 24-48 საათში. საკონტაქტო: ${phone}.`;
        }
        if (qLower.includes('განვადებ') || qLower.includes('ბანკ')) {
          return `💳 მოქმედებს განვადება საქართველოს ბანკში, თიბისი ბანკში და კრედო ბანკში. დაგვიკავშირდით: ${phone}.`;
        }
        if (qLower.includes('ვატ') || qLower.includes('rms') || qLower.includes('pmpo') || qLower.includes('სიმძლავრ')) {
          return `🔊 RMS არის რეალური უწყვეტი სუფთა სიმძლავრე, ხოლო PMPO წამიერი პიკური მაჩვენებელი. ჩვენი აკუსტიკა შექმნილია მაღალი ეფექტურობის გამაძლიერებლებითა და სუფთა ჟღერადობით! საკონტაქტო: ${phone}.`;
        }
        if (qLower.includes('გამოთვლ') || qLower.includes('კალკულატორ') || qLower.includes('wh') || qLower.includes('საათ')) {
          return `⚡ ენერგიის გამოთვლა: დრო (საათებში) = (ბატარეის Wh × 0.85) / დატვირთვის W. მაგალითად, 1000Wh ბატარეა 100W ტელევიზორს ამუშავებს ~8.5 საათს. საიტზე დამატებული გვაქვს გამომთვლელი კალკულატორიც!`;
        }

        return (
          aiBotConfig.greetingMessage ||
          `გამარჯობა! მე ვარ ${aiBotConfig.botName}. მზად ვარ გიპასუხოთ ნებისმიერ შეკითხვაზე როგორც ჩვენს პროდუქციაზე, ასევე ზოგად ტექნიკურ საკითხებზე. საკონტაქტო: ${phone} (${seller}).`
        );
      }

      function renderAiBotStatusUI() {
        const toolbarAwayBtn = document.getElementById('toolbar-seller-away-toggle-btn');
        const toolbarAwayIcon = document.getElementById('toolbar-seller-away-icon');
        const toolbarAwayLabel = document.getElementById('toolbar-seller-away-label');
        if (toolbarAwayBtn && toolbarAwayIcon && toolbarAwayLabel) {
          if (aiBotConfig.sellerAway) {
            toolbarAwayBtn.className =
              'min-h-[36px] px-3 py-1 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-400 text-xs font-extrabold flex items-center gap-1.5 shadow-2xs active:scale-95 fast-transition cursor-pointer';
            toolbarAwayIcon.textContent = '🤖🌙';
            toolbarAwayLabel.textContent = 'საიტზე არ ვარ (ბოტი პასუხობს)';
          } else {
            toolbarAwayBtn.className =
              'min-h-[36px] px-3 py-1 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 border border-emerald-400 text-xs font-extrabold flex items-center gap-1.5 shadow-2xs active:scale-95 fast-transition cursor-pointer';
            toolbarAwayIcon.textContent = '🟢👨💼';
            toolbarAwayLabel.textContent = 'საიტზე ვარ (მე ვპასუხობ)';
          }
        }
      }

      async function fetchAiBotConfigFromServer() {
        try {
          const resp = await fetch('/api/ai-bot/config');
          if (resp.ok) {
            const data = await resp.json();
            if (data && data.ok && data.config) {
              aiBotConfig = Object.assign({}, DEFAULT_CLIENT_AI_BOT_CONFIG, data.config);
              saveAiBotConfigToLocal(aiBotConfig);
              renderAiBotStatusUI();
            }
          }
        } catch (e) {
          renderAiBotStatusUI();
        }
      }

      async function persistAiBotConfigToServer(showToastMsg = true) {
        aiBotConfig.enabled = aiBotConfig.mode !== 'off';
        saveAiBotConfigToLocal(aiBotConfig);
        renderAiBotStatusUI();
        try {
          const resp = await fetch('/api/ai-bot/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(aiBotConfig)
          });
          if (resp.ok) {
            const data = await resp.json();
            if (data && data.ok && data.config) {
              aiBotConfig = Object.assign({}, aiBotConfig, data.config);
              saveAiBotConfigToLocal(aiBotConfig);
              renderAiBotStatusUI();
            }
          }
        } catch (e) { }
      }

      function initAiBotStudioAndDrawerEvents() {
        const homeChatDrawer = document.getElementById('home-seller-chat-box');
        const floatingOpenChatBtn = document.getElementById('floating-open-chat-btn');
        const closeHomeDrawerBtn = document.getElementById('home-chat-close-drawer-btn');
        const toolbarAwayToggleBtn = document.getElementById('toolbar-seller-away-toggle-btn');

        function openHomeChatDrawer() {
          if (!homeChatDrawer) return;
          homeChatDrawer.classList.remove('hidden');
          renderAllChatWidgets();
          const inp = document.getElementById('home-chat-text-input');
          if (inp) setTimeout(() => inp.focus(), 120);
        }

        if (floatingOpenChatBtn) {
          floatingOpenChatBtn.addEventListener('click', () => {
            if (homeChatDrawer && !homeChatDrawer.classList.contains('hidden')) {
              homeChatDrawer.classList.add('hidden');
            } else {
              openHomeChatDrawer();
            }
          });
        }

        if (toolbarOpenChatBtn) {
          toolbarOpenChatBtn.addEventListener('click', () => {
            openHomeChatDrawer();
          });
        }

        if (closeHomeDrawerBtn && homeChatDrawer) {
          closeHomeDrawerBtn.addEventListener('click', () => {
            homeChatDrawer.classList.add('hidden');
          });
        }

        if (toolbarAwayToggleBtn) {
          toolbarAwayToggleBtn.addEventListener('click', () => {
            aiBotConfig.sellerAway = !aiBotConfig.sellerAway;
            if (aiBotConfig.sellerAway && aiBotConfig.mode === 'off') {
              aiBotConfig.mode = 'when_away';
              aiBotConfig.enabled = true;
            }
            persistAiBotConfigToServer(false);
            if (typeof showCpToast === 'function') {
              showCpToast(
                aiBotConfig.sellerAway
                  ? '🌙 ჩაირთო „საიტზე არ ვარ“ — კლიენტებს უპასუხებს თქვენი AI ბოტი!'
                  : '🟢 ჩაირთო „საიტზე ვარ“ — კლიენტებს თქვენ პასუხობთ!'
              );
            }
          });
        }

        document.querySelectorAll('[data-trigger-ai-reply-btn]').forEach((btn) => {
          btn.addEventListener('click', async () => {
            const targetSessionId =
              chatActiveRole === 'seller'
                ? chatSellerSelectedSessionId || chatCustomerSessionId
                : chatCustomerSessionId;
            btn.disabled = true;
            try {
              const resp = await fetch('/api/ai-bot/reply-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  sessionId: targetSessionId,
                  productId: activeModalProduct ? activeModalProduct.id : undefined
                })
              });
              if (resp.ok) {
                const d = await resp.json();
                if (d && d.ok) {
                  if (d.conversation && d.conversation.sessionId === chatCustomerSessionId) {
                    chatCustomerConversation = d.conversation;
                  }
                  if (Array.isArray(d.conversations)) {
                    chatAllConversations = d.conversations;
                  }
                  renderAllChatWidgets();
                }
              }
            } catch (e) { }
            btn.disabled = false;
          });
        });
      }

      bindChatWidgetEvents('home');
      bindChatWidgetEvents('modal');
      initAiBotStudioAndDrawerEvents();
      fetchChatStateFromServer();
      connectChatWebSocket();

      // =========================================================================
      // LIVE ON-PAGE VISUAL TEXT EDITOR (✏️ ტექსტების ხელით ჩასწორება პირდაპირ საიტზე)
      // =========================================================================
      let isLiveVisualEditActive = false;
      const toggleLiveEditBtn = document.getElementById('toggle-live-edit-btn');
      const toggleLiveEditLabel = document.getElementById('toggle-live-edit-label');
      const cpEnableVisualEditBtn = document.getElementById('cp-enable-visual-edit-from-panel-btn');

      const LIVE_EDITABLE_MAP = [
        { id: 'header-brand-name', key: 'brandName' },
        { id: 'footer-brand-name', key: 'brandName' },
        { id: 'nav-link-catalog', key: 'navCatalog' },
        { id: 'nav-link-karaoke', key: 'navKaraoke' },
        { id: 'nav-link-solar', key: 'navSolar' },
        { id: 'nav-link-service', key: 'navService' },
        { id: 'catalog-heading-title', key: 'catalogTitle' },
        { id: 'home-chat-title', key: 'chatTitle' },
        { id: 'home-chat-subtitle', key: 'chatSubtitle' },
        { id: 'serv-1-tag', key: 'serv1Tag' },
        { id: 'serv-1-title', key: 'serv1Title' },
        { id: 'serv-1-desc', key: 'serv1Desc' },
        { id: 'serv-2-tag', key: 'serv2Tag' },
        { id: 'serv-2-title', key: 'serv2Title' },
        { id: 'serv-2-desc', key: 'serv2Desc' },
        { id: 'serv-3-tag', key: 'serv3Tag' },
        { id: 'serv-3-title', key: 'serv3Title' },
        { id: 'serv-3-desc', key: 'serv3Desc' },
        { id: 'fb-banner-title', key: 'fbBannerTitle' },
        { id: 'fb-banner-subtitle', key: 'fbBannerSubtitle' },
        { id: 'fb-banner-btn-text', key: 'fbBannerBtn' },
        { id: 'footer-tagline-text', key: 'footerTagline' }
      ];

      function setLiveVisualEditMode(enable) {
        isLiveVisualEditActive = Boolean(enable);

        if (toggleLiveEditBtn && toggleLiveEditLabel) {
          if (isLiveVisualEditActive) {
            toggleLiveEditBtn.className =
              'min-h-[38px] px-3 py-1.5 rounded-xl bg-amber-500 text-zinc-950 border border-amber-600 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-sm ring-2 ring-amber-300 fast-transition';
            toggleLiveEditLabel.textContent = '✅ ჩასწორების დასრულება (შენახულია)';
          } else {
            toggleLiveEditBtn.className =
              'min-h-[38px] px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer fast-transition';
            toggleLiveEditLabel.textContent = 'ტექსტების ხელით ჩასწორება';
          }
        }

        LIVE_EDITABLE_MAP.forEach(({ id, key }) => {
          const el = document.getElementById(id);
          if (!el) return;
          if (isLiveVisualEditActive) {
            el.setAttribute('contenteditable', 'true');
            el.classList.add(
              'outline-2',
              'outline-dashed',
              'outline-amber-500',
              'bg-amber-50/70',
              'text-zinc-950',
              'rounded-lg',
              'px-1.5',
              'cursor-text'
            );
            if (!el.dataset.boundLiveEdit) {
              el.dataset.boundLiveEdit = '1';
              el.addEventListener('input', () => {
                const val = el.textContent.trim();
                if (val) {
                  storeSettings[key] = val;
                  saveStateEverywhere();
                }
              });
              el.addEventListener('click', (ev) => {
                if (isLiveVisualEditActive) {
                  ev.preventDefault();
                  ev.stopPropagation();
                }
              });
            }
          } else {
            el.removeAttribute('contenteditable');
            el.classList.remove(
              'outline-2',
              'outline-dashed',
              'outline-amber-500',
              'bg-amber-50/70',
              'text-zinc-950',
              'rounded-lg',
              'px-1.5',
              'cursor-text'
            );
          }
        });

        if (!isLiveVisualEditActive) {
          applyStoreSettingsToDOM();
        }
      }

      if (toggleLiveEditBtn) {
        toggleLiveEditBtn.addEventListener('click', () => {
          setLiveVisualEditMode(!isLiveVisualEditActive);
        });
      }

      if (cpEnableVisualEditBtn) {
        cpEnableVisualEditBtn.addEventListener('click', () => {
          closeControlPanel();
          setLiveVisualEditMode(true);
          showCpToast('დააწკაპუნეთ ნებისმიერ მონიშნულ წარწერაზე საიტზე და შეცვალეთ ტექსტი ხელით!');
        });
      }

      initUserAuthEngine();
      renderUserAuthUI();
      bindChatWidgetEvents('home');
      bindChatWidgetEvents('modal');
      renderAllChatWidgets();
      fetchChatStateFromServer();
      connectChatWebSocket();

      // 5s background poll to keep chat messages immediately synced across devices
      setInterval(() => {
        if (!document.hidden) fetchChatStateFromServer();
      }, 5000);

      // Initial Boot
      resetProductForm();
      applyLanguageToDOM();
      applyStoreSettingsToDOM();
      applyThemeColor(activeThemeColor, null, false);
      syncBakedStateTag();
      updateWishlistUI();
      initPagesNavigation();
      checkSharedProductUrlParam();

      // Fetch cloud-persisted store state (GitHub store-data.json) so all devices stay in instant sync
      async function fetchCloudStoreData() {
        const ts = Date.now();
        const token = getGithubCloudToken();

        // 1. Real-time GitHub API Raw endpoint (0-second cache delay across all devices)
        try {
          const apiHeaders = {
            Accept: 'application/vnd.github.v3.raw',
            'X-GitHub-Api-Version': '2022-11-28'
          };
          if (token) {
            apiHeaders.Authorization = `Bearer ${token}`;
          }
          const rApi = await fetch(
            `https://api.github.com/repos/${GH_REPO_SLUG}/contents/store-data.json?t=${ts}`,
            { headers: apiHeaders, cache: 'no-store' }
          );
          if (rApi.ok) {
            const data = await rApi.json();
            if (data && (data.hasSavedState || Array.isArray(data.productsList))) {
              return data;
            }
          }
        } catch (e) { }

        // 2. Fallback: GitHub Raw CDN with cache-buster
        try {
          const rRaw = await fetch(
            `https://raw.githubusercontent.com/${GH_REPO_SLUG}/main/store-data.json?t=${ts}`,
            { cache: 'no-store' }
          );
          if (rRaw.ok) {
            const data = await rRaw.json();
            if (data && (data.hasSavedState || Array.isArray(data.productsList))) {
              return data;
            }
          }
        } catch (e) { }

        // 3. Fallback: Same-origin /store-data.json
        try {
          const rLocalFile = await fetch(`/store-data.json?t=${ts}`, { cache: 'no-store' });
          if (rLocalFile.ok) {
            const data = await rLocalFile.json();
            if (data && (data.hasSavedState || Array.isArray(data.productsList))) {
              return data;
            }
          }
        } catch (e) { }

        return null;
      }

      async function syncInitialStateFromServer() {
        try {
          // Do not overwrite while inline product editor or control panel is actively open
          if (
            (modalInlineEditorPanel && !modalInlineEditorPanel.classList.contains('hidden')) ||
            (cpBackdrop && !cpBackdrop.classList.contains('hidden'))
          ) {
            isServerStateLoaded = true;
            return;
          }
          const serverData = await fetchCloudStoreData();
          if (serverData && (serverData.hasSavedState || serverData.imagesMap || Array.isArray(serverData.productsList))) {
            const localUpdatedAt = Number(localStorage.getItem('vv_store_updated_at') || 0);
            const serverUpdatedAt = Number(serverData.updatedAt || 0);
            // If this browser just saved newer edits locally within the last 2 minutes, keep local state & push to cloud
            if (localUpdatedAt > 0 && serverUpdatedAt > 0 && localUpdatedAt > serverUpdatedAt + 1000) {
              isServerStateLoaded = true;
              pushStoreStateToGithubNow();
              return;
            }
            if (serverData.storeSettings) {
              storeSettings = Object.assign({}, DEFAULT_SETTINGS, serverData.storeSettings);
            }
            if (serverData.themeColor) {
              activeThemeColor = serverData.themeColor;
            }

            let localHadUnsyncedBase64 = false;
            const localBackup = loadLocalImagesBackupMap();
            const srvMap = serverData.imagesMap || {};

            if (Array.isArray(serverData.productsList) && serverData.productsList.length > 0) {
              // Ensure every server product has its 5 slots populated from serverData.imagesMap if needed
              serverData.productsList.forEach((sp) => {
                ensureFiveImagesArray(sp);
                const mapSlots = Array.isArray(srvMap[sp.id]) ? srvMap[sp.id] : null;
                if (mapSlots) {
                  for (let i = 0; i < 5; i++) {
                    if (!sp.images[i] && mapSlots[i] && !(sp.closedFields && sp.closedFields[`photo_${i}`])) {
                      sp.images[i] = String(mapSlots[i]).trim();
                    }
                  }
                }
              });

              // Check if this browser has any local data:image/ base64 photos that were uploaded before cloud sync
              for (const localProd of productsList) {
                if (!localProd || !localProd.id) continue;
                const serverProd = serverData.productsList.find((sp) => sp.id === localProd.id);
                if (serverProd && Array.isArray(localProd.images)) {
                  // Preserve local closedFields if local product has them
                  if (localProd.closedFields && typeof localProd.closedFields === 'object') {
                    serverProd.closedFields = Object.assign({}, serverProd.closedFields || {}, localProd.closedFields);
                  }
                  for (let idx = 0; idx < 5; idx++) {
                    const cleanLocal =
                      (localProd.images[idx] || '').trim() ||
                      ((localBackup[localProd.id] && localBackup[localProd.id][idx]) || '').trim();
                    if (
                      cleanLocal &&
                      cleanLocal.startsWith('data:image/') &&
                      (!serverProd.images[idx] || !serverProd.images[idx].trim())
                    ) {
                      const uploadedUrl = await uploadDataUrlToServer(
                        cleanLocal,
                        `${localProd.id}_slot_${idx}`,
                        localProd.id,
                        idx
                      );
                      serverProd.images[idx] = uploadedUrl;
                      localHadUnsyncedBase64 = true;
                    }
                  }
                }
              }

              productsList = serverData.productsList;
            }

            productsList.forEach(ensureFiveImagesArray);
            ensureKaraokeIntroOnProducts(productsList);
            const syncedMap = buildCurrentImagesMap();
            saveLocalImagesBackupMap(syncedMap);

            try {
              localStorage.setItem('vv_store_products_v1', JSON.stringify(productsList));
              localStorage.setItem('vv_store_settings_v1', JSON.stringify(storeSettings));
              localStorage.setItem('vv_theme_color', activeThemeColor);
              if (serverData.updatedAt) {
                localStorage.setItem('vv_store_updated_at', String(serverData.updatedAt));
              }
            } catch (e) { }

            isServerStateLoaded = true;

            if (localHadUnsyncedBase64) {
              await saveStateEverywhere({ immediate: true });
            }

            applyStoreSettingsToDOM();
            applyLanguageToDOM();
            applyThemeColor(activeThemeColor, null, false);
            renderProducts();
            syncBakedStateTag();
            if (cpBackdrop && !cpBackdrop.classList.contains('hidden')) {
              renderCpProductsList();
            }
            checkSharedProductUrlParam();
            return;
          }
        } catch (err) {
          console.warn('Could not fetch cloud store-data.json on boot:', err);
        }
        isServerStateLoaded = true;
      }

      syncInitialStateFromServer();

      // Auto-refresh cloud state when returning to tab on phone or PC (if Control Panel and Inline Editor are closed)
      let lastCloudVisibilitySync = Date.now();
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && Date.now() - lastCloudVisibilitySync > 12000) {
          const isCpHidden = !cpBackdrop || cpBackdrop.classList.contains('hidden');
          const isMieHidden = !modalInlineEditorPanel || modalInlineEditorPanel.classList.contains('hidden');
          if (isCpHidden && isMieHidden) {
            lastCloudVisibilitySync = Date.now();
            syncInitialStateFromServer();
          }
        }
      });
    })();
  