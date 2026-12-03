(() => {
// Local UI copy. No translation APIs or runtime network calls.
const LANGUAGES = {
  en: { locale: "en-US", dir: "ltr", label: "English" },
  zh: { locale: "zh-CN", dir: "ltr", label: "简体中文" },
  id: { locale: "id-ID", dir: "ltr", label: "Bahasa Indonesia" },
  es: { locale: "es-ES", dir: "ltr", label: "Español" },
  fr: { locale: "fr-FR", dir: "ltr", label: "Français" },
  de: { locale: "de-DE", dir: "ltr", label: "Deutsch" },
  ar: { locale: "ar", dir: "rtl", label: "العربية" }
};

const COPY = {
  en: {
    promoLine: "BLACK FRIDAY IS ON · UP TO 70% OFF · LITTLE FINDS, BIG DEALS",
    shop: "Shop", flashDeals: "⚡ Flash deals", navNote: "Good stuff. No big fuss.", shippingNote: "Free shipping over $65",
    language: "Language", searchPlaceholder: "Search gadgets, home, style & more", heroEyebrow: "THE BIGGEST LITTLE SALE",
    heroLineOne: "BLACK", heroLineTwo: "FRIDAY.", heroBody: "The stuff you didn't know you needed. The prices you'll tell your group chat about.",
    shopDeals: "Shop the deals", browseByMood: "PICK YOUR MOOD", shopByCategory: "Shop by category", categoryAside: "A little bit of everything.",
    freshPicks: "FRESH PICKS, JUST FOR YOU", allTheGoodStuff: "All the good stuff", filter: "Filter", sortBy: "Sort by",
    featured: "Featured", priceLowHigh: "Price: low to high", priceHighLow: "Price: high to low", newest: "Newest",
    finds: "finds", nothingHere: "No finds this time.", tryAnother: "Try another search or clear your filters.", clearFilters: "Clear filters",
    endlessGoodies: "THE GOODIES KEEP GOING", footerTagline: "Tiny finds. Big energy.", demoNotice: "Demo store · no real orders or payments",
    quickView: "QUICK VIEW", addToBag: "Add to bag", addedToBag: "Added to your bag", savedItem: "Saved to wishlist", removedItem: "Removed from wishlist",
    bag: "Your bag", wishlist: "Your wishlist", emptyBag: "Your bag is taking a breather.", emptyWishlist: "No saved finds yet.",
    emptyBagBody: "A good find is just one click away.", emptyWishlistBody: "Tap the heart on anything you like.", startShopping: "Keep browsing",
    subtotal: "Subtotal", shipping: "Shipping", free: "FREE", total: "Total", checkout: "Checkout", remove: "Remove",
    freeShipMore: "Add {amount} for free shipping", freeShipUnlocked: "You unlocked free shipping ✳", promoPlaceholder: "Promo code",
    apply: "Apply", invalidPromo: "That code didn't work. Try DEMO10 or FREESHIP.", promoApplied: "Code applied!", demoPayment: "Demo checkout · no real payment",
    close: "Close", size: "Size", color: "Color", quantity: "Quantity", details: "A good pick for everyday life.", materials: "Details vary by product. This is a visual demo.",
    filters: "Filters", category: "Category", priceRange: "Price range", minPrice: "Min price", maxPrice: "Max price",
    onlyAvailable: "In stock only", reset: "Reset", showResults: "Show results", price: "Price", rating: "Rating",
    checkoutTitle: "One last little thing", checkoutIntro: "This is a simulated checkout for the demo.", fullName: "Full name", email: "Email address",
    address: "Street address", city: "City", cardNumber: "Card number", expiry: "Expiry", cvc: "CVC", cardName: "Name on card",
    useDemoCard: "Use demo card", placeOrder: "Place demo order", cancel: "Go back", required: "Please complete this field.",
    invalidEmail: "Enter a valid email address.", invalidCard: "Enter a valid card number.", invalidExpiry: "Use a future MM/YY expiry.",
    invalidCvc: "Enter a valid CVC.", processing: "Processing demo payment…", orderSuccess: "Order demo complete!", orderNumber: "Demo order number",
    orderBody: "No payment was taken and nothing will be shipped. Your cart has been cleared.", continueShopping: "Back to the shop",
    paymentDeclined: "Demo card declined. Try another test number.", useDemoCard: "Use demo card", demoCardHint: "Test card: 4242 4242 4242 4242",
    searchResults: "Search results", allCategories: "All categories", newTag: "NEW", saleTag: "SALE", popularTag: "POPULAR", unavailable: "Out of stock"
  },
  zh: {
    promoLine: "黑色星期五开启 · 最高 7 折 · 好物惊喜价", shop: "逛商城", flashDeals: "⚡ 限时特惠", navNote: "好东西，轻松逛。", shippingNote: "满 $65 免运费",
    language: "语言", searchPlaceholder: "搜索好物…", heroEyebrow: "年度超值小惊喜", heroLineOne: "BLACK", heroLineTwo: "FRIDAY.", heroBody: "发现意想不到的好物，价格也让你的朋友惊喜。",
    shopDeals: "立即抢购", browseByMood: "挑选你的喜好", shopByCategory: "按分类选购", categoryAside: "总有一款适合你。",
    freshPicks: "为你精选", allTheGoodStuff: "好物都在这里", filter: "筛选", sortBy: "排序", featured: "精选", priceLowHigh: "价格从低到高", priceHighLow: "价格从高到低", newest: "最新",
    finds: "件好物", nothingHere: "暂时没有找到好物。", tryAnother: "试试其他搜索词或清除筛选。", clearFilters: "清除筛选", endlessGoodies: "更多好物等你发现",
    footerTagline: "小小好物，大大惊喜。", demoNotice: "演示商城 · 不会产生真实订单或付款", quickView: "快速查看", addToBag: "加入购物袋",
    addedToBag: "已加入购物袋", savedItem: "已加入心愿单", removedItem: "已从心愿单移除", bag: "购物袋", wishlist: "心愿单",
    emptyBag: "购物袋正在等待好物。", emptyWishlist: "还没有收藏的好物。", emptyBagBody: "只需轻轻一点，就能发现好物。", emptyWishlistBody: "点击商品上的爱心即可收藏。",
    startShopping: "继续逛逛", subtotal: "小计", shipping: "运费", free: "免费", total: "合计", checkout: "结算", remove: "移除",
    freeShipMore: "再买 {amount} 即可免运费", freeShipUnlocked: "已解锁免运费 ✳", promoPlaceholder: "优惠码", apply: "使用", invalidPromo: "优惠码无效。试试 DEMO10 或 FREESHIP。", promoApplied: "优惠码已使用！",
    demoPayment: "演示结算 · 不会真实扣款", close: "关闭", size: "尺码", color: "颜色", quantity: "数量", details: "适合日常使用的好物。", materials: "具体信息因商品而异，此处为视觉演示。",
    filters: "筛选条件", category: "分类", priceRange: "价格范围", minPrice: "最低价", maxPrice: "最高价", onlyAvailable: "仅显示有货", reset: "重置", showResults: "显示结果",
    price: "价格", rating: "评分", checkoutTitle: "最后一步", checkoutIntro: "这是一个模拟结账流程。", fullName: "姓名", email: "电子邮箱", address: "街道地址", city: "城市",
    cardNumber: "银行卡号", expiry: "有效期", cvc: "安全码", cardName: "持卡人姓名", useDemoCard: "填入测试卡", placeOrder: "提交演示订单", cancel: "返回",
    required: "请填写此项。", invalidEmail: "请输入有效的邮箱。", invalidCard: "请输入有效的卡号。", invalidExpiry: "请输入未来的 MM/YY 有效期。", invalidCvc: "请输入有效的安全码。",
    processing: "正在模拟付款…", orderSuccess: "演示订单已完成！", orderNumber: "演示订单号", orderBody: "未收取任何费用，也不会寄送商品。购物袋已清空。", continueShopping: "返回商城",
    paymentDeclined: "测试卡被拒绝，请使用其他测试卡。", useDemoCard: "填入测试卡", demoCardHint: "测试卡：4242 4242 4242 4242", searchResults: "搜索结果", allCategories: "全部分类",
    newTag: "新品", saleTag: "促销", popularTag: "热门", unavailable: "暂时缺货"
  },
  id: {
    promoLine: "BLACK FRIDAY DIMULAI · DISKON HINGGA 70% · TEMUAN KECIL, DEAL BESAR", shop: "Belanja", flashDeals: "⚡ Promo kilat", navNote: "Barang bagus, tanpa ribet.", shippingNote: "Gratis ongkir di atas $65",
    language: "Bahasa", searchPlaceholder: "Cari gadget, rumah, gaya, dan lainnya", heroEyebrow: "SALE KECIL, KEJUTAN BESAR", heroLineOne: "BLACK", heroLineTwo: "FRIDAY.", heroBody: "Barang yang belum kamu tahu kamu butuhkan. Harga yang wajib kamu ceritakan ke grup chat.",
    shopDeals: "Lihat promo", browseByMood: "PILIH SUKAMU", shopByCategory: "Belanja per kategori", categoryAside: "Ada sedikit dari semuanya.",
    freshPicks: "PILIHAN SEGAR UNTUKMU", allTheGoodStuff: "Semua barang seru", filter: "Filter", sortBy: "Urutkan", featured: "Pilihan", priceLowHigh: "Harga: terendah", priceHighLow: "Harga: tertinggi", newest: "Terbaru",
    finds: "produk", nothingHere: "Belum ada barang yang cocok.", tryAnother: "Coba kata lain atau hapus filter.", clearFilters: "Hapus filter", endlessGoodies: "MASIH BANYAK TEMUAN SERU",
    footerTagline: "Temuan kecil. Energi besar.", demoNotice: "Toko demo · tidak ada pesanan atau pembayaran nyata", quickView: "LIHAT CEPAT", addToBag: "Tambah ke tas",
    addedToBag: "Ditambahkan ke tas", savedItem: "Disimpan ke wishlist", removedItem: "Dihapus dari wishlist", bag: "Tas belanja", wishlist: "Wishlist",
    emptyBag: "Tas belanjamu masih kosong.", emptyWishlist: "Belum ada produk tersimpan.", emptyBagBody: "Temuan bagus tinggal satu klik lagi.", emptyWishlistBody: "Ketuk ikon hati pada produk yang kamu suka.",
    startShopping: "Lanjut belanja", subtotal: "Subtotal", shipping: "Ongkir", free: "GRATIS", total: "Total", checkout: "Checkout", remove: "Hapus",
    freeShipMore: "Tambah {amount} untuk gratis ongkir", freeShipUnlocked: "Kamu dapat gratis ongkir ✳", promoPlaceholder: "Kode promo", apply: "Pakai",
    invalidPromo: "Kode tidak cocok. Coba DEMO10 atau FREESHIP.", promoApplied: "Kode berhasil dipakai!", demoPayment: "Checkout demo · pembayaran disimulasikan",
    close: "Tutup", size: "Ukuran", color: "Warna", quantity: "Jumlah", details: "Pilihan seru untuk sehari-hari.", materials: "Detail berbeda untuk tiap produk. Ini hanya demo visual.",
    filters: "Filter", category: "Kategori", priceRange: "Rentang harga", minPrice: "Harga min.", maxPrice: "Harga maks.", onlyAvailable: "Hanya stok tersedia", reset: "Atur ulang", showResults: "Tampilkan hasil",
    price: "Harga", rating: "Rating", checkoutTitle: "Satu langkah lagi", checkoutIntro: "Ini adalah checkout simulasi untuk demo.", fullName: "Nama lengkap", email: "Alamat email", address: "Alamat jalan", city: "Kota",
    cardNumber: "Nomor kartu", expiry: "Kedaluwarsa", cvc: "CVC", cardName: "Nama di kartu", useDemoCard: "Isi kartu demo", placeOrder: "Buat pesanan demo", cancel: "Kembali",
    required: "Kolom ini wajib diisi.", invalidEmail: "Masukkan email yang valid.", invalidCard: "Masukkan nomor kartu yang valid.", invalidExpiry: "Gunakan tanggal MM/YY di masa depan.", invalidCvc: "Masukkan CVC yang valid.",
    processing: "Memproses pembayaran demo…", orderSuccess: "Pesanan demo selesai!", orderNumber: "Nomor pesanan demo", orderBody: "Tidak ada pembayaran dan barang tidak dikirim. Tas belanjamu sudah dikosongkan.", continueShopping: "Kembali belanja",
    paymentDeclined: "Kartu demo ditolak. Coba nomor tes lain.", useDemoCard: "Isi kartu demo", demoCardHint: "Kartu tes: 4242 4242 4242 4242", searchResults: "Hasil pencarian", allCategories: "Semua kategori",
    newTag: "BARU", saleTag: "PROMO", popularTag: "POPULER", unavailable: "Stok habis"
  },
  es: {
    promoLine: "BLACK FRIDAY ACTIVO · HASTA 70% DTO. · PEQUEÑOS HALLAZGOS, GRANDES PRECIOS", shop: "Tienda", flashDeals: "⚡ Ofertas flash", navNote: "Cosas geniales, sin complicaciones.", shippingNote: "Envío gratis desde $65",
    language: "Idioma", searchPlaceholder: "Busca entre miles de hallazgos", heroEyebrow: "LA GRAN OFERTA PEQUEÑA", heroLineOne: "BLACK", heroLineTwo: "FRIDAY.", heroBody: "Cosas que no sabías que necesitabas. Precios que compartirás en tu grupo.",
    shopDeals: "Ver ofertas", browseByMood: "ELIGE TU ESTILO", shopByCategory: "Compra por categoría", categoryAside: "Un poco de todo.",
    freshPicks: "NOVEDADES PARA TI", allTheGoodStuff: "Todo lo bueno", filter: "Filtrar", sortBy: "Ordenar", featured: "Destacados", priceLowHigh: "Precio: menor a mayor", priceHighLow: "Precio: mayor a menor", newest: "Más recientes",
    finds: "productos", nothingHere: "No hay resultados.", tryAnother: "Prueba otra búsqueda o elimina los filtros.", clearFilters: "Borrar filtros", endlessGoodies: "LOS BUENOS HALLAZGOS SIGUEN",
    footerTagline: "Pequeños hallazgos. Mucha energía.", demoNotice: "Tienda demo · sin pedidos ni pagos reales", quickView: "VISTA RÁPIDA", addToBag: "Añadir a la bolsa",
    addedToBag: "Añadido a la bolsa", savedItem: "Guardado en favoritos", removedItem: "Eliminado de favoritos", bag: "Tu bolsa", wishlist: "Favoritos",
    emptyBag: "Tu bolsa está descansando.", emptyWishlist: "Todavía no guardaste nada.", emptyBagBody: "Tu próximo hallazgo está a un clic.", emptyWishlistBody: "Pulsa el corazón de lo que te guste.",
    startShopping: "Seguir comprando", subtotal: "Subtotal", shipping: "Envío", free: "GRATIS", total: "Total", checkout: "Pagar", remove: "Quitar",
    freeShipMore: "Añade {amount} para envío gratis", freeShipUnlocked: "Has desbloqueado el envío gratis ✳", promoPlaceholder: "Código promocional", apply: "Aplicar",
    invalidPromo: "Código no válido. Prueba DEMO10 o FREESHIP.", promoApplied: "¡Código aplicado!", demoPayment: "Pago demo · no se realiza ningún cobro",
    close: "Cerrar", size: "Talla", color: "Color", quantity: "Cantidad", details: "Una buena elección para cada día.", materials: "Los detalles varían según el producto. Es una demo visual.",
    filters: "Filtros", category: "Categoría", priceRange: "Rango de precio", minPrice: "Precio mín.", maxPrice: "Precio máx.", onlyAvailable: "Solo disponibles", reset: "Restablecer", showResults: "Ver resultados",
    price: "Precio", rating: "Valoración", checkoutTitle: "Un último paso", checkoutIntro: "Este checkout está simulado para la demo.", fullName: "Nombre completo", email: "Correo electrónico", address: "Dirección", city: "Ciudad",
    cardNumber: "Número de tarjeta", expiry: "Caducidad", cvc: "CVC", cardName: "Nombre en la tarjeta", useDemoCard: "Usar tarjeta demo", placeOrder: "Crear pedido demo", cancel: "Volver",
    required: "Completa este campo.", invalidEmail: "Introduce un correo válido.", invalidCard: "Introduce una tarjeta válida.", invalidExpiry: "Usa una fecha MM/AA futura.", invalidCvc: "Introduce un CVC válido.",
    processing: "Procesando pago demo…", orderSuccess: "¡Pedido demo completado!", orderNumber: "Número de pedido demo", orderBody: "No se ha cobrado nada ni se enviará ningún producto. Tu bolsa está vacía.", continueShopping: "Volver a la tienda",
    paymentDeclined: "Tarjeta demo rechazada. Prueba otro número de test.", useDemoCard: "Usar tarjeta demo", demoCardHint: "Tarjeta de prueba: 4242 4242 4242 4242", searchResults: "Resultados", allCategories: "Todas las categorías",
    newTag: "NUEVO", saleTag: "OFERTA", popularTag: "POPULAR", unavailable: "Agotado"
  },
  fr: {
    promoLine: "BLACK FRIDAY · JUSQU'À -70 % · PETITES TROUVAILLES, GROSSES OFFRES", shop: "Boutique", flashDeals: "⚡ Bons plans", navNote: "De belles trouvailles, sans chichi.", shippingNote: "Livraison offerte dès 65 $",
    language: "Langue", searchPlaceholder: "Rechercher parmi les trouvailles", heroEyebrow: "LA PETITE GRANDE VENTE", heroLineOne: "BLACK", heroLineTwo: "FRIDAY.", heroBody: "Les objets dont vous ne saviez pas avoir besoin. Des prix à partager avec vos proches.",
    shopDeals: "Voir les offres", browseByMood: "CHOISISSEZ VOTRE ENVIE", shopByCategory: "Acheter par catégorie", categoryAside: "Un peu de tout.",
    freshPicks: "NOS NOUVEAUTÉS POUR VOUS", allTheGoodStuff: "Toutes les bonnes trouvailles", filter: "Filtrer", sortBy: "Trier", featured: "À la une", priceLowHigh: "Prix croissant", priceHighLow: "Prix décroissant", newest: "Nouveautés",
    finds: "articles", nothingHere: "Aucun résultat pour le moment.", tryAnother: "Essayez une autre recherche ou effacez les filtres.", clearFilters: "Effacer les filtres", endlessGoodies: "LES TROUVAILLES CONTINUENT",
    footerTagline: "Petites trouvailles. Grande énergie.", demoNotice: "Boutique démo · aucune commande ni aucun paiement réel", quickView: "APERÇU RAPIDE", addToBag: "Ajouter au panier",
    addedToBag: "Ajouté au panier", savedItem: "Ajouté aux favoris", removedItem: "Retiré des favoris", bag: "Votre panier", wishlist: "Vos favoris",
    emptyBag: "Votre panier prend une pause.", emptyWishlist: "Aucun favori pour le moment.", emptyBagBody: "Votre prochaine trouvaille est à un clic.", emptyWishlistBody: "Touchez le cœur sur un article pour le garder.",
    startShopping: "Continuer mes achats", subtotal: "Sous-total", shipping: "Livraison", free: "OFFERTE", total: "Total", checkout: "Commander", remove: "Retirer",
    freeShipMore: "Ajoutez {amount} pour la livraison offerte", freeShipUnlocked: "Livraison offerte débloquée ✳", promoPlaceholder: "Code promo", apply: "Appliquer",
    invalidPromo: "Code invalide. Essayez DEMO10 ou FREESHIP.", promoApplied: "Code appliqué !", demoPayment: "Paiement démo · aucun débit réel",
    close: "Fermer", size: "Taille", color: "Couleur", quantity: "Quantité", details: "Une belle trouvaille pour tous les jours.", materials: "Les détails varient selon l'article. Ceci est une démo visuelle.",
    filters: "Filtres", category: "Catégorie", priceRange: "Fourchette de prix", minPrice: "Prix min.", maxPrice: "Prix max.", onlyAvailable: "En stock uniquement", reset: "Réinitialiser", showResults: "Afficher les résultats",
    price: "Prix", rating: "Note", checkoutTitle: "Encore une petite étape", checkoutIntro: "Le paiement est simulé pour cette démo.", fullName: "Nom complet", email: "Adresse e-mail", address: "Adresse", city: "Ville",
    cardNumber: "Numéro de carte", expiry: "Expiration", cvc: "CVC", cardName: "Nom sur la carte", useDemoCard: "Utiliser une carte démo", placeOrder: "Créer la commande démo", cancel: "Retour",
    required: "Ce champ est obligatoire.", invalidEmail: "Saisissez une adresse e-mail valide.", invalidCard: "Saisissez un numéro de carte valide.", invalidExpiry: "Utilisez une date MM/AA future.", invalidCvc: "Saisissez un CVC valide.",
    processing: "Simulation du paiement…", orderSuccess: "Commande démo terminée !", orderNumber: "Numéro de commande démo", orderBody: "Aucun paiement n'a été effectué et rien ne sera expédié. Votre panier a été vidé.", continueShopping: "Retour à la boutique",
    paymentDeclined: "Carte de test refusée. Essayez un autre numéro.", useDemoCard: "Utiliser une carte démo", demoCardHint: "Carte de test : 4242 4242 4242 4242", searchResults: "Résultats", allCategories: "Toutes les catégories",
    newTag: "NOUVEAU", saleTag: "PROMO", popularTag: "POPULAIRE", unavailable: "Épuisé"
  },
  de: {
    promoLine: "BLACK FRIDAY LÄUFT · BIS ZU 70 % RABATT · KLEINE FINDS, GROSSE DEALS", shop: "Shop", flashDeals: "⚡ Blitzangebote", navNote: "Gute Sachen. Ganz unkompliziert.", shippingNote: "Kostenloser Versand ab $65",
    language: "Sprache", searchPlaceholder: "Über 10.000 gute Finds durchsuchen", heroEyebrow: "DER KLEINE GROSSE SALE", heroLineOne: "BLACK", heroLineTwo: "FRIDAY.", heroBody: "Dinge, von denen du noch nicht wusstest, dass du sie brauchst. Preise für deinen Gruppenchat.",
    shopDeals: "Deals entdecken", browseByMood: "WÄHLE DEINEN VIBE", shopByCategory: "Nach Kategorie shoppen", categoryAside: "Von allem ein bisschen.",
    freshPicks: "FRISCHE PICKS FÜR DICH", allTheGoodStuff: "Alles Gute auf einen Blick", filter: "Filter", sortBy: "Sortieren", featured: "Highlights", priceLowHigh: "Preis: aufsteigend", priceHighLow: "Preis: absteigend", newest: "Neueste",
    finds: "Artikel", nothingHere: "Hier gibt es gerade nichts.", tryAnother: "Versuch eine andere Suche oder setz die Filter zurück.", clearFilters: "Filter löschen", endlessGoodies: "ES WARTEN NOCH MEHR FINDS",
    footerTagline: "Kleine Finds. Große Energie.", demoNotice: "Demo-Shop · keine echten Bestellungen oder Zahlungen", quickView: "SCHNELLANSICHT", addToBag: "In den Warenkorb",
    addedToBag: "Zum Warenkorb hinzugefügt", savedItem: "Auf der Merkliste gespeichert", removedItem: "Von der Merkliste entfernt", bag: "Dein Warenkorb", wishlist: "Deine Merkliste",
    emptyBag: "Dein Warenkorb macht gerade Pause.", emptyWishlist: "Noch keine gespeicherten Finds.", emptyBagBody: "Dein nächster Fund ist nur einen Klick entfernt.", emptyWishlistBody: "Tippe auf das Herz bei einem Produkt.",
    startShopping: "Weiter shoppen", subtotal: "Zwischensumme", shipping: "Versand", free: "KOSTENLOS", total: "Gesamt", checkout: "Zur Kasse", remove: "Entfernen",
    freeShipMore: "Noch {amount} bis zum kostenlosen Versand", freeShipUnlocked: "Kostenloser Versand freigeschaltet ✳", promoPlaceholder: "Gutscheincode", apply: "Einlösen",
    invalidPromo: "Code ungültig. Versuch DEMO10 oder FREESHIP.", promoApplied: "Code angewendet!", demoPayment: "Demo-Kasse · keine echte Zahlung",
    close: "Schließen", size: "Größe", color: "Farbe", quantity: "Menge", details: "Ein guter Fund für jeden Tag.", materials: "Details unterscheiden sich je nach Produkt. Dies ist eine visuelle Demo.",
    filters: "Filter", category: "Kategorie", priceRange: "Preisspanne", minPrice: "Mindestpreis", maxPrice: "Höchstpreis", onlyAvailable: "Nur auf Lager", reset: "Zurücksetzen", showResults: "Ergebnisse anzeigen",
    price: "Preis", rating: "Bewertung", checkoutTitle: "Nur noch eine Kleinigkeit", checkoutIntro: "Der Bezahlvorgang ist in dieser Demo simuliert.", fullName: "Vollständiger Name", email: "E-Mail-Adresse", address: "Straße und Hausnummer", city: "Stadt",
    cardNumber: "Kartennummer", expiry: "Ablaufdatum", cvc: "CVC", cardName: "Name auf der Karte", useDemoCard: "Demo-Karte einsetzen", placeOrder: "Demo-Bestellung auslösen", cancel: "Zurück",
    required: "Bitte fülle dieses Feld aus.", invalidEmail: "Gib eine gültige E-Mail-Adresse ein.", invalidCard: "Gib eine gültige Kartennummer ein.", invalidExpiry: "Nutze ein zukünftiges MM/JJ-Datum.", invalidCvc: "Gib einen gültigen CVC ein.",
    processing: "Demo-Zahlung wird verarbeitet…", orderSuccess: "Demo-Bestellung abgeschlossen!", orderNumber: "Demo-Bestellnummer", orderBody: "Es wurde nichts abgebucht und nichts wird versendet. Dein Warenkorb wurde geleert.", continueShopping: "Zurück zum Shop",
    paymentDeclined: "Demo-Karte abgelehnt. Versuch eine andere Testnummer.", useDemoCard: "Demo-Karte einsetzen", demoCardHint: "Testkarte: 4242 4242 4242 4242", searchResults: "Suchergebnisse", allCategories: "Alle Kategorien",
    newTag: "NEU", saleTag: "DEAL", popularTag: "BELIEBT", unavailable: "Ausverkauft"
  },
  ar: {
    promoLine: "عروض الجمعة السوداء · خصم حتى 70٪ · اكتشافات صغيرة وأسعار كبيرة", shop: "تسوّق", flashDeals: "⚡ عروض سريعة", navNote: "أشياء جميلة بلا تعقيد.", shippingNote: "شحن مجاني للطلبات فوق 65$",
    language: "اللغة", searchPlaceholder: "ابحث عن منتجات رائعة", heroEyebrow: "أكبر تخفيض صغير", heroLineOne: "BLACK", heroLineTwo: "FRIDAY.", heroBody: "أشياء لم تكن تعرف أنك تحتاجها، وأسعار تستحق مشاركتها مع أصدقائك.",
    shopDeals: "تسوق العروض", browseByMood: "اختر ما يعجبك", shopByCategory: "تسوق حسب الفئة", categoryAside: "قليل من كل شيء.",
    freshPicks: "اختيارات جديدة لك", allTheGoodStuff: "كل الأشياء الجميلة", filter: "تصفية", sortBy: "ترتيب", featured: "مختارة", priceLowHigh: "السعر: من الأقل للأعلى", priceHighLow: "السعر: من الأعلى للأقل", newest: "الأحدث",
    finds: "منتجات", nothingHere: "لا توجد نتائج الآن.", tryAnother: "جرّب بحثًا آخر أو امسح عوامل التصفية.", clearFilters: "مسح التصفية", endlessGoodies: "المزيد من الاكتشافات بانتظارك",
    footerTagline: "اكتشافات صغيرة. طاقة كبيرة.", demoNotice: "متجر تجريبي · لا توجد طلبات أو مدفوعات حقيقية", quickView: "معاينة سريعة", addToBag: "أضف إلى السلة",
    addedToBag: "تمت الإضافة إلى السلة", savedItem: "تم الحفظ في المفضلة", removedItem: "تمت الإزالة من المفضلة", bag: "سلة التسوق", wishlist: "قائمة المفضلة",
    emptyBag: "سلتك تستريح الآن.", emptyWishlist: "لا توجد منتجات محفوظة بعد.", emptyBagBody: "اكتشافك القادم على بُعد نقرة واحدة.", emptyWishlistBody: "اضغط على القلب لحفظ ما يعجبك.",
    startShopping: "تابع التسوق", subtotal: "المجموع الفرعي", shipping: "الشحن", free: "مجاني", total: "الإجمالي", checkout: "إتمام الطلب", remove: "إزالة",
    freeShipMore: "أضف {amount} للحصول على شحن مجاني", freeShipUnlocked: "تم تفعيل الشحن المجاني ✳", promoPlaceholder: "رمز الخصم", apply: "تطبيق",
    invalidPromo: "الرمز غير صالح. جرّب DEMO10 أو FREESHIP.", promoApplied: "تم تطبيق الرمز!", demoPayment: "دفع تجريبي · لا يتم خصم أي مبلغ",
    close: "إغلاق", size: "المقاس", color: "اللون", quantity: "الكمية", details: "اختيار رائع للاستخدام اليومي.", materials: "تختلف التفاصيل حسب المنتج. هذه تجربة مرئية فقط.",
    filters: "عوامل التصفية", category: "الفئة", priceRange: "نطاق السعر", minPrice: "أقل سعر", maxPrice: "أعلى سعر", onlyAvailable: "المتوفر فقط", reset: "إعادة ضبط", showResults: "عرض النتائج",
    price: "السعر", rating: "التقييم", checkoutTitle: "خطوة صغيرة أخيرة", checkoutIntro: "عملية الدفع هذه محاكاة لأغراض العرض فقط.", fullName: "الاسم الكامل", email: "البريد الإلكتروني", address: "عنوان الشارع", city: "المدينة",
    cardNumber: "رقم البطاقة", expiry: "تاريخ الانتهاء", cvc: "رمز الأمان", cardName: "الاسم على البطاقة", useDemoCard: "استخدام بطاقة تجريبية", placeOrder: "إنشاء طلب تجريبي", cancel: "رجوع",
    required: "يرجى ملء هذا الحقل.", invalidEmail: "أدخل بريدًا إلكترونيًا صالحًا.", invalidCard: "أدخل رقم بطاقة صالحًا.", invalidExpiry: "أدخل تاريخًا مستقبليًا بصيغة MM/YY.", invalidCvc: "أدخل رمز أمان صالحًا.",
    processing: "جارٍ محاكاة الدفع…", orderSuccess: "اكتمل الطلب التجريبي!", orderNumber: "رقم الطلب التجريبي", orderBody: "لم يتم خصم أي مبلغ ولن يتم شحن أي شيء. تم إفراغ سلتك.", continueShopping: "العودة إلى المتجر",
    paymentDeclined: "تم رفض البطاقة التجريبية. جرّب رقم اختبار آخر.", useDemoCard: "استخدام بطاقة تجريبية", demoCardHint: "بطاقة اختبار: 4242 4242 4242 4242", searchResults: "نتائج البحث", allCategories: "كل الفئات",
    newTag: "جديد", saleTag: "عرض", popularTag: "شائع", unavailable: "نفد المخزون"
  }
};

function t(key, lang = "en", values = {}) {
  const template = COPY[lang]?.[key] ?? COPY.en[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
}

function localeFor(lang = "en") {
  return LANGUAGES[lang]?.locale || "en-US";
}

// Shared namespace for the classic-script, no-build setup.
window.MOMOI18n = { LANGUAGES, t, localeFor };

})();
