import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

const MONTHS = [
  { value: '01', labelKey: 'month.01' },
  { value: '02', labelKey: 'month.02' },
  { value: '03', labelKey: 'month.03' },
  { value: '04', labelKey: 'month.04' },
  { value: '05', labelKey: 'month.05' },
  { value: '06', labelKey: 'month.06' },
  { value: '07', labelKey: 'month.07' },
  { value: '08', labelKey: 'month.08' },
  { value: '09', labelKey: 'month.09' },
  { value: '10', labelKey: 'month.10' },
  { value: '11', labelKey: 'month.11' },
  { value: '12', labelKey: 'month.12' },
];

const YEARS = Array.from({ length: 117 }, (_, i) => (2026 - i).toString());

const INITIAL_PARTNER = {
  name: '',
  gender: '',
  day: '',
  month: '',
  year: '',
  hours: '12',
  minutes: '00',
  seconds: '00',
  ampm: 'AM',
  birthPlace: '',
};

function isValidDob(day, month, year) {
  if (!day || !month || !year) return false;
  const y = parseInt(year, 10);
  const m = parseInt(month, 10);
  const d = parseInt(day, 10);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

function to24HourTime(hours, minutes, seconds, ampm) {
  let h = parseInt(hours, 10);
  if (ampm === 'PM' && h < 12) h += 12;
  if (ampm === 'AM' && h === 12) h = 0;
  return `${h.toString().padStart(2, '0')}:${minutes}:${seconds}`;
}

function PartnerCard({ title, badge, partner, onChange, t }) {
  const inputCls =
    'w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#E2DDD3] rounded-xl text-sm text-[#2A1B18] focus:outline-none focus:border-[#D4AF37] transition';
  const labelCls =
    'block text-[11px] font-bold uppercase tracking-wider text-[#5C4438] mb-1.5';

  return (
    <div className="bg-white rounded-2xl border border-[#E6DFD1] shadow-sm p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-[#EFEAE0] pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B1E0F]">
            {badge}
          </span>
          <h2 className="text-lg font-extrabold font-serif text-[#2A1B18]">{title}</h2>
        </div>
        <span className="text-xl text-[#D4AF37]">ॐ</span>
      </div>

      {/* Name */}
      <div>
        <label className={labelCls}>{t('form.name') || 'Full Name'} *</label>
        <input
          type="text"
          value={partner.name}
          onChange={(e) => onChange('name', e.target.value)}
          placeholder="e.g. Aarav Sharma"
          className={inputCls}
          required
        />
      </div>

      {/* Gender */}
      <div>
        <label className={labelCls}>{t('form.gender') || 'Gender'} *</label>
        <div className="grid grid-cols-3 gap-2">
          {['Male', 'Female', 'Other'].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onChange('gender', g)}
              className={`py-2 rounded-xl text-xs font-bold border transition ${
                partner.gender === g
                  ? 'bg-[#2A1B18] text-[#F3E5AB] border-[#2A1B18]'
                  : 'bg-[#FAF8F5] text-[#5C4438] border-[#E2DDD3] hover:border-[#D4AF37]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Date of Birth */}
      <div>
        <label className={labelCls}>{t('form.dob') || 'Date of Birth'} *</label>
        <div className="grid grid-cols-3 gap-2">
          <select
            value={partner.day}
            onChange={(e) => onChange('day', e.target.value)}
            className={inputCls}
          >
            <option value="">Day</option>
            {Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0')).map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          <select
            value={partner.month}
            onChange={(e) => onChange('month', e.target.value)}
            className={inputCls}
          >
            <option value="">Month</option>
            {MONTHS.map((m) => (
              <option key={m.value} value={m.value}>{t(m.labelKey) || m.value}</option>
            ))}
          </select>

          <select
            value={partner.year}
            onChange={(e) => onChange('year', e.target.value)}
            className={inputCls}
          >
            <option value="">Year</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Time of Birth */}
      <div>
        <label className={labelCls}>{t('form.tob') || 'Birth Time'} *</label>
        <div className="grid grid-cols-4 gap-2">
          <select
            value={partner.hours}
            onChange={(e) => onChange('hours', e.target.value)}
            className={inputCls}
          >
            {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')).map((h) => (
              <option key={h} value={h}>{h}</option>
            ))}
          </select>
          <select
            value={partner.minutes}
            onChange={(e) => onChange('minutes', e.target.value)}
            className={inputCls}
          >
            {Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0')).map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <select
            value={partner.seconds}
            onChange={(e) => onChange('seconds', e.target.value)}
            className={inputCls}
          >
            {Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0')).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select
            value={partner.ampm}
            onChange={(e) => onChange('ampm', e.target.value)}
            className={inputCls}
          >
            <option value="AM">AM</option>
            <option value="PM">PM</option>
          </select>
        </div>
      </div>

      {/* Birth Place */}
      <div>
        <label className={labelCls}>{t('form.pob') || 'Birth Place'} *</label>
        <input
          type="text"
          value={partner.birthPlace}
          onChange={(e) => onChange('birthPlace', e.target.value)}
          placeholder="City, State, Country"
          className={inputCls}
          required
        />
      </div>
    </div>
  );
}

export default function KundliMatching() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [partnerA, setPartnerA] = useState({ ...INITIAL_PARTNER });
  const [partnerB, setPartnerB] = useState({ ...INITIAL_PARTNER });
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiBase = import.meta.env.VITE_API_BASE_URL || 'https://astrodev-backend-hgn4.onrender.com';

  const updateA = (field, val) => setPartnerA((prev) => ({ ...prev, [field]: val }));
  const updateB = (field, val) => setPartnerB((prev) => ({ ...prev, [field]: val }));

  const isPartnerComplete = (p) =>
    p.name.trim().length > 0 &&
    p.gender.trim().length > 0 &&
    p.birthPlace.trim().length > 0 &&
    isValidDob(p.day, p.month, p.year);

  const isFormValid = useMemo(() => {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const phoneOk = phone.replace(/\D/g, '').length >= 10;
    return (
      isPartnerComplete(partnerA) &&
      isPartnerComplete(partnerB) &&
      emailOk &&
      phoneOk &&
      Boolean(preferredLanguage)
    );
  }, [partnerA, partnerB, email, phone, preferredLanguage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid || loading) return;

    setLoading(true);
    setError(null);

    const birthDateA = `${partnerA.year}-${partnerA.month}-${partnerA.day}`;
    const birthTimeA = to24HourTime(partnerA.hours, partnerA.minutes, partnerA.seconds, partnerA.ampm);

    const birthDateB = `${partnerB.year}-${partnerB.month}-${partnerB.day}`;
    const birthTimeB = to24HourTime(partnerB.hours, partnerB.minutes, partnerB.seconds, partnerB.ampm);

    try {
      const payload = {
        serviceType: 'kundli_matching',
        name: partnerA.name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        gender: partnerA.gender,
        birthDate: birthDateA,
        birthTime: birthTimeA,
        birthPlace: partnerA.birthPlace.trim(),
        preferredLanguage,
        partnerB: {
          name: partnerB.name.trim(),
          gender: partnerB.gender,
          birthDate: birthDateB,
          birthTime: birthTimeB,
          birthPlace: partnerB.birthPlace.trim(),
        },
      };

      const { data } = await axios.post(`${apiBase}/api/matching/create`, payload);

      navigate(`/checkout/${data.reportId}`, {
        state: {
          name: `${partnerA.name.trim()} & ${partnerB.name.trim()}`,
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          birthDate: birthDateA,
          birthTime: birthTimeA,
          birthPlace: `${partnerA.birthPlace.trim()} / ${partnerB.birthPlace.trim()}`,
          preferredLanguage,
          serviceType: 'kundli_matching',
          amountPaise: 20000,
        },
      });
    } catch (err) {
      console.error('Kundli matching create error:', err);
      setLoading(false);
      const apiErr = err.response?.data?.error;
      const errMsg = typeof apiErr === 'string' ? apiErr : apiErr?.message;
      setError(errMsg || err.message || 'Unable to create Kundli Matching order. Please try again.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-120px)] bg-[#F5F2E9] px-4 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-3xl text-[#D4AF37] mb-2" style={{ fontFamily: 'serif' }}>ॐ</div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#8B1E0F] bg-[#EFE6D5] px-3 py-1 rounded-full mb-2">
            36-Point Ashtakoot Gun Milan • ₹200
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-serif tracking-wide text-[#2A1B18] uppercase">
            Kundli Matching (Janam Patrika Milan)
          </h1>
          <p className="text-xs sm:text-sm text-[#7A6A58] mt-1">
            Enter both partners&apos; exact birth details and select your preferred report language.
          </p>
        </div>

        {error && (
          <div className="mb-6 flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-xs">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Dual Partner Forms */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PartnerCard
              badge="Partner 01"
              title="First Partner Details"
              partner={partnerA}
              onChange={updateA}
              t={t}
            />
            <PartnerCard
              badge="Partner 02"
              title="Second Partner Details"
              partner={partnerB}
              onChange={updateB}
              t={t}
            />
          </div>

          {/* Delivery Contact & Report Language */}
          <div className="bg-white rounded-2xl border border-[#E6DFD1] shadow-sm p-5 sm:p-6">
            <h3 className="text-base font-extrabold font-serif text-[#2A1B18] mb-4 border-b border-[#EFEAE0] pb-2">
              Delivery &amp; Report Language
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4438] mb-1.5">
                  {t('form.email') || 'Email Address'} *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#E2DDD3] rounded-xl text-sm text-[#2A1B18] focus:outline-none focus:border-[#D4AF37]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4438] mb-1.5">
                  {t('form.phone') || 'Phone / WhatsApp'} *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#E2DDD3] rounded-xl text-sm text-[#2A1B18] focus:outline-none focus:border-[#D4AF37]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4438] mb-1.5">
                  {t('form.language') || 'Report Language'} *
                </label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#E2DDD3] rounded-xl text-sm text-[#2A1B18] focus:outline-none focus:border-[#D4AF37]"
                  required
                >
                  <option value="">Select Language</option>
                  <option value="hindi">हिन्दी (Hindi)</option>
                  <option value="english">English</option>
                  <option value="bengali">বাংলা (Bengali)</option>
                  <option value="sanskrit">संस्कृतम् (Sanskrit)</option>
                  <option value="marathi">मराठी (Marathi)</option>
                  <option value="tamil">தமிழ் (Tamil)</option>
                </select>
              </div>
            </div>

            {/* Submit Button — Enabled only when all fields are valid */}
            <div className="mt-6 flex flex-col items-center gap-2">
              <button
                type="submit"
                disabled={!isFormValid || loading}
                className={`w-full sm:w-auto min-w-[300px] px-8 py-3.5 rounded-xl font-bold text-sm tracking-wide transition shadow-md ${
                  isFormValid && !loading
                    ? 'bg-gradient-to-r from-[#2A1B18] to-[#4A2511] text-[#F3E5AB] hover:brightness-110 cursor-pointer'
                    : 'bg-[#E2DDD3] text-[#8E8273] cursor-not-allowed shadow-none'
                }`}
              >
                {loading
                  ? 'Creating Matching Order...'
                  : isFormValid
                  ? 'Proceed to Kundli Matching • ₹200 →'
                  : 'Fill All Fields for Both Partners to Continue'}
              </button>
              <p className="text-[11px] text-[#9A8B7A]">
                🔒 Secure Razorpay Checkout • Same instant Pandit Ji processing flow after payment
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
