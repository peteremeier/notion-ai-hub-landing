'use client';

import { useTranslation } from '@/lib/i18n/useTranslation';

export function LandingFooter() {
  const { t } = useTranslation();

  const columns = [
    {
      title: t('landing.footer.product'),
      links: [
        { label: t('landing.nav.features'), href: '#features' },
        { label: t('landing.nav.pricing'), href: '#pricing' },
        { label: t('landing.footer.changelog'), href: '#' },
        { label: t('landing.footer.roadmap'), href: '#' },
      ],
    },
    {
      title: t('landing.footer.resources'),
      links: [
        { label: t('landing.footer.docs'), href: '#' },
        { label: t('landing.footer.blog'), href: '#' },
        { label: t('landing.footer.community'), href: '#' },
        { label: t('landing.footer.support'), href: '#' },
      ],
    },
    {
      title: t('landing.footer.legal'),
      links: [
        { label: t('landing.footer.privacy'), href: '#' },
        { label: t('landing.footer.terms'), href: '#' },
        { label: t('landing.footer.imprint'), href: '#' },
      ],
    },
  ];

  return (
    <footer
      style={{
        background: '#191919',
        color: '#ffffffcf',
        padding: '64px 24px 32px',
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 40,
          marginBottom: 48,
        }}
      >
        {/* Brand column */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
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
            <span style={{ fontSize: 20, fontWeight: 700 }}>Nexus</span>
          </div>
          <p style={{ fontSize: 14, color: '#ffffff9e', lineHeight: 1.6, maxWidth: 250 }}>
            {t('landing.footer.brand')}
          </p>
        </div>

        {/* Link columns */}
        {columns.map((col) => (
          <div key={col.title}>
            <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', color: '#ffffff5e', marginBottom: 16, letterSpacing: 0.5 }}>
              {col.title}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    color: '#ffffff9e',
                    textDecoration: 'none',
                    fontSize: 14,
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffffcf')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff9e')}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          borderTop: '1px solid #ffffff14',
          paddingTop: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <span style={{ fontSize: 13, color: '#ffffff5e' }}>{t('landing.footer.copyright')}</span>
        <span style={{ fontSize: 13, color: '#ffffff5e' }}>{t('landing.footer.madeIn')}</span>
      </div>
    </footer>
  );
}
