import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CLASSICAL_BOOKS = [
  {
    id: 'bphs',
    rank: '01',
    title: 'Brihat Parashara Hora Shastra',
    sanskrit: 'बृहत् पाराशर होरा शास्त्र',
    author: 'Maharishi Parashara',
    era: 'Classical Vedic Era',
    spineColor: 'from-[#4A1812] via-[#6B231A] to-[#36100B]',
    coverGradient: 'from-[#3D1410] via-[#591E17] to-[#260B08]',
    accent: '#E8C868',
    summary:
      'The foundational encyclopaedia of Jyotish Shastra. Virtually every Vedic astrologer begins here for planetary natures, house significations, and Vimshottari Dasha.',
    engineRules: [
      '12 Bhava (House) & 16 Shodashvarga (Divisional) chart rules',
      'Vimshottari Dasha & Antardasha timeline calculations',
      'Planetary dignity (Exalted, Debilitated, Own, Friendly signs)',
      'Manglik, Kaal Sarp & Dosha detection logic',
    ],
  },
  {
    id: 'phaladeepika',
    rank: '02',
    title: 'Phaladeepika',
    sanskrit: 'फलदीपिका',
    author: 'Mantreswara',
    era: '13th Century CE',
    spineColor: 'from-[#16302B] via-[#1F473F] to-[#0E201C]',
    coverGradient: 'from-[#132924] via-[#1B3B34] to-[#0B1916]',
    accent: '#E8C868',
    summary:
      'The premier classical manual for interpreting planetary results (Phala), Raja Yogas, Dhana Yogas, and timing of real-life events.',
    engineRules: [
      'Raja Yoga, Dhana Yoga & Pancha Mahapurusha combinations',
      'Shadbala & planetary strength scoring thresholds',
      'Transit (Gochara) & Dasha fruit-bearing rules',
      'Career, wealth & marriage house activation rules',
    ],
  },
  {
    id: 'brihat-jataka',
    rank: '03',
    title: 'Brihat Jataka',
    sanskrit: 'बृहज्जातकम्',
    author: 'Acharya Varahamihira',
    era: '6th Century CE',
    spineColor: 'from-[#1C2340] via-[#28335C] to-[#12172B]',
    coverGradient: 'from-[#181E38] via-[#232C52] to-[#0F1324]',
    accent: '#E8C868',
    summary:
      'Varahamihira’s concise, mathematically rigorous cornerstone on natal horoscopy, zodiacal signs, Nakshatras, and planetary aspects.',
    engineRules: [
      'Lagna (Ascendant) & Moon Rashi temperament mapping',
      'Drishti (Planetary Aspect) geometry & house influence',
      'Nakshatra Pada & Lunar mansion personality traits',
      'Physical constitution & longevity indicators',
    ],
  },
  {
    id: 'saravali',
    rank: '04',
    title: 'Saravali',
    sanskrit: 'सारावली',
    author: 'Kalyana Varma',
    era: '10th Century CE',
    spineColor: 'from-[#3B2514] via-[#57371D] to-[#26170B]',
    coverGradient: 'from-[#332011] via-[#4C3019] to-[#1F1208]',
    accent: '#E8C868',
    summary:
      'A masterwork synthesizing ancient horoscopic traditions—detailing hundreds of planetary conjunctions, house placements, and karmic patterns.',
    engineRules: [
      'Multi-planet conjunctions in houses 1 through 12',
      'Karmic & emotional challenge pattern recognition',
      'Sun, Moon & Lagna Lord house-placement interpretations',
      'Wealth, family & foreign travel yoga rules',
    ],
  },
  {
    id: 'jataka-parijata',
    rank: '05',
    title: 'Jataka Parijata',
    sanskrit: 'जातक पारिजात',
    author: 'Vaidyanatha Dikshita',
    era: '15th Century CE',
    spineColor: 'from-[#2D1938] via-[#432554] to-[#1D0F24]',
    coverGradient: 'from-[#261530] via-[#3A204A] to-[#160B1C]',
    accent: '#E8C868',
    summary:
      'Renowned for deep divisional analysis (Navamsha D9), relationship harmony, and authentic shastric remedies without superstition.',
    engineRules: [
      'Navamsha (D9) & Moon Chart cross-verification rules',
      '7th House, Venus & marital compatibility parameters',
      'Nakshatra Gana, Nadi, Yoni & Deity attributes',
      'Traditional mantra, daana & gemstone alignment rules',
    ],
  },
];

