import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Paymentsuccess.css';

/* Reusable bold 3D comic-style green coin (matching reference aesthetic) */
const Coin3D = ({ className = '', symbol = '₹' }) => (
  <svg
    className={`ps-coin-svg ${className}`}
    viewBox="0 0 220 190"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Hard black cast shadow */}
    <ellipse cx="118" cy="142" rx="76" ry="38" fill="#0b0d0b" />

    {/* Coin extruded rim (side depth) */}
    <path
      d="M28 78 L28 110 A76 54 0 0 0 180 110 L180 78 Z"
      fill="#1bb84f"
      stroke="#0b0d0b"
      strokeWidth="4"
      strokeLinejoin="round"
    />

    {/* Coin front/top face */}
    <ellipse
      cx="104"
      cy="78"
      rx="76"
      ry="54"
      fill="#6bf288"
      stroke="#0b0d0b"
      strokeWidth="4"
    />

    {/* Inner beveled ring */}
    <ellipse
      cx="104"
      cy="78"
      rx="58"
      ry="40"
      fill="#4ce370"
      stroke="#0b0d0b"
      strokeWidth="2.5"
    />

    {/* Bold tilted white symbol */}
    <g transform="translate(104 78) rotate(-18)">
      <text
        x="0"
        y="2"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#ffffff"
        stroke="#0b0d0b"
        strokeWidth="2.5"
        paintOrder="stroke fill"
        fontSize="58"
        fontWeight="900"
        fontFamily="'Segoe UI', Arial, sans-serif"
      >
        {symbol}
      </text>
    </g>
  </svg>
);

/* Stacked 3D coins tower (upper right, matching reference) */
const CoinStack3D = () => (
  <svg
    className="ps-stack-svg"
    viewBox="0 0 320 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Deep black cast shadow */}
    <ellipse cx="195" cy="272" rx="108" ry="44" fill="#0b0d0b" />

    {/* Bottom coin 1 */}
    <g>
      <path d="M58 214 L58 242 A90 44 0 0 0 238 242 L238 214 Z" fill="#18a848" stroke="#0b0d0b" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="148" cy="214" rx="90" ry="44" fill="#5ce87c" stroke="#0b0d0b" strokeWidth="4" />
    </g>

    {/* Coin 2 */}
    <g>
      <path d="M46 180 L46 208 A90 44 0 0 0 226 208 L226 180 Z" fill="#1db851" stroke="#0b0d0b" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="136" cy="180" rx="90" ry="44" fill="#6bf288" stroke="#0b0d0b" strokeWidth="4" />
    </g>

    {/* Coin 3 */}
    <g>
      <path d="M60 144 L60 172 A90 44 0 0 0 240 172 L240 144 Z" fill="#18a848" stroke="#0b0d0b" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="150" cy="144" rx="90" ry="44" fill="#5ce87c" stroke="#0b0d0b" strokeWidth="4" />
    </g>

    {/* Coin 4 (top of stack with crisp emblem) */}
    <g>
      <path d="M44 106 L44 134 A90 44 0 0 0 224 134 L224 106 Z" fill="#1db851" stroke="#0b0d0b" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="134" cy="106" rx="90" ry="44" fill="#74f590" stroke="#0b0d0b" strokeWidth="4" />
      <ellipse cx="134" cy="106" rx="66" ry="31" fill="#4ee671" stroke="#0b0d0b" strokeWidth="2.4" />
      <g transform="translate(134 106) rotate(-12) scale(1, 0.62)">
        <text
          x="0"
          y="4"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#ffffff"
          stroke="#0b0d0b"
          strokeWidth="2.6"
          paintOrder="stroke fill"
          fontSize="66"
          fontWeight="900"
          fontFamily="'Segoe UI', Arial, sans-serif"
        >
          S
        </text>
      </g>
    </g>

    {/* Floating top coin dropping onto the stack */}
    <g className="ps-drop-coin">
      <path d="M74 28 L74 56 A86 40 0 0 0 246 56 L246 28 Z" fill="#1db851" stroke="#0b0d0b" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="160" cy="28" rx="86" ry="40" fill="#82f89c" stroke="#0b0d0b" strokeWidth="4" />
      <ellipse cx="160" cy="28" rx="62" ry="27" fill="#59eb79" stroke="#0b0d0b" strokeWidth="2.4" />
      <g transform="translate(160 28) rotate(10) scale(1, 0.58)">
        <text
          x="0"
          y="4"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#ffffff"
          stroke="#0b0d0b"
          strokeWidth="2.5"
          paintOrder="stroke fill"
          fontSize="58"
          fontWeight="900"
          fontFamily="'Segoe UI', Arial, sans-serif"
        >
          ₹
        </text>
      </g>
    </g>
  </svg>
);

const Paymentsuccess = () => {
  const location = useLocation();
  const payment = location.state?.payment || null;

  return (
    <div className="ps-page">
      {/* Top Minimal Header */}
      <header className="ps-topbar">
        <Link to="/" className="ps-topbar-brand" aria-label="Snitch Home">
          <span className="ps-mini-badge">S</span>
          <span className="ps-topbar-name">Snitch Pay</span>
          <span className="ps-topbar-sep" aria-hidden="true">|</span>
          <span className="ps-topbar-tag">Payment Confirmed</span>
        </Link>

        <Link to="/" className="ps-topbar-pill">
          Continue Shopping <span aria-hidden="true">&rarr;</span>
        </Link>
      </header>

      {/* Decorative Floating 3D Coins */}
      <div className="ps-coins-layer" aria-hidden="true">
        {/* Left pair of coins */}
        <Coin3D className="ps-coin ps-coin-left-back" symbol="S" />
        <Coin3D className="ps-coin ps-coin-left-front" symbol="₹" />

        {/* Right coin stack tower */}
        <div className="ps-coin-stack-wrap">
          <CoinStack3D />
        </div>

        {/* Bottom-right peeking coins */}
        <Coin3D className="ps-coin ps-coin-br-1" symbol="S" />
        <Coin3D className="ps-coin ps-coin-br-2" symbol="₹" />
      </div>

      {/* Centered Hero Copy */}
      <main className="ps-center">
        <div className="ps-pay-lockup">
          <span className="ps-pay-badge">S</span>
          <span className="ps-pay-word">Pay</span>
        </div>

        <h1 className="ps-title">Payment is successful</h1>

        <p className="ps-subtitle">
          Thank you for shopping with Snitch! Your order is confirmed and payment has been verified.
        </p>

        {/* Optional Receipt Strip when redirected from Checkout */}
        {payment && (
          <div className="ps-receipt">
            {payment.razorpay_payment_id && (
              <div className="ps-receipt-item">
                <span className="ps-receipt-label">Payment ID</span>
                <span className="ps-receipt-value">{payment.razorpay_payment_id}</span>
              </div>
            )}
            {payment.razorpay_order_id && (
              <div className="ps-receipt-item">
                <span className="ps-receipt-label">Order ID</span>
                <span className="ps-receipt-value">{payment.razorpay_order_id}</span>
              </div>
            )}
            {payment.amount != null && (
              <div className="ps-receipt-item">
                <span className="ps-receipt-label">Amount Paid</span>
                <span className="ps-receipt-value">
                  ₹{Number(payment.amount).toLocaleString('en-IN')}
                </span>
              </div>
            )}
          </div>
        )}

        <div className="ps-actions">
          <Link to="/" className="ps-btn ps-btn-black">
            Continue Shopping <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link to="/cart" className="ps-btn ps-btn-light">
            Go to Cart
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Paymentsuccess;
