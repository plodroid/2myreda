(() => {
// Central store configuration and demo catalog.
const CONFIG = {
  storeName: "MOMO Market",
  currency: "USD",
  locale: "en-US",
  freeShippingThreshold: 65,
  shippingFee: 5.9,
  assetDirectory: "./assets/products/",
  promoCodes: {
    DEMO10: { type: "percent", value: 10 },
    FREESHIP: { type: "shipping", value: 0 }
  }
};

const CATEGORIES = [
  { id: "all", icon: "✳", names: { en: "All finds", zh: "全部好物", id: "Semua", es: "Todo", fr: "Tout", de: "Alles", ar: "الكل" } },
  { id: "tech", icon: "🎧", names: { en: "Tech", zh: "数码科技", id: "Teknologi", es: "Tecnología", fr: "Tech", de: "Technik", ar: "تقنية" } },
  { id: "gaming", icon: "🎮", names: { en: "Gaming", zh: "游戏", id: "Gaming", es: "Gaming", fr: "Gaming", de: "Gaming", ar: "ألعاب" } },
  { id: "home", icon: "🏠", names: { en: "Home", zh: "家居", id: "Rumah", es: "Hogar", fr: "Maison", de: "Wohnen", ar: "المنزل" } },
  { id: "beauty", icon: "🫧", names: { en: "Beauty", zh: "美妆", id: "Kecantikan", es: "Belleza", fr: "Beauté", de: "Beauty", ar: "جمال" } },
  { id: "fashion", icon: "👟", names: { en: "Fashion", zh: "时尚", id: "Fashion", es: "Moda", fr: "Mode", de: "Mode", ar: "أزياء" } },
  { id: "accessories", icon: "👜", names: { en: "Accessories", zh: "配饰", id: "Aksesori", es: "Accesorios", fr: "Accessoires", de: "Accessoires", ar: "إكسسوارات" } },
  { id: "everyday", icon: "✨", names: { en: "Everyday", zh: "日常好物", id: "Sehari-hari", es: "Diario", fr: "Quotidien", de: "Alltag", ar: "يوميات" } }
];

const asset = (slug, view) => `${CONFIG.assetDirectory}${slug}_${view}.webp`;

const PRODUCTS = [
  {
    id: "p01", slug: "studio-headphones", category: "tech", price: 29.9, compareAtPrice: 49.9, badge: "Bestseller", rating: 4.9, reviews: 218, stock: 18, newest: 12, featured: true,
    name: { en: "Studio Wireless Headphones", zh: "无线头戴式耳机", id: "Headphone Nirkabel Studio", es: "Auriculares inalámbricos Studio", fr: "Casque sans fil Studio", de: "Studio-Wireless-Kopfhörer", ar: "سماعات رأس لاسلكية" },
    description: { en: "Big sound, soft ear cushions and a battery that keeps the playlist going. Your everyday audio upgrade.", zh: "沉浸式音效、柔软耳罩和持久续航，让音乐一直陪伴你。", id: "Suara mantap, bantalan telinga lembut, dan baterai tahan lama untuk menemani playlist-mu.", es: "Sonido potente, almohadillas suaves y batería para seguir con tu playlist.", fr: "Un son ample, des coussinets doux et une batterie qui suit toutes vos playlists.", de: "Satter Sound, weiche Ohrpolster und ausdauernder Akku für lange Playlists.", ar: "صوت غني ووسائد ناعمة وبطارية تدوم طوال يومك." },
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85", colors: ["#1d1d1d", "#e9ddd0", "#c4d2c9"], sizes: ["One size"], options: ["Black", "Cream", "Sage"]
  },
  {
    id: "p02", slug: "pocket-digital-camera", category: "tech", price: 44.5, compareAtPrice: 59.9, badge: "Hot", rating: 4.7, reviews: 96, stock: 11, newest: 11, featured: true,
    name: { en: "Pocket Digital Camera", zh: "便携数码相机", id: "Kamera Digital Saku", es: "Cámara digital de bolsillo", fr: "Appareil photo de poche", de: "Pocket-Digitalkamera", ar: "كاميرا رقمية صغيرة" },
    description: { en: "A tiny everyday camera for spontaneous snaps, weekend walks and keeping the little moments.", zh: "轻巧便携，随手记录周末散步和生活中的小瞬间。", id: "Kamera mungil untuk momen spontan, jalan-jalan akhir pekan, dan kenangan kecil.", es: "Una cámara compacta para fotos espontáneas y pequeños momentos.", fr: "Un petit appareil pour les photos spontanées et les jolis moments.", de: "Eine kleine Kamera für spontane Schnappschüsse und schöne Alltagsmomente.", ar: "كاميرا صغيرة للحظات العفوية وذكرياتك اليومية." },
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85", colors: ["#242424", "#d9d2c7"], sizes: ["One size"], options: ["Black", "Silver"]
  },
  {
    id: "p03", slug: "everyday-sneakers", category: "fashion", price: 34.0, compareAtPrice: 52.0, badge: "Deal", rating: 4.8, reviews: 143, stock: 24, newest: 10, featured: true,
    name: { en: "Everyday Color Pop Sneakers", zh: "撞色日常运动鞋", id: "Sneakers Color Pop", es: "Zapatillas Color Pop", fr: "Baskets Color Pop", de: "Color-Pop-Sneaker", ar: "حذاء رياضي بألوان مميزة" },
    description: { en: "A bold pop of color with a comfy everyday shape. Built for errands, city walks and doing your thing.", zh: "醒目配色搭配舒适鞋型，适合日常出行和城市漫步。", id: "Warna berani dengan bentuk nyaman untuk aktivitas harian dan jalan-jalan.", es: "Un toque de color y comodidad para tus planes de cada día.", fr: "Une touche de couleur et une forme confortable pour tous les jours.", de: "Ein Farbakzent mit bequemer Passform für jeden Tag.", ar: "لمسة لون جريئة وراحة تناسب يومك." },
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", colors: ["#ed4b34", "#f0eee8", "#1d1d1d"], sizes: ["36", "37", "38", "39", "40", "41", "42"], options: ["Red", "White", "Black"]
  },
  {
    id: "p04", slug: "mini-crossbody-bag", category: "accessories", price: 21.5, compareAtPrice: 32.0, badge: "Popular", rating: 4.8, reviews: 184, stock: 7, newest: 9, featured: true,
    name: { en: "Mini Crossbody Bag", zh: "迷你斜挎包", id: "Tas Selempang Mini", es: "Bolso bandolera mini", fr: "Mini sac bandoulière", de: "Mini-Umhängetasche", ar: "حقيبة كتف صغيرة" },
    description: { en: "Small bag, surprisingly big main-character energy. Room for the daily essentials and then some.", zh: "小巧外形，轻松收纳日常随身物品。", id: "Tas kecil dengan ruang untuk kebutuhan harian. Ringkas, praktis, dan keren.", es: "Pequeño por fuera, práctico por dentro. Para llevar lo imprescindible.", fr: "Petit format, belle capacité pour les essentiels du quotidien.", de: "Kompakt außen, praktisch innen — für alles Wichtige unterwegs.", ar: "حجم صغير ومساحة عملية لأغراضك الأساسية." },
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85", colors: ["#bd8a61", "#252525", "#e9d9c4"], sizes: ["One size"], options: ["Tan", "Black", "Cream"]
  },
  {
    id: "p05", slug: "ceramic-mug-set", category: "home", price: 16.0, compareAtPrice: 22.0, badge: null, rating: 4.6, reviews: 72, stock: 32, newest: 8, featured: false,
    name: { en: "Two-Piece Ceramic Mug Set", zh: "双只陶瓷马克杯", id: "Set Dua Cangkir Keramik", es: "Set de dos tazas de cerámica", fr: "Lot de deux mugs en céramique", de: "Keramikbecher-Set (2 Stück)", ar: "طقم كوبين سيراميك" },
    description: { en: "A pair of tactile ceramic mugs for slow mornings, late-night tea and your favorite desk setup.", zh: "一对质感陶瓷杯，陪伴悠闲早晨和夜晚热茶。", id: "Dua mug keramik untuk pagi santai, teh malam, dan meja favoritmu.", es: "Dos tazas de cerámica para mañanas tranquilas y noches de té.", fr: "Deux mugs en céramique pour les matins doux et les pauses thé.", de: "Zwei Keramikbecher für ruhige Morgen und späte Teestunden.", ar: "كوبان من السيراميك لصباح هادئ واستراحة شاي." },
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85", colors: ["#e5d8c6", "#8c9b8b"], sizes: ["Set of 2"], options: ["Oat", "Sage"]
  },
  {
    id: "p06", slug: "soft-glow-desk-lamp", category: "home", price: 25.9, compareAtPrice: 39.0, badge: "New", rating: 4.9, reviews: 39, stock: 16, newest: 15, featured: true,
    name: { en: "Soft Glow Desk Lamp", zh: "柔光桌面台灯", id: "Lampu Meja Soft Glow", es: "Lámpara de escritorio Soft Glow", fr: "Lampe de bureau Soft Glow", de: "Soft-Glow-Schreibtischlampe", ar: "مصباح مكتب بإضاءة ناعمة" },
    description: { en: "A warm little glow for focused work, cozy corners and late-night ideas.", zh: "温暖柔和的灯光，适合工作、阅读和舒适角落。", id: "Cahaya hangat untuk bekerja, membaca, dan sudut ruangan yang nyaman.", es: "Una luz cálida para trabajar, leer y crear rincones acogedores.", fr: "Une lumière douce pour travailler et créer un coin chaleureux.", de: "Warmes Licht für konzentriertes Arbeiten und gemütliche Ecken.", ar: "إضاءة دافئة للعمل والقراءة والزوايا المريحة." },
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85", colors: ["#ddc7a2", "#252525"], sizes: ["One size"], options: ["Sand", "Black"]
  },
  {
    id: "p07", slug: "daily-glow-serum", category: "beauty", price: 18.5, compareAtPrice: 27.0, badge: "Trending", rating: 4.7, reviews: 125, stock: 19, newest: 7, featured: false,
    name: { en: "Daily Glow Serum", zh: "每日焕亮精华", id: "Serum Daily Glow", es: "Sérum Daily Glow", fr: "Sérum Daily Glow", de: "Daily-Glow-Serum", ar: "سيروم الإشراقة اليومية" },
    description: { en: "A lightweight, feel-good skincare pick for a fresh, hydrated-looking finish.", zh: "轻盈好吸收，为肌肤带来清爽水润感。", id: "Pilihan skincare ringan untuk tampilan kulit yang terasa segar dan terhidrasi.", es: "Un sérum ligero para una piel con aspecto fresco e hidratado.", fr: "Un soin léger pour une peau fraîche et confortable.", de: "Eine leichte Pflege für ein frisches, hydratisiert wirkendes Hautgefühl.", ar: "تركيبة خفيفة لبشرة تبدو منتعشة ومرطبة." },
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85", colors: ["#e7c9b8"], sizes: ["30 ml"], options: ["30 ml"]
  },
  {
    id: "p08", slug: "wireless-earbuds", category: "tech", price: 23.9, compareAtPrice: 35.0, badge: "Bestseller", rating: 4.8, reviews: 311, stock: 42, newest: 6, featured: true,
    name: { en: "Everyday Wireless Earbuds", zh: "日常无线耳机", id: "Earbuds Nirkabel Harian", es: "Auriculares inalámbricos diarios", fr: "Écouteurs sans fil du quotidien", de: "Alltags-Wireless-Earbuds", ar: "سماعات أذن لاسلكية يومية" },
    description: { en: "Pocket-sized sound for commutes, calls and getting in the zone.", zh: "小巧便携，通勤、通话和专注时刻都适用。", id: "Suara ringkas untuk perjalanan, panggilan, dan fokus.", es: "Sonido compacto para trayectos, llamadas y concentración.", fr: "Un son compact pour les trajets, les appels et la concentration.", de: "Kompakter Sound für unterwegs, Telefonate und Fokus.", ar: "صوت بحجم صغير للتنقل والمكالمات والتركيز." },
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=85", colors: ["#f0eee8", "#242424", "#d7c6eb"], sizes: ["One size"], options: ["White", "Black", "Lilac"]
  },
  {
    id: "p09", slug: "portable-bluetooth-speaker", category: "tech", price: 19.9, compareAtPrice: 29.9, badge: "Deal", rating: 4.6, reviews: 88, stock: 26, newest: 5, featured: false,
    name: { en: "Portable Bluetooth Speaker", zh: "便携蓝牙音箱", id: "Speaker Bluetooth Portabel", es: "Altavoz Bluetooth portátil", fr: "Enceinte Bluetooth portable", de: "Tragbarer Bluetooth-Lautsprecher", ar: "مكبر صوت بلوتوث محمول" },
    description: { en: "A grab-and-go speaker for kitchen dance breaks, picnics and spontaneous playlists.", zh: "轻松带走的音箱，适合野餐和随时播放喜欢的音乐。", id: "Speaker praktis untuk sesi joget di dapur, piknik, dan playlist spontan.", es: "Un altavoz para llevar a cualquier plan y poner música al momento.", fr: "Une enceinte à emporter pour les pique-niques et les playlists improvisées.", de: "Ein Lautsprecher für Picknicks, spontane Playlists und Küchenpartys.", ar: "مكبر صوت سهل الحمل للنزهات والموسيقى في أي مكان." },
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85", colors: ["#252525", "#e2b7a4"], sizes: ["One size"], options: ["Black", "Peach"]
  },
  {
    id: "p10", slug: "retro-digital-watch", category: "accessories", price: 14.5, compareAtPrice: 21.0, badge: null, rating: 4.5, reviews: 61, stock: 28, newest: 4, featured: false,
    name: { en: "Retro Digital Watch", zh: "复古电子手表", id: "Jam Digital Retro", es: "Reloj digital retro", fr: "Montre numérique rétro", de: "Retro-Digitaluhr", ar: "ساعة رقمية بطابع كلاسيكي" },
    description: { en: "A clean retro look with an easy everyday fit. The little detail that finishes the outfit.", zh: "简洁复古外观，轻松搭配日常穿搭。", id: "Tampilan retro simpel yang mudah dipadukan dengan gaya harian.", es: "Un toque retro sencillo para completar tu look diario.", fr: "Une touche rétro discrète pour finir une tenue.", de: "Ein cleaner Retro-Look als kleines Detail für dein Outfit.", ar: "لمسة كلاسيكية بسيطة تكمل إطلالتك اليومية." },
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85", colors: ["#c5b08e", "#242424"], sizes: ["One size"], options: ["Gold", "Black"]
  },
  {
    id: "p11", slug: "mechanical-keyboard", category: "gaming", price: 39.0, compareAtPrice: 55.0, badge: "Hot", rating: 4.9, reviews: 204, stock: 13, newest: 3, featured: true,
    name: { en: "Compact Mechanical Keyboard", zh: "紧凑机械键盘", id: "Keyboard Mekanis Compact", es: "Teclado mecánico compacto", fr: "Clavier mécanique compact", de: "Kompakte mechanische Tastatur", ar: "لوحة مفاتيح ميكانيكية صغيرة" },
    description: { en: "A compact desk companion with tactile keys for gaming, work and late-night builds.", zh: "紧凑布局与清晰手感，适合游戏、办公和桌面搭配。", id: "Teman meja ringkas dengan tombol taktil untuk gaming, kerja, dan setup malam.", es: "Teclas táctiles y formato compacto para jugar y trabajar.", fr: "Des touches tactiles dans un format compact pour jouer et travailler.", de: "Kompaktes Format und taktile Tasten für Gaming und Arbeit.", ar: "تصميم صغير ومفاتيح ملموسة للألعاب والعمل." },
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85", colors: ["#e9e1d5", "#252525"], sizes: ["One size"], options: ["Cream", "Black"]
  },
  {
    id: "p12", slug: "soft-puffer-jacket", category: "fashion", price: 48.0, compareAtPrice: 69.0, badge: "New", rating: 4.7, reviews: 52, stock: 9, newest: 14, featured: false,
    name: { en: "Cloud Soft Puffer Jacket", zh: "云感轻暖羽绒外套", id: "Jaket Puffer Cloud Soft", es: "Chaqueta acolchada Cloud Soft", fr: "Doudoune Cloud Soft", de: "Cloud-Soft-Pufferjacke", ar: "سترة مبطنة ناعمة" },
    description: { en: "A lightweight layer with a cozy oversized feel for colder days and long walks.", zh: "轻盈保暖的宽松外套，适合凉爽天气和散步。", id: "Lapisan ringan dengan siluet longgar yang nyaman untuk hari dingin.", es: "Una capa ligera y cómoda para días frescos y paseos largos.", fr: "Une couche légère et cosy pour les journées fraîches.", de: "Eine leichte, gemütliche Schicht für kalte Tage und lange Spaziergänge.", ar: "طبقة خفيفة ومريحة للأيام الباردة والمشي الطويل." },
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85", colors: ["#d9d5cc", "#252525", "#d6b5a4"], sizes: ["XS", "S", "M", "L", "XL"], options: ["Stone", "Black", "Rose"]
  }
];

function localImages(product) {
  return {
    front: asset(product.slug, "front"),
    back: asset(product.slug, "back"),
    detail: asset(product.slug, "detail")
  };
}

function getText(value, lang = "en") {
  if (value && typeof value === "object") return value[lang] || value.en || Object.values(value)[0] || "";
  return value ?? "";
}

// Shared namespace for the classic-script, no-build setup.
window.MOMOData = { CONFIG, CATEGORIES, PRODUCTS, localImages, getText };

})();
