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

export function LandingDashboard() {
  const { t } = useTranslation();
  const fade = useFadeIn();

  return (
    <section
      id="dashboard"
      style={{
        padding: '80px 24px',
        background: 'var(--notion-bg-sidebar)',
      }}
    >
      <div ref={fade.ref} style={{ ...fade.style, maxWidth: 1100, margin: '0 auto' }}>
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: 'var(--notion-text-primary)', marginBottom: 12 }}>
            {t('landing.dashboard.title')}
          </h2>
          <p style={{ fontSize: 18, color: 'var(--notion-text-secondary)', maxWidth: 500, margin: '0 auto' }}>
            {t('landing.dashboard.subtitle')}
          </p>
        </div>

        {/* Large mockup */}
        <div
          style={{
            borderRadius: 16,
            border: '1px solid var(--notion-border)',
            background: 'var(--notion-white)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {/* Sidebar mockup */}
          <div style={{ display: 'flex', minHeight: 420 }}>
            {/* Mini sidebar */}
            <div
              className="landing-dashboard-sidebar"
              style={{
                width: 200,
                borderRight: '1px solid var(--notion-border)',
                padding: '20px 12px',
                background: 'var(--notion-bg-sidebar)',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, padding: '0 8px' }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700 }}>N</div>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--notion-text-primary)' }}>Nexus</span>
              </div>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--notion-text-tertiary)', textTransform: 'uppercase', padding: '0 8px', marginBottom: 8 }}>Overview</div>
              {['Dashboard', 'Inbox Zero', 'My Tasks', 'Calendar'].map((item, i) => (
                <div
                  key={item}
                  style={{
                    padding: '6px 8px',
                    borderRadius: 6,
                    fontSize: 13,
                    color: i === 0 ? 'var(--notion-text-primary)' : 'var(--notion-text-secondary)',
                    fontWeight: i === 0 ? 600 : 400,
                    background: i === 0 ? 'var(--notion-hover)' : 'transparent',
                    marginBottom: 2,
                  }}
                >
                  {item}
                </div>
              ))}
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--notion-text-tertiary)', textTransform: 'uppercase', padding: '0 8px', marginTop: 16, marginBottom: 8 }}>Tools</div>
              {['AI Assistant', 'Files', 'Contacts'].map((item) => (
                <div key={item} style={{ padding: '6px 8px', borderRadius: 6, fontSize: 13, color: 'var(--notion-text-secondary)', marginBottom: 2 }}>
                  {item}
                </div>
              ))}
            </div>

            {/* Main content area */}
            <div style={{ flex: 1, padding: 24 }}>
              {/* Greeting */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: 'var(--notion-text-primary)', marginBottom: 4 }}>Good Morning, Peter</h3>
                <p style={{ fontSize: 14, color: 'var(--notion-text-tertiary)' }}>Tuesday, February 11, 2025</p>
              </div>
              {/* Widget grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                {/* Inbox widget */}
                <WidgetCard title="Inbox Status" accent="#6366f1">
                  <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
                    <StatBadge label="Todo" value="3" bg="#ebeced" />
                    <StatBadge label="Progress" value="2" bg="#fff2cc" />
                    <StatBadge label="Done" value="12" bg="#d4edda" />
                  </div>
                </WidgetCard>
                {/* Tasks widget */}
                <WidgetCard title="Tasks Due" accent="#f59e0b">
                  {['Fix login bug', 'Write tests', 'Update README'].map((task, i) => (
                    <div key={task} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--notion-text-secondary)', marginBottom: 4 }}>
                      <div style={{ width: 12, height: 12, borderRadius: 2, border: i === 2 ? 'none' : '1.5px solid #f59e0b', background: i === 2 ? '#22c55e' : 'transparent' }} />
                      <span style={{ textDecoration: i === 2 ? 'line-through' : 'none', opacity: i === 2 ? 0.5 : 1 }}>{task}</span>
                    </div>
                  ))}
                </WidgetCard>
                {/* Calendar widget */}
                <WidgetCard title="Upcoming Events" accent="#22c55e">
                  {[{ time: '10:00', name: 'Sprint Planning' }, { time: '14:00', name: 'Design Review' }].map((e) => (
                    <div key={e.time} style={{ fontSize: 12, color: 'var(--notion-text-secondary)', marginBottom: 4 }}>
                      <span style={{ color: '#22c55e', fontWeight: 600 }}>{e.time}</span> {e.name}
                    </div>
                  ))}
                </WidgetCard>
                {/* AI widget */}
                <WidgetCard title="AI Assistant" accent="#ec4899">
                  <div style={{ padding: '6px 10px', borderRadius: 6, background: 'var(--notion-bg-sidebar)', fontSize: 12, color: 'var(--notion-text-secondary)' }}>
                    Start a conversation...
                  </div>
                </WidgetCard>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .landing-dashboard-sidebar { display: none !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function WidgetCard({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
  return (
    <div style={{ padding: 14, borderRadius: 10, border: '1px solid var(--notion-border)', background: 'var(--notion-white)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: accent }} />
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--notion-text-primary)' }}>{title}</span>
      </div>
      {children}
    </div>
  );
}

function StatBadge({ label, value, bg }: { label: string; value: string; bg: string }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ padding: '4px 10px', borderRadius: 6, background: bg, fontSize: 16, fontWeight: 700, color: 'var(--notion-text-primary)' }}>{value}</div>
      <div style={{ fontSize: 10, color: 'var(--notion-text-tertiary)', marginTop: 2 }}>{label}</div>
    </div>
  );
}
