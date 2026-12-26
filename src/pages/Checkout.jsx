/**
 * Checkout.jsx
 * ------------
 * Premium checkout page — shown after form submission.
 * Loads the Razorpay Checkout SDK, creates/fetches a Razorpay order via the backend,
 * opens the payment modal, and verifies payment signature server-side.
 */

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';

const FALLBACK_AMOUNT_PAISE = 9900;

const LANGUAGE_LABELS = {
  english: 'English',
  hindi: 'Hindi',
  marathi: 'Marathi',
  sanskrit: 'Sanskrit',
  bengali: 'Bengali',
  tamil: 'Tamil',
};

function formatLanguageLabel(lang) {
  if (!lang) return 'Hindi';
  return LANGUAGE_LABELS[String(lang).toLowerCase()] || 'Hindi';
}

function formatContactForRazorpay(phone) {
  if (!phone) return '';
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  return digits.length >= 8 ? `+${digits}` : '';
}

function extractErrorMessage(data, fallback) {
  if (!data) return fallback;
  if (typeof data.error === 'string' && data.error) return data.error;
  if (typeof data.error === 'object' && data.error !== null) {
    return data.error.message || JSON.stringify(data.error);
  }
  if (typeof data.message === 'string' && data.message) return data.message;
  return fallback;
}

