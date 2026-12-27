import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import BirthForm from '../components/BirthForm';
import SpaceAstrologyConnector from '../components/SpaceAstrologyConnector';
import LoadingScreen from '../components/LoadingScreen';
import { storePdf } from '../utils/pdfCache';
import { useLanguage } from '../context/LanguageContext';

export default function Landing() {
  const [hoveredSector, setHoveredSector] = useState(null);
  const [activeZodiac, setActiveZodiac] = useState(0);
  const [activePlanet, setActivePlanet] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0); // 0 = Detail Kundli (₹99), 1 = Kundli Milan (₹200)
  const [heroPaused, setHeroPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const { t } = useLanguage();

  // Auto-switch hero showcase every 5 seconds unless user is interacting with the form
  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, [heroPaused]);

  const handleTouchStart = (e) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 45) {
      setHeroSlide((prev) => (prev === 0 ? 1 : 0));
    }
    setTouchStartX(null);
  };
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#services') {
      const element = document.getElementById('services');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);
  const [loadStep, setLoadStep] = useState(0);
  const [loadName, setLoadName] = useState('');

  const handleFormSubmit = async (formData) => {
    if (loading) return;
    setLoading(true);
    setError(null);
    setLoadName(formData.name || '');
    setLoadStep(0);

    const apiBase = import.meta.env.VITE_API_BASE_URL || 'https://astrodev-backend-hgn4.onrender.com';
    try {
      setLoadStep(1);
      const response = await axios.post(`${apiBase}/api/reports/create`, formData);
      const { reportId } = response.data;

      setLoadStep(2);
      await new Promise(r => setTimeout(r, 300));

      // ── Redirect to secure payment checkout ───────────────────────────────
      // Do NOT generate PDF here — generation only happens AFTER payment is verified.
      navigate(`/checkout/${reportId}`, {
        state: {
          name:       formData.name,
          email:      formData.email,
          phone:      formData.phone,
          birthDate:  formData.birthDate,
          birthTime:  formData.birthTime,
          birthPlace: formData.birthPlace,
          preferredLanguage: formData.preferredLanguage,
        },
      });
    } catch (err) {
      console.error('Report compilation error:', err);
      setLoading(false);
      const apiErr = err.response?.data?.error;
      const errMsg = typeof apiErr === 'string' ? apiErr : apiErr?.message;
      setError(errMsg || 'Unable to align with your celestial path.');
    }
  };


  const zodiacs = [
    { sign: '♈', nameKey: 'zodiac.aries.name', subKey: 'zodiac.aries.sub', element: 'Fire', rulerKey: 'ruler.mars', descKey: 'zodiac.aries.desc' },
    { sign: '♉', nameKey: 'zodiac.taurus.name', subKey: 'zodiac.taurus.sub', element: 'Earth', rulerKey: 'ruler.venus', descKey: 'zodiac.taurus.desc' },
    { sign: '♊', nameKey: 'zodiac.gemini.name', subKey: 'zodiac.gemini.sub', element: 'Air', rulerKey: 'ruler.mercury', descKey: 'zodiac.gemini.desc' },
    { sign: '♋', nameKey: 'zodiac.cancer.name', subKey: 'zodiac.cancer.sub', element: 'Water', rulerKey: 'ruler.moon', descKey: 'zodiac.cancer.desc' },
    { sign: '♌', nameKey: 'zodiac.leo.name', subKey: 'zodiac.leo.sub', element: 'Fire', rulerKey: 'ruler.sun', descKey: 'zodiac.leo.desc' },
    { sign: '♍', nameKey: 'zodiac.virgo.name', subKey: 'zodiac.virgo.sub', element: 'Earth', rulerKey: 'ruler.mercury', descKey: 'zodiac.virgo.desc' },
    { sign: '♎', nameKey: 'zodiac.libra.name', subKey: 'zodiac.libra.sub', element: 'Air', rulerKey: 'ruler.venus', descKey: 'zodiac.libra.desc' },
    { sign: '♏', nameKey: 'zodiac.scorpio.name', subKey: 'zodiac.scorpio.sub', element: 'Water', rulerKey: 'ruler.mars', descKey: 'zodiac.scorpio.desc' },
    { sign: '♐', nameKey: 'zodiac.sagittarius.name', subKey: 'zodiac.sagittarius.sub', element: 'Fire', rulerKey: 'ruler.jupiter', descKey: 'zodiac.sagittarius.desc' },
    { sign: '♑', nameKey: 'zodiac.capricorn.name', subKey: 'zodiac.capricorn.sub', element: 'Earth', rulerKey: 'ruler.saturn', descKey: 'zodiac.capricorn.desc' },
    { sign: '♒', nameKey: 'zodiac.aquarius.name', subKey: 'zodiac.aquarius.sub', element: 'Air', rulerKey: 'ruler.saturn', descKey: 'zodiac.aquarius.desc' },
    { sign: '♓', nameKey: 'zodiac.pisces.name', subKey: 'zodiac.pisces.sub', element: 'Water', rulerKey: 'ruler.jupiter', descKey: 'zodiac.pisces.desc' },
  ];

  const planets = [
    {
      symbol: '☉', nameKey: 'planet.sun.name', subKey: 'planet.sun.sub', rulesKey: 'planet.sun.rules',
      color: '#E8730A', bg: 'from-orange-50 to-amber-50',
      taglineKey: 'planet.sun.tagline', descKey: 'planet.sun.desc',
      governsKeys: ['planet.sun.g1', 'planet.sun.g2', 'planet.sun.g3', 'planet.sun.g4'],
    },
    {
      symbol: '☽', nameKey: 'planet.moon.name', subKey: 'planet.moon.sub', rulesKey: 'planet.moon.rules',
      color: '#94A3B8', bg: 'from-slate-50 to-gray-50',
      taglineKey: 'planet.moon.tagline', descKey: 'planet.moon.desc',
      governsKeys: ['planet.moon.g1', 'planet.moon.g2', 'planet.moon.g3', 'planet.moon.g4'],
    },
    {
      symbol: '♂', nameKey: 'planet.mars.name', subKey: 'planet.mars.sub', rulesKey: 'planet.mars.rules',
      color: '#B91C1C', bg: 'from-red-50 to-rose-50',
      taglineKey: 'planet.mars.tagline', descKey: 'planet.mars.desc',
      governsKeys: ['planet.mars.g1', 'planet.mars.g2', 'planet.mars.g3', 'planet.mars.g4'],
    },
    {
      symbol: '☿', nameKey: 'planet.mercury.name', subKey: 'planet.mercury.sub', rulesKey: 'planet.mercury.rules',
      color: '#15803D', bg: 'from-green-50 to-emerald-50',
      taglineKey: 'planet.mercury.tagline', descKey: 'planet.mercury.desc',
      governsKeys: ['planet.mercury.g1', 'planet.mercury.g2', 'planet.mercury.g3', 'planet.mercury.g4'],
    },
    {
      symbol: '♃', nameKey: 'planet.jupiter.name', subKey: 'planet.jupiter.sub', rulesKey: 'planet.jupiter.rules',
      color: '#CA8A04', bg: 'from-yellow-50 to-amber-50',
      taglineKey: 'planet.jupiter.tagline', descKey: 'planet.jupiter.desc',
      governsKeys: ['planet.jupiter.g1', 'planet.jupiter.g2', 'planet.jupiter.g3', 'planet.jupiter.g4'],
    },
    {
      symbol: '♀', nameKey: 'planet.venus.name', subKey: 'planet.venus.sub', rulesKey: 'planet.venus.rules',
      color: '#DB2777', bg: 'from-pink-50 to-rose-50',
      taglineKey: 'planet.venus.tagline', descKey: 'planet.venus.desc',
      governsKeys: ['planet.venus.g1', 'planet.venus.g2', 'planet.venus.g3', 'planet.venus.g4'],
    },
    {
      symbol: '♄', nameKey: 'planet.saturn.name', subKey: 'planet.saturn.sub', rulesKey: 'planet.saturn.rules',
      color: '#3730A3', bg: 'from-indigo-50 to-violet-50',
      taglineKey: 'planet.saturn.tagline', descKey: 'planet.saturn.desc',
      governsKeys: ['planet.saturn.g1', 'planet.saturn.g2', 'planet.saturn.g3', 'planet.saturn.g4'],
    },
  ];

  const elementKeyMap = { Fire: 'zodiac.element.fire', Earth: 'zodiac.element.earth', Air: 'zodiac.element.air', Water: 'zodiac.element.water' };
  const elementColors = { Fire: '#E8730A', Earth: '#78716C', Air: '#0EA5E9', Water: '#6366F1' };

  const services = [
    {
      id: 'kundli',
      titleKey: 'services.kundli.title',
      subKey: 'services.kundli.sub',
      icon: '☸',
      descKey: 'services.kundli.desc',
      ctaKey: 'services.kundli.cta',
      link: '/generate',
      active: true
    },
    {
      id: 'milan',
      titleKey: 'services.milan.title',
      subKey: 'services.milan.sub',
      icon: '⚭',
      descKey: 'services.milan.desc',
      ctaKey: 'services.milan.cta',
      link: '/kundli-matching',
      price: '₹200',
      origPrice: '₹799',
      active: true
    },
    {
      id: 'varshphal',
      titleKey: 'services.varshaphal.title',
      subKey: 'services.varshaphal.sub',
      icon: '⏳',
      descKey: 'services.varshaphal.desc',
      disabled: true
    },
    {
      id: 'remedies',
      titleKey: 'services.remedies.title',
      subKey: 'services.remedies.sub',
      icon: '💎',
      descKey: 'services.remedies.desc',
      disabled: true
    }
  ];

  const heroFeatures = [
    { nameKey: 'hero.feature.genuine', descKey: 'hero.feature.genuine.desc' },
    { nameKey: 'hero.feature.experts', descKey: 'hero.feature.experts.desc' },
    { nameKey: 'hero.feature.trusted', descKey: 'hero.feature.trusted.desc' },
    { nameKey: 'hero.feature.detailed', descKey: 'hero.feature.detailed.desc' },
    { nameKey: 'hero.feature.privacy', descKey: 'hero.feature.privacy.desc' },
    { nameKey: 'hero.feature.instant', descKey: 'hero.feature.instant.desc' },
  ];

  const wheelSectors = zodiacs.map((z, i) => ({
    name: t(z.nameKey).toUpperCase(),
    sub: t(z.subKey),
    symbol: z.sign,
    angle: i * 30,
    element: z.element,
    ruler: t(z.rulerKey)
  }));


  return (
    <div className="bg-[#F5F2E9] text-[#2A1B18] min-h-screen relative overflow-hidden font-serif">
      <style>{`
        @keyframes rotateCosmic {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes starGlow {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 1; }
        }
        @keyframes omGlow {
          0%, 100% { text-shadow: 0 0 10px rgba(212,175,55,0.2); opacity: 0.6; }
          50% { text-shadow: 0 0 40px rgba(212,175,55,0.9), 0 0 15px rgba(212,175,55,0.5); opacity: 1; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes tooltipIn {
          from { opacity: 0; transform: translateY(8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)   scale(1);    }
        }
        @keyframes pulseRing {
          0%   { box-shadow: 0 0 0 0 var(--ring-color); }
          70%  { box-shadow: 0 0 0 8px transparent; }
          100% { box-shadow: 0 0 0 0 transparent; }
        }
        .cosmic-rotate {
          animation: rotateCosmic 150s linear infinite;
          transform-origin: center center;
        }
        .cosmic-rotate:hover { animation-play-state: paused; }
        .float-slow { animation: floatSlow 7s ease-in-out infinite; }
        .star-pulse { animation: starGlow 2.5s ease-in-out infinite; }
        .om-glow { animation: omGlow 3s ease-in-out infinite; }
        .gold-shimmer {
          background: linear-gradient(90deg, #D4AF37, #F5E193, #D4AF37, #B8960F);
          background-size: 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 4s linear infinite;
        }
        .fade-up { animation: fadeUp 0.6s ease both; }
        .sector-label { transition: all 0.2s ease; }
        .sector-group:hover .sector-label { fill: #D4AF37 !important; }
        .card-hover {
          transition: transform 0.3s cubic-bezier(.34,1.56,.64,1), box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .card-hover:hover {
          transform: translateY(-6px) scale(1.04);
          box-shadow: 0 16px 36px rgba(212,175,55,0.18);
        }
        .planet-tooltip {
          animation: tooltipIn 0.22s cubic-bezier(.34,1.56,.64,1) forwards;
          pointer-events: none;
        }
        .planet-pulse {
          animation: pulseRing 1.6s ease-out infinite;
        }
      `}</style>

      {/* SUBTLE BG WATERMARKS */}
      <div className="absolute top-20 left-6 text-[12rem] text-gray-300 opacity-10 pointer-events-none select-none leading-none">ॐ</div>
      <div className="absolute bottom-40 right-6 text-[10rem] text-gray-300 opacity-10 pointer-events-none select-none leading-none">🔱</div>

      {/* ══════════════════════ HERO (5s Auto-Swipe: Your Kundli ₹99 <-> Kundli Milan ₹200) ══════════════════════ */}
      <section
        className="max-w-[90rem] mx-auto px-6 lg:px-12 py-12 lg:py-6 relative z-10"
        style={{ minHeight: 'calc(100vh - 57px)' }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Left / Right Swipe Controls + Slide Pills */}
        <div className="flex items-center justify-between gap-3 mb-4 lg:mb-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setHeroSlide(0)}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-sans font-bold tracking-wider uppercase transition cursor-pointer ${
                heroSlide === 0
                  ? 'bg-[#2A1B18] text-[#F3E5AB] shadow'
                  : 'bg-white/70 text-[#5C4438] border border-[#D4AF37]/30 hover:bg-white'
              }`}
            >
              ☸ Your Kundli • ₹99
            </button>
            <button
              type="button"
              onClick={() => setHeroSlide(1)}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-sans font-bold tracking-wider uppercase transition cursor-pointer ${
                heroSlide === 1
                  ? 'bg-[#2A1B18] text-[#F3E5AB] shadow'
                  : 'bg-white/70 text-[#5C4438] border border-[#D4AF37]/30 hover:bg-white'
              }`}
            >
              ⚭ Kundli Milan • ₹200
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setHeroSlide((prev) => (prev === 0 ? 1 : 0))}
              aria-label="Previous Service"
              className="w-8 h-8 rounded-full bg-white/80 border border-[#D4AF37]/40 text-[#2A1B18] hover:bg-[#2A1B18] hover:text-[#F3E5AB] transition flex items-center justify-center text-sm font-bold shadow-sm cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setHeroSlide((prev) => (prev === 0 ? 1 : 0))}
              aria-label="Next Service"
              className="w-8 h-8 rounded-full bg-white/80 border border-[#D4AF37]/40 text-[#2A1B18] hover:bg-[#2A1B18] hover:text-[#F3E5AB] transition flex items-center justify-center text-sm font-bold shadow-sm cursor-pointer"
            >
              →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center h-full">

          {/* Left: Hero Copy (Switches smoothly between ₹99 Kundli and ₹200 Kundli Milan) */}
          <div className="space-y-6 text-center lg:text-left flex flex-col justify-center h-full py-4">
            <div>
              <span className="inline-block text-[#D4AF37] text-[10px] font-sans font-bold uppercase tracking-[0.25em] border border-[#D4AF37]/30 px-3.5 py-1 rounded-full bg-[#1E1410]/5 mb-3.5">
                {heroSlide === 0 ? t('hero.badge') : '36-POINT ASHTAKOOT GUN MILAN • 12-PAGE DOSSIER'}
              </span>

              <h1 className="text-5xl md:text-6xl font-black tracking-widest text-[#2A1B18] uppercase leading-none font-serif">
                {heroSlide === 0 ? (
                  <>YOUR <span className="gold-shimmer">KUNDLI</span></>
                ) : (
                  <>KUNDLI <span className="gold-shimmer">MILAN</span></>
                )}
              </h1>
            </div>

            <p className="text-lg text-[#4A3E3D] italic leading-relaxed max-w-lg mx-auto lg:mx-0 font-serif">
              {heroSlide === 0
                ? t('hero.tagline')
                : t('services.milan.desc')}
            </p>

            {/* Feature bullets */}
            <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto lg:mx-0">
              {heroSlide === 0 ? (
                heroFeatures.map(item => (
                  <div key={item.nameKey} className="flex items-start gap-2.5 p-2 bg-white/60 border border-[#D4AF37]/15 rounded-lg text-left shadow-sm hover:border-[#D4AF37]/40 hover:bg-white transition-all group duration-300">
                    <span className="text-[#D4AF37] text-sm mt-0.5 group-hover:scale-110 transition-transform">✦</span>
                    <div>
                      <h4 className="text-xs font-bold text-[#2A1B18] font-sans leading-none mb-0.5">{t(item.nameKey)}</h4>
                      <p className="text-[9px] text-gray-500 font-sans tracking-wide leading-none">{t(item.descKey)}</p>
                    </div>
                  </div>
                ))
              ) : (
                [
                  { title: '36-Guna Ashtakoot', sub: '8-Koot Radar & Matrix' },
                  { title: 'Manglik & Bhanga', sub: 'Lagna, Moon & Venus Audit' },
                  { title: 'Dual D-1 & D-9', sub: 'Side-by-Side Charts' },
                  { title: '6 Languages', sub: 'HI, EN, BN, SA, MR, TA' },
                ].map(item => (
                  <div key={item.title} className="flex items-start gap-2.5 p-2 bg-white/60 border border-[#D4AF37]/15 rounded-lg text-left shadow-sm hover:border-[#D4AF37]/40 hover:bg-white transition-all group duration-300">
                    <span className="text-[#D4AF37] text-sm mt-0.5">✦</span>
                    <div>
                      <h4 className="text-xs font-bold text-[#2A1B18] font-sans leading-none mb-0.5">{item.title}</h4>
                      <p className="text-[9px] text-gray-500 font-sans tracking-wide leading-none">{item.sub}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Premium Price Tag Badge */}
            <div className="pt-2 max-w-xs mx-auto lg:mx-0 w-full">
              <div className="bg-[#1E1410] text-[#F5F2E9] border border-[#D4AF37]/35 rounded-xl p-3.5 flex items-center justify-between shadow-xl relative overflow-hidden group hover:border-[#D4AF37]/60 transition-colors">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-xl pointer-events-none"></div>
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl font-extrabold text-[#D4AF37] font-sans tracking-tight">
                      {heroSlide === 0 ? '₹99' : '₹200'}
                    </span>
                    <span className="text-xs text-gray-400 line-through font-sans">
                      {heroSlide === 0 ? '₹499' : '₹799'}
                    </span>
                  </div>
                  <p className="text-[10px] text-amber-100/60 font-sans tracking-wide uppercase mt-0.5">
                    {heroSlide === 0 ? t('hero.price.label') : 'COMPLETE 12-PAGE MILAN PDF'}
                  </p>
                </div>
                <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[9px] font-sans font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-[0_0_10px_rgba(212,175,55,0.05)]">
                  {heroSlide === 0 ? t('hero.price.off') : '75% OFF'}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Direct Kundli Form (Slide 0) OR Kundli Milan Quick-Launch Card (Slide 1) */}
          <div className="flex justify-center lg:justify-end items-center relative w-full">
            <div className="absolute inset-0 bg-[#D4AF37] opacity-10 blur-[120px] rounded-full pointer-events-none"></div>
            <div
              className="relative z-20 w-full max-w-xl"
              onFocusCapture={() => setHeroPaused(true)}
              onBlurCapture={() => setHeroPaused(false)}
            >
              {heroSlide === 0 ? (
                <>
                  {error && (
                    <div className="absolute -top-12 left-0 right-0 bg-red-50 border border-red-200 text-red-800 p-2 rounded text-xs text-center shadow">
                      <strong>Error:</strong> {error}
                    </div>
                  )}
                  <BirthForm onSubmit={handleFormSubmit} loading={loading} />
                </>
              ) : (
                <div className="bg-white border border-[#D4AF37]/35 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-5 text-left">
                  <div className="flex items-center justify-between border-b border-[#EFEAE0] pb-4">
                    <div>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-[0.22em] text-[#8B1E0F]">
                        Sacred Compatibility Dossier
                      </span>
                      <h3 className="text-2xl font-extrabold font-serif text-[#2A1B18] mt-1">
                        Kundli Milan (Gun Milan)
                      </h3>
                    </div>
                    <span className="text-3xl text-[#D4AF37]">⚭</span>
                  </div>

                  <p className="text-sm text-[#4A3E3D] font-sans leading-relaxed">
                    Compare both partners&apos; exact birth charts with our deterministic AstroEngine and receive a
                    12-page Vedic compatibility dossier in your chosen language.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans text-[#2A1B18]">
                    {[
                      '✓ 36-Point Ashtakoot Matrix',
                      '✓ Manglik, Nadi & Bhakoot Audit',
                      '✓ Side-by-Side D-1 & D-9 Charts',
                      '✓ Cross-Chart Synastry & Dasha',
                    ].map((pt) => (
                      <div key={pt} className="bg-[#FAF8F5] border border-[#E6DFD1] rounded-xl px-3.5 py-2.5 font-semibold">
                        {pt}
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-col gap-2">
                    <Link
                      to="/kundli-matching"
                      className="w-full text-center py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#2A1B18] to-[#4A2511] text-[#F3E5AB] font-sans font-bold text-sm tracking-wider uppercase shadow-lg hover:brightness-110 transition"
                    >
                      {t('services.milan.cta')} • ₹200 →
                    </Link>
                    <p className="text-[10px] text-center text-[#9A8B7A] font-sans">
                      Enter both partners&apos; details on the next screen • Instant Razorpay checkout
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════ SERVICES ══════════════════════ */}
      <section id="services" className="bg-[#1E1410] text-[#F5F2E9] py-24 px-6 relative z-10 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none flex items-center justify-center text-[20rem] leading-none">☸</div>

        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="text-[#D4AF37] text-xs font-sans font-bold uppercase tracking-[0.3em] block mb-3">{t('services.badge')}</span>
            <h2 className="text-4xl font-extrabold uppercase tracking-widest text-[#F5F2E9]">{t('services.title')}</h2>
            <p className="text-sm text-gray-400 italic mt-3 max-w-lg mx-auto font-sans">
              {t('services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className={`relative border rounded-xl p-6 flex flex-col justify-between card-hover ${
                  service.active
                    ? 'border-[#D4AF37] bg-[#D4AF37]/8 shadow-[0_0_20px_rgba(212,175,55,0.1)]'
                    : 'border-white/10 bg-white/5 opacity-70'
                }`}
              >
                {service.active && (
                  <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
                )}
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <span className="text-4xl">{service.icon}</span>
                    <span className={`text-[9px] font-sans font-extrabold uppercase tracking-widest px-2 py-1 rounded-full ${
                      service.active
                        ? 'bg-green-900/40 text-green-400 border border-green-700/40'
                        : 'bg-white/5 text-gray-500 border border-white/10'
                    }`}>
                      {service.active ? t('services.open') : t('services.soon')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-[#F5F2E9] leading-tight">{t(service.titleKey)}</h3>
                    <p className="text-[10px] text-[#D4AF37] font-sans tracking-widest uppercase mt-0.5">{t(service.subKey)}</p>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">{t(service.descKey)}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  {service.disabled ? (
                    <p className="text-[10px] text-gray-600 font-sans uppercase tracking-wider text-center">{t('services.awaiting')}</p>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between">
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-extrabold text-[#D4AF37] font-sans">{service.price || '₹99'}</span>
                          <span className="text-xs text-gray-600 line-through font-sans">{service.origPrice || '₹499'}</span>
                        </div>
                        <span className="text-[9px] font-sans font-bold uppercase tracking-wider bg-green-900/40 text-green-400 border border-green-700/40 px-2 py-0.5 rounded-full">{t('services.off')}</span>
                      </div>
                      <Link to={service.link}
                        className="w-full inline-block text-center text-xs font-extrabold py-3 px-4 bg-[#D4AF37] hover:bg-[#C69214] text-[#1E1410] rounded-lg uppercase tracking-wider font-sans transition hover:scale-105 transform duration-200"
                      >
                        {t(service.ctaKey)} ✦
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ PLANETS ══════════════════════ */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[#D4AF37] text-xs font-sans font-bold uppercase tracking-[0.3em] block mb-3">{t('planets.badge')}</span>
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest text-[#2A1B18]">{t('planets.title')}</h2>
            <p className="text-sm md:text-base text-gray-500 italic mt-2 font-sans">{t('planets.subtitle')}</p>
          </div>

          {/* ── Planet Detail Box ON TOP of the cards ── */}
          {(() => {
            const p = planets[activePlanet] || planets[0];
            return (
              <div
                className="max-w-3xl mx-auto mb-6 rounded-2xl p-5 sm:p-6 text-left transition-all duration-300"
                style={{
                  background: 'rgba(255, 255, 255, 0.70)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.60)',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)',
                }}
              >
                {/* Planet Name + Tagline */}
                <div className="flex flex-wrap items-baseline gap-2 mb-2">
                  <h3
                    className="text-base sm:text-lg font-bold font-serif tracking-wider uppercase"
                    style={{ color: '#1A0F0A' }}
                  >
                    {t(p.nameKey)}
                  </h3>
                  <span className="text-xs font-sans italic" style={{ color: p.color, filter: 'brightness(0.8)' }}>
                    — {t(p.taglineKey)}
                  </span>
                </div>

                {/* Description only */}
                <p className="text-sm font-sans leading-relaxed font-medium" style={{ color: '#0F0A06' }}>
                  {t(p.descKey)}
                </p>
              </div>
            );
          })()}

          {/* Planet Cards Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {planets.map((p, i) => (
              <div
                key={i}
                onMouseEnter={() => setActivePlanet(i)}
                onClick={() => setActivePlanet(i)}
                className={`bg-gradient-to-b ${p.bg} border rounded-xl p-3 sm:p-4 text-center cursor-pointer select-none`}
                style={{
                  borderColor: activePlanet === i ? p.color : '#E5E7EB',
                  boxShadow: activePlanet === i ? `0 12px 28px ${p.color}30, 0 0 0 2px ${p.color}55` : '0 1px 4px rgba(0,0,0,0.05)',
                  transform: activePlanet === i ? 'translateY(-6px) scale(1.05)' : 'translateY(0) scale(1)',
                  transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                }}
              >
                <div
                  className="mb-2 select-none"
                  style={{
                    color: p.color,
                    filter: activePlanet === i ? `drop-shadow(0 0 12px ${p.color}99)` : 'none',
                    transform: activePlanet === i ? 'scale(1.15)' : 'scale(1)',
                    transition: 'all 0.3s ease',
                    fontSize: '2.25rem',
                    lineHeight: 1,
                    display: 'block',
                  }}
                >
                  {p.symbol}
                </div>
                <div className="text-[10px] font-sans text-gray-400 tracking-wider mb-1 mt-1">{t(p.subKey)}</div>
                <h4 className="font-extrabold text-[11px] text-[#2A1B18] leading-tight">{t(p.nameKey)}</h4>
                <p
                  className="text-[9px] font-sans tracking-wider uppercase mt-1.5 font-bold"
                  style={{ color: activePlanet === i ? p.color : '#9CA3AF', transition: 'color 0.3s' }}
                >
                  {t(p.rulesKey)}
                </p>
                <div
                  className="mt-2 mx-auto rounded-full"
                  style={{
                    background: p.color,
                    width: '6px', height: '6px',
                    opacity: activePlanet === i ? 1 : 0,
                    transform: activePlanet === i ? 'scale(1)' : 'scale(0)',
                    transition: 'all 0.3s ease',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ ZODIAC GRID ══════════════════════ */}
      <section className="bg-[#F0EDE4] py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[#D4AF37] text-xs font-sans font-bold uppercase tracking-[0.3em] block mb-3">{t('zodiac.badge')}</span>
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest text-[#2A1B18]">{t('zodiac.title')}</h2>
            <p className="text-sm md:text-base text-gray-500 italic mt-2 font-sans">{t('zodiac.subtitle')}</p>
          </div>

          {/* ── Zodiac Detail Box ON TOP of the cards ── */}
          {(() => {
            const z = zodiacs[activeZodiac] || zodiacs[0];
            const elColor = elementColors[z.element] || '#D4AF37';
            return (
              <div
                className="max-w-3xl mx-auto mb-6 rounded-xl p-3.5 sm:p-4 text-left transition-all duration-300 relative overflow-hidden"
                style={{
                  background: 'rgba(255, 255, 255, 0.70)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.60)',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)',
                }}
              >
                <div className="flex items-start gap-3.5 relative">
                  {/* Zodiac Symbol */}
                  <div
                    className="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl select-none"
                    style={{
                      background: elColor + '18',
                      border: `1px solid ${elColor}45`,
                      color: elColor,
                      fontSize: '1.6rem',
                      lineHeight: 1,
                    }}
                  >
                    {z.sign}
                  </div>

                  {/* Zodiac Details */}
                  <div className="flex-1 min-w-0">
                    {/* Name + sub name row */}
                    <div className="flex flex-wrap items-baseline gap-2 mb-1.5">
                      <h3 className="text-base font-bold text-[#1A0F0A] font-serif tracking-wider uppercase">
                        {t(z.nameKey)}
                      </h3>
                      <span className="text-xs font-sans font-bold" style={{ color: elColor, filter: 'brightness(0.8)' }}>
                        · {t(z.subKey)}
                      </span>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                      <span
                        className="text-[9px] font-sans font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border"
                        style={{ color: elColor, borderColor: elColor + '70', backgroundColor: elColor + '20', filter: 'brightness(0.85)' }}
                      >
                        {t(elementKeyMap[z.element])}
                      </span>
                      <span className="text-[9px] font-sans font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#D4AF37]/50 text-[#8B6914] bg-[#D4AF37]/15">
                        {t('zodiac.ruler') || 'Ruler'}: {t(z.rulerKey)}
                      </span>
                    </div>

                    {/* Translated Description */}
                    <p className="text-xs sm:text-sm font-sans leading-relaxed font-medium" style={{ color: '#0F0A06' }}>
                      {t(z.descKey)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Zodiac Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {zodiacs.map((z, idx) => {
              const elColor = elementColors[z.element] || '#D4AF37';
              const isActive = activeZodiac === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveZodiac(idx)}
                  onClick={() => setActiveZodiac(idx)}
                  className="bg-white border rounded-2xl p-5 cursor-pointer select-none transition-all duration-300 relative overflow-hidden"
                  style={{
                    borderColor: isActive ? elColor : '#E5E7EB',
                    boxShadow: isActive
                      ? `0 12px 28px ${elColor}25, 0 0 0 2px ${elColor}55`
                      : '0 2px 8px rgba(0,0,0,0.06)',
                    transform: isActive ? 'translateY(-6px) scale(1.03)' : 'translateY(0) scale(1)',
                  }}
                >
                  {/* Element accent top line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1.5 transition-opacity duration-300"
                    style={{
                      backgroundColor: elColor,
                      opacity: isActive ? 1 : 0.35,
                    }}
                  />

                  <div className="flex items-center justify-between mb-3 mt-1">
                    <div className="text-left">
                      <h4 className="font-extrabold text-sm text-[#2A1B18] leading-tight">
                        {t(z.nameKey)}
                      </h4>
                      <p className="text-xs text-[#D4AF37] font-sans font-bold mt-0.5">
                        {t(z.subKey)}
                      </p>
                    </div>
                    <span
                      className="text-4xl transition-all duration-300 select-none"
                      style={{
                        color: isActive ? elColor : '#2A1B18',
                        filter: isActive ? `drop-shadow(0 0 10px ${elColor}90)` : 'none',
                        transform: isActive ? 'scale(1.2)' : 'scale(1)',
                      }}
                    >
                      {z.sign}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-gray-100">
                    <span
                      className="text-[10px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border truncate"
                      style={{
                        color: elColor,
                        borderColor: elColor + '40',
                        backgroundColor: elColor + '10',
                      }}
                    >
                      {t(elementKeyMap[z.element])}
                    </span>
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-gray-200 text-gray-500 bg-gray-50 truncate">
                      {t(z.rulerKey)}
                    </span>
                  </div>

                  {/* Indicator Dot */}
                  <div
                    className="mt-2 mx-auto rounded-full"
                    style={{
                      background: elColor,
                      width: '6px',
                      height: '6px',
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'scale(1)' : 'scale(0)',
                      transition: 'all 0.3s ease',
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════ DYNAMIC SPACE ALIGNMENT SIMULATOR ══════════════════════ */}
      <SpaceAstrologyConnector />

      {/* ══════════════════════ FINAL CTA ══════════════════════ */}
      <section className="bg-[#1E1410] text-[#F5F2E9] py-24 px-6 text-center relative z-10 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
        <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center text-[18rem] leading-none select-none">ॐ</div>
        
        <div className="max-w-5xl mx-auto relative space-y-12">
          <div className="text-center space-y-4">
            <span className="om-glow text-5xl text-[#D4AF37] select-none inline-block">ॐ</span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-widest uppercase leading-tight">
              {t('cta.title')}
            </h2>
            <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed font-sans">
              {t('cta.subtitle')}
            </p>
          </div>

          {/* Interactive Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-[#130E0C]/85 border border-amber-900/20 rounded-xl p-6 hover:border-[#D4AF37]/50 transition-all duration-300 group text-left">
              <div className="text-[#D4AF37] text-lg font-bold mb-2 flex justify-between items-center">
                <span>{t('cta.step1.title')}</span>
                <span className="text-sm opacity-50 group-hover:translate-x-1 transition-transform">→</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">{t('cta.step1.desc')}</p>
            </div>
            <div className="bg-[#130E0C]/85 border border-amber-900/20 rounded-xl p-6 hover:border-[#D4AF37]/50 transition-all duration-300 group text-left">
              <div className="text-[#D4AF37] text-lg font-bold mb-2 flex justify-between items-center">
                <span>{t('cta.step2.title')}</span>
                <span className="text-sm opacity-50 group-hover:translate-x-1 transition-transform">→</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">{t('cta.step2.desc')}</p>
            </div>
            <div className="bg-[#130E0C]/85 border border-amber-900/20 rounded-xl p-6 hover:border-[#D4AF37]/50 transition-all duration-300 group text-left">
              <div className="text-[#D4AF37] text-lg font-bold mb-2 flex justify-between items-center">
                <span>{t('cta.step3.title')}</span>
                <span className="text-sm opacity-50 group-hover:translate-x-1 transition-transform">→</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">{t('cta.step3.desc')}</p>
            </div>
          </div>

          <div className="pt-4 flex flex-col items-center justify-center gap-4">
            <Link to="/generate"
              className="inline-block bg-[#D4AF37] hover:bg-[#C69214] text-[#1E1410] font-extrabold py-4 px-14 rounded-xl shadow-lg tracking-[0.15em] transition uppercase text-sm hover:scale-105 transform duration-300"
            >
              {t('cta.button')}
            </Link>
            <span className="text-[10px] text-gray-500 font-sans tracking-wider uppercase">{t('cta.note')}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
