/**
 * PaymentFailed.jsx
 * -----------------
 * Graceful payment failure page with retry option matching the AstroDev theme.
 */

import React, { useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

export default function PaymentFailed() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const state = location.state || {};
  const reason = state.reason || 'Payment was not completed.';
  const reportId = state.reportId || searchParams.get('reportId') || '';

  // If payment actually succeeded (e.g. via webhook or refresh), redirect to Pandit Ji page
  useEffect(() => {
    if (!reportId) return;
    let cancelled = false;
    const apiBase = import.meta.env.VITE_API_BASE_URL || 'https://astrodev-backend-hgn4.onrender.com';

    fetch(`${apiBase}/api/reports/${encodeURIComponent(reportId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.report?.paymentStatus === 'PAID') {
          navigate(`/payment/success?reportId=${encodeURIComponent(reportId)}`, {
            replace: true,
            state: { ...state, reportId },
          });
        }
      })
      .catch(() => {});

    return () => { cancelled = true; };
  }, [reportId, navigate]);

  return (
    <div className="min-h-screen bg-[#F5F2E9] flex flex-col items-center justify-center px-4 py-10">
      <style>{`
        @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
        @keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
        .fu1{animation:fadeUp .5s ease both}
        .fu2{animation:fadeUp .5s .1s ease both}
        .fu3{animation:fadeUp .5s .2s ease both}
        .shake{animation:shake .5s ease .2s both}
      `}</style>

      <div className="w-full max-w-md bg-white border border-[#E4E0D5] rounded-2xl overflow-hidden shadow-sm">
        <div className="h-[3px] bg-red-500" />
        <div className="px-6 py-8 text-center space-y-5">

          {/* Icon */}
          <div className="fu1 shake w-16 h-16 rounded-full bg-red-50 border-2 border-red-200 flex items-center justify-center mx-auto">
            <span className="text-3xl">❌</span>
          </div>

          <div className="fu2">
            <h1 className="text-xl font-extrabold text-[#2A1B18] tracking-widest uppercase mb-1">
              Payment Failed
            </h1>
            <p className="text-[#6F5D5B] text-xs font-sans">Your payment could not be completed.</p>
          </div>

          {/* Reason */}
          <div className="fu3 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
            <p className="text-red-700 text-xs font-sans">{reason}</p>
          </div>

          {/* Actions */}
          <div className="fu3 space-y-3 pt-1">
            {reportId ? (
              <button
                id="retry-payment-btn"
                onClick={() => navigate(`/checkout/${encodeURIComponent(reportId)}`, { state: { ...state, reportId } })}
                className="w-full py-3.5 bg-[#D4AF37] text-[#1E1410] font-extrabold rounded-xl text-xs sm:text-sm uppercase tracking-widest hover:brightness-110 active:scale-[0.98] transition-all shadow-md cursor-pointer font-sans"
              >
                🔄 Try Again
              </button>
            ) : null}

            <button
              onClick={() => navigate('/generate')}
              className="w-full py-3 border border-[#E4E0D5] bg-[#FAF9F5] text-[#4E3F3E] font-bold rounded-xl text-xs uppercase tracking-widest hover:border-[#D4AF37] hover:text-[#2A1B18] transition-all cursor-pointer font-sans"
            >
              Start Over
            </button>
          </div>

          <div className="fu3 space-y-1.5 pt-2 border-t border-[#EAE6DB]">
            <p className="text-[#6F5D5B] text-[10px] uppercase tracking-wider font-semibold font-sans">
              No money was charged. Your payment is safe.
            </p>
            <p className="text-[#6F5D5B] text-[10px] font-sans">
              If any amount was deducted, it will be refunded automatically within 5–7 business days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
