import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

const CLASSICAL_BOOKS = [
  {
    id: 'bphs',
    folio: 'Folio I',
    title: 'Brihat Parashara Hora Shastra',
    sanskrit: 'बृहत् पाराशर होरा शास्त्र',
    author: 'Maharishi Parashara',
    era: 'Classical Vedic Era',
    spineColor: 'from-[#4A1812] via-[#6B231A] to-[#36100B]',
    coverGradient: 'from-[#3D1410] via-[#591E17] to-[#260B08]',
    shloka: 'ग्रहाणामादित्यादीनां भचक्रस्य च स्थितिम्। होराशास्त्रमिदं पुण्यं वक्ष्ये लोकहितैषया॥',
    overview:
      'The foundational compendium of Jyotish Shastra. It establishes the mathematical framework of Bhavas (houses), Shodashvarga (divisional charts), planetary dignities, and the 120-year Vimshottari Dasha system.',
    engineRules: [
      '12 Bhava significations & 16 Shodashvarga (D1–D60) derivations',
      'Vimshottari Mahadasha & Antardasha exact date computation',
      'Planetary dignity states: Uchcha, Neecha, Swakshetra & Mitra',
      'Manglik, Kaal Sarp & Kendra-Trikona Dosha evaluation',
    ],
    sampleRule:
      'When the Lagna Lord occupies a Kendra or Trikona in strength, foundational vitality and self-direction are fortified throughout the native’s Dasha cycles.',
  },
  {
    id: 'phaladeepika',
    folio: 'Folio II',
    title: 'Phaladeepika',
    sanskrit: 'फलदीपिका',
    author: 'Mantreswara',
    era: '13th Century CE',
    spineColor: 'from-[#16302B] via-[#1F473F] to-[#0E201C]',
    coverGradient: 'from-[#132924] via-[#1B3B34] to-[#0B1916]',
    shloka: 'ग्रहबलभावफलानि च योगविशेषान् दशाफलं चैव। वक्ष्ये स्फुटतरमधुना फलदीपिकया मया दृष्टम्॥',
    overview:
      'A master treatise dedicated to Phala (fruitful interpretation). It bridges raw planetary longitudes with concrete life outcomes—mapping Raja Yogas, Dhana Yogas, and transit activation.',
    engineRules: [
      'Raja Yoga, Dhana Yoga & Pancha Mahapurusha identification',
      'Shadbala & residential planetary strength scoring',
      'Gochara (transit) overlays against natal Moon & Lagna',
      '10th, 2nd & 11th house career and prosperity triggers',
    ],
    sampleRule:
      'Conjunction or mutual aspect between a Kendra lord and a Trikona lord generates Raja Yoga, manifesting its results during the Dasha of either participating graha.',
  },
  {
    id: 'brihat-jataka',
    folio: 'Folio III',
    title: 'Brihat Jataka',
    sanskrit: 'बृहज्जातकम्',
    author: 'Acharya Varahamihira',
    era: '6th Century CE',
    spineColor: 'from-[#1C2340] via-[#28335C] to-[#12172B]',
    coverGradient: 'from-[#181E38] via-[#232C52] to-[#0F1324]',
    shloka: 'मूर्तिस्त्वहोरात्रमपि प्रदिष्टं लग्नं तनुर्मानसमिन्दुरुक्तः।',
    overview:
      'Varahamihira’s celebrated horoscopic canon. Celebrated for mathematical precision, it codifies planetary aspects (Drishti), zodiacal temperament, and Nakshatra-level psychological nuances.',
    engineRules: [
      'Lagna (Ascendant) & Chandra Rashi temperament synthesis',
      'Full & special planetary Drishti (aspect) geometry',
      'Nakshatra Pada & lunar mansion behavioral mapping',
      'Constitutional vitality & Ayurdaya (longevity) markers',
    ],
    sampleRule:
      'The sign occupied by the Moon at birth shapes emotional perception, while the Lagna governs physical constitution and outward expression.',
  },
  {
    id: 'saravali',
    folio: 'Folio IV',
    title: 'Saravali',
    sanskrit: 'सारावली',
    author: 'Kalyana Varma',
    era: '10th Century CE',
    spineColor: 'from-[#3B2514] via-[#57371D] to-[#26170B]',
    coverGradient: 'from-[#332011] via-[#4C3019] to-[#1F1208]',
    shloka: 'सारावलीयं विदुषां मुदेऽस्तु ग्रहस्थितिज्ञप्तिविधौ प्रदीपा।',
    overview:
      'An exhaustive synthesis of ancient Jyotish lineages, cataloging multi-planet conjunctions across all twelve houses and illuminating subtle karmic patterns.',
    engineRules: [
      'Two-, three- & four-planet conjunction matrices per Bhava',
      'Karmic friction & emotional resilience pattern detection',
      'Surya, Chandra & Lagnesha house-placement synthesis',
      'Patrimony, domestic harmony & foreign travel indicators',
    ],
    sampleRule:
      'When benefics occupy the 2nd, 5th, and 9th houses free from malefic affliction, steady intellectual clarity and generational prosperity are sustained.',
  },
  {
    id: 'jataka-parijata',
    folio: 'Folio V',
    title: 'Jataka Parijata',
    sanskrit: 'जातक पारिजात',
    author: 'Vaidyanatha Dikshita',
    era: '15th Century CE',
    spineColor: 'from-[#2D1938] via-[#432554] to-[#1D0F24]',
    coverGradient: 'from-[#261530] via-[#3A204A] to-[#160B1C]',
    shloka: 'जातकपारिजातोऽयं विदुषां हृदये स्थितः। दैवज्ञजनतुष्ट्यर्थं क्रियते वैद्यनाथतः॥',
    overview:
      'Renowned for fine-grained divisional chart verification—especially Navamsha (D9)—alongside relationship compatibility and authentic, fear-free shastric remedies.',
    engineRules: [
      'Navamsha (D9) & Moon Chart cross-verification protocol',
      '7th House, Shukra & marital harmony assessment',
      'Nakshatra Gana, Nadi, Yoni & presiding Deity lookup',
      'Classical mantra, daana & ratna (gemstone) alignment',
    ],
    sampleRule:
      'A planet appearing weak in Rashi (D1) yet exalted or Vargottama in Navamsha (D9) regains inner strength and delivers auspicious results in maturity.',
  },
];

