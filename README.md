# Nexus Landing Page

Public landing page for **Nexus** — a Notion-powered workspace that brings Dashboard, Kanban, AI Chat and more into one unified interface.

> This repo is the **marketing site only**. The actual application lives in [`notion-ai-hub`](https://github.com/peteremeier/notion-ai-hub).

## Repo-Abgrenzung

| Repo | Zweck | Deployment |
|------|-------|------------|
| **notion-ai-hub-landing** (dieses Repo) | Öffentliche Landing Page + Marketing | Vercel (Static Export) |
| **notion-ai-hub** | Haupt-App (Dashboard, Kanban, AI Chat) | Lokal / Privat |

Langfristiges Ziel: Die Landing Page soll auch eine **Demo-Instanz mit Demo-Daten** für Alpha-Tester bereitstellen.

## Tech Stack

- **Next.js 15** (App Router, Static Export)
- **React 19**
- **TypeScript 5.7**
- **Vercel** Deployment
- Kein CSS-Framework — Inline Styles + CSS Variables (Notion Design System)

## Struktur

```
app/
  page.tsx              # Landing Page (Komposition der Sektionen)
  layout.tsx            # Root Layout + Metadata/OpenGraph
  globals.css           # CSS Variables, Dark Mode, Fonts

components/landing/
  LandingNav.tsx        # Sticky Nav, Language Selector, Dark Mode Toggle
  LandingHero.tsx       # Hero mit CTAs + Dashboard Mockup
  LandingFeatures.tsx   # Feature-Cards + Detail-Sektionen
  LandingDashboard.tsx  # Vollständiger Dashboard-Mockup
  LandingPricing.tsx    # 3 Pricing-Tiers (Community/Pro/Team)
  LandingFooter.tsx     # Multi-Column Footer

contexts/
  LanguageContext.tsx    # i18n Context (de/en/fr)

lib/i18n/
  translations.ts       # Alle Übersetzungen (flat keys)
  useTranslation.ts     # t() Hook mit Fallback auf EN
```

## i18n

Drei Sprachen via `LanguageContext`:

- **EN** (Default)
- **DE**
- **FR**

Sprache wird in `localStorage` gespeichert. Fallback: Englisch → Key selbst.

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Öffnet auf `http://localhost:3000`.

## Deployment

Statischer Export via Vercel:

```ts
// next.config.ts
const nextConfig = {
  output: 'export',
};
```

Push auf `main` → Vercel baut und deployt automatisch.

## Zusammenhang mit der Haupt-App

Die Landing Page zeigt statische Mockups der Nexus-Features (Dashboard Widgets, Kanban, AI Chat). Die eigentliche App mit Live-Daten aus Notion, Gmail und AI-Modellen lebt im separaten [`notion-ai-hub`](https://github.com/peteremeier/notion-ai-hub) Repo.

**Geplant**: Demo-Modus mit vorgeladenen Beispiel-Daten, damit Alpha-Tester die App ohne eigenes Notion-Setup ausprobieren können.
