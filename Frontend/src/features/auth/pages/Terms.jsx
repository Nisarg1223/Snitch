import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Terms.css';

const SECTIONS = [
  {
    id: 'introduction',
    label: 'Introduction',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    ),
  },
  {
    id: 'important-notice',
    label: 'Important Notice',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    id: 'demo-data',
    label: 'Demo Data & Safety',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    id: 'developer-info',
    label: 'Developer Info',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: 'liability',
    label: 'Limitation of Liability',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
];

const Terms = () => {
  const [activeId, setActiveId] = useState('introduction');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.05 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const progress = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(Math.round(progress));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="tp-page">
      {/* Rounded Dark Illustrated Hero Banner */}
      <header className="tp-hero">
        <img
          src="/terms-shopping.png"
          alt=""
          className="tp-hero-bg"
          aria-hidden="true"
        />
        <div className="tp-hero-scrim" aria-hidden="true" />

        {/* Embedded Hero Navigation */}
        <nav className="tp-nav" aria-label="Primary navigation">
          <Link to="/" className="tp-logo" aria-label="Snitch Home">
            <span className="tp-logo-mark" aria-hidden="true">S</span>
            <span className="tp-logo-text">Snitch</span>
          </Link>

          <div className="tp-nav-links">
            <Link to="/">Home</Link>
            <Link to="/cart">Cart</Link>
            <span className="tp-nav-active">Terms</span>
          </div>

          <Link to="/login" className="tp-nav-cta">
            Sign In
          </Link>
        </nav>

        {/* Centered Hero Headline */}
        <div className="tp-hero-content">
          <h1 className="tp-hero-title">Privacy Policy &amp; Terms</h1>
          <p className="tp-hero-subtitle">
            Student Project Disclaimer &amp; How Demo Information Is Handled on Snitch
          </p>
        </div>
      </header>

      {/* Main Warm Editorial Layout */}
      <main className="tp-main">
        {/* Left Sticky Table of Contents */}
        <aside className="tp-sidebar">
          <p className="tp-toc-title">Table of contents</p>
          <nav className="tp-toc" aria-label="Table of contents">
            {SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`tp-toc-link ${activeId === sec.id ? 'is-active' : ''}`}
                onClick={() => setActiveId(sec.id)}
              >
                <span className="tp-toc-icon" aria-hidden="true">{sec.icon}</span>
                <span>{sec.label}</span>
              </a>
            ))}
          </nav>

          {/* Compact TL;DR Card */}
          <div className="tp-rail-card tp-tldr-card">
            <p className="tp-rail-eyebrow">Quick Summary</p>
            <p className="tp-rail-text">
              This is an <strong>educational demo</strong> built by Nisarg Darji. No real money,
              no real deliveries &mdash; just explore freely.
            </p>
          </div>
        </aside>

        {/* Right Editorial Content */}
        <article className="tp-content">
          {/* 1. Introduction */}
          <section id="introduction" className="tp-section">
            <h2 className="tp-h2">Welcome to our Student Project Disclaimer!</h2>
            <p className="tp-p">
              <mark className="tp-mark">Snitch is a student-developed e-commerce website</mark>{' '}
              created by <strong>Nisarg Darji</strong> as part of a personal learning and
              development project.
            </p>
            <p className="tp-p">
              This website has been designed and developed for{' '}
              <strong>educational, experimental, and demonstration purposes only</strong>. The
              primary objective is to showcase web development skills, user interface design, and
              the implementation of modern e-commerce functionalities.
            </p>

            {/* Editorial Illustration Feature (Side-by-side balanced card) */}
            <div className="tp-feature-split">
              <div className="tp-feature-media">
                <img
                  src="/terms-developer.jpg"
                  alt="Illustration of a student developer working at a drawing tablet and monitor"
                  className="tp-illustration tp-illustration-split"
                />
              </div>
              <div className="tp-feature-body">
                <span className="tp-feature-badge">Student Build</span>
                <h3 className="tp-feature-title">Why I Built Snitch</h3>
                <p className="tp-feature-text">
                  A hands-on full-stack project crafted to practice modern e-commerce flows &mdash;
                  authentication, product management, carts, and clean UI design.
                </p>
                <div className="tp-tech-pills">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>Express</span>
                  <span>MongoDB</span>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Important Notice */}
          <section id="important-notice" className="tp-section">
            <h2 className="tp-h2">Important Notice:</h2>

            <ol className="tp-ordered">
              <li>
                <strong>Not a Commercial Store:</strong> Snitch is{' '}
                <mark className="tp-mark">not an officially registered or operating commercial shopping platform</mark>.
                <ul className="tp-sublist">
                  <li>
                    This website is not affiliated with, sponsored by, or associated with any real
                    brand, company, or business.
                  </li>
                  <li>
                    All products, prices, images, descriptions, and other content are used for
                    demonstration purposes and may be fictional or illustrative.
                  </li>
                </ul>
              </li>

              <li>
                <strong>No Real Transactions:</strong>
                <ul className="tp-sublist">
                  <li>
                    <mark className="tp-mark">No genuine product sales, deliveries, or commercial transactions</mark>{' '}
                    are intended through this platform.
                  </li>
                  <li>
                    Any account activity or transactions performed on this website are strictly for
                    testing and demonstration purposes.
                  </li>
                </ul>
              </li>
            </ol>
          </section>

          {/* 3. Demo Data & Safety */}
          <section id="demo-data" className="tp-section">
            <h2 className="tp-h2">Demo Data &amp; Privacy Guidelines:</h2>

            <div className="tp-highlight-box" role="note">
              <div className="tp-highlight-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <div>
                <p className="tp-highlight-title">Protect Your Real Information</p>
                <p className="tp-highlight-text">
                  Users are strongly advised <strong>not to submit real payment information, sensitive personal details, or confidential data</strong>. Always use sample details while exploring demo flows.
                </p>
              </div>
            </div>

            <ul className="tp-sublist tp-sublist-standalone">
              <li>
                <strong>Demo Accounts:</strong> Avoid reusing passwords from your personal banking,
                email, or social media accounts.
              </li>
              <li>
                <strong>Illustrative Catalog:</strong> Displayed prices, inventory counts, and
                delivery promises are simulated for UI/UX demonstration.
              </li>
            </ul>
          </section>

          {/* 4. Developer Info */}
          <section id="developer-info" className="tp-section">
            <h2 className="tp-h2">Developer Information:</h2>
            <p className="tp-p">
              Below are the official details for this educational portfolio build.
            </p>

            <dl className="tp-dev-card tp-dev-card-bordered">
              <div className="tp-dev-row">
                <dt>Developed by</dt>
                <dd>Nisarg Darji</dd>
              </div>
              <div className="tp-dev-row">
                <dt>Project Type</dt>
                <dd>Personal Student Project</dd>
              </div>
              <div className="tp-dev-row">
                <dt>Purpose</dt>
                <dd>Educational and Portfolio Demonstration</dd>
              </div>
            </dl>
          </section>

          {/* 5. Limitation of Liability */}
          <section id="liability" className="tp-section tp-section-last">
            <h2 className="tp-h2">Limitation of Liability:</h2>
            <p className="tp-p">
              The developer shall not be responsible for any misunderstanding, loss, or
              inconvenience arising from the use of this demonstration website. By accessing and
              using Snitch, you acknowledge that{' '}
              <mark className="tp-mark">it is an educational project and not a real commercial e-commerce service</mark>.
            </p>

            <div className="tp-closing">
              <p className="tp-closing-lead">Thank you for visiting and exploring Snitch!</p>
              <p className="tp-closing-sub">
                Designed &amp; developed with passion by <strong>Nisarg Darji</strong>.
              </p>

              <div className="tp-actions">
                <Link to="/login" className="tp-btn tp-btn-dark">
                  &larr; Back to Sign In
                </Link>
                <Link to="/" className="tp-btn tp-btn-outline">
                  Explore Storefront
                </Link>
              </div>
            </div>
          </section>
        </article>

        {/* Right Sticky At-a-Glance Panel */}
        <aside className="tp-rail-right" aria-label="Safety checklist and quick actions">
          {/* Reading Progress */}
          <div className="tp-rail-card">
            <div className="tp-progress-head">
              <span className="tp-rail-eyebrow">Reading Progress</span>
              <span className="tp-progress-pct">{scrollProgress}%</span>
            </div>
            <div className="tp-progress-track">
              <div
                className="tp-progress-fill"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
          </div>

          {/* Safe Demo Checklist */}
          <div className="tp-rail-card">
            <p className="tp-rail-eyebrow">Safe Demo Checklist</p>
            <ul className="tp-checklist">
              <li>
                <span className="tp-check-dot" aria-hidden="true">&#10003;</span>
                <span>Use sample email &amp; details</span>
              </li>
              <li>
                <span className="tp-check-dot" aria-hidden="true">&#10003;</span>
                <span>Skip real card or UPI info</span>
              </li>
              <li>
                <span className="tp-check-dot" aria-hidden="true">&#10003;</span>
                <span>Don&apos;t reuse real passwords</span>
              </li>
              <li>
                <span className="tp-check-dot" aria-hidden="true">&#10003;</span>
                <span>Test buyer &amp; seller flows</span>
              </li>
            </ul>
          </div>

          {/* Quick Jump Card */}
          <div className="tp-rail-card tp-jump-card">
            <p className="tp-rail-eyebrow">Quick Links</p>
            <Link to="/login" className="tp-jump-btn tp-jump-btn-primary">
              Back to Sign In
            </Link>
            <Link to="/" className="tp-jump-btn tp-jump-btn-ghost">
              Explore Storefront &rarr;
            </Link>
          </div>
        </aside>
      </main>

      {/* Subtle Footer */}
      <footer className="tp-footer">
        <p>&copy; 2026 Snitch &middot; Educational Portfolio Project by Nisarg Darji</p>
      </footer>
    </div>
  );
};

export default Terms;
