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

const ICONS: Record<string, string> = {
  inbox: '📬',
  ai: '🤖',
  connected: '🔗',
};

const TECH = [
  { label: 'Next.js 15', bg: '#000', color: '#fff' },
  { label: 'React 19', bg: '#61dafb', color: '#000' },
  { label: 'TypeScript', bg: '#3178c6', color: '#fff' },
  { label: 'Docker', bg: '#2496ed', color: '#fff' },
  { label: 'Ollama', bg: '#1a1a2e', color: '#fff' },
  { label: 'Notion API', bg: '#000', color: '#fff' },
];

export function LandingFeatures() {
  const { t } = useTranslation();
  const fade1 = useFadeIn();
  const fade2 = useFadeIn();
  const fade3 = useFadeIn();
  const fade4 = useFadeIn();

  const featureCards = [
    { key: 'inbox', icon: ICONS.inbox },
    { key: 'ai', icon: ICONS.ai },
    { key: 'connected', icon: ICONS.connected },
  ];

  const details = [
    { key: 'detail1', mockColor: '#6366f1' },
    { key: 'detail2', mockColor: '#ec4899' },
    { key: 'detail3', mockColor: '#f59e0b' },
  ];

  const steps = ['step1', 'step2', 'step3', 'step4'];

  return (
    <section id="features" style={{ padding: '80px 24px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Section title */}
      <div ref={fade1.ref} style={{ ...fade1.style, textAlign: 'center', marginBottom: 56 }}>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: 'var(--notion-text-primary)', marginBottom: 12 }}>
          {t('landing.features.title')}
        </h2>
        <p style={{ fontSize: 18, color: 'var(--notion-text-secondary)', maxWidth: 500, margin: '0 auto' }}>
          {t('landing.features.subtitle')}
        </p>
      </div>

      {/* Feature cards (3 columns) */}
      <div
        ref={fade2.ref}
        style={{
          ...fade2.style,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
          marginBottom: 80,
        }}
      >
        {featureCards.map((f) => (
          <div
            key={f.key}
            style={{
              padding: 28,
              borderRadius: 14,
              border: '1px solid var(--notion-border)',
              background: 'var(--notion-white)',
              transition: 'box-shadow 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)')}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
          >
            <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, color: 'var(--notion-text-primary)' }}>
              {t(`landing.features.${f.key}.title`)}
            </h3>
            <p style={{ fontSize: 15, color: 'var(--notion-text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>
              {t(`landing.features.${f.key}.desc`)}
            </p>
            <a
              href="#features"
              style={{ fontSize: 14, fontWeight: 600, color: '#6366f1', textDecoration: 'none' }}
            >
              {t(`landing.features.${f.key}.link`)} →
            </a>
          </div>
        ))}
      </div>

      {/* Feature details (alternating layout) */}
      {details.map((d, i) => {
        const isReversed = i % 2 === 1;
        return (
          <div
            key={d.key}
            style={{
              display: 'flex',
              flexDirection: isReversed ? 'row-reverse' : 'row',
              gap: 48,
              alignItems: 'center',
              marginBottom: 64,
              flexWrap: 'wrap',
            }}
          >
            {/* Mockup */}
            <div
              style={{
                flex: '1 1 300px',
                minHeight: 220,
                borderRadius: 14,
                background: `linear-gradient(135deg, ${d.mockColor}15, ${d.mockColor}08)`,
                border: '1px solid var(--notion-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 24,
              }}
            >
              <div style={{ width: '100%', maxWidth: 320 }}>
                {/* Mini kanban mockup */}
                <div style={{ display: 'flex', gap: 8 }}>
                  {['Todo', 'In Progress', 'Done'].map((col, ci) => (
                    <div
                      key={col}
                      style={{
                        flex: 1,
                        borderRadius: 8,
                        padding: 8,
                        background: 'var(--notion-white)',
                        border: '1px solid var(--notion-border)',
                      }}
                    >
                      <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--notion-text-tertiary)', marginBottom: 6, textTransform: 'uppercase' }}>
                        {col}
                      </div>
                      {Array.from({ length: 3 - ci }).map((_, j) => (
                        <div
                          key={j}
                          style={{
                            height: 24,
                            borderRadius: 4,
                            background: `${d.mockColor}20`,
                            marginBottom: 4,
                          }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Text */}
            <div style={{ flex: '1 1 300px' }}>
              <h3 style={{ fontSize: 24, fontWeight: 700, color: 'var(--notion-text-primary)', marginBottom: 16 }}>
                {t(`landing.features.${d.key}.title`)}
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[1, 2, 3].map((n) => (
                  <li key={n} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, color: 'var(--notion-text-secondary)' }}>
                    <span style={{ width: 20, height: 20, borderRadius: '50%', background: `${d.mockColor}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: d.mockColor, flexShrink: 0 }}>
                      ✓
                    </span>
                    {t(`landing.features.${d.key}.bullet${n}`)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}

      {/* Tech Stack */}
      <div ref={fade3.ref} style={{ ...fade3.style, textAlign: 'center', marginBottom: 64 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--notion-text-primary)', marginBottom: 20 }}>
          {t('landing.features.tech')}
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
          {TECH.map((tech) => (
            <span
              key={tech.label}
              style={{
                padding: '6px 16px',
                borderRadius: 20,
                background: tech.bg,
                color: tech.color,
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {tech.label}
            </span>
          ))}
        </div>
      </div>

      {/* Onboarding steps */}
      <div ref={fade4.ref} style={{ ...fade4.style, textAlign: 'center' }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--notion-text-primary)', marginBottom: 24 }}>
          {t('landing.features.onboarding')}
        </h3>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          {steps.map((step, i) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                {i + 1}
              </div>
              <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--notion-text-primary)' }}>
                {t(`landing.features.${step}`)}
              </span>
              {i < steps.length - 1 && (
                <div style={{ width: 24, height: 2, background: 'var(--notion-border)', margin: '0 4px' }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
