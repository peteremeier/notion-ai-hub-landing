'use client';

import { useState, useEffect } from 'react';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { useLanguage } from '@/contexts/LanguageContext';

const LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'de', label: 'DE' },
  { code: 'fr', label: 'FR' },
];

export function LandingNav() {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    fetch('https://api.github.com/repos/peteremeier/notion-ai-hub')
      .then((r) => r.json())
      .then((d) => {
        if (d.stargazers_count != null) setStars(d.stargazers_count);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('landing-dark-mode');
    if (saved === 'true') {
      setDarkMode(true);
      document.body.classList.add('dark-mode');
    }
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.body.classList.toggle('dark-mode', next);
    localStorage.setItem('landing-dark-mode', String(next));
  };

  const navLinks = [
    { href: '#features', label: t('landing.nav.features') },
    { href: '#pricing', label: t('landing.nav.pricing') },
    { href: '#dashboard', label: t('landing.nav.docs') },
    {
      href: 'https://github.com/peteremeier/notion-ai-hub',
      label: t('landing.nav.github'),
      external: true,
    },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '0 24px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'var(--notion-white)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--notion-border)' : '1px solid transparent',
        transition: 'background 0.3s, border-bottom 0.3s',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          N
        </div>
        <span
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: 'var(--notion-text-primary)',
          }}
        >
          Nexus
        </span>
        {stars !== null && (
          <span
            style={{
              fontSize: 12,
              padding: '2px 8px',
              borderRadius: 12,
              background: 'var(--notion-badge-bg)',
              color: 'var(--notion-text-secondary)',
            }}
          >
            ★ {stars}
          </span>
        )}
      </div>

      {/* Desktop nav links */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 28,
        }}
        className="landing-nav-desktop"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            style={{
              color: 'var(--notion-text-secondary)',
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 500,
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = 'var(--notion-text-primary)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = 'var(--notion-text-secondary)')
            }
          >
            {link.label}
          </a>
        ))}

        {/* Language selector */}
        <div style={{ display: 'flex', gap: 4 }}>
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              style={{
                padding: '4px 8px',
                borderRadius: 6,
                border: 'none',
                background: language === lang.code ? 'var(--notion-badge-bg)' : 'transparent',
                color: language === lang.code ? 'var(--notion-text-primary)' : 'var(--notion-text-tertiary)',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {lang.label}
            </button>
          ))}
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: 18,
            padding: 4,
          }}
          aria-label="Toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        <a
          href="https://github.com/peteremeier/notion-ai-hub"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '8px 20px',
            borderRadius: 8,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff',
            textDecoration: 'none',
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          {t('landing.nav.getStarted')}
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        className="landing-nav-hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 8,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          {menuOpen ? (
            <path d="M6 6L18 18M6 18L18 6" stroke="var(--notion-text-primary)" strokeWidth="2" strokeLinecap="round" />
          ) : (
            <>
              <path d="M3 7h18M3 12h18M3 17h18" stroke="var(--notion-text-primary)" strokeWidth="2" strokeLinecap="round" />
            </>
          )}
        </svg>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="landing-nav-mobile-menu"
          style={{
            position: 'absolute',
            top: 64,
            left: 0,
            right: 0,
            background: 'var(--notion-white)',
            borderBottom: '1px solid var(--notion-border)',
            padding: '16px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              onClick={() => setMenuOpen(false)}
              style={{
                color: 'var(--notion-text-primary)',
                textDecoration: 'none',
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              {link.label}
            </a>
          ))}
          {/* Mobile language + dark mode */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  border: 'none',
                  background: language === lang.code ? 'var(--notion-badge-bg)' : 'transparent',
                  color: language === lang.code ? 'var(--notion-text-primary)' : 'var(--notion-text-tertiary)',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {lang.label}
              </button>
            ))}
            <button
              onClick={toggleDarkMode}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, padding: 4 }}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
          <a
            href="https://github.com/peteremeier/notion-ai-hub"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            style={{
              padding: '10px 20px',
              borderRadius: 8,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#fff',
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 600,
              textAlign: 'center',
            }}
          >
            {t('landing.nav.getStarted')}
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .landing-nav-desktop { display: none !important; }
          .landing-nav-hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