function RealisticBook3D({ book, isSelected, onSelect }) {
  const [tilt, setTilt] = useState({ x: 0, y: -18 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: -py * 16,
      y: -14 + px * 26,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: isSelected ? -6 : -18 });
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(book)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col items-center text-left focus:outline-none"
      style={{ perspective: '1200px' }}
    >
      {/* 3D Book Container */}
      <div
        className="relative w-40 h-56 sm:w-44 sm:h-60 transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${
            isSelected ? 'translateY(-10px) scale(1.04)' : 'translateY(0px)'
          }`,
        }}
      >
        {/* Front Hardcover */}
        <div
          className={`absolute inset-0 rounded-r-lg rounded-l-sm bg-gradient-to-br ${book.coverGradient} border border-[#D4AF37]/50 shadow-[0_22px_38px_rgba(0,0,0,0.75)] flex flex-col justify-between p-4 overflow-hidden`}
          style={{ transform: 'translateZ(14px)' }}
        >
          {/* Subtle Leather Grain & Gold Sheen */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_25%_20%,rgba(255,245,220,0.35),transparent_55%)] pointer-events-none" />
          {/* Inner Embossed Gold Frame */}
          <div className="absolute inset-2.5 border border-[#D4AF37]/45 rounded pointer-events-none" />
          <div className="absolute inset-3.5 border border-[#D4AF37]/20 rounded pointer-events-none" />

          {/* Top Rank + Ornament */}
          <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#E8C868] font-sans font-bold">
            <span>GRANTH {book.rank}</span>
            <span className="text-xs">ॐ</span>
          </div>

          {/* Center Title */}
          <div className="relative z-10 text-center space-y-1.5 my-auto px-1">
            <div className="text-[11px] text-[#E8C868]/90 font-serif leading-snug">
              {book.sanskrit}
            </div>
            <h3 className="text-sm sm:text-[15px] font-bold font-serif text-[#FFF5DC] leading-tight drop-shadow">
              {book.title}
            </h3>
            <div className="w-10 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto my-1" />
            <p className="text-[11px] text-[#D9D2C5]/85 font-sans italic">
              {book.author}
            </p>
          </div>

          {/* Bottom Era */}
          <div className="relative z-10 text-center text-[9px] tracking-widest uppercase text-[#D4AF37]/80 font-sans">
            {book.era}
          </div>
        </div>

        {/* Left Book Spine (3D thickness) */}
        <div
          className={`absolute top-0 left-0 w-[28px] h-full bg-gradient-to-r ${book.spineColor} border-y border-l border-[#D4AF37]/45 rounded-l-sm flex items-center justify-center`}
          style={{
            transform: 'rotateY(-90deg) translateZ(14px)',
          }}
        >
          <div className="w-full px-1 flex flex-col items-center justify-between h-[85%] opacity-75">
            <span className="w-3 h-0.5 bg-[#D4AF37]/70 rounded-full" />
            <span className="w-3 h-0.5 bg-[#D4AF37]/70 rounded-full" />
            <span className="w-3 h-0.5 bg-[#D4AF37]/70 rounded-full" />
          </div>
        </div>

        {/* Right Page Edges (Realistic stacked paper) */}
        <div
          className="absolute top-1.5 right-0 w-[24px] h-[calc(100%-12px)] rounded-r-xs"
          style={{
            transform: 'rotateY(90deg) translateZ(calc(100% - 12px))',
            background:
              'repeating-linear-gradient(90deg, #EFE6D5 0px, #EFE6D5 2px, #D5C7AE 2px, #D5C7AE 3px)',
            boxShadow: 'inset 0 0 8px rgba(0,0,0,0.35)',
          }}
        />

        {/* Back Cover */}
        <div
          className={`absolute inset-0 rounded-r-lg rounded-l-sm bg-gradient-to-br ${book.coverGradient} border border-[#D4AF37]/25`}
          style={{ transform: 'translateZ(-14px) rotateY(180deg)' }}
        />
      </div>

      {/* Floor Shadow */}
      <div
        className={`mt-4 h-3 w-32 rounded-full blur-md transition-all duration-300 ${
          isSelected ? 'bg-[#D4AF37]/35 w-36' : 'bg-black/70 group-hover:bg-[#D4AF37]/20'
        }`}
      />

      {/* Selected Pill */}
      <span
        className={`mt-2 text-[11px] font-sans font-semibold tracking-wider uppercase px-3 py-1 rounded-full transition-all ${
          isSelected
            ? 'bg-[#D4AF37] text-[#140D0A]'
            : 'text-[#C2B7A3] group-hover:text-[#F3E5AB]'
        }`}
      >
        {isSelected ? 'Viewing Rules' : 'Inspect Book'}
      </span>
    </button>
  );
}

