import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import './Paymentsuccess.css';

const Paymentsuccess = () => {
  const location = useLocation();
  const payment = location.state?.payment || null;

  const [copied, setCopied] = useState(false);

  const amount = payment?.amount != null ? Number(payment.amount) : 0;
  const paymentId = payment?.razorpay_payment_id || 'pay_test_confirmed';
  const orderDate = payment?.updatedAt ? new Date(payment.updatedAt) : new Date();

  const formattedDate = orderDate.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const handleCopyPaymentId = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(paymentId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  return (
    <div className="ps-page">
      {/* Subtle organic corner waves matching reference */}
      <div className="ps-blob ps-blob-tl" aria-hidden="true" />
      <div className="ps-blob ps-blob-br" aria-hidden="true" />

      <main className="ps-container">
        {/* Bold heading with playful green underline & burst lines */}
        <div className="ps-heading-wrap">
          <h1 className="ps-title">Payment Successful</h1>
          <svg
            className="ps-burst"
            viewBox="0 0 38 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M8 14L15 5" stroke="#22c55e" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M15 21L29 14" stroke="#22c55e" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M14 29L27 29" stroke="#22c55e" strokeWidth="4.2" strokeLinecap="round" />
          </svg>
          <svg
            className="ps-underline"
            viewBox="0 0 220 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M4 10C62 2 152 2 216 9"
              stroke="#22c55e"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Generated 3D Phone, Card, Bag & Gift Illustration */}
        <div className="ps-hero-wrap">
          <img
            src="/payment-success-hero.jpg"
            alt="Payment successful smartphone, card, shopping bag, and gift illustration"
            className="ps-hero-img"
          />
        </div>

        {/* White Rounded Receipt Card */}
        <section className="ps-card" aria-label="Payment receipt">
          <div className="ps-card-row ps-card-top">
            <span className="ps-merchant">Snitch</span>
            <span className="ps-amount">
              ₹{amount.toLocaleString('en-IN')}
            </span>
          </div>

          <p className="ps-date">{formattedDate}</p>

          <div className="ps-method-row">
            <span className="ps-method-label">Razorpay</span>
            <span className="ps-method-pipe" aria-hidden="true">|</span>
            <span className="ps-payment-id">{paymentId}</span>
            <button
              type="button"
              className="ps-copy-btn"
              onClick={handleCopyPaymentId}
              title={copied ? 'Copied!' : 'Copy payment ID'}
              aria-label="Copy payment ID"
            >
              {copied ? (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              )}
            </button>
          </div>

          <hr className="ps-divider" />

          <div className="ps-support-row">
            <span className="ps-info-icon" aria-hidden="true">i</span>
            <span>
              Visit{' '}
              <a
                href="https://razorpay.com/support"
                target="_blank"
                rel="noopener noreferrer"
                className="ps-support-link"
              >
                razorpay.com/support
              </a>{' '}
              for queries
            </span>
          </div>
        </section>

        {/* Secured by Razorpay Footer */}
        <footer className="ps-secured">
          <span>Secured by</span>
          <span className="ps-rzp-logo">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
              <path d="M14.5 2L5 14h6l-1.5 8L19 9.5h-6L14.5 2z" fill="#0c2651" />
              <path d="M14.5 2L9.5 14H5l9.5-12z" fill="#3395ff" />
            </svg>
            <strong>Razorpay</strong>
          </span>
        </footer>
      </main>
    </div>
  );
};

export default Paymentsuccess;
