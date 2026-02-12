'use client';

import { useRef, useEffect, useState, type CSSProperties } from 'react';
import { useTranslation } from '@/lib/i18n/useTranslation';

function useFadeIn(): { ref: React.RefObject<HTMLDivElement | null>; style: CSSProperties } {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return {
    ref,
    style: {
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(24px)',
      transition: 'opacity 0.6s ease, transform 0.6s ease',
    },
  };
}

export function LandingPricing() {
  const { t } = useTranslation();
  const fade1 = useFadeIn();
  const fade2 = useFadeIn();

  const tiers = [
    {
      key: 'community',
      features: ['communityF1', 'communityF2', 'communityF3', 'communityF4'],
      popular: false,
      gradient: false,
    },
    {
      key: 'pro',
      features: ['proF1', 'proF2', 'proF3', 'proF4'],
      popular: true,
      gradient: true,
    },
    {
      key: 'team',
      features: ['teamF1', 'teamF2', 'teamF3', 'teamF4'],
      popular: false,
      gradient: false,
    },
  ];

  return (
    <section id="pricing" style={{ padding: '80px 24px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Title */}
      <div ref={fade1.ref} style={{ ...fade1.style, textAlign: 'center', marginBottom: 56 }}>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: 'var(--notion-text-primary)', marginBottom: 12 }}>
          {t('landing.pricing.title')}
        </h2>
        <p style={{ fontSize: 18, color: 'var(--notion-text-secondary)', maxWidth: 500, margin: '0 auto' }}>
          {t('landing.pricing.subtitle')}
        </p>
      </div>

      {/* Pricing cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
          marginBottom: 80,
        }}
      >
        {tiers.map((tier) => (
          <div
            key={tier.key}
            style={{
              padding: 32,
              borderRadius: 16,
              border: tier.popular ? '2px solid #6366f1' : '1px solid var(--notion-border)',
              background: 'var(--notion-white)',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {tier.popular && (
              <span
                style={{
                  position: 'absolute',
                  top: -12,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  padding: '4px 16px',
                  borderRadius: 20,
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: '#fff',
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {t('landing.pricing.popular')}
              </span>
            )}

            <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--notion-text-primary)', marginBottom: 4 }}>
              {t(`landing.pricing.${tier.key}`)}
            </h3>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
              <span style={{ fontSize: 36, fontWeight: 800, color: 'var(--notion-text-primary)' }}>
                {t(`landing.pricing.${tier.key}Price`)}
              </span>
              {tier.key !== 'community' && (
                <span style={{ fontSize: 14, color: 'var(--notion-text-tertiary)' }}>
                  {t(`landing.pricing.${tier.key}Month`)}
                </span>
              )}
            </div>
            <p style={{ fontSize: 14, color: 'var(--notion-text-secondary)', marginBottom: 24 }}>
              {t(`landing.pricing.${tier.key}Desc`)}
            </p>

            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10, flex: 1, marginBottom: 24 }}>
              {tier.features.map((f) => (
                <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--notion-text-secondary)' }}>
                  <span style={{ color: '#22c55e', fontWeight: 700 }}>✓</span>
                  {t(`landing.pricing.${f}`)}
                </li>
              ))}
            </ul>

            <a
              href="https://github.com/peteremeier/notion-ai-hub"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                textAlign: 'center',
                padding: '12px 24px',
                borderRadius: 10,
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: 15,
                ...(tier.gradient
                  ? { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff' }
                  : { border: '1px solid var(--notion-border)', color: 'var(--notion-text-primary)', background: 'var(--notion-white)' }),
              }}
            >
              {t(`landing.pricing.${tier.key}Cta`)}
            </a>
          </div>
        ))}
      </div>

      {/* CTA section */}
      <div
        ref={fade2.ref}
        style={{
          ...fade2.style,
          borderRadius: 20,
          padding: '56px 32px',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          textAlign: 'center',
        }}
      >
        <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 800, color: '#fff', marginBottom: 12 }}>
          {t('landing.cta.title')}
        </h2>
        <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.8)', marginBottom: 28, maxWidth: 400, margin: '0 auto 28px' }}>
          {t('landing.cta.subtitle')}
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://github.com/peteremeier/notion-ai-hub"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '14px 32px',
              borderRadius: 10,
              background: '#fff',
              color: '#6366f1',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            {t('landing.cta.primary')}
          </a>
          <a
            href="https://github.com/peteremeier/notion-ai-hub"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '14px 32px',
              borderRadius: 10,
              border: '2px solid rgba(255,255,255,0.3)',
              color: '#fff',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: 16,
            }}
          >
            {t('landing.cta.secondary')}
          </a>
        </div>
      </div>
    </section>
  );
}