function RealisticBook3D({ book, isSelected, onSelect }) {
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: -18 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: -py * 10,
      y: -6 + px * 16,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: isSelected ? -8 : -18 });
  };

  const isOpenInPlace = isHovered;

  return (
    <button
      type="button"
      onClick={() => onSelect(book)}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col items-center text-left focus:outline-none"
      style={{ perspective: '1300px' }}
    >
      <div
        className="relative w-32 h-44 sm:w-36 sm:h-52 transition-transform duration-500 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${
            isOpenInPlace
              ? 'translateY(-12px) translateX(10px) scale(1.06)'
              : isSelected
              ? 'translateY(-8px) scale(1.04)'
              : 'translateY(0px)'
          }`,
        }}
      >
        {/* Right Page: Inner Parchment Page (Unobstructed & Crisp when cover swings open) */}
        <div
          className="absolute inset-0.5 rounded-r-md rounded-l-xs bg-gradient-to-br from-[#FAF2E1] via-[#F3E5C8] to-[#E7D4B0] border border-[#C9B38C] p-3 flex flex-col justify-between shadow-inner overflow-hidden"
          style={{ transform: 'translateZ(9px)' }}
        >
          {/* Subtle Spine Gutter Shadow */}
          <div className="absolute top-0 bottom-0 left-0 w-3.5 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
          {/* Inner Decorative Frame */}
          <div className="absolute inset-2 border border-[#8B1E0F]/25 rounded-xs pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between text-[8px] font-sans font-bold uppercase tracking-widest text-[#8B1E0F]">
            <span>{book.folio}</span>
            <span>ॐ</span>
          </div>

          <div className="relative z-10 my-auto space-y-1.5 pl-1">
            <div className="text-[9.5px] font-serif text-[#8B1E0F] font-bold leading-snug">
              {book.sanskrit}
            </div>
            <p className="text-[8.5px] font-serif italic text-[#3E2A23] leading-snug line-clamp-4">
              “{book.shloka}”
            </p>
            <div className="pt-1 border-t border-[#C9B38C]/70 text-[8px] font-sans text-[#4A3429] leading-tight font-medium">
              ✦ {book.engineRules[0]}
            </div>
          </div>

          <div className="relative z-10 text-center text-[7.5px] font-sans font-bold uppercase tracking-widest text-[#8B1E0F]">
            Click to Open Full Pages ↓
          </div>
        </div>

        {/* Front Hardcover (Hinges open around left spine on hover; NO overflow-hidden so preserve-3d works cleanly!) */}
        <div
          className="absolute inset-0 transition-transform duration-700"
          style={{
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            transform: isOpenInPlace
              ? 'translateZ(12px) rotateY(-136deg)'
              : 'translateZ(12px) rotateY(0deg)',
          }}
        >
          {/* Front Cover Face */}
          <div
            className={`absolute inset-0 rounded-r-md rounded-l-sm bg-gradient-to-br ${book.coverGradient} border ${
              isSelected ? 'border-[#F3E5AB] ring-2 ring-[#D4AF37]/40' : 'border-[#D4AF37]/45'
            } shadow-[0_18px_32px_rgba(0,0,0,0.75)] flex flex-col justify-between p-3.5 overflow-hidden`}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'translateZ(1px)',
            }}
          >
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_25%_20%,rgba(255,245,220,0.35),transparent_55%)] pointer-events-none" />
            <div className="absolute inset-2 border border-[#D4AF37]/40 rounded-sm pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between text-[9px] tracking-[0.18em] uppercase text-[#E8C868] font-sans font-bold">
              <span>{book.folio}</span>
              <span>ॐ</span>
            </div>

            <div className="relative z-10 text-center space-y-1 my-auto px-0.5">
              <div className="text-[10px] text-[#E8C868]/90 font-serif leading-snug">
                {book.sanskrit}
              </div>
              <h3 className="text-xs sm:text-[13px] font-bold font-serif text-[#FFF5DC] leading-tight">
                {book.title}
              </h3>
              <div className="w-8 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto my-1" />
              <p className="text-[10px] text-[#D9D2C5]/80 font-sans italic truncate">
                {book.author}
              </p>
            </div>

            <div className="relative z-10 text-center text-[8px] tracking-widest uppercase text-[#D4AF37]/80 font-sans">
              {isSelected ? 'Selected • Hover to Peek' : 'Hover to Open'}
            </div>
          </div>

          {/* Left Page (Inside of Front Cover — Clean Parchment, Zero Mirroring) */}
          <div
            className={`absolute inset-0 rounded-l-md rounded-r-sm bg-gradient-to-br ${book.coverGradient} p-1.5 border border-[#D4AF37]/40 shadow-xl`}
            style={{
              transform: 'rotateY(180deg) translateZ(1px)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            <div className="w-full h-full rounded-sm bg-gradient-to-bl from-[#FAF2E1] via-[#F3E5C8] to-[#E7D4B0] border border-[#C9B38C] p-2.5 flex flex-col justify-between text-[#2A1B18]">
              <div className="text-[7.5px] font-sans font-bold uppercase tracking-widest text-[#8B1E0F] flex justify-between">
                <span>{book.era}</span>
                <span>Granth</span>
              </div>
              <div className="my-auto text-center space-y-1">
                <div className="text-xs font-serif font-bold text-[#2A1B18] leading-tight">
                  {book.title}
                </div>
                <div className="w-6 h-px bg-[#8B1E0F]/40 mx-auto" />
                <div className="text-[9px] font-sans italic text-[#5C4438]">
                  {book.author}
                </div>
              </div>
              <div className="text-[7.5px] font-sans text-center text-[#6D5243]">
                {book.engineRules.length} Core Rules
              </div>
            </div>
          </div>
        </div>

        {/* Left Spine */}
        <div
          className={`absolute top-0 left-0 w-[24px] h-full bg-gradient-to-r ${book.spineColor} border-y border-l border-[#D4AF37]/45 rounded-l-sm flex items-center justify-center`}
          style={{ transform: 'rotateY(-90deg) translateZ(12px)' }}
        >
          <div className="w-full px-1 flex flex-col items-center justify-between h-[85%] opacity-75">
            <span className="w-2.5 h-0.5 bg-[#D4AF37]/70 rounded-full" />
            <span className="w-2.5 h-0.5 bg-[#D4AF37]/70 rounded-full" />
            <span className="w-2.5 h-0.5 bg-[#D4AF37]/70 rounded-full" />
          </div>
        </div>

        {/* Right Page Stack */}
        <div
          className="absolute top-1 right-0 w-[20px] h-[calc(100%-8px)] rounded-r-xs"
          style={{
            transform: 'rotateY(90deg) translateZ(calc(100% - 10px))',
            background:
              'repeating-linear-gradient(90deg, #EFE6D5 0px, #EFE6D5 2px, #D5C7AE 2px, #D5C7AE 3px)',
            boxShadow: 'inset 0 0 6px rgba(0,0,0,0.35)',
          }}
        />

        {/* Back Cover */}
        <div
          className={`absolute inset-0 rounded-r-md rounded-l-sm bg-gradient-to-br ${book.coverGradient} border border-[#D4AF37]/25`}
          style={{ transform: 'translateZ(-12px) rotateY(180deg)' }}
        />
      </div>

      {/* Shadow */}
      <div
        className={`mt-3 h-2.5 rounded-full blur-md transition-all duration-500 ${
          isOpenInPlace
            ? 'bg-[#D4AF37]/45 w-36'
            : isSelected
            ? 'bg-[#D4AF37]/35 w-32'
            : 'bg-black/70 w-24'
        }`}
      />
    </button>
  );
}

export default function AboutTeam() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [bookPage, setBookPage] = useState(0); // 0 = Treatise & Rules, 1 = Sample Shastric Logic
  const [flipAnim, setFlipAnim] = useState(false);
  const readerRef = useRef(null);

  const selectedBook = selectedIdx !== null ? CLASSICAL_BOOKS[selectedIdx] : null;

  const handleSelectBook = (book) => {
    const idx = CLASSICAL_BOOKS.findIndex((b) => b.id === book.id);
    if (selectedIdx === idx) {
      setSelectedIdx(null);
      return;
    }
    setFlipAnim(true);
    setSelectedIdx(idx);
    setBookPage(0);
    setTimeout(() => {
      setFlipAnim(false);
      readerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 220);
  };

  const handlePageFlip = (nextPage) => {
    setFlipAnim(true);
    setBookPage(nextPage);
    setTimeout(() => setFlipAnim(false), 260);
  };

  const handlePrevBook = () => {
    const base = selectedIdx ?? 0;
    const prev = (base - 1 + CLASSICAL_BOOKS.length) % CLASSICAL_BOOKS.length;
    setFlipAnim(true);
    setSelectedIdx(prev);
    setBookPage(0);
    setTimeout(() => setFlipAnim(false), 220);
  };

  const handleNextBook = () => {
    const base = selectedIdx ?? 0;
    const next = (base + 1) % CLASSICAL_BOOKS.length;
    setFlipAnim(true);
    setSelectedIdx(next);
    setBookPage(0);
    setTimeout(() => setFlipAnim(false), 220);
  };

  return (
    <div className="min-h-screen bg-[#120B08] text-[#F5F2E9] selection:bg-[#D4AF37] selection:text-[#120B08] relative overflow-hidden">
      {/* Subtle Ambient Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[520px] bg-gradient-to-b from-[#D4AF37]/12 via-[#8C6239]/5 to-transparent rounded-full blur-3xl" />
      </div>

      {/* ══════════════════════ 1. SINGLE-VIEWPORT HERO + HORIZONTAL ARCHITECTURE FLOW ══════════════════════ */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-12 relative z-10 min-h-[calc(100vh-4rem)] flex flex-col justify-center">
        {/* Compact Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-8 lg:mb-10">
          <span className="inline-block text-[11px] font-sans font-semibold uppercase tracking-[0.26em] text-[#D4AF37] border border-[#D4AF37]/30 bg-[#1C120F]/90 px-4 py-1 rounded-full">
            Classical Architecture • Direct Computation
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-tight leading-[1.15]">
            <span className="bg-gradient-to-r from-[#FFF5DC] via-[#E8C868] to-[#FFF5DC] bg-clip-text text-transparent">
              Classical Jyotish Rules.
              <br className="hidden sm:inline" /> Delivered Directly to You.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#D9D2C5] font-sans leading-relaxed font-light">
            Your birth coordinates flow straight into our <span className="text-[#F3E5AB] font-medium">AstroEngine</span>—codified from foundational Vedic treatises—and produce your complete Kundli directly, with no third-party intermediary.
          </p>
        </div>

        {/* Modern Horizontal 3-Stage Flow (Fits in One View!) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.3fr_auto_1fr] items-stretch gap-4 lg:gap-3">
          {/* STAGE 01: BIRTH INPUT */}
          <div className="rounded-2xl bg-[#1A110D]/90 backdrop-blur-md border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 transition p-5 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-md">
                  01 • Input Data
                </span>
                <span className="text-xs text-[#D4AF37]/80 font-mono">LAT / LON</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold font-serif text-[#FFF5DC] mb-2">
                Birth Date, Time & Coordinates
              </h2>
              <p className="text-xs sm:text-sm text-[#C2B7A3] font-sans leading-relaxed">
                Exact chronological and geographical coordinates entered by you—never routed to any human agent.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between text-[11px] font-sans text-[#E8C868]/90">
              <span>100% Private</span>
              <span>Zero Intermediaries</span>
            </div>
          </div>

          {/* FLOW CONNECTOR 1 */}
          <div className="flex items-center justify-center py-1 lg:py-0">
            <div className="hidden lg:flex items-center">
              <div className="w-8 h-[2px] bg-gradient-to-r from-[#D4AF37]/40 to-[#E8C868]" />
              <div className="w-2.5 h-2.5 rotate-45 border-t-2 border-r-2 border-[#E8C868] -ml-1.5" />
            </div>
            <div className="flex lg:hidden flex-col items-center">
              <div className="w-[2px] h-5 bg-gradient-to-b from-[#D4AF37]/40 to-[#E8C868]" />
              <div className="w-2 h-2 rotate-45 border-r-2 border-b-2 border-[#E8C868] -mt-1.5" />
            </div>
          </div>

          {/* STAGE 02: ASTROENGINE + CLASSICAL RULES */}
          <div className="rounded-2xl bg-gradient-to-b from-[#251812] to-[#19100C] border border-[#D4AF37]/60 p-5 sm:p-6 flex flex-col justify-between shadow-[0_0_35px_rgba(212,175,55,0.12)]">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#140D0A] bg-[#E8C868] px-2.5 py-1 rounded-md">
                  02 • AstroEngine Core
                </span>
                <span className="text-xs text-[#E8C868] font-mono">LAHIRI AYANAMSA</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold font-serif text-[#FFF5DC] mb-2">
                Astronomical Math + Shastric Rules
              </h2>
              <p className="text-xs sm:text-sm text-[#D9D2C5] font-sans leading-relaxed mb-3.5">
                Planetary longitudes are computed mathematically and evaluated against codified rules from the five classical treatises below.
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-[#120B08]/90 border border-[#D4AF37]/25 p-2.5">
                  <div className="text-[11px] font-bold font-sans text-[#E8C868]">
                    Ephemeris Math
                  </div>
                  <p className="text-[11px] text-[#B8AC99] font-sans mt-0.5 leading-snug">
                    Lagna, D1/D9, Nakshatra & Vimshottari Dasha
                  </p>
                </div>
                <div className="rounded-xl bg-[#120B08]/90 border border-[#D4AF37]/25 p-2.5">
                  <div className="text-[11px] font-bold font-sans text-[#E8C868]">
                    Book Rule Engine
                  </div>
                  <p className="text-[11px] text-[#B8AC99] font-sans mt-0.5 leading-snug">
                    Yogas, Dignities, Doshas & Classical Remedies
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#D4AF37]/20 flex items-center justify-between text-[11px] font-sans text-[#F3E5AB]">
              <span>Deterministic Logic</span>
              <span>5 Classical Granths</span>
            </div>
          </div>

          {/* FLOW CONNECTOR 2 */}
          <div className="flex items-center justify-center py-1 lg:py-0">
            <div className="hidden lg:flex items-center">
              <div className="w-8 h-[2px] bg-gradient-to-r from-[#D4AF37]/40 to-[#E8C868]" />
              <div className="w-2.5 h-2.5 rotate-45 border-t-2 border-r-2 border-[#E8C868] -ml-1.5" />
            </div>
            <div className="flex lg:hidden flex-col items-center">
              <div className="w-[2px] h-5 bg-gradient-to-b from-[#D4AF37]/40 to-[#E8C868]" />
              <div className="w-2 h-2 rotate-45 border-r-2 border-b-2 border-[#E8C868] -mt-1.5" />
            </div>
          </div>

          {/* STAGE 03: DIRECT TO YOU */}
          <div className="rounded-2xl bg-[#1A110D]/90 backdrop-blur-md border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 transition p-5 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-md">
                  03 • Direct Output
                </span>
                <span className="text-xs text-[#D4AF37]/80 font-mono">PDF REPORT</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold font-serif text-[#FFF5DC] mb-2">
                Your Complete Kundli Report
              </h2>
              <p className="text-xs sm:text-sm text-[#C2B7A3] font-sans leading-relaxed">
                Compiled instantaneously in your chosen language—accurate, transparent, and faithful to the original texts.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between text-[11px] font-sans text-[#E8C868]/90">
              <span>6 Languages</span>
              <span>Instant Delivery</span>
            </div>
          </div>
        </div>

        {/* Scroll cue to explore books */}
        <div className="mt-8 text-center">
          <a
            href="#classical-library"
            className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#D4AF37]/80 hover:text-[#F3E5AB] transition"
          >
            <span>Explore the Classical Texts Below</span>
            <span>↓</span>
          </a>
        </div>
      </section>

      {/* ══════════════════════ 2. INTERACTIVE 3D LIBRARY & OPEN-BOOK READER ══════════════════════ */}
      <section
        id="classical-library"
        className="py-16 px-5 sm:px-8 relative z-10 border-t border-[#D4AF37]/20 bg-[#170F0B]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#D4AF37] block">
              Classical Shastric Foundation
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-[#F7F4EB]">
              Foundational Vedic Treatises
            </h2>
            <p className="text-sm sm:text-base text-[#C2B7A3] font-sans max-w-2xl mx-auto font-light">
              Select any volume from the shelf to open its pages and inspect the exact rules codified into our AstroEngine.
            </p>
          </div>

          {/* 3D Book Shelf */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center mb-12">
            {CLASSICAL_BOOKS.map((book) => (
              <RealisticBook3D
                key={book.id}
                book={book}
                isSelected={selectedBook?.id === book.id}
                onSelect={handleSelectBook}
              />
            ))}
          </div>

          {/* INTERACTIVE TWO-PAGE OPEN BOOK SPREAD */}
          <div ref={readerRef} className="max-w-5xl mx-auto" style={{ perspective: '1600px' }}>
            {selectedBook ? (
              <div
                className={`rounded-2xl bg-gradient-to-br ${selectedBook.coverGradient} p-2.5 sm:p-4 border border-[#D4AF37]/50 shadow-[0_30px_60px_rgba(0,0,0,0.85)] transition-all duration-300`}
                style={{
                  transform: flipAnim ? 'rotateX(8deg) scale(0.97)' : 'rotateX(0deg) scale(1)',
                }}
              >
              {/* Two-Page Parchment Spread */}
              <div
                className={`relative grid grid-cols-1 md:grid-cols-2 rounded-xl overflow-hidden bg-[#F4EAD5] text-[#2A1B18] shadow-inner transition-all duration-300 ${
                  flipAnim ? 'opacity-80 scale-[0.99]' : 'opacity-100 scale-100'
                }`}
              >
                {/* Center Spine / Gutter Shadow */}
                <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-black/15 via-black/25 to-black/15 pointer-events-none z-20" />
                <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-[#8C6239]/40 pointer-events-none z-20" />

                {/* LEFT PAGE: Manuscript Identity & Shloka */}
                <div className="relative p-6 sm:p-8 md:pr-10 border-b md:border-b-0 md:border-r border-[#C9B38C]/60 bg-gradient-to-br from-[#F7EFE0] via-[#F3E6CE] to-[#EAD9B9] flex flex-col justify-between min-h-[340px]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[#8B1E0F]">
                      <span>{selectedBook.folio}</span>
                      <span>{selectedBook.era}</span>
                    </div>

                    <div className="border-t border-b border-[#C9B38C] py-3">
                      <div className="text-sm font-serif text-[#8B1E0F] mb-1">
                        {selectedBook.sanskrit}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#2A1B18] leading-tight">
                        {selectedBook.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-sans text-[#5C4438] mt-1">
                        Authored by <strong className="text-[#2A1B18]">{selectedBook.author}</strong>
                      </p>
                    </div>

                    {/* Classical Shloka Box */}
                    <div className="rounded-lg bg-[#EADAC0]/70 border-l-4 border-[#8B1E0F] px-4 py-3">
                      <p className="text-xs sm:text-sm font-serif text-[#4A2511] italic leading-relaxed">
                        “{selectedBook.shloka}”
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm font-sans text-[#3E2A23] leading-relaxed">
                      {selectedBook.overview}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-[#C9B38C]/60 flex items-center justify-between text-[11px] font-sans text-[#6D5243]">
                    <span>AstroDev Classical Archive</span>
                    <span>Page {bookPage === 0 ? '01' : '03'}</span>
                  </div>
                </div>

                {/* RIGHT PAGE: Interactive Codified Rules / Sample Logic */}
                <div className="relative p-6 sm:p-8 md:pl-10 bg-gradient-to-bl from-[#F7EFE0] via-[#F3E6CE] to-[#EAD9B9] flex flex-col justify-between min-h-[340px]">
                  <div>
                    {/* Interactive Page Tabs inside the Book */}
                    <div className="flex items-center justify-between gap-2 mb-5 pb-3 border-b border-[#C9B38C]">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handlePageFlip(0)}
                          className={`px-3 py-1 rounded-md text-[11px] font-sans font-bold uppercase tracking-wider transition ${
                            bookPage === 0
                              ? 'bg-[#8B1E0F] text-[#FFF5DC]'
                              : 'bg-[#E5D3B3] text-[#5C4438] hover:bg-[#D8C19A]'
                          }`}
                        >
                          Engine Rules
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePageFlip(1)}
                          className={`px-3 py-1 rounded-md text-[11px] font-sans font-bold uppercase tracking-wider transition ${
                            bookPage === 1
                              ? 'bg-[#8B1E0F] text-[#FFF5DC]'
                              : 'bg-[#E5D3B3] text-[#5C4438] hover:bg-[#D8C19A]'
                          }`}
                        >
                          Sample Principle
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] font-sans font-bold text-[#8B1E0F]">
                          Page {bookPage === 0 ? '02' : '04'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedIdx(null)}
                          className="text-[11px] font-sans font-bold text-[#5C4438] hover:text-[#8B1E0F] px-2 py-0.5 rounded border border-[#C9B38C]"
                          title="Close Manuscript"
                        >
                          ✕ Close
                        </button>
                      </div>
                    </div>

                    {bookPage === 0 ? (
                      <div className="space-y-3">
                        <h4 className="text-sm font-sans font-bold uppercase tracking-wider text-[#5C4438]">
                          Rules Codified in AstroEngine
                        </h4>
                        <ul className="space-y-2.5">
                          {selectedBook.engineRules.map((rule, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 rounded-lg bg-[#FAF4E8]/80 border border-[#C9B38C]/70 px-3.5 py-2.5 text-xs sm:text-sm font-sans text-[#2A1B18]"
                            >
                              <span className="text-[#8B1E0F] font-bold mt-0.5">✦</span>
                              <span>{rule}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <h4 className="text-sm font-sans font-bold uppercase tracking-wider text-[#5C4438]">
                          Classical Rule Application
                        </h4>
                        <div className="rounded-xl bg-[#FAF4E8] border border-[#C9B38C] p-4 space-y-2">
                          <div className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#8B1E0F]">
                            Direct Shastric Logic
                          </div>
                          <p className="text-sm font-serif text-[#2A1B18] leading-relaxed">
                            “{selectedBook.sampleRule}”
                          </p>
                        </div>
                        <p className="text-xs font-sans text-[#5C4438] leading-relaxed">
                          AstroEngine evaluates this condition deterministically against your natal longitudes and
                          divisional charts—ensuring consistent, bias-free interpretation.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Book Navigation Footer */}
                  <div className="mt-6 pt-3 border-t border-[#C9B38C]/60 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handlePrevBook}
                      className="text-xs font-sans font-bold text-[#8B1E0F] hover:underline flex items-center gap-1"
                    >
                      ← Previous Granth
                    </button>
                    <button
                      type="button"
                      onClick={handleNextBook}
                      className="text-xs font-sans font-bold text-[#8B1E0F] hover:underline flex items-center gap-1"
                    >
                      Next Granth →
                    </button>
                  </div>
                </div>
              </div>
            </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#D4AF37]/30 bg-[#1C120F]/60 py-8 px-6 text-center">
                <p className="text-sm font-serif text-[#E8C868]">
                  Select any treatise on the shelf above to open its full manuscript pages.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════ 3. COMPACT CTA ══════════════════════ */}
      <section className="py-12 px-6 text-center relative z-10 border-t border-[#D4AF37]/20">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#FFF5DC]">
            Pure Calculation. Classical Authority.
          </h2>
          <p className="text-sm text-[#C2B7A3] font-sans font-light">
            Generate your complete Kundli report directly from the AstroEngine in seconds.
          </p>
          <div className="pt-1">
            <Link
              to="/generate"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B88B28] text-[#140D0A] font-sans font-bold text-sm tracking-wide shadow-lg shadow-[#D4AF37]/25 hover:brightness-110 transition"
            >
              Generate Your Kundli Now →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
