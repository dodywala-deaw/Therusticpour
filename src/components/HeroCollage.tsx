import { useEffect, useState } from 'react';
import { Language, MEDIA, UI_COPY } from '../data/content';
import { WhatsAppIcon } from './SocialIcons';

interface CollageSlide {
  id: string;
  src: string;
  label: Record<Language, string>;
  note: Record<Language, string>;
  alt: Record<Language, string>;
  stampText?: Record<Language, string>;
  stampClass?: string;
}

const SLIDES: CollageSlide[] = [
  {
    id: 'aren',
    src: MEDIA.kopiSusu,
    label: { en: 'Kopi Susu', id: 'Kopi Susu' },
    note: { en: 'Gula Aren · 24K', id: 'Gula Aren · 24K' },
    alt: {
      en: 'Layered iced palm sugar latte Es Kopi Susu Gula Aren resting on a marigold woven coaster',
      id: 'Segelas Es Kopi Susu Gula Aren berlapis di atas tatakan kuning marigold',
    },
    stampText: { en: 'House Fav', id: 'Favorit' },
    stampClass: 'bg-vermilion text-paper',
  },
  {
    id: 'bar',
    src: MEDIA.hero,
    label: { en: 'Pour Bar', id: 'Bar Seduh' },
    note: { en: 'Sunlit Teak Counter', id: 'Meja Kayu Jati' },
    alt: {
      en: 'Barista pouring steaming water into a glass V60 dripper at the teak coffee bar inside The Rustic Pour in Yogyakarta',
      id: 'Barista menuang air panas ke V60 kaca di bar kayu jati The Rustic Pour Yogyakarta',
    },
    stampText: { en: 'Jogja', id: 'Jogja' },
    stampClass: 'bg-marigold text-espresso',
  },
  {
    id: 'v60',
    src: MEDIA.v60,
    label: { en: 'V60 Pour', id: 'Seduh V60' },
    note: { en: 'Single Origin · 28K', id: 'Single Origin · 28K' },
    alt: {
      en: 'Copper gooseneck kettle pouring water over a ceramic V60 dripper filled with Indonesian coffee',
      id: 'Teko leher angsa menuang air ke V60 keramik dengan kopi Nusantara',
    },
    stampText: { en: 'Hand Pour', id: 'Manual' },
    stampClass: 'bg-cobalt text-paper',
  },
  {
    id: 'bake',
    src: MEDIA.pastry,
    label: { en: 'House Bakes', id: 'Kue Hangat' },
    note: { en: 'Banana Bread · 26K', id: 'Roti Pisang · 26K' },
    alt: {
      en: 'Caramelized banana bread beside a cobalt blue cappuccino cup in morning light',
      id: 'Roti pisang karamel di samping cappuccino cangkir biru kobalt',
    },
    stampText: { en: 'Fresh', id: 'Hangat' },
    stampClass: 'bg-caramel text-paper',
  },
  {
    id: 'corner',
    src: MEDIA.corner,
    label: { en: 'Teak Corner', id: 'Sudut Santai' },
    note: { en: 'Yogyakarta Room', id: 'Ruang Jogja' },
    alt: {
      en: 'Cozy seating corner with red and indigo woven cushions inside The Rustic Pour in Yogyakarta',
      id: 'Sudut duduk nyaman dengan bantal tenun merah-nila di The Rustic Pour Yogyakarta',
    },
  },
];

interface HeroCollageProps {
  lang: Language;
  whatsappHref: string;
}

