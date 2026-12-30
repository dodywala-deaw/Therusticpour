export type Language = 'en' | 'id';

export interface MenuItem {
  id: string;
  category: 'signature' | 'pourover' | 'bakery';
  name: string;
  originOrNote: Record<Language, string>;
  description: Record<Language, string>;
  priceIdr: string;
  featured?: boolean;
  image?: string;
  imageAlt?: Record<Language, string>;
}

export interface ReviewItem {
  id: string;
  author: string;
  origin: string;
  rating: number;
  dateLabel: Record<Language, string>;
  topic: 'coffee' | 'atmosphere' | 'travelers';
  comment: Record<Language, string>;
  langBadge: string;
}

export interface QuickReply {
  id: string;
  label: Record<Language, string>;
  answer: Record<Language, string>;
  keywords: string[];
}

export const SOCIAL_LINKS = {
  whatsapp: 'https://wa.me/6281234567890?text=Hello%20The%20Rustic%20Pour!%20I%20would%20like%20to%20ask%20about%20your%20coffee%20house%20in%20Yogyakarta.',
  whatsappId: 'https://wa.me/6281234567890?text=Halo%20The%20Rustic%20Pour!%20Saya%20ingin%20bertanya%20seputar%20kedai%20kopi%20di%20Yogyakarta.',
  instagram: 'https://instagram.com/therusticpour.yk',
  facebook: 'https://facebook.com/therusticpour.yk',
  googleReviews: 'https://search.google.com/local/writereview?q=The+Rustic+Pour+Yogyakarta',
  deawWebsite: 'https://deawdigital.com',
};

export const MEDIA = {
  hero: '/src/assets/images/hero_rustic_pour_1798596787608.jpg',
  kopiSusu: '/src/assets/images/menu_kopi_susu_1798596787324.jpg',
  v60: '/src/assets/images/menu_v60_single_origin_1798596787329.jpg',
  pastry: '/src/assets/images/menu_rustic_pastry_1798596788789.jpg',
  corner: '/src/assets/images/story_yogyakarta_corner_1798596788046.jpg',
};