// Load Razorpay checkout script dynamically
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(true), { once: true });
      existing.addEventListener('error', () => resolve(false), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Checkout() {
  const { reportId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};

  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [retryTick, setRetryTick] = useState(0);

  const modalActiveRef = useRef(false);
  const paymentSucceededRef = useRef(false);

  const apiBase = import.meta.env.VITE_API_BASE_URL || 'https://astrodev-backend-hgn4.onrender.com';

  // ── Load Razorpay script + create/resume order ────────────────────────────
  useEffect(() => {
    let cancelled = false;

    async function init() {
      if (!reportId) {
        setError('Missing order reference. Please submit your birth details again.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const [scriptOk, orderRes] = await Promise.all([
          loadRazorpayScript(),
          fetch(`${apiBase}/api/payment/create-order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reportId }),
          }),
        ]);

        if (cancelled) return;

        if (!scriptOk) {
          setError('Razorpay payment script could not be loaded. Please check your internet connection and retry.');
          setLoading(false);
          return;
        }

        const data = await orderRes.json().catch(() => null);

        if (!orderRes.ok || !data) {
          if (data?.configError) {
            setError('Payment gateway is not yet configured. Please contact support.');
          } else {
            setError(extractErrorMessage(data, 'Failed to create payment order. Please try again.'));
          }
          setLoading(false);
          return;
        }

        if (data.alreadyPaid) {
          navigate(`/payment/success?reportId=${encodeURIComponent(reportId)}`, {
            replace: true,
            state: { ...state, reportId },
          });
          return;
        }

        if (!cancelled) {
          setOrderData(data);
          setScriptLoaded(true);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError('Network error while preparing checkout. Please check your connection and retry.');
          setLoading(false);
        }
      }
    }

    init();
    return () => { cancelled = true; };
  }, [reportId, apiBase, retryTick]);

  // Resolved display details (router state with backend orderData fallback)
  const displayName = state.name || orderData?.birthName || orderData?.customerName || '—';
  const displayDate = state.birthDate || orderData?.birthDate || '—';
  const displayTime = state.birthTime || orderData?.birthTime || '—';
  const displayPlace = state.birthPlace || orderData?.birthPlace || '—';
  const displayLanguage = formatLanguageLabel(state.preferredLanguage || orderData?.preferredLanguage);
  const amountPaise = orderData?.amount || state.amountPaise || FALLBACK_AMOUNT_PAISE;
  const amountDisplay = `₹${(amountPaise / 100).toFixed(amountPaise % 100 === 0 ? 0 : 2)}`;

  // ── Verify payment with retry & webhook fallback check ───────────────────
  const verifyWithRecovery = useCallback(async (rzpResponse) => {
    const payload = JSON.stringify({
      razorpayOrderId: rzpResponse.razorpay_order_id,
      razorpayPaymentId: rzpResponse.razorpay_payment_id,
      razorpaySignature: rzpResponse.razorpay_signature,
      reportId,
    });

    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const verifyRes = await fetch(`${apiBase}/api/payment/verify`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
        });

        const verifyData = await verifyRes.json().catch(() => null);

        if (verifyRes.ok && verifyData?.success) {
          return { ok: true };
        }

        // Client 4xx errors (signature mismatch / tampering) should not retry
        if (verifyRes.status >= 400 && verifyRes.status < 500) {
          return {
            ok: false,
            reason: extractErrorMessage(verifyData, 'Payment verification failed'),
          };
        }
      } catch {
        // Transient network error — wait briefly and retry
      }

      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 1500));
      }
    }

    // Check if Razorpay webhook already marked the report PAID
    try {
      const statusRes = await fetch(`${apiBase}/api/reports/${encodeURIComponent(reportId)}`);
      const statusData = await statusRes.json().catch(() => null);
      if (statusRes.ok && statusData?.report?.paymentStatus === 'PAID') {
        return { ok: true };
      }
    } catch {
      // Ignore fallback status error
    }

    return {
      ok: false,
      reason: 'Could not confirm verification right away. If money was deducted, you will receive an email confirmation shortly.',
    };
  }, [apiBase, reportId]);

  // ── Open Razorpay modal ───────────────────────────────────────────────────
  const handlePay = useCallback(() => {
    if (!orderData || !scriptLoaded || paying || verifying || modalActiveRef.current) return;
    if (!window.Razorpay) {
      setError('Payment window is still loading. Please try again.');
      return;
    }

    setPaying(true);
    setError(null);
    modalActiveRef.current = true;
    paymentSucceededRef.current = false;

    const failureState = {
      reportId,
      name: displayName !== '—' ? displayName : '',
      email: orderData.customerEmail || state.email || '',
      phone: orderData.customerPhone || state.phone || '',
      birthDate: displayDate !== '—' ? displayDate : '',
      birthTime: displayTime !== '—' ? displayTime : '',
      birthPlace: displayPlace !== '—' ? displayPlace : '',
      preferredLanguage: state.preferredLanguage || orderData.preferredLanguage || 'hindi',
    };

    try {
      const options = {
        key: orderData.keyId,
        amount: amountPaise,
        currency: orderData.currency || 'INR',
        name: 'AstroDev Kundli',
        description: 'जन्म कुंडली रिपोर्ट · Personalized Kundli Report',
        image: `${window.location.origin}/favicon.png`,
        order_id: orderData.orderId,
        prefill: {
          name: orderData.customerName || state.name || '',
          email: orderData.customerEmail || state.email || '',
          contact: formatContactForRazorpay(orderData.customerPhone || state.phone),
        },
        theme: { color: '#D4AF37' },
        modal: {
          confirm_close: true,
          ondismiss: () => {
            modalActiveRef.current = false;
            if (!paymentSucceededRef.current) {
              setPaying(false);
            }
          },
        },
        handler: async (response) => {
          paymentSucceededRef.current = true;
          modalActiveRef.current = false;
          setPaying(false);
          setVerifying(true);

          const result = await verifyWithRecovery(response);
          if (!result.ok) {
            setVerifying(false);
            navigate(`/payment/failed?reportId=${encodeURIComponent(reportId)}`, {
              state: { ...failureState, reason: result.reason },
            });
            return;
          }

          navigate(`/payment/success?reportId=${encodeURIComponent(reportId)}`, {
            replace: true,
            state: {
              ...failureState,
              reportId,
            },
          });
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.on('payment.failed', (resp) => {
        if (paymentSucceededRef.current) return;
        modalActiveRef.current = false;
        setPaying(false);
        navigate(`/payment/failed?reportId=${encodeURIComponent(reportId)}`, {
          state: {
            ...failureState,
            reason: resp?.error?.description || 'Payment failed',
          },
        });
      });

      rzp.open();
    } catch {
      modalActiveRef.current = false;
      setPaying(false);
      setError('Could not open payment window. Please try again.');
    }
  }, [
    orderData,
    scriptLoaded,
    paying,
    verifying,
    reportId,
    amountPaise,
    displayName,
    displayDate,
    displayTime,
    displayPlace,
    state,
    navigate,
    verifyWithRecovery,
  ]);

  // ── Loading / Verifying screens ───────────────────────────────────────────
  if (loading || verifying) {
    return (
      <div className="min-h-screen bg-[#F5F2E9] flex flex-col items-center justify-center gap-4 px-6 text-center">
        <style>{`
          @keyframes omPulse{0%,100%{opacity:.4;transform:scale(.9)}50%{opacity:1;transform:scale(1.1)}}
          .om-p{animation:omPulse 2.4s ease-in-out infinite}
        `}</style>
        <div className="om-p text-6xl text-[#D4AF37]" style={{ fontFamily: 'serif' }}>ॐ</div>
        <p className="text-[#2A1B18] text-xs tracking-[0.3em] uppercase font-bold">
          {verifying ? 'Verifying Payment Securely…' : 'Preparing Checkout…'}
        </p>
        {verifying && (
          <p className="text-[#6F5D5B] text-xs max-w-xs font-sans">
            Please do not close or refresh this page while we confirm your transaction.
          </p>
        )}
      </div>
    );
  }

  // ── Fatal Error state (order creation failed) ─────────────────────────────
  if (error && !orderData) {
    return (
      <div className="min-h-screen bg-[#F5F2E9] flex flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="text-5xl">⚠️</div>
        <h2 className="text-xl font-bold text-[#2A1B18] tracking-widest uppercase">Checkout Error</h2>
        <p className="text-[#6F5D5B] text-sm max-w-sm font-sans">{error}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <button
            onClick={() => setRetryTick((t) => t + 1)}
            className="px-7 py-3 bg-[#D4AF37] text-[#1E1410] font-bold rounded-xl text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-md cursor-pointer"
          >
            Retry
          </button>
          <button
            onClick={() => navigate('/generate')}
            className="px-7 py-3 border border-[#D4AF37]/50 text-[#2A1B18] font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-white transition-all cursor-pointer"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // ── Main Checkout Page ────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#F5F2E9] flex flex-col items-center justify-center px-4 py-10">
      <style>{`
        @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes borderGlow{0%,100%{box-shadow:0 0 12px rgba(212,175,55,.15)}50%{box-shadow:0 0 30px rgba(212,175,55,.3)}}
        .fu1{animation:fadeUp .5s ease both}
        .fu2{animation:fadeUp .5s .1s ease both}
        .fu3{animation:fadeUp .5s .2s ease both}
        .fu4{animation:fadeUp .5s .32s ease both}
        .shim{background:linear-gradient(90deg,#8B6914 0%,#D4AF37 35%,#F7E98E 50%,#D4AF37 65%,#8B6914 100%);background-size:200% auto;animation:shimmer 2.4s linear infinite;}
        .card-glow{animation:borderGlow 3s ease-in-out infinite}
      `}</style>

      {/* Header */}
      <div className="fu1 text-center mb-8">
        <div className="text-4xl text-[#D4AF37] mb-2" style={{ fontFamily: 'serif' }}>ॐ</div>
        <h1 className="text-lg font-extrabold tracking-[0.25em] text-[#2A1B18] uppercase mb-1">
          Complete Your Order
        </h1>
        <p className="text-[#6F5D5B] text-[10px] tracking-[0.3em] uppercase font-sans">
          AstroDev · जन्म कुंडली
        </p>
      </div>

      <div className="w-full max-w-md space-y-4">

        {/* Order Summary Card */}
        <div className="fu2 card-glow bg-white border border-[#E4E0D5] rounded-2xl overflow-hidden shadow-sm">
          <div className="h-[3px] bg-[#D4AF37]" />
          <div className="px-6 py-5">
            <p className="text-[9px] tracking-[0.35em] text-[#A68015] uppercase font-bold mb-4 font-sans">
              📋 Order Summary
            </p>

            {/* Name */}
            <div className="text-center bg-[#FAF9F5] rounded-xl py-3 px-4 mb-4 border border-[#EAE6DB]">
              <p className="text-[8px] text-[#A68015] tracking-[0.2em] uppercase font-bold mb-0.5 font-sans">Name · नाम</p>
              <p className="text-lg font-extrabold text-[#2A1B18] tracking-wide">{displayName}</p>
            </div>

            {/* Birth Details Grid */}
            <div className="grid grid-cols-3 gap-2 text-center mb-4">
              {[
                { icon: '📅', en: 'Date', val: displayDate },
                { icon: '🕐', en: 'Time', val: displayTime },
                { icon: '📍', en: 'Place', val: displayPlace },
              ].map((d) => (
                <div key={d.en} className="bg-[#FAF9F5] rounded-xl p-2.5 border border-[#EAE6DB]">
                  <span className="text-lg">{d.icon}</span>
                  <p className="text-[7px] text-[#A68015] uppercase tracking-wider font-bold mt-1 font-sans">{d.en}</p>
                  <p className="text-[9px] font-bold text-[#4E3F3E] mt-0.5 leading-tight font-sans break-words">{d.val}</p>
                </div>
              ))}
            </div>

            {/* Price row */}
            <div className="flex items-center justify-between border-t border-[#EAE6DB] pt-4">
              <div>
                <p className="text-[#2A1B18] text-[10px] uppercase tracking-widest font-extrabold font-sans">Personalized Kundli Report</p>
                <p className="text-[#6F5D5B] text-[9px] mt-0.5 font-sans">
                  {displayLanguage} PDF · WhatsApp + Email delivery
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-extrabold text-[#A68015] font-sans">{amountDisplay}</p>
                <p className="text-[#6F5D5B] text-[9px] font-sans">incl. taxes</p>
              </div>
            </div>
          </div>
        </div>

        {/* What You Get */}
        <div className="fu3 bg-white border border-[#E4E0D5] rounded-2xl px-6 py-4 shadow-sm">
          <p className="text-[9px] tracking-[0.3em] text-[#A68015] uppercase font-bold mb-3 font-sans">✦ What You Get</p>
          <ul className="space-y-2">
            {[
              `🔮 Complete Vedic Kundli in ${displayLanguage}`,
              '🪐 Planet positions, houses & Nakshatras',
              '📊 Dasha timeline & current period',
              '🧘 Life guidance from Pandit Ji',
              '📱 Delivered via WhatsApp & Email within 2 to 3 days',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-[#4E3F3E] text-[10px] font-sans">
                <span className="shrink-0 mt-0.5">{item.split(' ')[0]}</span>
                <span>{item.slice(item.indexOf(' ') + 1)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Error display */}
        {error && (
          <div className="fu3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-700 text-xs flex gap-2 items-start font-sans">
            <span>⚠️</span><span>{error}</span>
          </div>
        )}

        {/* Pay Button */}
        <div className="fu4">
          <button
            id="pay-now-btn"
            onClick={handlePay}
            disabled={!scriptLoaded || paying || verifying}
            className="relative w-full flex items-center justify-center gap-2 rounded-2xl py-4 font-extrabold text-[#1E1410] uppercase tracking-widest text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] disabled:opacity-60 disabled:cursor-not-allowed overflow-hidden shadow-lg cursor-pointer"
          >
            {paying ? (
              <span className="absolute inset-0 rounded-2xl bg-[#D4AF37]" />
            ) : (
              <span className="shim absolute inset-0 rounded-2xl" />
            )}
            <span className="relative z-10 flex items-center gap-2 font-sans text-xs sm:text-sm">
              {paying ? (
                <><span className="animate-spin text-base">⏳</span> Waiting for Payment…</>
              ) : (
                <><span className="text-base">🔐</span> Pay {amountDisplay} Securely</>
              )}
            </span>
          </button>

          <div className="flex items-center justify-center gap-3 mt-3">
            <img src="https://razorpay.com/favicon.ico" className="w-3 h-3 opacity-60" alt="" />
            <p className="text-[#6F5D5B] text-[9px] tracking-wider uppercase font-sans">
              Secured by Razorpay · UPI, Card, Net Banking
            </p>
          </div>
        </div>

        {/* Trust */}
        <p className="fu4 text-center text-[#6F5D5B] text-[8px] tracking-wider uppercase pb-2 font-sans">
          🔒 256-bit SSL Encrypted · Your data is safe
        </p>
      </div>
    </div>
  );
}