export default function AboutTeam() {
  const [selectedBook, setSelectedBook] = useState(CLASSICAL_BOOKS[0]);

  return (
    <div className="min-h-screen bg-[#140D0A] text-[#F5F2E9] selection:bg-[#D4AF37] selection:text-[#140D0A] relative overflow-hidden">
      {/* Ambient Gold Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-b from-[#D4AF37]/15 via-[#8C6239]/5 to-transparent rounded-full blur-3xl opacity-75" />
        <div className="absolute bottom-20 -right-24 w-96 h-96 bg-[#8C6239]/10 rounded-full blur-3xl" />
      </div>

      {/* ══════════════════════ 1. HERO: DIRECT, NO MIDDLEMAN ══════════════════════ */}
      <section className="max-w-5xl mx-auto px-6 pt-28 pb-12 text-center relative z-10 space-y-5">
        <span className="inline-block text-xs font-sans font-bold uppercase tracking-[0.25em] text-[#D4AF37] border border-[#D4AF37]/30 bg-[#1C120F] px-4 py-1.5 rounded-full">
          How AstroDev Works • Zero Middlemen
        </span>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-serif tracking-tight leading-[1.15]">
          <span className="bg-gradient-to-r from-[#FFF5DC] via-[#E8C868] to-[#FFF5DC] bg-clip-text text-transparent">
            Pure Classical Rules.
            <br />
            Directly to You.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-[#D9D2C5] font-sans max-w-2xl mx-auto leading-relaxed font-light">
          No 3rd person. No human intermediary. No guesswork. Your exact birth data goes straight into our{' '}
          <span className="text-[#F3E5AB] font-medium">AstroEngine</span>—built on the top 5 classical Vedic
          astrology texts—and returns your complete Kundli report directly to you.
        </p>

        {/* 3 Clear Guarantees */}
        <div className="pt-3 flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs sm:text-sm font-sans text-[#E8C868]">
          <span className="px-4 py-2 rounded-xl bg-[#1C120F] border border-[#D4AF37]/25">
            ⚡ Exact Astronomical Math
          </span>
          <span className="px-4 py-2 rounded-xl bg-[#1C120F] border border-[#D4AF37]/25">
            📚 5 Classical Vedic Granths
          </span>
          <span className="px-4 py-2 rounded-xl bg-[#1C120F] border border-[#D4AF37]/25">
            🚫 Zero 3rd-Person Middleman
          </span>
        </div>
      </section>

      {/* ══════════════════════ 2. HIERARCHICAL FLOW DIAGRAM ══════════════════════ */}
      <section className="max-w-4xl mx-auto px-6 py-10 relative z-10">
        <div className="text-center mb-10 space-y-1.5">
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
            System Hierarchy
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#F7F4EB]">
            From Your Birth Details to Your Report
          </h2>
        </div>

        <div className="flex flex-col items-center">
          {/* LEVEL 1: YOUR INPUT */}
          <div className="w-full max-w-xl rounded-2xl bg-[#1C120F] border border-[#D4AF37]/40 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#D4AF37]">
                Step 01 • Your Input
              </span>
              <span className="text-lg">📍</span>
            </div>
            <h3 className="text-xl font-bold font-serif text-[#FFF5DC]">
              Birth Date, Time & Exact Coordinates
            </h3>
            <p className="text-sm text-[#C2B7A3] font-sans mt-1.5 leading-relaxed">
              You enter your date of birth, exact birth time, and birth place (latitude & longitude). Nothing is sent to
              any third-party person.
            </p>
          </div>

          {/* Connector Arrow */}
          <div className="flex flex-col items-center my-1">
            <div className="w-0.5 h-7 bg-gradient-to-b from-[#D4AF37] to-[#E8C868]" />
            <div className="w-2.5 h-2.5 rotate-45 border-r-2 border-b-2 border-[#E8C868] -mt-1.5" />
          </div>

          {/* LEVEL 2: ASTROENGINE + BOOK RULES */}
          <div className="w-full max-w-2xl rounded-2xl bg-gradient-to-b from-[#241712] to-[#1A100C] border-2 border-[#D4AF37]/60 p-6 sm:p-7 shadow-[0_0_40px_rgba(212,175,55,0.12)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#E8C868]">
                Step 02 • The AstroEngine
              </span>
              <span className="text-lg">⚙️</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#FFF5DC]">
              Astronomical Calculation + Classical Rule Engine
            </h3>
            <p className="text-sm text-[#D9D2C5] font-sans mt-1.5 leading-relaxed">
              Our engine computes exact planetary longitudes using <strong className="text-[#F3E5AB]">Lahiri Ayanamsa</strong>{' '}
              and evaluates them directly against the codified rules of the <strong className="text-[#F3E5AB]">5 Classical Vedic Books</strong> below.
            </p>

            {/* Sub-hierarchy inside AstroEngine */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#140D0A]/80 border border-[#D4AF37]/25 p-3.5">
                <div className="text-xs font-bold font-sans uppercase tracking-wider text-[#D4AF37]">
                  1. Astronomical Math
                </div>
                <p className="text-xs text-[#C2B7A3] font-sans mt-1">
                  Lagna, Moon Rashi, Nakshatra Pada, D1/D9 charts, Panchang & Vimshottari Dasha dates.
                </p>
              </div>
              <div className="rounded-xl bg-[#140D0A]/80 border border-[#D4AF37]/25 p-3.5">
                <div className="text-xs font-bold font-sans uppercase tracking-wider text-[#D4AF37]">
                  2. Book Rule Matching
                </div>
                <p className="text-xs text-[#C2B7A3] font-sans mt-1">
                  Planetary dignities, house lords, yogas, doshas & remedies matched directly from classical shastras.
                </p>
              </div>
            </div>
          </div>

          {/* Connector Arrow */}
          <div className="flex flex-col items-center my-1">
            <div className="w-0.5 h-7 bg-gradient-to-b from-[#D4AF37] to-[#E8C868]" />
            <div className="w-2.5 h-2.5 rotate-45 border-r-2 border-b-2 border-[#E8C868] -mt-1.5" />
          </div>

          {/* LEVEL 3: DIRECT TO YOU */}
          <div className="w-full max-w-xl rounded-2xl bg-[#1C120F] border border-[#D4AF37]/50 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#D4AF37]">
                Step 03 • Direct Output to You
              </span>
              <span className="text-lg">📜</span>
            </div>
            <h3 className="text-xl font-bold font-serif text-[#FFF5DC]">
              Your Complete Kundli — With No One In Between
            </h3>
            <p className="text-sm text-[#C2B7A3] font-sans mt-1.5 leading-relaxed">
              The exact findings from those rules are compiled into your personal multi-page Kundli PDF in your chosen
              language—instant, private, and 100% faithful to the texts.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════════════════ 3. TOP 5 REAL ASTROLOGY BOOKS (3D DYNAMIC) ══════════════════════ */}
      <section className="py-16 px-6 relative z-10 border-t border-[#D4AF37]/20 bg-[#19100C]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-2">
            <span className="text-xs font-sans font-bold uppercase tracking-[0.25em] text-[#D4AF37] block">
              The 5 Real Authorities Behind Our Rules
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-[#F7F4EB]">
              Top 5 Classical Books Every Astrologer Refers To
            </h2>
            <p className="text-sm sm:text-base text-[#C2B7A3] font-sans max-w-2xl mx-auto font-light">
              Move your cursor over any book to feel its 3D binding, or click a book to inspect the exact AstroEngine
              rules derived from it.
            </p>
          </div>

          {/* 5 Interactive 3D Books */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-6 justify-items-center mb-12">
            {CLASSICAL_BOOKS.map((book) => (
              <RealisticBook3D
                key={book.id}
                book={book}
                isSelected={selectedBook.id === book.id}
                onSelect={setSelectedBook}
              />
            ))}
          </div>

          {/* Selected Book Rule Inspector */}
          <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-[#231611] to-[#170F0C] border border-[#D4AF37]/45 p-6 sm:p-8 shadow-2xl transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-b border-[#D4AF37]/20 pb-4 mb-5">
              <div>
                <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#D4AF37]">
                  Granth {selectedBook.rank} • {selectedBook.era}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#FFF5DC] mt-0.5">
                  {selectedBook.title}
                </h3>
                <p className="text-sm text-[#E8C868] font-serif mt-0.5">
                  {selectedBook.sanskrit} — <span className="font-sans text-[#D9D2C5]">{selectedBook.author}</span>
                </p>
              </div>
              <span className="self-start md:self-center text-xs font-sans font-semibold px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 text-[#F3E5AB] border border-[#D4AF37]/35">
                Active in AstroEngine
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#D9D2C5] font-sans leading-relaxed mb-5">
              {selectedBook.summary}
            </p>

            <div>
              <div className="text-xs font-sans font-bold uppercase tracking-widest text-[#D4AF37] mb-3">
                Rules Codified in Our Engine From This Book:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedBook.engineRules.map((rule, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-[#140D0A]/80 border border-[#D4AF37]/20 p-3 text-xs sm:text-sm text-[#F5F2E9] font-sans"
                  >
                    <span className="text-[#D4AF37] font-bold mt-0.5">✦</span>
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════ 4. CTA: DIRECT TO YOU ══════════════════════ */}
      <section className="py-16 px-6 text-center relative z-10 border-t border-[#D4AF37]/20">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-4xl font-bold font-serif text-[#FFF5DC]">
            Simple Calculation. Authentic Books. Just You.
          </h2>
          <p className="text-sm sm:text-base text-[#C2B7A3] font-sans font-light">
            Generate your complete Kundli report directly from the AstroEngine in seconds—no appointments, no middlemen.
          </p>
          <div className="pt-2">
            <Link
              to="/generate"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B88B28] text-[#140D0A] font-sans font-bold text-sm sm:text-base tracking-wide shadow-lg shadow-[#D4AF37]/25 hover:brightness-110 transition"
            >
              Generate Your Kundli Now →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