export const UI_COPY = {
  nav: {
    story: { en: 'Our Story', id: 'Kisah Kami' },
    menu: { en: 'Menu', id: 'Menu' },
    reviews: { en: 'Reviews', id: 'Ulasan' },
    connect: { en: 'Connect', id: 'Hubungi' },
  },
  hero: {
    eyebrow: {
      en: 'Yogyakarta, Indonesia · Est. Small-Batch Pour-Over House',
      id: 'Yogyakarta, Indonesia · Kedai Kopi Seduh Manual',
    },
    title: {
      en: 'Pour slow. Stay loud.',
      id: 'Seduh pelan. Cerita hangat.',
    },
    subtitle: {
      en: 'Hand-poured Indonesian single-origin beans, palm sugar classics, and warm oven bakes served daily in a sunlit teak room from 07:30.',
      id: 'Kopi single-origin Nusantara seduh tangan, gula aren klasik, dan kue panggang hangat setiap hari di ruang kayu jati sejak 07.30.',
    },
    primaryCta: {
      en: 'Chat on WhatsApp',
      id: 'Chat via WhatsApp',
    },
    secondaryCta: {
      en: 'Read the Menu',
      id: 'Lihat Menu',
    },
    imageAlt: {
      en: 'Barista pouring steaming water into a glass V60 dripper at the teak coffee bar inside The Rustic Pour in Yogyakarta',
      id: 'Barista menuang air panas ke V60 kaca di bar kayu jati The Rustic Pour Yogyakarta',
    },
  },
  marquee: {
    en: [
      'Es Kopi Susu Gula Aren',
      'V60 Single Origin',
      'Yogyakarta, Indonesia',
      'Open Daily 07:30 – 21:30 WIB',
      '4.9 ★ Google Reviews',
      'Caramelized Banana Bread',
      'Cash & QRIS Accepted',
    ],
    id: [
      'Es Kopi Susu Gula Aren',
      'V60 Single Origin',
      'Yogyakarta, Indonesia',
      'Buka Tiap Hari 07.30 – 21.30 WIB',
      '4.9 ★ Ulasan Google',
      'Roti Pisang Karamel Hangat',
      'Terima Tunai & QRIS',
    ],
  },
  highlights: [
    {
      label: { en: 'Opening Hours', id: 'Jam Buka' },
      value: { en: '07:30 – 21:30', id: '07.30 – 21.30' },
      note: { en: 'Every day, WIB', id: 'Setiap hari, WIB' },
    },
    {
      label: { en: 'Google Rating', id: 'Rating Google' },
      value: { en: '4.9 / 5.0', id: '4.9 / 5.0' },
      note: { en: '184 guest reviews', id: '184 ulasan tamu' },
    },
    {
      label: { en: 'Coffee Origins', id: 'Asal Biji Kopi' },
      value: { en: 'Java · Flores · Gayo', id: 'Jawa · Flores · Gayo' },
      note: { en: 'Roasted weekly', id: 'Disangrai mingguan' },
    },
    {
      label: { en: 'Location', id: 'Lokasi' },
      value: { en: 'Yogyakarta', id: 'Yogyakarta' },
      note: { en: 'Indonesia · DM for pin', id: 'Indonesia · DM untuk peta' },
    },
  ],
  story: {
    kicker: { en: '01. Our Story', id: '01. Kisah Kami' },
    title: {
      en: 'Built slowly around wood, steam, and conversation.',
      id: 'Tumbuh perlahan di sekitar kayu, uap kopi, dan obrolan hangat.',
    },
    p1: {
      en: 'The Rustic Pour began with a single copper kettle, reclaimed Javanese teak shelves, and a simple wish: give locals and travelers in Yogyakarta a lively, unhurried room to taste real Indonesian coffee without fuss.',
      id: 'The Rustic Pour berawal dari satu teko tembaga, rak kayu jati daur ulang, dan niat sederhana: menghadirkan ruang hangat dan santai di Yogyakarta agar warga lokal maupun pelancong bisa menikmati kopi Nusantara tanpa ribet.',
    },
    p2: {
      en: 'Every bean on our shelf comes from smallholder farms across Java, Sumatra, and Flores. We keep prices honest, music gentle, and our counter always open for questions about brew notes or recommendations around town.',
      id: 'Setiap biji kopi di rak kami berasal dari petani kecil di Jawa, Sumatera, dan Flores. Harga kami tetap bersahabat, musik lembut, dan meja bar selalu terbuka untuk berbagi cerita rasa atau rekomendasi seputar Jogja.',
    },
    values: [
      {
        title: { en: 'Small-Batch Roasts', id: 'Sangrai Jumlah Kecil' },
        detail: {
          en: 'Freshly rested weekly for bright, sweet aromatics.',
          id: 'Disangrai segar setiap minggu untuk aroma manis dan bersih.',
        },
      },
      {
        title: { en: 'Traveler Friendly', id: 'Ramah Pelancong' },
        detail: {
          en: 'Bilingual baristas, English/Indonesian menu, steady Wi-Fi.',
          id: 'Barista bilingual, menu Inggris/Indonesia, Wi-Fi stabil.',
        },
      },
      {
        title: { en: 'Cash & QRIS', id: 'Tunai & QRIS' },
        detail: {
          en: 'Easy payment for Indonesian guests and international visitors.',
          id: 'Pembayaran praktis untuk tamu lokal maupun mancanegara.',
        },
      },
    ],
    imageAlt: {
      en: 'Cozy seating corner inside The Rustic Pour with wooden bench, red and indigo woven cushions, and sunlit window',
      id: 'Sudut duduk nyaman di dalam The Rustic Pour dengan bangku kayu, bantal tenun merah-nila, dan jendela bermandikan cahaya',
    },
  },
  menu: {
    kicker: { en: '02. House Menu', id: '02. Menu Kedai' },
    title: {
      en: 'Vibrant pours & warm daily bakes.',
      id: 'Seduhan segar & kue panggang harian.',
    },
    subtitle: {
      en: 'All prices in Indonesian Rupiah (IDR). Oat milk and soy milk substitutions available on every milk drink.',
      id: 'Semua harga dalam Rupiah (IDR). Tersedia pilihan susu oat dan kedelai untuk setiap minuman susu.',
    },
    filters: {
      all: { en: 'All Items', id: 'Semua' },
      signature: { en: 'Signatures', id: 'Kopi Spesial' },
      pourover: { en: 'Pour-Over', id: 'Seduh Manual' },
      bakery: { en: 'House Bakes', id: 'Kue Hangat' },
    },
  },
  reviews: {
    kicker: { en: '03. Google Reviews', id: '03. Ulasan Google' },
    title: {
      en: 'Loved by locals & international travelers.',
      id: 'Disukai warga lokal & pelancong mancanegara.',
    },
    summaryText: {
      en: 'Based on 184 verified Google Reviews in Yogyakarta',
      id: 'Berdasarkan 184 Ulasan Google di Yogyakarta',
    },
    writeReview: {
      en: 'Leave a Google Review',
      id: 'Tulis Ulasan Google',
    },
    filters: {
      all: { en: 'All Reviews', id: 'Semua Ulasan' },
      coffee: { en: 'Coffee', id: 'Kopi' },
      atmosphere: { en: 'Atmosphere', id: 'Suasana' },
      travelers: { en: 'Travelers', id: 'Pelancong' },
    },
  },
  connect: {
    kicker: { en: '04. Connect With Us', id: '04. Terhubung Dengan Kami' },
    title: {
      en: 'Say hello before you drop by.',
      id: 'Sapa kami sebelum mampir.',
    },
    subtitle: {
      en: 'We keep our doors modest and tucked away in Yogyakarta, Indonesia. Reach out directly on WhatsApp, Instagram, or Facebook for live table availability, directions, or bean inquiries.',
      id: 'Kedai sederhana kami berada di Yogyakarta, Indonesia. Hubungi kami langsung melalui WhatsApp, Instagram, atau Facebook untuk ketersediaan meja, petunjuk arah, atau pertanyaan biji kopi.',
    },
    noAddressNote: {
      en: 'Yogyakarta, Indonesia · Directions shared directly via WhatsApp or DM.',
      id: 'Yogyakarta, Indonesia · Petunjuk arah dikirim langsung via WhatsApp atau DM.',
    },
    channels: {
      whatsappTitle: { en: 'WhatsApp', id: 'WhatsApp' },
      whatsappDesc: {
        en: 'Fastest replies for pin location, reservations, and orders.',
        id: 'Balasan tercepat untuk titik lokasi, reservasi, dan pesanan.',
      },
      whatsappAction: { en: 'Start chat', id: 'Mulai obrolan' },
      instagramTitle: { en: 'Instagram', id: 'Instagram' },
      instagramDesc: {
        en: 'Weekly roast drops, brewing clips, and café moments.',
        id: 'Info sangrai mingguan, video seduh, dan suasana kedai.',
      },
      instagramAction: { en: 'Follow us', id: 'Ikuti kami' },
      facebookTitle: { en: 'Facebook', id: 'Facebook' },
      facebookDesc: {
        en: 'Community gatherings, holiday hours, and guest updates.',
        id: 'Info acara komunitas, jam libur, dan kabar terbaru.',
      },
      facebookAction: { en: 'Visit page', id: 'Kunjungi halaman' },
    },
  },
  chat: {
    buttonLabel: { en: 'Support Chat', id: 'Chat Bantuan' },
    headerTitle: { en: 'The Rustic Pour', id: 'The Rustic Pour' },
    headerSub: {
      en: 'Instant help · English & Bahasa',
      id: 'Bantuan instan · Indonesia & Inggris',
    },
    welcome: {
      en: 'Hello! Welcome to The Rustic Pour in Yogyakarta. Pick a quick question below or type a message—we can also jump straight to WhatsApp anytime.',
      id: 'Halo! Selamat datang di The Rustic Pour Yogyakarta. Pilih pertanyaan cepat di bawah atau ketik pesan—kamu juga bisa langsung lanjut ke WhatsApp.',
    },
    placeholder: {
      en: 'Ask about hours, coffee, milk, Wi-Fi…',
      id: 'Tanya jam buka, kopi, susu, Wi-Fi…',
    },
    sendLabel: { en: 'Send', id: 'Kirim' },
    whatsappHandoff: {
      en: 'Continue on WhatsApp',
      id: 'Lanjut ke WhatsApp',
    },
    fallbackAnswer: {
      en: 'Thanks for asking! For the quickest personal answer or our live pin in Yogyakarta, tap "Continue on WhatsApp" below and our barista team will reply right away.',
      id: 'Terima kasih sudah bertanya! Untuk jawaban tercepat atau titik lokasi kami di Yogyakarta, tekan "Lanjut ke WhatsApp" di bawah agar tim barista kami langsung membalas.',
    },
    quickTitle: {
      en: 'Quick questions',
      id: 'Pertanyaan cepat',
    },
  },
  footer: {
    developedPrefix: { en: 'Developed by', id: 'Dikembangkan oleh' },
    rights: {
      en: 'The Rustic Pour · Yogyakarta, Indonesia',
      id: 'The Rustic Pour · Yogyakarta, Indonesia',
    },
  },
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'kopi-susu-aren',
    category: 'signature',
    name: 'Es Kopi Susu Gula Aren',
    originOrNote: { en: 'House Favorite · Iced', id: 'Favorit Kedai · Dingin' },
    description: {
      en: 'Double ristretto layered over creamy milk and organic Javanese palm sugar syrup, served crisp over ice.',
      id: 'Double ristretto berpadu susu segar lembut dan sirup gula aren organik Jawa, disajikan dingin menyegarkan.',
    },
    priceIdr: '24K',
    featured: true,
    image: MEDIA.kopiSusu,
    imageAlt: {
      en: 'Layered iced palm sugar latte Es Kopi Susu Gula Aren on a marigold woven coaster',
      id: 'Segelas Es Kopi Susu Gula Aren berlapis di atas tatakan rajut warna kuning marigold',
    },
  },
  {
    id: 'v60-single-origin',
    category: 'pourover',
    name: 'V60 Single Origin',
    originOrNote: { en: 'Java / Flores / Gayo', id: 'Jawa / Flores / Gayo' },
    description: {
      en: 'Hand-poured in small batches. Bright citrus, honeyed floral notes, and a clean cocoa finish depending on the weekly roast.',
      id: 'Diseduh manual dalam jumlah kecil. Cita rasa jeruk segar, manis bunga madu, dan akhir cokelat bersih sesuai sangrai mingguan.',
    },
    priceIdr: '28K',
    featured: true,
    image: MEDIA.v60,
    imageAlt: {
      en: 'Brass gooseneck kettle pouring water over a ceramic V60 dripper filled with single-origin Indonesian coffee',
      id: 'Teko leher angsa kuningan menuang air ke V60 keramik dengan kopi single-origin Indonesia',
    },
  },
  {
    id: 'banana-bread',
    category: 'bakery',
    name: 'Caramelized Banana Bread',
    originOrNote: { en: 'Baked Every Morning', id: 'Dipanggang Tiap Pagi' },
    description: {
      en: 'Thick rustic slice made with local ripe bananas, toasted walnuts, brown butter, and a hint of nutmeg.',
      id: 'Irisan tebal buatan rumah dari pisang matang lokal, kenari panggang, mentega cokelat, dan sentuhan pala.',
    },
    priceIdr: '26K',
    featured: true,
    image: MEDIA.pastry,
    imageAlt: {
      en: 'Warm caramelized banana bread and pastry beside a cobalt blue cappuccino cup',
      id: 'Roti pisang karamel hangat dan pastry di samping cangkir cappuccino biru kobalt',
    },
  },
  {
    id: 'kopi-rempah',
    category: 'signature',
    name: 'Kopi Rempah Jogja',
    originOrNote: { en: 'Hot or Iced · Spiced', id: 'Panas / Dingin · Rempah' },
    description: {
      en: 'Warm ginger, cinnamon bark, and star anise steeped gently with bold Javanese espresso and palm nectar.',
      id: 'Seduhan jahe hangat, kayu manis, dan bunga lawang dipadukan dengan espresso Jawa mantap dan nektar aren.',
    },
    priceIdr: '27K',
  },
  {
    id: 'cappuccino',
    category: 'signature',
    name: 'House Cappuccino',
    originOrNote: { en: '6 oz · Oat +10K', id: '6 oz · Susu Oat +10K' },
    description: {
      en: 'Balanced double shot under silky microfoam—sweet toasted hazelnut and dark chocolate notes.',
      id: 'Double shot seimbang di bawah microfoam lembut dengan sentuhan hazelnut panggang dan cokelat hitam.',
    },
    priceIdr: '26K',
  },
  {
    id: 'japanese-iced-filter',
    category: 'pourover',
    name: 'Flash-Chilled Iced Filter',
    originOrNote: { en: 'Light Roast · Crisp', id: 'Sangrai Terang · Segar' },
    description: {
      en: 'Brewed directly onto clear ice to lock in aromatic berry, jasmine tea, and stone-fruit sweetness.',
      id: 'Diseduh langsung di atas es bening untuk mengunci aroma buah beri, teh melati, dan rasa manis segar.',
    },
    priceIdr: '30K',
  },
  {
    id: 'tubruk-klasik',
    category: 'pourover',
    name: 'Kopi Tubruk Nusantara',
    originOrNote: { en: 'Traditional · Unfiltered', id: 'Tradisional · Klasik' },
    description: {
      en: 'Honest Javanese immersion brew with thick velvet body and lingering roasted spice sweetness.',
      id: 'Seduhan rendam khas Jawa dengan tekstur tebal lembut dan rasa manis rempah panggang yang tahan lama.',
    },
    priceIdr: '18K',
  },
  {
    id: 'cardamom-roll',
    category: 'bakery',
    name: 'Spiced Cardamom Roll',
    originOrNote: { en: 'Freshly Warmed', id: 'Disajikan Hangat' },
    description: {
      en: 'Flaky hand-twisted pastry dusted with crushed green cardamom, raw sugar, and toasted almonds.',
      id: 'Pastry berlapis renyah bertabur kapulaga hijau tumbuk, gula aren kasar, dan irisan almond panggang.',
    },
    priceIdr: '25K',
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Hannah Lindqvist',
    origin: 'Sweden',
    rating: 5,
    dateLabel: { en: '2 weeks ago', id: '2 minggu lalu' },
    topic: 'travelers',
    langBadge: 'EN',
    comment: {
      en: 'Such a warm, unpretentious gem in Yogyakarta. The baristas chatted with us in great English about the Flores beans and even suggested local morning walks. Best V60 of our Indonesia trip.',
      id: 'Tempat yang sangat hangat dan bersahaja di Yogyakarta. Baristanya ramah berbahasa Inggris menjelaskan biji Flores dan memberi rekomendasi jalan pagi. V60 terbaik selama perjalanan kami di Indonesia.',
    },
  },
  {
    id: 'rev-2',
    author: 'Dimas Prakoso',
    origin: 'Yogyakarta',
    rating: 5,
    dateLabel: { en: '3 weeks ago', id: '3 minggu lalu' },
    topic: 'coffee',
    langBadge: 'ID',
    comment: {
      en: 'Es Kopi Susu Gula Arennya pas banget manisnya, kopinya tetap berasa tebal. Suasana kayu jati dan cahaya paginya bikin betah baca buku lama-lama.',
      id: 'Es Kopi Susu Gula Arennya pas banget manisnya, kopinya tetap berasa tebal. Suasana kayu jati dan cahaya paginya bikin betah baca buku lama-lama.',
    },
  },
  {
    id: 'rev-3',
    author: 'Claire & Mateo Rossi',
    origin: 'Melbourne, Australia',
    rating: 5,
    dateLabel: { en: '1 month ago', id: '1 bulan lalu' },
    topic: 'atmosphere',
    langBadge: 'EN',
    comment: {
      en: 'We loved how colorful yet rustic the room feels—cobalt cups, vintage coffee tins, warm timber. Banana bread arrived warm and paired beautifully with the flat-style cappuccino.',
      id: 'Sangat suka suasananya yang penuh warna namun tetap rustic—cangkir biru kobalt, kaleng kopi lawas, dan kayu hangat. Roti pisangnya datang hangat dan pas sekali dengan cappuccino.',
    },
  },
  {
    id: 'rev-4',
    author: 'Siti Rahmawati',
    origin: 'Bandung',
    rating: 5,
    dateLabel: { en: '1 month ago', id: '1 bulan lalu' },
    topic: 'coffee',
    langBadge: 'ID',
    comment: {
      en: 'Pesan Kopi Rempah Jogja dan Cardamom Roll pas hujan sore. Rasanya unik dan bikin hangat. Harga juga sangat jujur untuk kualitas kopi seperti ini.',
      id: 'Pesan Kopi Rempah Jogja dan Cardamom Roll pas hujan sore. Rasanya unik dan bikin hangat. Harga juga sangat jujur untuk kualitas kopi seperti ini.',
    },
  },
  {
    id: 'rev-5',
    author: 'Kenji Takahashi',
    origin: 'Osaka, Japan',
    rating: 5,
    dateLabel: { en: '2 months ago', id: '2 bulan lalu' },
    topic: 'travelers',
    langBadge: 'EN',
    comment: {
      en: 'Small shop with extraordinary attention to brewing. Watching the manual pour-over with the copper kettle was calming, and QRIS payment made everything effortless.',
      id: 'Kedai kecil dengan perhatian luar biasa pada proses seduh. Melihat seduhan manual dengan teko tembaga sangat menenangkan, dan pembayaran QRIS sangat praktis.',
    },
  },
  {
    id: 'rev-6',
    author: 'Raka Mahendra',
    origin: 'Yogyakarta',
    rating: 4,
    dateLabel: { en: '2 months ago', id: '2 bulan lalu' },
    topic: 'atmosphere',
    langBadge: 'ID',
    comment: {
      en: 'Ruangnya memang tidak besar jadi akhir pekan cepat penuh di pagi hari, tapi justru itu yang bikin akrab. Chat WhatsApp dulu untuk tanya meja selalu cepat dibalas.',
      id: 'Ruangnya memang tidak besar jadi akhir pekan cepat penuh di pagi hari, tapi justru itu yang bikin akrab. Chat WhatsApp dulu untuk tanya meja selalu cepat dibalas.',
    },
  },
];

