'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from '@/lib/i18n/useTranslation';

export function LandingHero() {
  const { t } = useTranslation();
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    fetch('https://api.github.com/repos/peteremeier/notion-ai-hub')
      .then((r) => r.json())
      .then((d) => {
        if (d.stargazers_count != null) setStars(d.stargazers_count);
      })
      .catch(() => {});
  }, []);

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 24px 60px',
        background: 'linear-gradient(180deg, var(--notion-bg-sidebar) 0%, var(--notion-white) 100%)',
        textAlign: 'center',
      }}
    >
      {/* Headline */}
      <h1
        style={{
          fontSize: 'clamp(36px, 5vw, 64px)',
          fontWeight: 800,
          lineHeight: 1.1,
          color: 'var(--notion-text-primary)',
          maxWidth: 800,
          marginBottom: 20,
        }}
      >
        {t('landing.hero.title')}
      </h1>
      <p
        style={{
          fontSize: 'clamp(16px, 2vw, 20px)',
          color: 'var(--notion-text-secondary)',
          maxWidth: 600,
          lineHeight: 1.6,
          marginBottom: 32,
        }}
      >
        {t('landing.hero.subtitle')}
      </p>

      {/* CTAs */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 48 }}>
        <a
          href="https://github.com/peteremeier/notion-ai-hub"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '14px 32px',
            borderRadius: 10,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff',
            textDecoration: 'none',
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          {t('landing.hero.cta')}
        </a>
        <a
          href="#dashboard"
          style={{
            padding: '14px 32px',
            borderRadius: 10,
            border: '1px solid var(--notion-border)',
            color: 'var(--notion-text-primary)',
            textDecoration: 'none',
            fontSize: 16,
            fontWeight: 600,
            background: 'var(--notion-white)',
          }}
        >
          {t('landing.hero.demo')}
        </a>
      </div>

      {/* Mockup Dashboard Preview */}
      <div
        style={{
          width: '100%',
          maxWidth: 900,
          borderRadius: 16,
          border: '1px solid var(--notion-border)',
          background: 'var(--notion-white)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
          overflow: 'hidden',
          animation: 'landingFloat 6s ease-in-out infinite',
        }}
      >
        {/* Title bar */}
        <div
          style={{
            padding: '12px 16px',
            borderBottom: '1px solid var(--notion-border)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#febc2e' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28c840' }} />
          <span
            style={{
              marginLeft: 12,
              fontSize: 13,
              color: 'var(--notion-text-tertiary)',
            }}
          >
            localhost:3009/dashboard
          </span>
        </div>
        {/* Mockup content */}
        <div style={{ padding: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          {/* Inbox widget */}
          <MockWidget title="Inbox Status" color="#6366f1">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--notion-text-secondary)' }}>
              <span>Todo: 3</span>
              <span>In Progress: 2</span>
              <span>Done: 12</span>
            </div>
            <div style={{ height: 8, borderRadius: 4, background: 'var(--notion-border)', marginTop: 8, overflow: 'hidden' }}>
              <div style={{ width: '70%', height: '100%', borderRadius: 4, background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
            </div>
          </MockWidget>
          {/* Tasks widget */}
          <MockWidget title="Tasks Due" color="#f59e0b">
            <div style={{ fontSize: 13, color: 'var(--notion-text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 14, height: 14, borderRadius: 3, border: '2px solid #f59e0b' }} />
                <span>Review PR #42</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 14, height: 14, borderRadius: 3, border: '2px solid #f59e0b' }} />
                <span>Update docs</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 14, height: 14, borderRadius: 3, background: '#22c55e', borderColor: '#22c55e' }} />
                <span style={{ textDecoration: 'line-through', opacity: 0.5 }}>Deploy v2.1</span>
              </div>
            </div>
          </MockWidget>
          {/* Calendar widget */}
          <MockWidget title="Upcoming Events" color="#22c55e">
            <div style={{ fontSize: 13, color: 'var(--notion-text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div>
                <span style={{ color: '#22c55e', fontWeight: 600 }}>10:00</span> Sprint Planning
              </div>
              <div>
                <span style={{ color: '#22c55e', fontWeight: 600 }}>14:00</span> Design Review
              </div>
              <div>
                <span style={{ color: '#22c55e', fontWeight: 600 }}>16:30</span> 1:1 with Team
              </div>
            </div>
          </MockWidget>
          {/* AI widget */}
          <MockWidget title="AI Assistant" color="#ec4899">
            <div style={{ fontSize: 13, color: 'var(--notion-text-secondary)' }}>
              <div
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: 'var(--notion-bg-sidebar)',
                  marginBottom: 6,
                }}
              >
                Summarize my inbox...
              </div>
              <div
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))',
                }}
              >
                You have 3 urgent emails...
              </div>
            </div>
          </MockWidget>
        </div>
      </div>

      {/* Social proof */}
      <div
        style={{
          display: 'flex',
          gap: 24,
          marginTop: 32,
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {stars !== null && (
          <span style={{ fontSize: 14, color: 'var(--notion-text-tertiary)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
            </svg>
            {stars} {t('landing.hero.stars')}
          </span>
        )}
        <span style={{ fontSize: 14, color: 'var(--notion-text-tertiary)' }}>
          🇨🇭 {t('landing.hero.madeIn')}
        </span>
      </div>

      <style>{`
        @keyframes landingFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
}

function MockWidget({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        padding: 16,
        borderRadius: 12,
        border: '1px solid var(--notion-border)',
        background: 'var(--notion-white)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--notion-text-primary)' }}>{title}</span>
      </div>
      {children}
    </div>
  );
}