export function HeroCollage({ lang, whatsappHref }: HeroCollageProps) {
  const [activeId, setActiveId] = useState<string>('aren');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveId((current) => {
        const idx = SLIDES.findIndex((s) => s.id === current);
        return SLIDES[(idx + 1) % SLIDES.length].id;
      });
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused]);

  const selectSlide = (id: string) => {
    setActiveId(id);
    setPaused(true);
  };

  const printAren = SLIDES[0];
  const printBar = SLIDES[1];
  const printV60 = SLIDES[2];
  const printBake = SLIDES[3];

  return (
    <section
      className="collage-stage relative w-full bg-roast border-b-2 border-espresso overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-bleed horizontal cross-fading Kopi Susu stage */}
      <div className="relative w-full h-[390px] sm:h-[510px] lg:h-[670px] overflow-hidden">
        {SLIDES.map((slide, idx) => {
          const isActive = slide.id === activeId;
          return (
            <img
              key={slide.id}
              src={slide.src}
              alt={isActive ? slide.alt[lang] : ''}
              aria-hidden={!isActive}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding={idx === 0 ? 'sync' : 'async'}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[900ms] ease-out ${
                isActive
                  ? 'opacity-100 scale-[1.03]'
                  : 'opacity-0 scale-[1.09] pointer-events-none'
              }`}
            />
          );
        })}

        {/* Layered Kopi Susu scrim: espresso shot left → warm gula aren caramel glaze → soft golden rim */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-espresso/92 via-roast/68 to-caramel/22"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-espresso/88 via-transparent to-espresso/22"
          aria-hidden="true"
        />

        {/* Ambient caramel & marigold glow behind floating prints */}
        <div
          className="pointer-events-none hidden lg:block absolute right-[12%] top-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full bg-marigold/22 blur-[110px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden lg:block absolute right-[28%] -bottom-24 h-[340px] w-[340px] rounded-full bg-caramel/30 blur-[90px]"
          aria-hidden="true"
        />

        {/* DESKTOP OVERLAPPING KOPI-SUSU PRINT STACK */}
        <div className="hidden lg:block absolute inset-0 mx-auto max-w-[1440px] pointer-events-none">
          {/* Print A — Back-left Teak Pour Bar */}
          <button
            type="button"
            onClick={() => selectSlide(printBar.id)}
            aria-label={`Show ${printBar.label[lang]}`}
            className={`collage-drift-a pointer-events-auto group absolute right-[30%] top-[10%] w-[265px] border-2 border-espresso bg-foam p-2.5 kopi-shadow transition-all duration-300 hover:!scale-105 hover:!rotate-0 hover:z-50 cursor-pointer text-left ${
              activeId === printBar.id ? 'z-40 ring-4 ring-marigold' : 'z-10'
            }`}
          >
            <div className="aspect-[4/3] w-full overflow-hidden border-2 border-espresso">
              <img
                src={printBar.src}
                alt={printBar.alt[lang]}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-2 flex items-baseline justify-between px-0.5">
              <span className="font-display text-sm font-bold text-espresso">
                {printBar.label[lang]}
              </span>
              <span className="font-mono text-[10px] font-bold text-caramel">
                {printBar.note[lang]}
              </span>
            </div>
          </button>

          {/* Print B — Upper-right V60 Pour-Over */}
          <button
            type="button"
            onClick={() => selectSlide(printV60.id)}
            aria-label={`Show ${printV60.label[lang]}`}
            className={`collage-drift-b pointer-events-auto group absolute right-[3.5%] top-[6%] w-[280px] border-2 border-espresso bg-foam p-2.5 kopi-shadow-lg transition-all duration-300 hover:!scale-105 hover:!rotate-0 hover:z-50 cursor-pointer text-left ${
              activeId === printV60.id ? 'z-40 ring-4 ring-cobalt' : 'z-20'
            }`}
          >
            <span className="absolute -top-3 -right-2.5 border-2 border-espresso bg-cobalt px-2 py-0.5 font-mono text-[10px] font-bold text-paper rotate-[4deg] kopi-shadow-sm">
              {printV60.stampText?.[lang]}
            </span>
            <div className="aspect-[4/3] w-full overflow-hidden border-2 border-espresso">
              <img
                src={printV60.src}
                alt={printV60.alt[lang]}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-2 flex items-baseline justify-between px-0.5">
              <span className="font-display text-sm font-bold text-espresso">
                {printV60.label[lang]}
              </span>
              <span className="font-mono text-[10px] font-bold text-cobalt">
                {printV60.note[lang]}
              </span>
            </div>
          </button>

          {/* Print C — STAR SPOTLIGHT: Signature Es Kopi Susu Gula Aren Card */}
          <button
            type="button"
            onClick={() => selectSlide(printAren.id)}
            aria-label={`Show ${printAren.label[lang]}`}
            className={`collage-drift-c pointer-events-auto group absolute right-[18%] bottom-[7%] w-[328px] border-2 border-espresso bg-foam p-3 kopi-shadow-lg transition-all duration-300 hover:!scale-105 hover:!rotate-0 hover:z-50 cursor-pointer text-left ${
              activeId === printAren.id ? 'z-40 ring-4 ring-vermilion' : 'z-30'
            }`}
          >
            <span className="absolute -top-3.5 -left-3 border-2 border-espresso bg-vermilion px-2.5 py-0.5 font-mono text-[10px] font-bold text-paper rotate-[-4deg] kopi-shadow-sm">
              {printAren.stampText?.[lang]}
            </span>
            <div className="aspect-[4/3] w-full overflow-hidden border-2 border-espresso">
              <img
                src={printAren.src}
                alt={printAren.alt[lang]}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-2.5 flex items-baseline justify-between px-0.5">
              <span className="font-display text-base font-bold text-espresso">
                {printAren.label[lang]}
              </span>
              <span className="font-mono text-xs font-bold text-vermilion">
                {printAren.note[lang]}
              </span>
            </div>
          </button>

          {/* Print D — Far-right House Bakes peeking off edge */}
          <button
            type="button"
            onClick={() => selectSlide(printBake.id)}
            aria-label={`Show ${printBake.label[lang]}`}
            className={`collage-drift-d pointer-events-auto group absolute -right-4 bottom-[5%] w-[250px] border-2 border-espresso bg-foam p-2.5 kopi-shadow transition-all duration-300 hover:!scale-105 hover:!right-3 hover:!rotate-0 hover:z-50 cursor-pointer text-left ${
              activeId === printBake.id ? 'z-40 ring-4 ring-marigold' : 'z-20'
            }`}
          >
            <div className="aspect-[4/3] w-full overflow-hidden border-2 border-espresso">
              <img
                src={printBake.src}
                alt={printBake.alt[lang]}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-2 flex items-baseline justify-between px-0.5">
              <span className="font-display text-sm font-bold text-espresso">
                {printBake.label[lang]}
              </span>
              <span className="font-mono text-[10px] font-bold text-caramel">
                {printBake.note[lang]}
              </span>
            </div>
          </button>
        </div>

        {/* MOBILE / TABLET OVERLAPPING KOPI-SUSU MINI FAN */}
        <div
          className="lg:hidden absolute right-3 bottom-4 flex items-end -space-x-7 pointer-events-auto z-20"
          aria-label="Gallery preview prints"
        >
          {[printV60, printAren, printBake].map((slide, idx) => {
            const isSelected = activeId === slide.id;
            const rotateClass =
              idx === 0 ? '-rotate-6' : idx === 1 ? 'rotate-2 mb-3' : 'rotate-6';
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => selectSlide(slide.id)}
                aria-label={`Show ${slide.label[lang]}`}
                className={`w-[94px] sm:w-[132px] border-2 border-espresso bg-foam p-1 kopi-shadow-sm transition-transform duration-300 cursor-pointer ${rotateClass} ${
                  isSelected ? 'z-30 scale-105 ring-2 ring-marigold' : idx === 1 ? 'z-20' : 'z-10'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden border border-espresso">
                  <img
                    src={slide.src}
                    alt={slide.alt[lang]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* FOREGROUND COPY ANCHORED LEFT */}
        <div className="absolute inset-0 z-30 flex flex-col justify-between pointer-events-none">
          <div />

          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 pb-6 sm:pb-10 lg:pb-12">
            <div className="max-w-[520px] xl:max-w-[560px] pointer-events-auto">
              <p className="font-mono text-[11px] sm:text-xs font-semibold text-marigold mb-2.5 tracking-wide">
                {UI_COPY.hero.eyebrow[lang]}
              </p>
              <h1
                className="font-display italic font-extrabold text-foam leading-[0.94] tracking-tight mb-4"
                style={{
                  fontSize: 'clamp(2.65rem, 6vw, 5.4rem)',
                  textWrap: 'balance',
                  textShadow: '0 4px 24px rgba(30,20,14,0.55)',
                }}
              >
                {UI_COPY.hero.title[lang]}
              </h1>

              {/* Desktop inline subtitle & primary CTAs */}
              <div className="hidden lg:block">
                <p className="text-base text-latte leading-relaxed max-w-md mb-6">
                  {UI_COPY.hero.subtitle[lang]}
                </p>
                <div className="flex flex-wrap items-center gap-3 mb-7">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kopi-lift inline-flex min-h-[44px] items-center gap-2 border-2 border-espresso bg-vermilion px-5 py-2.5 text-sm font-bold text-paper kopi-shadow-sm whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  </a>
                  <a
                    href="#menu"
                    className="inline-flex min-h-[44px] items-center border-2 border-espresso bg-foam px-5 py-2.5 text-sm font-bold text-espresso hover:bg-marigold transition-colors whitespace-nowrap shrink-0"
                  >
                    {UI_COPY.hero.secondaryCta[lang]}
                  </a>
                </div>
              </div>

              {/* Desktop filmstrip switcher */}
              <div
                className="hidden lg:flex items-center gap-1.5"
                role="tablist"
                aria-label="Hero backdrop frames"
              >
                {SLIDES.map((slide, idx) => {
                  const isActive = slide.id === activeId;
                  return (
                    <button
                      key={slide.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => selectSlide(slide.id)}
                      className={`flex items-center gap-2 border-2 px-2.5 py-1 font-mono text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'border-espresso bg-foam text-espresso kopi-shadow-sm'
                          : 'border-foam/35 bg-espresso/55 text-foam/90 hover:border-marigold hover:text-marigold'
                      }`}
                    >
                      <span>0{idx + 1}</span>
                      {isActive && <span>{slide.label[lang]}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET CAPTION + FILMSTRIP SWITCHER */}
      <div className="lg:hidden border-t-2 border-espresso bg-foam px-4 sm:px-6 py-5 space-y-4">
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Hero backdrop frames"
        >
          {SLIDES.map((slide, idx) => {
            const isActive = slide.id === activeId;
            return (
              <button
                key={slide.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => selectSlide(slide.id)}
                className={`border-2 border-espresso px-2.5 py-1 font-mono text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-marigold text-espresso'
                    : 'bg-paper text-mocha hover:bg-latte'
                }`}
              >
                0{idx + 1} · {slide.label[lang]}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-espresso leading-relaxed">
          {UI_COPY.hero.subtitle[lang]}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="kopi-lift inline-flex min-h-[44px] items-center gap-2 border-2 border-espresso bg-vermilion px-4 py-2 text-xs sm:text-sm font-bold text-paper kopi-shadow-sm whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{UI_COPY.hero.primaryCta[lang]}</span>
          </a>
          <a
            href="#menu"
            className="inline-flex min-h-[44px] items-center border-2 border-espresso bg-latte px-4 py-2 text-xs sm:text-sm font-bold text-espresso hover:bg-marigold transition-colors whitespace-nowrap shrink-0"
          >
            {UI_COPY.hero.secondaryCta[lang]}
          </a>
        </div>
      </div>

      {/* Layered Espresso/Caramel Marquee Ticker */}
      <div className="marquee-shell overflow-hidden border-t-2 border-espresso bg-espresso text-foam py-2.5">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-8 pr-8 font-mono text-xs sm:text-sm font-semibold whitespace-nowrap"
            >
              {UI_COPY.marquee[lang].map((entry) => (
                <span
                  key={`${dup}-${entry}`}
                  className="inline-flex items-center gap-8"
                >
                  <span>{entry}</span>
                  <span className="text-marigold" aria-hidden="true">
                    ◆
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