export const CHAT_QUICK_REPLIES: QuickReply[] = [
  {
    id: 'hours',
    label: { en: 'Hours & Location', id: 'Jam Buka & Lokasi' },
    keywords: ['hour', 'open', 'close', 'time', 'where', 'location', 'address', 'jam', 'buka', 'tutup', 'lokasi', 'alamat', 'dimana'],
    answer: {
      en: 'We are open every day from 07:30 to 21:30 WIB in Yogyakarta, Indonesia. We do not publish a street address online—tap "Continue on WhatsApp" and we will share our exact map pin right away!',
      id: 'Kami buka setiap hari pukul 07.30 – 21.30 WIB di Yogyakarta, Indonesia. Kami tidak menampilkan alamat jalan di website—tekan "Lanjut ke WhatsApp" agar kami kirimkan titik lokasi tepat secara langsung!',
    },
  },
  {
    id: 'best-coffee',
    label: { en: 'Best-Seller Coffee', id: 'Kopi Favorit' },
    keywords: ['menu', 'coffee', 'best', 'recommend', 'price', 'kopi', 'favorit', 'rekomendasi', 'harga', 'v60', 'latte', 'aren'],
    answer: {
      en: 'Our top picks are Es Kopi Susu Gula Aren (24K IDR), Kopi Rempah Jogja (27K IDR), and our rotating V60 Single Origin (28K IDR). Pair any cup with our warm Caramelized Banana Bread (26K IDR).',
      id: 'Menu paling favorit kami adalah Es Kopi Susu Gula Aren (24K), Kopi Rempah Jogja (27K), dan V60 Single Origin mingguan (28K). Cocok dipadukan dengan Caramelized Banana Bread hangat (26K).',
    },
  },
  {
    id: 'milk-diet',
    label: { en: 'Oat Milk & Halal', id: 'Susu Oat & Halal' },
    keywords: ['oat', 'soy', 'vegan', 'dairy', 'milk', 'halal', 'susu', 'alergi', 'kedelai'],
    answer: {
      en: 'Yes! We offer oat milk and soy milk substitutions (+10K IDR) for all espresso milk drinks, and all our coffee and house bakes are prepared with halal-friendly ingredients.',
      id: 'Ya! Kami menyediakan pilihan susu oat dan kedelai (+10K) untuk semua minuman espresso susu, dan seluruh kopi serta kue kami menggunakan bahan ramah halal.',
    },
  },
  {
    id: 'wifi-payment',
    label: { en: 'Wi-Fi & Payment', id: 'Wi-Fi & Bayar' },
    keywords: ['wifi', 'wi-fi', 'work', 'laptop', 'socket', 'pay', 'cash', 'qris', 'card', 'bayar', 'tunai', 'kartu', 'kerja'],
    answer: {
      en: 'We have steady free Wi-Fi and cozy power outlets along the wooden window bench. We accept Cash (IDR) and QRIS for fast mobile payment.',
      id: 'Tersedia Wi-Fi gratis yang stabil dan colokan listrik nyaman di bangku jendela kayu. Kami menerima pembayaran Tunai (IDR) dan QRIS.',
    },
  },
];
