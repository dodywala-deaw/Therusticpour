import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Menu as MenuIcon,
  Star,
  X,
} from 'lucide-react';
import {
  GOOGLE_REVIEWS,
  Language,
  MEDIA,
  MENU_ITEMS,
  SOCIAL_LINKS,
  UI_COPY,
} from './data/content';
import { LogoMark } from './components/Logo';
import { SafeImage } from './components/SafeImage';
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
} from './components/SocialIcons';
import { SupportChatWidget } from './components/SupportChatWidget';
import { HeroCollage } from './components/HeroCollage';

type MenuFilter = 'all' | 'signature' | 'pourover' | 'bakery';
type ReviewFilter = 'all' | 'coffee' | 'atmosphere' | 'travelers';

const LANG_STORAGE_KEY = 'rustic_pour_lang';

function StarRow({ count, dark = false }: { count: number; dark?: boolean }) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={`h-4 w-4 ${
            idx < count
              ? dark
                ? 'fill-marigold text-espresso'
                : 'fill-marigold text-caramel'
              : dark
                ? 'text-foam/30'
                : 'text-espresso/20'
          }`}
          strokeWidth={1.75}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'id') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuFilter, setMenuFilter] = useState<MenuFilter>('all');
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const navItems = useMemo(
    () => [
      { id: 'story', label: UI_COPY.nav.story[lang], href: '#story' },
      { id: 'menu', label: UI_COPY.nav.menu[lang], href: '#menu' },
      { id: 'reviews', label: UI_COPY.nav.reviews[lang], href: '#reviews' },
      { id: 'connect', label: UI_COPY.nav.connect[lang], href: '#connect' },
    ],
    [lang]
  );

  const filteredMenu = useMemo(() => {
    if (menuFilter === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === menuFilter);
  }, [menuFilter]);

  const featuredMenuCards = useMemo(
    () => filteredMenu.filter((item) => item.image),
    [filteredMenu]
  );

  const ledgerMenuItems = useMemo(
    () => filteredMenu.filter((item) => !item.image),
    [filteredMenu]
  );

  const filteredReviews = useMemo(() => {
    if (reviewFilter === 'all') return GOOGLE_REVIEWS;
    return GOOGLE_REVIEWS.filter((rev) => rev.topic === reviewFilter);
  }, [reviewFilter]);

  const whatsappHref =
    lang === 'en' ? SOCIAL_LINKS.whatsapp : SOCIAL_LINKS.whatsappId;

  const LanguageToggle = (
    <div
      role="group"
      aria-label="Language switcher"
      className="flex items-center border-2 border-espresso bg-paper shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1.5 font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          lang === 'en'
            ? 'bg-vermilion text-paper'
            : 'text-espresso hover:bg-marigold'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('id')}
        aria-pressed={lang === 'id'}
        className={`px-2.5 py-1.5 font-mono text-xs font-semibold border-l-2 border-espresso transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          lang === 'id'
            ? 'bg-vermilion text-paper'
            : 'text-espresso hover:bg-marigold'
        }`}
      >
        ID
      </button>
    </div>
  );

  const featuredStamps = [
    {
      label: lang === 'en' ? 'House Fav' : 'Favorit',
      bg: 'bg-vermilion text-paper',
      priceColor: 'text-vermilion',
    },
    {
      label: lang === 'en' ? 'Hand Pour' : 'Seduh Manual',
      bg: 'bg-cobalt text-paper',
      priceColor: 'text-cobalt',
    },
    {
      label: lang === 'en' ? 'Baked Daily' : 'Panggang Segar',
      bg: 'bg-caramel text-paper',
      priceColor: 'text-caramel',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-foam text-espresso">
      {/* HEADER — Clean single-row 3-zone contract */}
      <header className="sticky top-0 z-40 bg-foam border-b-2 border-espresso">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
          {/* Zone 1: Layered Kopi Susu glass emblem + wordmark */}
          <a
            href="#top"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          >
            <LogoMark size={38} />
            <span className="font-display text-xl font-extrabold tracking-tight text-espresso group-hover:text-vermilion transition-colors">
              The Rustic Pour
            </span>
          </a>

          {/* Zone 2: 4 single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-semibold text-espresso"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-vermilion transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:origin-left after:scale-x-0 after:bg-vermilion after:transition-transform hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Compact EN/ID switch (+ mobile drawer toggle) */}
          <div className="flex items-center gap-2.5 shrink-0">
            {LanguageToggle}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="flex md:hidden h-10 w-10 items-center justify-center border-2 border-espresso bg-marigold text-espresso cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={2.5} />
              ) : (
                <MenuIcon className="h-5 w-5" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t-2 border-espresso bg-latte px-4 py-2 animate-ticket-enter"
          >
            <div className="flex flex-col divide-y-2 divide-espresso/15">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 font-display text-xl font-bold text-espresso hover:text-vermilion transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}

        {/* Signature layered Kopi Susu glass stripe */}
        <div className="kopi-layer-bar" />
      </header>

      <main id="top" className="flex-1">
        {/* HERO — Overlapping Collage starring Es Kopi Susu Gula Aren */}
        <HeroCollage lang={lang} whatsappHref={whatsappHref} />

        {/* 01. OUR STORY — Warm Swirled Oat Latte Layer */}
        <section
          id="story"
          className="scroll-mt-16 bg-latte text-espresso border-b-2 border-espresso py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Manifesto */}
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-semibold text-caramel mb-3 tracking-wide">
                  {UI_COPY.story.kicker[lang]}
                </p>
                <h2
                  className="font-display font-bold text-espresso leading-[1.04] tracking-tight mb-6"
                  style={{
                    fontSize: 'clamp(2.2rem, 4.5vw, 3.7rem)',
                    textWrap: 'balance',
                  }}
                >
                  {UI_COPY.story.title[lang]}
                </h2>
                <p className="text-base sm:text-lg text-mocha leading-relaxed mb-4 max-w-xl">
                  {UI_COPY.story.p1[lang]}
                </p>
                <p className="text-base text-mocha leading-relaxed mb-9 max-w-xl">
                  {UI_COPY.story.p2[lang]}
                </p>

                <div className="divide-y-2 divide-espresso/15 border-y-2 border-espresso/20">
                  {UI_COPY.story.values.map((val, idx) => {
                    const numColors = [
                      'text-vermilion',
                      'text-cobalt',
                      'text-caramel',
                    ];
                    return (
                      <div
                        key={val.title.en}
                        className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                      >
                        <span className="sm:col-span-5 font-display text-lg font-bold text-espresso">
                          <span
                            className={`font-mono text-xs font-bold mr-2.5 ${
                              numColors[idx % numColors.length]
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          {val.title[lang]}
                        </span>
                        <span className="sm:col-span-7 text-sm text-mocha">
                          {val.detail[lang]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right — Framed in exact Es Kopi Susu card style */}
              <div className="lg:col-span-6 relative">
                <div className="relative border-2 border-espresso bg-foam p-3 kopi-shadow-lg sm:-rotate-[1deg] transition-transform duration-300 hover:rotate-0">
                  <span className="absolute -top-4 -left-3 z-10 border-2 border-espresso bg-vermilion px-3 py-1 font-mono text-[11px] font-bold text-paper rotate-[-4deg] kopi-shadow-sm">
                    {lang === 'en' ? 'Yogyakarta · Est.' : 'Yogyakarta · Kedai'}
                  </span>

                  <div className="aspect-[4/3] w-full overflow-hidden border-2 border-espresso">
                    <SafeImage
                      src={MEDIA.corner}
                      alt={UI_COPY.story.imageAlt[lang]}
                      fallbackLabel="Yogyakarta Coffee Corner"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-4 px-0.5">
                    <span className="font-display text-lg font-bold text-espresso">
                      {lang === 'en' ? 'Sunlit Teak Room' : 'Ruang Kayu Jati'}
                    </span>
                    <span className="font-mono text-xs font-bold text-caramel">
                      07:30 – 21:30 WIB
                    </span>
                  </div>
                </div>

                {/* Tactile marigold coaster rating seal */}
                <div className="hidden sm:flex flex-col items-center justify-center absolute -bottom-6 -right-4 h-24 w-24 border-2 border-espresso bg-marigold text-espresso kopi-shadow rotate-[5deg]">
                  <span className="font-display text-3xl font-extrabold leading-none tabular-nums">
                    4.9
                  </span>
                  <span className="font-mono text-[10px] font-bold mt-1">
                    GOOGLE ★
                  </span>
                </div>
              </div>
            </div>

            {/* 4-column Highlights Strip in matching Foam cards */}
            <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 border-2 border-espresso bg-foam kopi-shadow divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-espresso">
              {UI_COPY.highlights.map((stat, idx) => (
                <div
                  key={stat.label.en}
                  className={`p-5 ${
                    idx % 2 === 1
                      ? 'border-l-2 border-espresso lg:border-l-0'
                      : ''
                  }`}
                >
                  <p className="font-mono text-[11px] font-semibold text-vermilion mb-1">
                    {stat.label[lang]}
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-bold text-espresso tabular-nums leading-tight">
                    {stat.value[lang]}
                  </p>
                  <p className="text-xs text-mocha mt-1">{stat.note[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02. HOUSE MENU — Collectible Kopi Susu Print Cards on Foam Canvas */}
        <section
          id="menu"
          className="scroll-mt-16 bg-foam border-b-2 border-espresso py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b-2 border-espresso mb-12">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold text-vermilion mb-2 tracking-wide">
                  {UI_COPY.menu.kicker[lang]}
                </p>
                <h2
                  className="font-display font-bold text-espresso leading-[1.04] tracking-tight mb-3"
                  style={{
                    fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)',
                    textWrap: 'balance',
                  }}
                >
                  {UI_COPY.menu.title[lang]}
                </h2>
                <p className="text-sm sm:text-base text-mocha max-w-xl">
                  {UI_COPY.menu.subtitle[lang]}
                </p>
              </div>

              {/* Stamped filter tabs */}
              <div
                role="tablist"
                aria-label="Menu category filter"
                className="flex flex-wrap items-center gap-2"
              >
                {(
                  [
                    ['all', UI_COPY.menu.filters.all[lang]],
                    ['signature', UI_COPY.menu.filters.signature[lang]],
                    ['pourover', UI_COPY.menu.filters.pourover[lang]],
                    ['bakery', UI_COPY.menu.filters.bakery[lang]],
                  ] as [MenuFilter, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    role="tab"
                    type="button"
                    aria-selected={menuFilter === key}
                    onClick={() => setMenuFilter(key)}
                    className={`border-2 border-espresso px-4 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      menuFilter === key
                        ? 'bg-vermilion text-paper kopi-shadow-sm'
                        : 'bg-paper text-espresso hover:bg-marigold'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Signature Photo Cards — identical blueprint to the Es Kopi Susu card */}
            {featuredMenuCards.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-8 mb-14 ${
                  featuredMenuCards.length === 3
                    ? 'md:grid-cols-3'
                    : featuredMenuCards.length === 2
                      ? 'md:grid-cols-2 max-w-4xl'
                      : 'max-w-md'
                }`}
              >
                {featuredMenuCards.map((item, idx) => {
                  const stamp = featuredStamps[idx % featuredStamps.length];
                  const slightTilt =
                    idx === 0
                      ? 'md:-rotate-[1deg]'
                      : idx === 1
                        ? 'md:rotate-[1deg]'
                        : 'md:-rotate-[0.6deg]';

                  return (
                    <article
                      key={item.id}
                      className={`kopi-lift relative flex flex-col border-2 border-espresso bg-paper p-3 kopi-shadow-lg transition-transform hover:!rotate-0 ${slightTilt}`}
                    >
                      {/* Protruding tilted corner stamp */}
                      <span
                        className={`absolute -top-3.5 -left-2.5 z-10 border-2 border-espresso px-2.5 py-0.5 font-mono text-[10px] font-bold rotate-[-4deg] kopi-shadow-sm ${stamp.bg}`}
                      >
                        {stamp.label}
                      </span>

                      <div className="aspect-[4/3] w-full overflow-hidden border-2 border-espresso bg-latte">
                        <SafeImage
                          src={item.image!}
                          alt={item.imageAlt ? item.imageAlt[lang] : item.name}
                          fallbackLabel={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="pt-3.5 px-0.5 flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-baseline justify-between gap-3 mb-1.5">
                            <h3 className="font-display text-xl font-bold text-espresso leading-snug">
                              {item.name}
                            </h3>
                            <span
                              className={`font-mono text-sm font-bold tabular-nums shrink-0 ${stamp.priceColor}`}
                            >
                              {item.priceIdr}
                            </span>
                          </div>
                          <p className="font-mono text-[11px] font-medium text-mocha mb-2.5">
                            {item.originOrNote[lang]}
                          </p>
                          <p className="text-sm text-mocha leading-relaxed">
                            {item.description[lang]}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Two-column vintage dotted café ledger */}
            {ledgerMenuItems.length > 0 && (
              <div className="border-2 border-espresso bg-paper p-6 sm:p-8 kopi-shadow">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-espresso pb-3 mb-6">
                  <span className="font-display italic text-xl font-bold text-espresso">
                    {lang === 'en'
                      ? 'Daily Pour & Bake Ledger'
                      : 'Daftar Seduhan & Kue Harian'}
                  </span>
                  <span className="font-mono text-xs font-semibold text-caramel">
                    IDR · OAT / SOY +10K
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
                  {ledgerMenuItems.map((item) => (
                    <div key={item.id} className="flex flex-col">
                      <div className="flex items-baseline">
                        <h3 className="font-display text-lg font-bold text-espresso shrink-0">
                          {item.name}
                        </h3>
                        <span className="ledger-dots" aria-hidden="true" />
                        <span className="font-mono text-base font-bold text-vermilion tabular-nums shrink-0">
                          {item.priceIdr}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] font-medium text-cobalt mt-0.5 mb-1.5">
                        {item.originOrNote[lang]}
                      </p>
                      <p className="text-sm text-mocha leading-relaxed">
                        {item.description[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 03. GOOGLE REVIEWS — Deep Roasted Palm-Sugar Band */}
        <section
          id="reviews"
          className="scroll-mt-16 bg-roast text-foam border-b-2 border-espresso py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold text-marigold mb-2 tracking-wide">
                  {UI_COPY.reviews.kicker[lang]}
                </p>
                <div className="flex flex-wrap items-end gap-5 mb-4">
                  <span className="font-display italic font-extrabold text-foam leading-none tabular-nums text-6xl sm:text-7xl">
                    4.9
                  </span>
                  <div className="pb-1.5 space-y-1">
                    <StarRow count={5} dark />
                    <p className="font-mono text-xs text-latte">
                      {UI_COPY.reviews.summaryText[lang]}
                    </p>
                  </div>
                </div>
                <h2
                  className="font-display font-bold text-foam leading-[1.08] tracking-tight"
                  style={{
                    fontSize: 'clamp(1.85rem, 3.6vw, 2.85rem)',
                    textWrap: 'balance',
                  }}
                >
                  {UI_COPY.reviews.title[lang]}
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div
                  role="tablist"
                  aria-label="Review topic filter"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {(
                    [
                      ['all', UI_COPY.reviews.filters.all[lang]],
                      ['coffee', UI_COPY.reviews.filters.coffee[lang]],
                      ['atmosphere', UI_COPY.reviews.filters.atmosphere[lang]],
                      ['travelers', UI_COPY.reviews.filters.travelers[lang]],
                    ] as [ReviewFilter, string][]
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      role="tab"
                      type="button"
                      aria-selected={reviewFilter === key}
                      onClick={() => setReviewFilter(key)}
                      className={`border-2 border-espresso px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        reviewFilter === key
                          ? 'bg-marigold text-espresso kopi-shadow-sm'
                          : 'bg-foam text-espresso hover:bg-latte'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <a
                  href={SOCIAL_LINKS.googleReviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kopi-lift inline-flex min-h-[38px] items-center justify-center gap-1.5 border-2 border-espresso bg-vermilion px-4 py-1.5 text-xs font-bold text-paper kopi-shadow-sm whitespace-nowrap shrink-0"
                >
                  <span>{UI_COPY.reviews.writeReview[lang]}</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.5} />
                </a>
              </div>
            </div>

            {/* Foam-framed Kopi Susu guest-review cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredReviews.map((review, idx) => {
                const stampColors = [
                  'bg-vermilion text-paper',
                  'bg-cobalt text-paper',
                  'bg-marigold text-espresso',
                ];
                const tiltClass =
                  idx % 3 === 0
                    ? 'lg:-rotate-[0.8deg]'
                    : idx % 3 === 1
                      ? 'lg:rotate-[0.8deg]'
                      : 'lg:-rotate-[0.4deg]';

                return (
                  <article
                    key={review.id}
                    className={`relative flex flex-col justify-between border-2 border-espresso bg-foam text-espresso p-6 kopi-shadow transition-transform duration-200 hover:rotate-0 ${tiltClass}`}
                  >
                    <span
                      className={`absolute -top-3 -left-2.5 border-2 border-espresso px-2 py-0.5 font-mono text-[10px] font-bold rotate-[-3deg] kopi-shadow-sm ${
                        stampColors[idx % stampColors.length]
                      }`}
                    >
                      {review.rating}.0 ★ · {review.langBadge}
                    </span>

                    <div>
                      <div className="flex items-center justify-between gap-3 pt-2 pb-3 mb-4 border-b-2 border-dotted border-espresso/25">
                        <StarRow count={review.rating} />
                        <span className="font-mono text-[11px] font-semibold text-mocha">
                          {review.dateLabel[lang]}
                        </span>
                      </div>
                      <p className="text-[15px] text-espresso leading-relaxed mb-6">
                        “{review.comment[lang]}”
                      </p>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 pt-3 border-t-2 border-espresso text-xs">
                      <span className="font-display text-base font-bold text-espresso truncate">
                        {review.author}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-caramel whitespace-nowrap shrink-0">
                        {review.origin}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 04. CONNECT — Woven Marigold Coaster Band */}
        <section
          id="connect"
          className="scroll-mt-16 coaster-weave text-espresso border-b-2 border-espresso py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="max-w-3xl mb-12">
              <p className="font-mono text-xs font-bold text-[#7A1810] mb-2 tracking-wide">
                {UI_COPY.connect.kicker[lang]}
              </p>
              <h2
                className="font-display font-extrabold text-espresso leading-[1.03] tracking-tight mb-4"
                style={{
                  fontSize: 'clamp(2.3rem, 5vw, 4.1rem)',
                  textWrap: 'balance',
                }}
              >
                {UI_COPY.connect.title[lang]}
              </h2>
              <p className="text-base sm:text-lg text-espresso/90 leading-relaxed mb-3 max-w-2xl">
                {UI_COPY.connect.subtitle[lang]}
              </p>
              <p className="font-mono text-xs sm:text-sm font-bold text-espresso">
                {UI_COPY.connect.noAddressNote[lang]}
              </p>
            </div>

            {/* 3 Collectible Kopi-Susu Style Social Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {/* WhatsApp */}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="kopi-lift group relative flex flex-col justify-between border-2 border-espresso bg-foam p-6 kopi-shadow-lg"
              >
                <span className="absolute -top-3.5 -left-2.5 border-2 border-espresso bg-vermilion px-2.5 py-0.5 font-mono text-[10px] font-bold text-paper rotate-[-3deg] kopi-shadow-sm">
                  {lang === 'en' ? '01 · FASTEST' : '01 · TERCEPAT'}
                </span>
                <div className="pt-2">
                  <div className="flex h-12 w-12 items-center justify-center border-2 border-espresso bg-vermilion text-paper mb-5 kopi-shadow-sm">
                    <WhatsAppIcon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-espresso mb-2">
                    {UI_COPY.connect.channels.whatsappTitle[lang]}
                  </h3>
                  <p className="text-sm text-mocha leading-relaxed mb-6">
                    {UI_COPY.connect.channels.whatsappDesc[lang]}
                  </p>
                </div>
                <span className="inline-flex items-center justify-between border-t-2 border-espresso pt-3 font-mono text-xs font-bold text-vermilion">
                  <span>{UI_COPY.connect.channels.whatsappAction[lang]}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>

              {/* Instagram */}
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="kopi-lift group relative flex flex-col justify-between border-2 border-espresso bg-foam p-6 kopi-shadow-lg"
              >
                <span className="absolute -top-3.5 -left-2.5 border-2 border-espresso bg-caramel px-2.5 py-0.5 font-mono text-[10px] font-bold text-paper rotate-[2deg] kopi-shadow-sm">
                  {lang === 'en' ? '02 · ROASTS' : '02 · SANGRAI'}
                </span>
                <div className="pt-2">
                  <div className="flex h-12 w-12 items-center justify-center border-2 border-espresso bg-marigold text-espresso mb-5 kopi-shadow-sm">
                    <InstagramIcon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-espresso mb-2">
                    {UI_COPY.connect.channels.instagramTitle[lang]}
                  </h3>
                  <p className="text-sm text-mocha leading-relaxed mb-6">
                    {UI_COPY.connect.channels.instagramDesc[lang]}
                  </p>
                </div>
                <span className="inline-flex items-center justify-between border-t-2 border-espresso pt-3 font-mono text-xs font-bold text-[#9A420E]">
                  <span>{UI_COPY.connect.channels.instagramAction[lang]}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>

              {/* Facebook */}
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="kopi-lift group relative flex flex-col justify-between border-2 border-espresso bg-foam p-6 kopi-shadow-lg"
              >
                <span className="absolute -top-3.5 -left-2.5 border-2 border-espresso bg-cobalt px-2.5 py-0.5 font-mono text-[10px] font-bold text-paper rotate-[-2deg] kopi-shadow-sm">
                  {lang === 'en' ? '03 · COMMUNITY' : '03 · KOMUNITAS'}
                </span>
                <div className="pt-2">
                  <div className="flex h-12 w-12 items-center justify-center border-2 border-espresso bg-cobalt text-paper mb-5 kopi-shadow-sm">
                    <FacebookIcon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-espresso mb-2">
                    {UI_COPY.connect.channels.facebookTitle[lang]}
                  </h3>
                  <p className="text-sm text-mocha leading-relaxed mb-6">
                    {UI_COPY.connect.channels.facebookDesc[lang]}
                  </p>
                </div>
                <span className="inline-flex items-center justify-between border-t-2 border-espresso pt-3 font-mono text-xs font-bold text-cobalt">
                  <span>{UI_COPY.connect.channels.facebookAction[lang]}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER — Espresso shot ink base matching ungrouped header layout */}
      <footer className="bg-espresso text-foam pb-24 sm:pb-10">
        <div className="kopi-layer-bar" />
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-10">
          {/* Exact ungrouped 3-zone header mirror */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b-2 border-foam/15">
            <a
              href="#top"
              className="flex items-center gap-3 whitespace-nowrap shrink-0"
            >
              <LogoMark size={36} />
              <span className="font-display text-xl font-extrabold tracking-tight text-foam">
                The Rustic Pour
              </span>
            </a>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-semibold text-foam/90"
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="hover:text-marigold transition-colors whitespace-nowrap shrink-0"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center border-2 border-foam/30 text-foam hover:border-vermilion hover:bg-vermilion transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border-2 border-foam/30 text-foam hover:border-marigold hover:bg-marigold hover:text-espresso transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center border-2 border-foam/30 text-foam hover:border-cobalt hover:bg-cobalt transition-colors"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Centered Developed by DEAW link */}
          <div className="pt-7 text-center space-y-1.5">
            <p className="text-sm text-foam/90">
              {UI_COPY.footer.developedPrefix[lang]}{' '}
              <a
                href={SOCIAL_LINKS.deawWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-marigold underline decoration-2 underline-offset-4 hover:text-foam transition-colors"
              >
                DEAW
              </a>
            </p>
            <p className="font-mono text-xs text-foam/55">
              {UI_COPY.footer.rights[lang]}
            </p>
          </div>
        </div>
      </footer>

      {/* Kopi Susu Stamp-Card Support Chat Widget */}
      <SupportChatWidget lang={lang} />
    </div>
  );
}
