# Site Multipágina Vip's Fibra — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the current single-page vipsfibra.com.br into a multi-page, pre-rendered site organized by product (Internet Fibra, Vip's Móvel, Vips Mais, Internet Rural, Cobertura, Atendimento), following the Unifique navigation/visual structure but with Vips branding and content, with each route emitting real static HTML for SEO.

**Architecture:** React Router (library mode) defines the route table in `src/routes.tsx`. `src/App.tsx` renders `<Header/>` + `<Routes/>` + `<Footer/>` + `<FloatingWhatsApp/>` so every route — including 404 — shares the same shell. All frequently-changing content (contacts, external links, plan prices, coverage list, apps, home offer) lives in typed files under `src/data/`. A Vite SSR build (`src/entry-server.tsx`) + a Node script (`scripts/prerender.mjs`) renders every route to `dist/<route>/index.html` with per-route `<title>`/description/canonical, plus `sitemap.xml` and `robots.txt`. Apache serves the prerendered files as-is; unknown paths 404 for real via `.htaccess`.

**Tech Stack:** Vite 8, React 19, TypeScript, Tailwind 3 (existing), + `react-router-dom` ^6.28 (new). No test framework exists in this repo and none is introduced — verification per task is `npm run build` (type-check + bundle) plus a manual check in the browser (`npm run dev` / `npm run preview`), per the project's "no backend, no new infra" constraint.

## Global Constraints

- Stack stays Vite 8 + React 19 + TypeScript + Tailwind 3. No new UI/animation libraries.
- Hosting is static Apache (`public/.htaccess`). No Node process in production — the SSR step only runs at build time.
- Brand colors (already in `tailwind.config.js`): `brand.navy #0F2557`, `brand.navy-mid #1A3870`, `brand.navy-light #2A4E9A`, `brand.green #00D437`, `brand.green-dark #009926`, `brand.green-deeper #005C22`, `brand.cream #F0F4FF`. Fonts: `font-display` (Space Grotesk), `font-body`/default (Inter). Logos: `/logo.png` (color), `/logo-white.png` (white).
- No number/price/URL may be hardcoded in a component — it must come from `src/data/*`.
- No cookie banner, no "Para empresas" menu, no city selector, no search, no store locator, no Telegram, no blog, no sorteios, no combos fibra+móvel.
- Do not invent mobile plan benefits (calls, apps, 4G/5G, portability, chip/eSIM, carrier) — cards show only name, data allowance, and price until Wellington provides that information.
- Testimonials are removed entirely (not real customers) — do not recreate the section anywhere.
- Hero stat counters ("3+ cidades", "99% uptime", etc.) are removed entirely, including the now-unused `useCounter` hook.
- Old links must keep working: `vipsfibra.com.br/#planos`, `#cobertura`, `#tvplay`, `#apps`, `#rural`, `#contato` must redirect to the new equivalent route.
- Unknown routes return a real 404 (not the SPA fallback).

---

## Phase 1 — Dependencies and data layer

### Task 1: Add react-router-dom

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install the dependency**

Run: `npm install react-router-dom@^6.28.1`

- [ ] **Step 2: Verify**

Run: `npm run build`
Expected: succeeds (no code uses it yet, so this just confirms the install didn't break anything)

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: add react-router-dom"
```

### Task 2: Centralize contacts and external links

**Files:**
- Create: `src/data/contacts.ts`
- Create: `src/data/links.ts`

**Interfaces:**
- Produces: `CONTACTS` (object), `waLink(message: string): string`, `WA_MESSAGES` (object of named message strings), `LINKS` (object of external URLs). Every later task that needs a phone number, email, address, Instagram URL, SGP/speedtest/cademi/TV Play URL, or a WhatsApp message pulls from these two files.

- [ ] **Step 1: Create `src/data/contacts.ts`**

```ts
export const CONTACTS = {
  whatsapp: '5573982297576',
  phone0800: '08001010202',
  phone0800Display: '0800 101 0202',
  email: 'contato@vipsfibra.com.br',
  address: {
    street: 'Rua Santos Dumont, 110',
    district: 'Centro, Itabela/BA',
  },
  instagram: 'https://www.instagram.com/vips.fibra/',
} as const

export function waLink(message: string): string {
  return `https://wa.me/${CONTACTS.whatsapp}?text=${encodeURIComponent(message)}`
}

export const WA_MESSAGES = {
  assinar: "Olá! Gostaria de assinar um plano Vip's Fibra.",
  conhecerPlanos: "Olá! Gostaria de conhecer os planos Vip's Fibra.",
  infoGeral: "Olá! Gostaria de mais informações sobre os planos Vip's Fibra.",
  cobertura: "Olá! Quero verificar se minha rua/bairro tem cobertura da Vip's Fibra.",
  rural: "Olá! Tenho interesse na internet rural da Vip's Fibra. Pode me dar mais informações?",
  apps: "Olá! Quero saber mais sobre os apps e serviços disponíveis no meu plano Vip's Fibra.",
  movel: "Olá! Gostaria de conhecer os planos de celular da Vip's Móvel.",
  atendimento: "Olá! Preciso de ajuda com minha assinatura Vip's Fibra.",
} as const
```

- [ ] **Step 2: Create `src/data/links.ts`**

```ts
export const LINKS = {
  sgpCentral: 'https://vipsfibra.sgp.net.br/accounts/central/login',
  speedtest: 'https://www.minhaconexao.com.br/?server_id=004881',
  colaborador: 'https://vipsfibra.cademi.com.br/auth/login',
  tvPlayWeb: 'https://play.vipsfibra.com.br/',
  tvPlayApkAndroid: 'https://play.vipsfibra.com.br/apks/app-mobile-v6-v5.9.0.apk',
  tvPlayApkStb: 'https://play.vipsfibra.com.br/apks/app-stb-native-v6.apk',
  tvPlayAppStore: 'https://apps.apple.com/br/app/vips-tv-play/id1633139451',
} as const
```

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds (new files are unused but type-check cleanly)

- [ ] **Step 4: Commit**

```bash
git add src/data/contacts.ts src/data/links.ts
git commit -m "feat: centralize contacts and external links in src/data"
```

### Task 3: Centralize internet and mobile plans

**Files:**
- Create: `src/data/internetPlans.ts`
- Create: `src/data/mobilePlans.ts`

**Interfaces:**
- Consumes: `waLink` from `src/data/contacts.ts` (Task 2)
- Produces: `InternetPlan` type, `internetPlans: InternetPlan[]`, `internetPlanWaLink(plan): string`; `MobilePlan` type, `mobilePlans: MobilePlan[]`, `mobilePlanWaLink(plan): string`. Task 6 (PlanCard) and Tasks 10/11 (pages) consume these.

- [ ] **Step 1: Create `src/data/internetPlans.ts`**

```ts
import { waLink } from './contacts'

export type InternetPlan = {
  name: string
  speed: number
  price: number
  features: string[]
  popular: boolean
  color: string
}

export const internetPlans: InternetPlan[] = [
  {
    name: 'SMART',
    speed: 150,
    price: 69.9,
    features: ['150 Mbps de velocidade', 'Wi-Fi incluso', '90 canais de TV', 'Atendimento humanizado'],
    popular: false,
    color: 'from-slate-600 to-slate-700',
  },
  {
    name: 'LIGHT',
    speed: 400,
    price: 89.9,
    features: ['400 Mbps de velocidade', 'Wi-Fi 5 incluso', '90 canais de TV', 'Atendimento humanizado'],
    popular: false,
    color: 'from-blue-700 to-brand-navy-mid',
  },
  {
    name: 'PLUS',
    speed: 500,
    price: 99.9,
    features: ['500 Mbps de velocidade', 'Wi-Fi 5 incluso', '90 canais de TV', 'Atendimento humanizado'],
    popular: true,
    color: 'from-brand-navy to-brand-navy-mid',
  },
  {
    name: 'FLASH',
    speed: 600,
    price: 109.9,
    features: ['600 Mbps de velocidade', 'Wi-Fi 6 incluso', '90 canais de TV', 'Suporte prioritário'],
    popular: false,
    color: 'from-brand-navy to-brand-navy-light',
  },
  {
    name: 'TURBO',
    speed: 800,
    price: 119.9,
    features: ['800 Mbps de velocidade', 'Wi-Fi 6 incluso', '90 canais de TV', 'Suporte prioritário'],
    popular: false,
    color: 'from-green-900 to-brand-green-deeper',
  },
  {
    name: 'GIGA',
    speed: 1000,
    price: 169.9,
    features: ['Velocidade Giga', 'Wi-Fi 6 Pro incluso', '90 canais de TV', 'Suporte VIP'],
    popular: false,
    color: 'from-brand-green-deeper to-brand-green-dark',
  },
]

export function internetPlanWaLink(plan: InternetPlan): string {
  const speedLabel = plan.speed >= 1000 ? '1 Giga' : `${plan.speed} Mbps`
  return waLink(
    `Olá! Quero assinar o plano ${plan.name} de ${speedLabel} por R$${plan.price.toFixed(2).replace('.', ',')}/mês.`
  )
}
```

- [ ] **Step 2: Create `src/data/mobilePlans.ts`**

```ts
import { waLink } from './contacts'

export type MobilePlan = {
  name: string
  data: number
  price: number
  popular: boolean
  color: string
}

export const mobilePlans: MobilePlan[] = [
  { name: 'SMART MÓVEL', data: 10, price: 39.99, popular: false, color: 'from-slate-600 to-slate-700' },
  { name: 'LIGHT MÓVEL', data: 15, price: 49.99, popular: false, color: 'from-blue-700 to-brand-navy-mid' },
  { name: 'PLUS MÓVEL', data: 24, price: 54.99, popular: true, color: 'from-brand-navy to-brand-navy-mid' },
  { name: 'TURBO MÓVEL', data: 30, price: 64.99, popular: false, color: 'from-brand-navy to-brand-navy-light' },
  { name: 'SPEED MÓVEL', data: 50, price: 84.99, popular: false, color: 'from-green-900 to-brand-green-deeper' },
  { name: 'MAXX MÓVEL', data: 80, price: 134.99, popular: false, color: 'from-brand-green-deeper to-brand-green-dark' },
]

export function mobilePlanWaLink(plan: MobilePlan): string {
  return waLink(
    `Olá! Quero assinar o plano ${plan.name} de ${plan.data} GB por R$${plan.price.toFixed(2).replace('.', ',')}/mês.`
  )
}
```

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds

- [ ] **Step 4: Commit**

```bash
git add src/data/internetPlans.ts src/data/mobilePlans.ts
git commit -m "feat: centralize internet and mobile plan data"
```

### Task 4: Centralize coverage, apps and the home offer

**Files:**
- Create: `src/data/coverage.ts`
- Create: `src/data/apps.ts`
- Create: `src/data/homeOffer.ts`

**Interfaces:**
- Produces: `CoverageLocation` type + `coverageLocations: CoverageLocation[]`; `FeaturedApp` type + `featuredApps: FeaturedApp[]` + `appCategories: string[]`; `homeOffer` object. Consumed by Tasks 14 (Cobertura page), 12 (VipsMais page), 16 (Home page).

- [ ] **Step 1: Create `src/data/coverage.ts`**

```ts
export type CoverageLocation = { name: string; type: string }

export const coverageLocations: CoverageLocation[] = [
  { name: 'Itabela', type: 'Fibra Óptica' },
  { name: 'Barra Velha', type: 'Fibra Óptica' },
  { name: 'Caraíva', type: 'Fibra Óptica' },
  { name: 'Xandó', type: 'Fibra Óptica' },
  { name: 'São João do Monte', type: 'Fibra Óptica' },
  { name: 'São Geraldo', type: 'Fibra Óptica' },
  { name: 'Zona Rural', type: 'Internet Rural' },
]
```

- [ ] **Step 2: Create `src/data/apps.ts`**

```ts
export type FeaturedApp = { name: string; icon: string; rounded: boolean }

export const featuredApps: FeaturedApp[] = [
  { name: 'Disney+', icon: '/apps/disney.png', rounded: true },
  { name: 'Max', icon: '/apps/max.png', rounded: true },
  { name: 'Globoplay', icon: '/apps/globoplay.png', rounded: true },
  { name: 'Apple TV+', icon: '/apps/appletv.png', rounded: false },
  { name: 'Kaspersky', icon: '/apps/kaspersky.png', rounded: true },
  { name: 'PlayKids', icon: '/apps/playkids.png', rounded: false },
]

export const appCategories: string[] = [
  '🎬 Streaming',
  '🎵 Música',
  '👶 Infantil',
  '📚 Leitura',
  '❤️ Saúde',
  '🎮 Games',
  '🛡️ Segurança',
  '🌐 Lifestyle',
]
```

- [ ] **Step 3: Create `src/data/homeOffer.ts`**

```ts
export const homeOffer = {
  eyebrow: "Novidade Vip's",
  title: "Chegou o Vip's Móvel",
  subtitle:
    'Planos de celular a partir de R$ 39,99/mês, com a confiança de quem já leva fibra óptica para o extremo sul da Bahia.',
  ctas: [
    { label: 'Planos de Celular', to: '/movel' },
    { label: 'Internet Fibra', to: '/internet-fibra' },
    { label: 'Vips Mais', to: '/vips-mais' },
  ],
}
```

- [ ] **Step 4: Verify**

Run: `npm run build`
Expected: succeeds

- [ ] **Step 5: Commit**

```bash
git add src/data/coverage.ts src/data/apps.ts src/data/homeOffer.ts
git commit -m "feat: centralize coverage, playhub apps and home offer data"
```

---

## Phase 2 — Shared UI primitives

### Task 5: Extract shared icons

**Files:**
- Create: `src/components/shared/WhatsAppIcon.tsx`
- Create: `src/components/shared/CheckIcon.tsx`

**Interfaces:**
- Produces: `WhatsAppIcon({ className?: string })`, `CheckIcon({ className?: string })`. Used by every component that currently inlines these SVG paths (Header, Hero, Plans, Coverage, Rural, PlayHubApps, Footer, FloatingWhatsApp, WhyVips, and the new PlanCard/PromoBlock/Movel page).

- [ ] **Step 1: Create `src/components/shared/WhatsAppIcon.tsx`**

```tsx
export default function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
    </svg>
  )
}
```

- [ ] **Step 2: Create `src/components/shared/CheckIcon.tsx`**

```tsx
export default function CheckIcon({ className = 'w-4 h-4 text-brand-green shrink-0' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  )
}
```

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds

- [ ] **Step 4: Commit**

```bash
git add src/components/shared/WhatsAppIcon.tsx src/components/shared/CheckIcon.tsx
git commit -m "feat: extract shared WhatsApp and check icons"
```

### Task 6: Build the generalized PlanCard

**Files:**
- Create: `src/components/shared/PlanCard.tsx`

**Interfaces:**
- Consumes: `useScrollReveal` from `src/hooks/useScrollReveal.ts`; `WhatsAppIcon`, `CheckIcon` from Task 5.
- Produces: `PlanCard` component used by Task 9 (fixed `Plans.tsx`) and Task 11 (`Movel.tsx`). This replaces the plan-card markup currently embedded (and currently broken — see Task 9) inside `src/components/Plans.tsx`.

- [ ] **Step 1: Create `src/components/shared/PlanCard.tsx`**

```tsx
import { useScrollReveal } from '../../hooks/useScrollReveal'
import CheckIcon from './CheckIcon'
import WhatsAppIcon from './WhatsAppIcon'

type PlanCardProps = {
  name: string
  metricPrefix?: string
  metricValue: string
  metricUnit?: string
  price: number
  features?: string[]
  showDigiLivro?: boolean
  popular: boolean
  color: string
  waLink: string
  index: number
}

export default function PlanCard({
  name,
  metricPrefix,
  metricValue,
  metricUnit,
  price,
  features,
  showDigiLivro,
  popular,
  color,
  waLink,
  index,
}: PlanCardProps) {
  const ref = useScrollReveal()

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`section-reveal section-reveal-delay-${Math.min(index + 1, 4)} relative`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <span className="gradient-green text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-brand-green/40 whitespace-nowrap">
            ⚡ Mais Popular
          </span>
        </div>
      )}

      <div
        className={`rounded-2xl overflow-hidden card-hover h-full flex flex-col ${
          popular ? 'ring-2 ring-brand-green shadow-xl shadow-brand-green/20' : 'shadow-lg'
        }`}
      >
        <div className={`bg-gradient-to-br ${color} p-6 text-white`}>
          <div className="mb-3">
            <span className="font-display font-bold text-lg tracking-wide">{name}</span>
          </div>
          <div className="flex items-end gap-1 mb-1">
            {metricPrefix && <span className="text-white/60 text-sm">{metricPrefix}</span>}
            <span className="font-display font-bold text-5xl leading-none">{metricValue}</span>
            {metricUnit && <span className="text-white/70 text-sm mb-1">{metricUnit}</span>}
          </div>
        </div>

        <div className="bg-white flex-1 p-6 flex flex-col">
          <div className="flex items-baseline gap-1 mb-4">
            <span className="text-brand-navy font-display text-sm font-semibold">R$</span>
            <span className="font-display font-bold text-3xl text-brand-navy">
              {price.toFixed(2).replace('.', ',')}
            </span>
            <span className="text-brand-navy/50 text-sm">/mês</span>
          </div>

          {showDigiLivro && (
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
              <span className="text-gray-400 text-xs">Inclui:</span>
              <img src="/logoDigiLivro.png" alt="DigiLivro" className="h-6 w-auto" />
            </div>
          )}

          {features && features.length > 0 && (
            <ul className="space-y-2.5 mb-6 flex-1">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600">
                  <CheckIcon />
                  {f}
                </li>
              ))}
            </ul>
          )}

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-3 rounded-xl font-semibold text-sm text-center transition-all flex items-center justify-center gap-2 mt-auto ${
              popular
                ? 'gradient-green text-white shadow-lg shadow-brand-green/30 hover:opacity-90'
                : 'bg-brand-navy text-white hover:bg-brand-navy-mid'
            }`}
          >
            <WhatsAppIcon />
            Assine Já
          </a>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify**

Run: `npm run build`
Expected: succeeds

- [ ] **Step 3: Commit**

```bash
git add src/components/shared/PlanCard.tsx
git commit -m "feat: add generalized PlanCard for internet and mobile plans"
```

### Task 7: Build PromoBlock and FiberGraphic

**Files:**
- Create: `src/components/shared/FiberGraphic.tsx`
- Create: `src/components/shared/PromoBlock.tsx`

**Interfaces:**
- Consumes: `useScrollReveal`; `Link` from `react-router-dom`.
- Produces: `FiberGraphic()`, `PromoBlock({ eyebrow?, title, description?, cta: { label, to?, href? }, graphic, reverse?, tone? })`. Used by Task 10 (InternetFibra teaser), Task 16 (Home page banners).

- [ ] **Step 1: Create `src/components/shared/FiberGraphic.tsx`**

```tsx
export default function FiberGraphic() {
  return (
    <svg className="w-full max-w-xs opacity-90" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 200 Q150 50 300 200 T600 200" stroke="#00D437" strokeWidth="2" fill="none" />
      <path d="M0 220 Q150 70 300 220 T600 220" stroke="#00D437" strokeWidth="1.5" fill="none" />
      <path d="M0 240 Q150 90 300 240 T600 240" stroke="#00D437" strokeWidth="1" fill="none" />
      <circle cx="300" cy="200" r="80" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.5" />
      <circle cx="300" cy="200" r="140" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.3" />
      <circle cx="300" cy="200" r="200" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.2" />
    </svg>
  )
}
```

- [ ] **Step 2: Create `src/components/shared/PromoBlock.tsx`**

```tsx
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../../hooks/useScrollReveal'

type PromoBlockProps = {
  eyebrow?: string
  title: string
  description?: string
  cta: { label: string; to?: string; href?: string }
  graphic: React.ReactNode
  reverse?: boolean
  tone?: 'navy' | 'light'
}

export default function PromoBlock({ eyebrow, title, description, cta, graphic, reverse, tone = 'navy' }: PromoBlockProps) {
  const ref = useScrollReveal()
  const isNavy = tone === 'navy'

  return (
    <section className={isNavy ? 'py-10 bg-white' : 'py-10 bg-brand-cream'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`section-reveal rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 ${
            isNavy ? 'bg-gradient-to-br from-brand-navy to-brand-navy-mid' : 'bg-white shadow-xl'
          }`}
        >
          <div className={`p-8 sm:p-12 flex flex-col justify-center ${reverse ? 'lg:order-2' : ''}`}>
            {eyebrow && (
              <span className="text-brand-green font-semibold text-sm uppercase tracking-widest mb-2">{eyebrow}</span>
            )}
            <h3 className={`font-display font-bold text-2xl sm:text-3xl mb-4 ${isNavy ? 'text-white' : 'text-brand-navy'}`}>
              {title}
            </h3>
            {description && (
              <p className={`mb-6 leading-relaxed ${isNavy ? 'text-white/70' : 'text-gray-500'}`}>{description}</p>
            )}
            {cta.to ? (
              <Link
                to={cta.to}
                className="inline-flex items-center gap-2 gradient-green text-white font-semibold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity self-start"
              >
                {cta.label}
              </Link>
            ) : (
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 gradient-green text-white font-semibold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity self-start"
              >
                {cta.label}
              </a>
            )}
          </div>
          <div
            className={`relative min-h-64 flex items-center justify-center p-8 ${
              isNavy ? 'bg-brand-navy-mid/40' : 'bg-brand-cream'
            } ${reverse ? 'lg:order-1' : ''}`}
          >
            {graphic}
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds

- [ ] **Step 4: Commit**

```bash
git add src/components/shared/FiberGraphic.tsx src/components/shared/PromoBlock.tsx
git commit -m "feat: add PromoBlock banner and FiberGraphic decoration"
```

### Task 8: Build ServiceCard and ShortcutCard

**Files:**
- Create: `src/components/shared/ServiceCard.tsx`
- Create: `src/components/shared/ShortcutCard.tsx`

**Interfaces:**
- Consumes: `Link` from `react-router-dom`.
- Produces: `ServiceCard({ icon, title, to })` (white card, navy title, used in the "Serviços mais procurados" navy band); `ShortcutCard({ icon, title, subtitle, href, external? })` (navy 2×2 card, used in "Já é cliente?" grid and in `/atendimento`). Used by Task 16 (Home) and Task 15 (Atendimento).

- [ ] **Step 1: Create `src/components/shared/ServiceCard.tsx`**

```tsx
import { Link } from 'react-router-dom'

type ServiceCardProps = { icon: React.ReactNode; title: string; to: string }

export default function ServiceCard({ icon, title, to }: ServiceCardProps) {
  return (
    <Link
      to={to}
      className="bg-white rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform shadow-lg"
    >
      <div className="w-14 h-14 rounded-xl bg-brand-cream text-brand-green flex items-center justify-center">{icon}</div>
      <span className="font-display font-semibold text-brand-navy">{title}</span>
    </Link>
  )
}
```

- [ ] **Step 2: Create `src/components/shared/ShortcutCard.tsx`**

```tsx
import { Link } from 'react-router-dom'

type ShortcutCardProps = {
  icon: React.ReactNode
  title: string
  subtitle: string
  href: string
  external?: boolean
}

export default function ShortcutCard({ icon, title, subtitle, href, external = true }: ShortcutCardProps) {
  const className = 'bg-brand-navy rounded-2xl p-6 flex flex-col gap-3 hover:bg-brand-navy-mid transition-colors'
  const content = (
    <>
      <div className="w-10 h-10 rounded-lg border border-white/30 text-white flex items-center justify-center">{icon}</div>
      <div>
        <p className="text-white font-display font-semibold">{title}</p>
        <p className="text-brand-green text-sm">{subtitle}</p>
      </div>
    </>
  )

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    )
  }

  return (
    <Link to={href} className={className}>
      {content}
    </Link>
  )
}
```

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds

- [ ] **Step 4: Commit**

```bash
git add src/components/shared/ServiceCard.tsx src/components/shared/ShortcutCard.tsx
git commit -m "feat: add ServiceCard and ShortcutCard shared components"
```

---

## Phase 3 — Routing skeleton, Header, Footer, 404

### Task 9: Fix and rewrite Plans.tsx on top of PlanCard

**Files:**
- Modify: `src/components/Plans.tsx`

**Interfaces:**
- Consumes: `PlanCard` (Task 6), `internetPlans`/`internetPlanWaLink` (Task 3).

This also fixes the pre-existing broken JSX currently sitting uncommitted in this file (an unmatched `<div className="mb-1">` left over from a half-finished edit — `git diff src/components/Plans.tsx` shows two closing `</div>` tags with only one opener).

- [ ] **Step 1: Replace the full contents of `src/components/Plans.tsx`**

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal'
import PlanCard from './shared/PlanCard'
import { internetPlans, internetPlanWaLink } from '../data/internetPlans'

export default function Plans() {
  const titleRef = useScrollReveal()

  return (
    <section id="planos" className="py-20 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef as React.RefObject<HTMLDivElement>} className="section-reveal text-center mb-14">
          <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Planos</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy mt-2 mb-4">
            Planos para todos os gostos
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Escolha o plano ideal para sua casa ou empresa. Todos incluem Wi-Fi, canais de TV e suporte técnico.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {internetPlans.map((plan, i) => (
            <PlanCard
              key={plan.name}
              name={plan.name}
              metricPrefix="até"
              metricValue={plan.speed >= 1000 ? '1G' : String(plan.speed)}
              metricUnit={plan.speed >= 1000 ? undefined : 'Mbps'}
              price={plan.price}
              features={plan.features}
              showDigiLivro
              popular={plan.popular}
              color={plan.color}
              waLink={internetPlanWaLink(plan)}
              index={i}
            />
          ))}
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          * Preços sujeitos a alteração. Consulte disponibilidade na sua área.
        </p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify**

Run: `npm run build`
Expected: succeeds (this is the first time the broken file compiles again)

- [ ] **Step 3: Commit**

```bash
git add src/components/Plans.tsx
git commit -m "fix: rebuild Plans.tsx on PlanCard, remove promo pricing"
```

### Task 10: Rework Hero.tsx (remove stats, use centralized contacts) and simplify useScrollReveal

**Files:**
- Modify: `src/components/Hero.tsx`
- Modify: `src/hooks/useScrollReveal.ts`

**Interfaces:**
- Consumes: `waLink`, `WA_MESSAGES` from `src/data/contacts.ts`; `WhatsAppIcon` from Task 5.
- Produces: `Hero` with no stat counters (decision: remove both "3+ cidades" and "99% uptime", and the whole stats bar, per the design review). This makes `useCounter` dead code, so it is deleted from the hook file, leaving only `useScrollReveal`.

- [ ] **Step 1: Replace the full contents of `src/components/Hero.tsx`**

```tsx
import { waLink, WA_MESSAGES } from '../data/contacts'
import WhatsAppIcon from './shared/WhatsAppIcon'

export default function Hero() {
  return (
    <section className="gradient-hero min-h-screen flex flex-col justify-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute right-0 top-1/4 w-[60vw] max-w-2xl opacity-10"
          viewBox="0 0 600 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 200 Q150 50 300 200 T600 200" stroke="#00D437" strokeWidth="2" fill="none" />
          <path d="M0 220 Q150 70 300 220 T600 220" stroke="#00D437" strokeWidth="1.5" fill="none" />
          <path d="M0 240 Q150 90 300 240 T600 240" stroke="#00D437" strokeWidth="1" fill="none" />
          <path d="M0 180 Q150 30 300 180 T600 180" stroke="#2A4E9A" strokeWidth="2" fill="none" />
          <path d="M0 160 Q150 10 300 160 T600 160" stroke="#2A4E9A" strokeWidth="1.5" fill="none" />
          <circle cx="300" cy="200" r="80" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.5" />
          <circle cx="300" cy="200" r="140" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.3" />
          <circle cx="300" cy="200" r="200" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.2" />
        </svg>

        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle, #00D437 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-brand-green/10 border border-brand-green/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            <span className="text-brand-green text-sm font-medium">Fibra Óptica 100%</span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
            A internet que o{' '}
            <span className="text-gradient-green">extremo sul baiano</span>{' '}
            merecia
          </h1>

          <p className="text-white/70 text-lg sm:text-xl mb-8 max-w-xl leading-relaxed">
            Velocidade real, estabilidade de verdade. De Itabela à Caraíva, levamos fibra óptica onde você está.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#planos"
              className="gradient-green text-white font-semibold px-8 py-4 rounded-full text-center text-lg shadow-xl shadow-brand-green/30 hover:opacity-90 transition-opacity"
            >
              Ver Planos
            </a>
            <a
              href={waLink(WA_MESSAGES.conhecerPlanos)}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/30 text-white font-semibold px-8 py-4 rounded-full text-center text-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 80L1440 80L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Replace the full contents of `src/hooks/useScrollReveal.ts`**

```ts
import { useEffect, useRef } from 'react'

export function useScrollReveal() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}
```

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds — if `useCounter` was imported anywhere else, the build fails with "has no exported member 'useCounter'"; at this point in the plan nothing else imports it yet (Testimonials/Hero's old StatCounter are the only past consumers, and Hero.tsx no longer references it)

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.tsx src/hooks/useScrollReveal.ts
git commit -m "feat: remove hero stat counters, centralize hero WhatsApp link"
```

### Task 11: Rework Header.tsx (route-based nav, dropdowns, side panel)

**Files:**
- Modify: `src/components/Header.tsx`

**Interfaces:**
- Consumes: `Link`, `NavLink` from `react-router-dom`; `waLink`, `WA_MESSAGES`, `CONTACTS` from `src/data/contacts.ts`; `LINKS` from `src/data/links.ts`.
- Produces: the shared header used by `App.tsx` (Task 13) on every route. Top-level: "Início" (`/`), "Para você ▾" (dropdown: Internet Fibra `/internet-fibra`, Planos de Celular `/movel`, Vips Mais `/vips-mais`, Internet Rural `/internet-rural`), "Cobertura" (`/cobertura`), "Atendimento ▾" (dropdown: Fale conosco `/atendimento`, Central do Assinante → `LINKS.sgpCentral`, 2ª via → `LINKS.sgpCentral`, Teste de velocidade → `LINKS.speedtest`, Portal do Colaborador → `LINKS.colaborador`). Right side: "Central do Assinante" pill (navy, external) and "Assine já" pill (green, WhatsApp). On mobile, the hamburger opens a right-side sliding panel (not a dropdown under the header).

- [ ] **Step 1: Replace the full contents of `src/components/Header.tsx`**

```tsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { waLink, WA_MESSAGES } from '../data/contacts'
import { LINKS } from '../data/links'

const PARA_VOCE = [
  { label: 'Internet Fibra', to: '/internet-fibra' },
  { label: 'Planos de Celular', to: '/movel' },
  { label: 'Vips Mais', to: '/vips-mais' },
  { label: 'Internet Rural', to: '/internet-rural' },
]

const ATENDIMENTO = [
  { label: 'Fale conosco', to: '/atendimento', external: false },
  { label: 'Central do Assinante', to: LINKS.sgpCentral, external: true },
  { label: '2ª via', to: LINKS.sgpCentral, external: true },
  { label: 'Teste de velocidade', to: LINKS.speedtest, external: true },
  { label: 'Portal do Colaborador', to: LINKS.colaborador, external: true },
]

function DropdownNav({ label, items }: { label: string; items: { label: string; to: string; external?: boolean }[] }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button className="text-white/80 hover:text-brand-green font-medium text-sm transition-colors flex items-center gap-1">
        {label}
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all ${
          open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
        }`}
      >
        <div className="bg-white rounded-xl shadow-xl py-2 min-w-[220px]">
          {items.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2.5 text-sm text-brand-navy hover:bg-brand-cream transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="block px-4 py-2.5 text-sm text-brand-navy hover:bg-brand-cream transition-colors"
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-brand-navy shadow-lg shadow-brand-navy/30 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img src="/logo-white.png" alt="Vip's Fibra" className="h-12 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-white/80 hover:text-brand-green font-medium text-sm transition-colors">
            Início
          </Link>
          <DropdownNav label="Para você" items={PARA_VOCE} />
          <Link to="/cobertura" className="text-white/80 hover:text-brand-green font-medium text-sm transition-colors">
            Cobertura
          </Link>
          <DropdownNav label="Atendimento" items={ATENDIMENTO} />
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={LINKS.sgpCentral}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-navy-mid text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
          >
            Central do Assinante
          </a>
          <a
            href={waLink(WA_MESSAGES.assinar)}
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-green text-brand-navy font-semibold text-sm px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-brand-green/30"
          >
            Assine Já
          </a>
        </div>

        <button onClick={() => setMenuOpen(true)} className="md:hidden text-white p-2" aria-label="Abrir menu">
          <div className="w-6 h-0.5 bg-white mb-1.5" />
          <div className="w-6 h-0.5 bg-white mb-1.5" />
          <div className="w-6 h-0.5 bg-white" />
        </button>
      </div>

      {/* Mobile side panel */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="absolute inset-0 bg-black/50" onClick={() => setMenuOpen(false)} />
        <nav
          className={`absolute top-0 right-0 h-full w-72 bg-brand-navy p-6 flex flex-col gap-1 transition-transform duration-300 ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <button onClick={() => setMenuOpen(false)} className="self-end text-white p-2 mb-4" aria-label="Fechar menu">
            ✕
          </button>

          <Link to="/" onClick={() => setMenuOpen(false)} className="text-white/90 font-medium py-2.5 px-3 rounded-lg hover:bg-white/10">
            Início
          </Link>

          <span className="text-white/40 text-xs uppercase tracking-wider mt-3 px-3">Para você</span>
          {PARA_VOCE.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="text-white/90 font-medium py-2.5 px-3 rounded-lg hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}

          <Link
            to="/cobertura"
            onClick={() => setMenuOpen(false)}
            className="text-white/90 font-medium py-2.5 px-3 rounded-lg hover:bg-white/10 mt-3"
          >
            Cobertura
          </Link>

          <span className="text-white/40 text-xs uppercase tracking-wider mt-3 px-3">Atendimento</span>
          {ATENDIMENTO.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/90 font-medium py-2.5 px-3 rounded-lg hover:bg-white/10"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="text-white/90 font-medium py-2.5 px-3 rounded-lg hover:bg-white/10"
              >
                {item.label}
              </Link>
            )
          )}

          <div className="mt-6 pt-4 border-t border-white/10 flex flex-col gap-2">
            <a
              href={LINKS.sgpCentral}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-navy-mid text-white font-semibold text-sm px-5 py-3 rounded-full text-center"
            >
              Central do Assinante
            </a>
            <a
              href={waLink(WA_MESSAGES.assinar)}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-green text-brand-navy font-semibold text-sm px-5 py-3 rounded-full text-center"
            >
              Assine Já
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
```

- [ ] **Step 2: Verify**

Run: `npm run build`
Expected: fails at this point only if `react-router-dom`'s `Link` can't resolve — it resolves fine since Task 1 installed it; the app still won't *run* correctly in the browser until Task 13 wraps it in a Router, but `tsc`/`vite build` type-check and bundle regardless of runtime router context.

- [ ] **Step 3: Commit**

```bash
git add src/components/Header.tsx
git commit -m "feat: rework Header with route-based nav, dropdowns and side panel"
```

### Task 12: Rework Footer.tsx (route-based nav, fixed Internet Rural link)

**Files:**
- Modify: `src/components/Footer.tsx`

**Interfaces:**
- Consumes: `Link` from `react-router-dom`; `CONTACTS`, `waLink`, `WA_MESSAGES` from `src/data/contacts.ts`; `LINKS` from `src/data/links.ts`; `WhatsAppIcon` from Task 5.
- Produces: Footer with internal `Link`s pointing to the real routes (fixing the current `#rural` dead anchor → `/internet-rural`).

- [ ] **Step 1: Replace the full contents of `src/components/Footer.tsx`**

```tsx
import { Link } from 'react-router-dom'
import { CONTACTS, waLink, WA_MESSAGES } from '../data/contacts'
import { LINKS } from '../data/links'
import WhatsAppIcon from './shared/WhatsAppIcon'

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img src="/logo-white.png" alt="Vip's Fibra" className="h-16 w-auto mb-2" />
              <p className="text-white/40 text-xs tracking-wide">A Internet da Sua Confiança</p>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              O provedor de internet que mais cresce no litoral sul da Bahia. Fibra óptica real para quem merece o melhor.
            </p>
            <div className="flex gap-3">
              <a
                href={CONTACTS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-green hover:text-brand-navy flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Navegação</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Internet Fibra', to: '/internet-fibra' },
                { label: 'Planos de Celular', to: '/movel' },
                { label: "Vips Mais", to: '/vips-mais' },
                { label: 'Internet Rural', to: '/internet-rural' },
                { label: 'Cobertura', to: '/cobertura' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-white/60 hover:text-brand-green text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Área do Cliente</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Central do Assinante', href: LINKS.sgpCentral },
                { label: 'Teste de Velocidade', href: LINKS.speedtest },
                { label: 'Portal do Colaborador', href: LINKS.colaborador },
                { label: "Vip's TV Play", href: LINKS.tvPlayWeb },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-brand-green text-sm transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Contato</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={waLink(WA_MESSAGES.infoGeral)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white/60 hover:text-brand-green text-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  (73) 98229-7576
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACTS.phone0800}`} className="flex items-center gap-2.5 text-white/60 hover:text-brand-green text-sm transition-colors">
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {CONTACTS.phone0800Display}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACTS.email}`} className="flex items-center gap-2.5 text-white/60 hover:text-brand-green text-sm transition-colors">
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {CONTACTS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/60 text-sm">
                <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{CONTACTS.address.street}<br />{CONTACTS.address.district}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">© {new Date().getFullYear()} Vip's Fibra. Todos os direitos reservados.</p>
          <p className="text-white/30 text-xs">Itabela, Bahia — Brasil</p>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 2: Verify**

Run: `npm run build`
Expected: succeeds

- [ ] **Step 3: Commit**

```bash
git add src/components/Footer.tsx
git commit -m "feat: rework Footer with route-based nav, fix Internet Rural link"
```

### Task 13: Set up the route table, App.tsx, main.tsx and the 404 page

**Files:**
- Create: `src/routes.tsx`
- Create: `src/pages/NotFound.tsx`
- Modify: `src/App.tsx`
- Modify: `src/main.tsx`

**Interfaces:**
- Produces: `RouteMeta` type (`path`, `title`, `description`, `Component`), `routes: RouteMeta[]` array. This is the single source of truth later consumed by: `App.tsx` (renders `<Route>` per entry), `src/entry-server.tsx` (Task 18, re-exports `routes` for the prerender script), and `scripts/prerender.mjs` (Task 18, generates per-route HTML + sitemap).
- This task references page components that do not exist yet (`Home`, `InternetFibra`, `Movel`, `VipsMais`, `InternetRural`, `Cobertura`, `Atendimento` from Tasks 14–17 and 19–21 below). To keep the build green at every step, `routes.tsx` is built incrementally: this task registers only `/` (temporarily pointing at a minimal real Home — see Step 1) and `*` (NotFound); each later page task adds its own entry.

- [ ] **Step 1: Create `src/pages/NotFound.tsx`**

```tsx
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-32 pb-20 bg-brand-cream">
      <span className="font-display font-bold text-6xl text-brand-navy mb-4">404</span>
      <h1 className="font-display font-bold text-2xl text-brand-navy mb-3">Página não encontrada</h1>
      <p className="text-gray-500 max-w-md mb-8">
        A página que você procura não existe ou foi movida. Confira os links abaixo.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/" className="bg-brand-navy text-white font-semibold px-7 py-3.5 rounded-full hover:bg-brand-navy-mid transition-colors">
          Ir para a Home
        </Link>
        <Link
          to="/internet-fibra"
          className="gradient-green text-white font-semibold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity"
        >
          Ver planos de internet
        </Link>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create a minimal real `src/pages/Home.tsx` (Task 16 replaces this with the full Unifique-style home)**

```tsx
export default function Home() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-24">
      <p className="text-brand-navy">Home</p>
    </section>
  )
}
```

- [ ] **Step 3: Create `src/routes.tsx`**

```tsx
import type { ComponentType } from 'react'
import Home from './pages/Home'

export type RouteMeta = {
  path: string
  title: string
  description: string
  Component: ComponentType
}

export const routes: RouteMeta[] = [
  {
    path: '/',
    title: "Vip's Fibra — A Internet da Sua Confiança",
    description: "Vip's Fibra: internet fibra óptica e planos de celular no extremo sul da Bahia. Conheça nossos produtos.",
    Component: Home,
  },
]
```

- [ ] **Step 4: Replace the full contents of `src/App.tsx`**

```tsx
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import NotFound from './pages/NotFound'
import { routes } from './routes'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          {routes.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
```

- [ ] **Step 5: Replace the full contents of `src/main.tsx`**

```tsx
import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```

`hydrateRoot` instead of `createRoot` because, from Task 18 onward, `index.html` ships pre-rendered markup inside `#root` — `npm run dev` (which serves the raw `index.html` with an empty `#root`) still works because React's `hydrateRoot` falls back to a client render with a console warning when there is nothing to hydrate; functionality is unaffected in dev.

- [ ] **Step 6: Verify**

Run: `npm run build`
Expected: succeeds

Run: `npm run dev`, open `http://localhost:5173/`
Expected: page shows "Home" text with header/footer around it; `http://localhost:5173/qualquer-coisa` shows the 404 page with working links back to `/` and `/internet-fibra` (which 404s again until Task 14 — that's expected at this point)

- [ ] **Step 7: Commit**

```bash
git add src/routes.tsx src/pages/NotFound.tsx src/pages/Home.tsx src/App.tsx src/main.tsx
git commit -m "feat: set up React Router, route table, App shell and 404 page"
```

---

## Phase 4 — Pages

### Task 14: Build the `/internet-fibra` page

**Files:**
- Create: `src/pages/InternetFibra.tsx`
- Modify: `src/routes.tsx`

**Interfaces:**
- Consumes: `Hero` (Task 10), `Plans` (Task 9), `WhyVips` (unchanged), `PromoBlock` + `FiberGraphic` (Task 7).

- [ ] **Step 1: Create `src/pages/InternetFibra.tsx`**

```tsx
import Hero from '../components/Hero'
import Plans from '../components/Plans'
import WhyVips from '../components/WhyVips'
import PromoBlock from '../components/shared/PromoBlock'
import FiberGraphic from '../components/shared/FiberGraphic'

export default function InternetFibra() {
  return (
    <>
      <Hero />
      <Plans />
      <WhyVips />
      <PromoBlock
        title="TV e apps inclusos no seu plano"
        description="Mais de 90 canais de TV ao vivo e +40 apps e serviços — streaming, música, segurança e muito mais, sem custo extra."
        cta={{ label: 'Conhecer o Vips Mais', to: '/vips-mais' }}
        graphic={<FiberGraphic />}
      />
    </>
  )
}
```

- [ ] **Step 2: Add the route in `src/routes.tsx`**

```ts
import InternetFibra from './pages/InternetFibra'
```

Add to the `routes` array:

```ts
  {
    path: '/internet-fibra',
    title: "Internet Fibra Óptica — Vip's Fibra",
    description: "Planos de internet fibra óptica da Vip's Fibra: velocidades de 150 Mbps a 1 Giga, Wi-Fi, TV e DigiLivro inclusos. Assine já.",
    Component: InternetFibra,
  },
```

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds

Run: `npm run dev`, open `http://localhost:5173/internet-fibra`
Expected: hero + 6 plan cards (no "Promoção" badge, no "a partir de", no strike-through price text) + "Por que Vip's Fibra" + the TV/apps promo banner linking to `/vips-mais`

- [ ] **Step 4: Commit**

```bash
git add src/pages/InternetFibra.tsx src/routes.tsx
git commit -m "feat: add /internet-fibra page"
```

### Task 15: Build the `/movel` page

**Files:**
- Create: `src/pages/Movel.tsx`
- Modify: `src/routes.tsx`

**Interfaces:**
- Consumes: `PlanCard` (Task 6), `mobilePlans`/`mobilePlanWaLink` (Task 3), `waLink`/`WA_MESSAGES` (Task 2), `WhatsAppIcon` (Task 5).

- [ ] **Step 1: Create `src/pages/Movel.tsx`**

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal'
import PlanCard from '../components/shared/PlanCard'
import { mobilePlans, mobilePlanWaLink } from '../data/mobilePlans'
import { waLink, WA_MESSAGES } from '../data/contacts'
import WhatsAppIcon from '../components/shared/WhatsAppIcon'

export default function Movel() {
  const heroRef = useScrollReveal()
  const titleRef = useScrollReveal()

  return (
    <>
      <section className="gradient-hero pt-28 pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #00D437 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        />
        <div ref={heroRef as React.RefObject<HTMLDivElement>} className="section-reveal max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-green/10 border border-brand-green/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            <span className="text-brand-green text-sm font-medium">Novidade Vip's</span>
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight mb-6 max-w-2xl mx-auto">
            Vip's Móvel: planos de celular a partir de R$ 39,99
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
            A mesma confiança da fibra óptica, agora no seu celular. Escolha a franquia ideal para você.
          </p>
          <a
            href={waLink(WA_MESSAGES.movel)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 gradient-green text-white font-semibold px-8 py-4 rounded-full text-lg shadow-xl shadow-brand-green/30 hover:opacity-90 transition-opacity"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Falar no WhatsApp
          </a>
        </div>
      </section>

      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div ref={titleRef as React.RefObject<HTMLDivElement>} className="section-reveal text-center mb-14">
            <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Planos de Celular</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy mt-2 mb-4">Vip's Móvel</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Franquias de dados para todo tipo de uso. Consulte condições com nosso time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {mobilePlans.map((plan, i) => (
              <PlanCard
                key={plan.name}
                name={plan.name}
                metricValue={String(plan.data)}
                metricUnit="GB"
                price={plan.price}
                popular={plan.popular}
                color={plan.color}
                waLink={mobilePlanWaLink(plan)}
                index={i}
              />
            ))}
          </div>

          <p className="text-center text-sm text-gray-400 mt-8">
            * Franquia de dados móveis. Condições e disponibilidade sujeitas a consulta.
          </p>
        </div>
      </section>
    </>
  )
}
```

- [ ] **Step 2: Add the route in `src/routes.tsx`**

```ts
import Movel from './pages/Movel'
```

```ts
  {
    path: '/movel',
    title: "Planos de Celular — Vip's Móvel",
    description: "Conheça os planos de celular da Vip's Móvel: franquias de 10 GB a 80 GB a partir de R$ 39,99/mês.",
    Component: Movel,
  },
```

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds

Run: `npm run dev`, open `http://localhost:5173/movel`
Expected: navy hero announcing Vip's Móvel + 6 plan cards showing only name/GB/price (no features list, no DigiLivro badge), PLUS MÓVEL marked "Mais Popular"

- [ ] **Step 4: Commit**

```bash
git add src/pages/Movel.tsx src/routes.tsx
git commit -m "feat: add /movel page with mobile plans"
```

### Task 16: Build the `/vips-mais` page (TV Play + PlayHub apps + DigiLivro)

**Files:**
- Modify: `src/components/TvPlay.tsx`
- Modify: `src/components/PlayHubApps.tsx`
- Create: `src/components/DigiLivroBlock.tsx`
- Create: `src/pages/VipsMais.tsx`
- Modify: `src/routes.tsx`

**Interfaces:**
- Consumes: `LINKS` (Task 2); `featuredApps`/`appCategories` (Task 4); `waLink`/`WA_MESSAGES` (Task 2); `WhatsAppIcon` (Task 5).

- [ ] **Step 1: Replace the full contents of `src/components/TvPlay.tsx`**

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal'
import { LINKS } from '../data/links'

const downloads = [
  {
    label: 'Android (Celular)',
    sublabel: 'APK direto — v5.9.0',
    href: LINKS.tvPlayApkAndroid,
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.523 15.341l-.002.002L12 18.848l-5.521-3.505-.002-.002L1.004 12l5.473-3.341.002-.002L12 5.152l5.521 3.505.002.002L23 12l-5.477 3.341zM12 1L1 7.5v9L12 23l11-6.5v-9L12 1z" />
      </svg>
    ),
    color: 'bg-green-600 hover:bg-green-700',
  },
  {
    label: 'Android TV / STB',
    sublabel: 'Para smart TVs e set-top boxes',
    href: LINKS.tvPlayApkStb,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: 'bg-brand-navy hover:bg-brand-navy-mid',
  },
  {
    label: 'iPhone / iPad',
    sublabel: 'App Store',
    href: LINKS.tvPlayAppStore,
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    ),
    color: 'bg-gray-800 hover:bg-gray-900',
  },
  {
    label: 'Acessar no Navegador',
    sublabel: 'play.vipsfibra.com.br',
    href: LINKS.tvPlayWeb,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    color: 'bg-brand-green-dark hover:bg-brand-green-deeper',
  },
]

export default function TvPlay() {
  const titleRef = useScrollReveal()
  const contentRef = useScrollReveal()

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef as React.RefObject<HTMLDivElement>} className="section-reveal text-center mb-14">
          <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Entretenimento</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy mt-2 mb-4">Vip's TV Play</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Mais de 90 canais de TV ao vivo no celular, tablet, smart TV ou navegador. Incluso nos planos combo.
          </p>
        </div>

        <div ref={contentRef as React.RefObject<HTMLDivElement>} className="section-reveal">
          <div className="bg-gradient-to-br from-brand-navy to-brand-navy-mid rounded-3xl p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-brand-green/20 rounded-full px-4 py-1.5 mb-6">
                  <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                  <span className="text-brand-green text-sm font-medium">90+ canais ao vivo</span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-4">
                  TV em qualquer tela,<br />em qualquer lugar
                </h3>
                <ul className="space-y-3 mb-8">
                  {['Canais ao vivo em alta definição', 'Disponível no celular, tablet e smart TV', 'Acesso via app ou navegador', "Incluso nos planos combo Vip's"].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-white/70 text-sm">
                      <svg className="w-4 h-4 text-brand-green shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {downloads.map((d) => (
                  <a
                    key={d.label}
                    href={d.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${d.color} text-white rounded-xl p-4 flex items-center gap-3 transition-colors`}
                  >
                    <div className="shrink-0">{d.icon}</div>
                    <div>
                      <p className="font-semibold text-sm">{d.label}</p>
                      <p className="text-white/60 text-xs">{d.sublabel}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Replace the full contents of `src/components/PlayHubApps.tsx`**

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal'
import { waLink, WA_MESSAGES } from '../data/contacts'
import { featuredApps, appCategories } from '../data/apps'
import WhatsAppIcon from './shared/WhatsAppIcon'

export default function PlayHubApps() {
  const titleRef = useScrollReveal()
  const gridRef = useScrollReveal()
  const ctaRef = useScrollReveal()

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef as React.RefObject<HTMLDivElement>} className="section-reveal text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <img src="/apps/playhub-logo.png" alt="PlayHub" className="h-5 w-auto" />
            <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Plataforma PlayHub</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy mb-4">+40 apps e serviços inclusos</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Assinantes Vip's Fibra têm acesso exclusivo à plataforma PlayHub — streaming, música, saúde, segurança e muito mais num só lugar.
          </p>
        </div>

        <div ref={gridRef as React.RefObject<HTMLDivElement>} className="section-reveal flex flex-wrap justify-center gap-6 sm:gap-8 mb-10">
          {featuredApps.map((app) => (
            <div key={app.name} className="flex flex-col items-center gap-2">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 overflow-hidden shadow-lg border border-black/5 ${app.rounded ? 'rounded-2xl' : 'rounded-xl bg-white'}`}>
                <img src={app.icon} alt={app.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs text-gray-500 font-medium">{app.name}</span>
            </div>
          ))}

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl gradient-navy flex items-center justify-center shadow-lg">
              <span className="text-brand-green font-display font-bold text-lg leading-none text-center">
                +35<br />
                <span className="text-white/60 text-xs font-normal">apps</span>
              </span>
            </div>
            <span className="text-xs text-gray-500 font-medium">e muito mais</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {appCategories.map((cat) => (
            <span key={cat} className="bg-brand-cream text-brand-navy text-xs font-medium px-3 py-1.5 rounded-full border border-brand-navy/10">
              {cat}
            </span>
          ))}
        </div>

        <div
          ref={ctaRef as React.RefObject<HTMLDivElement>}
          className="section-reveal bg-gradient-to-r from-brand-navy to-brand-navy-mid rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5"
        >
          <div>
            <p className="font-display font-bold text-white text-xl mb-1">Quer saber quais apps estão no seu plano?</p>
            <p className="text-white/60 text-sm">Consulte disponibilidade e condições com nosso time via WhatsApp.</p>
          </div>
          <a
            href={waLink(WA_MESSAGES.apps)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 gradient-green text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-brand-green/30 whitespace-nowrap flex items-center gap-2"
          >
            <WhatsAppIcon />
            Consultar agora
          </a>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          * Apps disponíveis mediante contratação. Condições e disponibilidade sujeitas ao plano contratado. Preços sob consulta.
        </p>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Create `src/components/DigiLivroBlock.tsx`**

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function DigiLivroBlock() {
  const ref = useScrollReveal()

  return (
    <section className="py-16 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="section-reveal bg-white rounded-2xl shadow-lg p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-6"
        >
          <img src="/logoDigiLivro.png" alt="DigiLivro" className="h-14 w-auto shrink-0" />
          <div>
            <h3 className="font-display font-bold text-xl text-brand-navy mb-1">DigiLivro incluso</h3>
            <p className="text-gray-500 text-sm">
              Todos os planos de internet fibra da Vip's Fibra incluem acesso ao DigiLivro.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Create `src/pages/VipsMais.tsx`**

```tsx
import TvPlay from '../components/TvPlay'
import PlayHubApps from '../components/PlayHubApps'
import DigiLivroBlock from '../components/DigiLivroBlock'

export default function VipsMais() {
  return (
    <div className="pt-20">
      <TvPlay />
      <PlayHubApps />
      <DigiLivroBlock />
    </div>
  )
}
```

- [ ] **Step 5: Add the route in `src/routes.tsx`**

```ts
import VipsMais from './pages/VipsMais'
```

```ts
  {
    path: '/vips-mais',
    title: "Vips Mais: TV Play, Apps e DigiLivro — Vip's Fibra",
    description: "Vip's TV Play com 90+ canais, +40 apps inclusos na plataforma PlayHub e DigiLivro. Tudo incluso no seu plano Vip's Fibra.",
    Component: VipsMais,
  },
```

- [ ] **Step 6: Verify**

Run: `npm run build`
Expected: succeeds

Run: `npm run dev`, open `http://localhost:5173/vips-mais`
Expected: TV Play block with 4 download buttons, PlayHub apps grid with category pills, and a DigiLivro block at the bottom

- [ ] **Step 7: Commit**

```bash
git add src/components/TvPlay.tsx src/components/PlayHubApps.tsx src/components/DigiLivroBlock.tsx src/pages/VipsMais.tsx src/routes.tsx
git commit -m "feat: add /vips-mais page with TV Play, PlayHub apps and DigiLivro"
```

### Task 17: Build the `/internet-rural` page

**Files:**
- Modify: `src/components/Rural.tsx`
- Create: `src/pages/InternetRural.tsx`
- Modify: `src/routes.tsx`

**Interfaces:**
- Consumes: `waLink`/`WA_MESSAGES` (Task 2).

- [ ] **Step 1: Replace the full contents of `src/components/Rural.tsx`** (expanded to full-page hero + benefits + CTA, same photo and copy as today)

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal'
import { waLink, WA_MESSAGES } from '../data/contacts'

export default function Rural() {
  const heroRef = useScrollReveal()
  const contentRef = useScrollReveal()

  return (
    <>
      <section className="relative pt-28 pb-16 bg-brand-navy overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1600&auto=format&fit=crop"
          alt="Zona rural da Bahia"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-transparent" />
        <div ref={heroRef as React.RefObject<HTMLDivElement>} className="section-reveal max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-brand-green/20 border border-brand-green/40 rounded-full px-4 py-1.5 mb-4">
            <span className="text-brand-green text-sm font-medium">🌿 Zona Rural</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-white max-w-xl">
            Internet onde a fibra não chega
          </h1>
        </div>
      </section>

      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div ref={contentRef as React.RefObject<HTMLDivElement>} className="section-reveal bg-white rounded-3xl p-8 sm:p-10 max-w-3xl mx-auto shadow-xl">
            <span className="text-brand-green font-semibold text-sm uppercase tracking-widest mb-2 block">Internet Rural</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-navy mb-4">
              Conectividade para quem vive no campo
            </h2>
            <p className="text-gray-500 mb-6 leading-relaxed">
              Com tecnologia de rádio de alta performance, levamos internet de qualidade para regiões onde a fibra ainda não chegou. Fazendas, sítios, comunidades rurais — a Vip's Fibra conecta o campo.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                'Tecnologia wireless ponto-a-ponto',
                'Sinal estável mesmo em áreas remotas',
                'Instalação técnica especializada',
                'Suporte remoto e presencial',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-brand-green shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={waLink(WA_MESSAGES.rural)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-navy text-white font-semibold px-7 py-3.5 rounded-full hover:bg-brand-navy-mid transition-colors"
            >
              Consultar disponibilidade
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
```

- [ ] **Step 2: Create `src/pages/InternetRural.tsx`**

```tsx
import Rural from '../components/Rural'

export default function InternetRural() {
  return <Rural />
}
```

- [ ] **Step 3: Add the route in `src/routes.tsx`**

```ts
import InternetRural from './pages/InternetRural'
```

```ts
  {
    path: '/internet-rural',
    title: "Internet Rural — Vip's Fibra",
    description: "Internet rural da Vip's Fibra: tecnologia wireless ponto-a-ponto para fazendas, sítios e comunidades do extremo sul da Bahia.",
    Component: InternetRural,
  },
```

- [ ] **Step 4: Verify**

Run: `npm run build`
Expected: succeeds

Run: `npm run dev`, open `http://localhost:5173/internet-rural`
Expected: navy hero with the rural photo and "Internet onde a fibra não chega", followed by the benefits card and WhatsApp CTA

- [ ] **Step 5: Commit**

```bash
git add src/components/Rural.tsx src/pages/InternetRural.tsx src/routes.tsx
git commit -m "feat: add /internet-rural page"
```

### Task 18: Build the `/cobertura` page

**Files:**
- Modify: `src/components/Coverage.tsx`
- Create: `src/pages/Cobertura.tsx`
- Modify: `src/routes.tsx`

**Interfaces:**
- Consumes: `coverageLocations` (Task 4); `waLink`/`WA_MESSAGES` (Task 2).

- [ ] **Step 1: Replace the full contents of `src/components/Coverage.tsx`**

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal'
import { coverageLocations } from '../data/coverage'
import { waLink, WA_MESSAGES } from '../data/contacts'

export default function Coverage() {
  const titleRef = useScrollReveal()
  const listRef = useScrollReveal()

  return (
    <section className="pt-28 pb-20 gradient-navy relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, #00D437 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div ref={titleRef as React.RefObject<HTMLDivElement>} className="section-reveal text-center mb-14">
          <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Cobertura</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2 mb-4">Onde a Vip's Fibra chega</h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Atendemos as principais cidades e comunidades do extremo sul da Bahia com fibra óptica de alta velocidade.
          </p>
        </div>

        <div ref={listRef as React.RefObject<HTMLDivElement>} className="section-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {coverageLocations.map((city) => (
            <div key={city.name} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="font-display font-semibold text-white">{city.name}</span>
                <span className="w-2.5 h-2.5 rounded-full bg-brand-green animate-pulse" />
              </div>
              <span className="text-brand-green text-xs font-medium">Disponível</span>
              <p className="text-white/40 text-xs mt-0.5">{city.type}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-white/60 mb-4 text-sm">Não encontrou sua cidade? Consulte disponibilidade:</p>
          <a
            href={waLink(WA_MESSAGES.cobertura)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-brand-navy font-semibold px-7 py-3.5 rounded-full hover:bg-brand-cream transition-colors shadow-lg"
          >
            Verificar minha área
          </a>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create `src/pages/Cobertura.tsx`**

```tsx
import Coverage from '../components/Coverage'

export default function Cobertura() {
  return <Coverage />
}
```

- [ ] **Step 3: Add the route in `src/routes.tsx`**

```ts
import Cobertura from './pages/Cobertura'
```

```ts
  {
    path: '/cobertura',
    title: "Cobertura — Vip's Fibra",
    description: "Veja as cidades e localidades com cobertura da Vip's Fibra: Itabela, Barra Velha, Caraíva e mais.",
    Component: Cobertura,
  },
```

- [ ] **Step 4: Verify**

Run: `npm run build`
Expected: succeeds

Run: `npm run dev`, open `http://localhost:5173/cobertura`
Expected: navy band with the 7 locations in a grid and the "Verificar minha área" CTA

- [ ] **Step 5: Commit**

```bash
git add src/components/Coverage.tsx src/pages/Cobertura.tsx src/routes.tsx
git commit -m "feat: add /cobertura page"
```

### Task 19: Build the `/atendimento` page

**Files:**
- Create: `src/pages/Atendimento.tsx`
- Modify: `src/routes.tsx`

**Interfaces:**
- Consumes: `CONTACTS`/`waLink`/`WA_MESSAGES` (Task 2), `LINKS` (Task 2), `ShortcutCard` (Task 8), `WhatsAppIcon` (Task 5).

- [ ] **Step 1: Create `src/pages/Atendimento.tsx`**

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal'
import { CONTACTS, waLink, WA_MESSAGES } from '../data/contacts'
import { LINKS } from '../data/links'
import ShortcutCard from '../components/shared/ShortcutCard'
import WhatsAppIcon from '../components/shared/WhatsAppIcon'

export default function Atendimento() {
  const titleRef = useScrollReveal()
  const gridRef = useScrollReveal()

  return (
    <section className="pt-28 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef as React.RefObject<HTMLDivElement>} className="section-reveal text-center mb-14">
          <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Atendimento</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy mt-2 mb-4">Estamos aqui para ajudar você</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Fale com a gente pelo canal que preferir, ou resolva o que precisa direto pelos nossos acessos rápidos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <a
            href={waLink(WA_MESSAGES.atendimento)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform"
          >
            <WhatsAppIcon className="w-8 h-8 text-brand-green" />
            <div>
              <p className="font-display font-semibold text-brand-navy">WhatsApp</p>
              <p className="text-gray-500 text-sm">(73) 98229-7576</p>
            </div>
          </a>
          <a
            href={`tel:${CONTACTS.phone0800}`}
            className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform"
          >
            <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <div>
              <p className="font-display font-semibold text-brand-navy">0800</p>
              <p className="text-gray-500 text-sm">{CONTACTS.phone0800Display}</p>
            </div>
          </a>
          <a
            href={`mailto:${CONTACTS.email}`}
            className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform"
          >
            <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <div>
              <p className="font-display font-semibold text-brand-navy">E-mail</p>
              <p className="text-gray-500 text-sm">{CONTACTS.email}</p>
            </div>
          </a>
          <div className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3">
            <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <div>
              <p className="font-display font-semibold text-brand-navy">Visite-nos</p>
              <p className="text-gray-500 text-sm">{CONTACTS.address.street}, {CONTACTS.address.district}</p>
            </div>
          </div>
        </div>

        <h3 className="font-display font-bold text-2xl text-brand-navy text-center mb-8">Acesso rápido</h3>
        <div ref={gridRef as React.RefObject<HTMLDivElement>} className="section-reveal grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          <ShortcutCard
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
            title="Central do Assinante"
            subtitle="2ª via e mais"
            href={LINKS.sgpCentral}
          />
          <ShortcutCard
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
            title="Teste de Velocidade"
            subtitle="Veja sua conexão"
            href={LINKS.speedtest}
          />
          <ShortcutCard
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
            title="Vip's TV Play"
            subtitle="Assista agora"
            href={LINKS.tvPlayWeb}
          />
          <ShortcutCard
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
            title="Portal do Colaborador"
            subtitle="Acesso interno"
            href={LINKS.colaborador}
          />
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add the route in `src/routes.tsx`**

```ts
import Atendimento from './pages/Atendimento'
```

```ts
  {
    path: '/atendimento',
    title: "Atendimento — Vip's Fibra",
    description: "Fale com a Vip's Fibra pelo WhatsApp, 0800, e-mail ou visite-nos. Acesse a Central do Assinante, teste de velocidade e TV Play.",
    Component: Atendimento,
  },
```

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds

Run: `npm run dev`, open `http://localhost:5173/atendimento`
Expected: 4 contact cards (WhatsApp/0800/e-mail/endereço) + 2×2 quick-access grid (Central, Teste de velocidade, TV Play, Portal do Colaborador)

- [ ] **Step 4: Commit**

```bash
git add src/pages/Atendimento.tsx src/routes.tsx
git commit -m "feat: add /atendimento page"
```

### Task 20: Build the final Home page and delete Testimonials

**Files:**
- Modify: `src/pages/Home.tsx` (replaces the minimal stub from Task 13)
- Delete: `src/components/Testimonials.tsx`

**Interfaces:**
- Consumes: `homeOffer` (Task 4), `coverageLocations` (Task 4), `ServiceCard`/`ShortcutCard` (Task 8), `PromoBlock`/`FiberGraphic` (Task 7), `CONTACTS`/`waLink`/`WA_MESSAGES` (Task 2), `LINKS` (Task 2), `WhatsAppIcon` (Task 5).

- [ ] **Step 1: Delete `src/components/Testimonials.tsx`**

Run: `rm src/components/Testimonials.tsx` (not imported by anything after Task 13 removed it from `App.tsx`, so this is a clean delete)

- [ ] **Step 2: Replace the full contents of `src/pages/Home.tsx`**

```tsx
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { homeOffer } from '../data/homeOffer'
import { coverageLocations } from '../data/coverage'
import { CONTACTS, waLink, WA_MESSAGES } from '../data/contacts'
import { LINKS } from '../data/links'
import ServiceCard from '../components/shared/ServiceCard'
import ShortcutCard from '../components/shared/ShortcutCard'
import PromoBlock from '../components/shared/PromoBlock'
import FiberGraphic from '../components/shared/FiberGraphic'
import WhatsAppIcon from '../components/shared/WhatsAppIcon'

const SERVICES = [
  {
    title: 'Internet Fibra',
    to: '/internet-fibra',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Planos de Celular',
    to: '/movel',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4h10a1 1 0 011 1v14a1 1 0 01-1 1H7a1 1 0 01-1-1V5a1 1 0 011-1zM11 18h2" />
      </svg>
    ),
  },
  {
    title: 'Vips Mais',
    to: '/vips-mais',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Internet Rural',
    to: '/internet-rural',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
]

export default function Home() {
  const heroRef = useScrollReveal()
  const coverageRef = useScrollReveal()

  return (
    <>
      {/* Hero */}
      <section className="gradient-hero min-h-[70vh] flex items-center relative overflow-hidden pt-28 pb-16">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'radial-gradient(circle, #00D437 1px, transparent 1px)', backgroundSize: '32px 32px' }}
          />
        </div>
        <div ref={heroRef as React.RefObject<HTMLDivElement>} className="section-reveal max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-brand-green/10 border border-brand-green/30 rounded-full px-4 py-1.5 mb-6 text-brand-green text-sm font-medium">
              {homeOffer.eyebrow}
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight mb-6">{homeOffer.title}</h1>
            <p className="text-white/70 text-lg mb-8 max-w-xl leading-relaxed">{homeOffer.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              {homeOffer.ctas.map((cta) => (
                <Link
                  key={cta.to}
                  to={cta.to}
                  className="gradient-green text-brand-navy font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-brand-green/30"
                >
                  {cta.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Serviços mais procurados */}
      <section className="py-16 gradient-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white text-center mb-10">Serviços mais procurados</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.map((s) => (
              <ServiceCard key={s.to} icon={s.icon} title={s.title} to={s.to} />
            ))}
          </div>
        </div>
      </section>

      <PromoBlock
        eyebrow="Vips Mais"
        title="+40 apps inclusos no seu plano"
        description="Streaming, música, saúde, segurança e muito mais na plataforma PlayHub, sem custo extra."
        cta={{ label: 'Conhecer o Vips Mais', to: '/vips-mais' }}
        graphic={<FiberGraphic />}
      />

      <PromoBlock
        eyebrow="Entretenimento"
        title="90+ canais no Vip's TV Play"
        description="TV ao vivo em qualquer tela — celular, tablet, smart TV ou navegador."
        cta={{ label: 'Ver canais e apps', to: '/vips-mais' }}
        graphic={<FiberGraphic />}
        reverse
      />

      <PromoBlock
        eyebrow="Internet Rural"
        title="Internet onde a fibra não chega"
        description="Tecnologia wireless ponto-a-ponto para fazendas, sítios e comunidades rurais do extremo sul da Bahia."
        cta={{ label: 'Consultar disponibilidade', to: '/internet-rural' }}
        graphic={<FiberGraphic />}
      />

      {/* Cobertura teaser */}
      <section className="py-16 gradient-navy">
        <div ref={coverageRef as React.RefObject<HTMLDivElement>} className="section-reveal max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-8">Onde a Vip's Fibra chega</h2>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {coverageLocations.map((city) => (
              <span key={city.name} className="bg-white/10 border border-white/20 text-white text-sm px-4 py-2 rounded-full">
                {city.name}
              </span>
            ))}
          </div>
          <Link
            to="/cobertura"
            className="inline-flex items-center gap-2 bg-white text-brand-navy font-semibold px-7 py-3.5 rounded-full hover:bg-brand-cream transition-colors"
          >
            Ver cobertura completa
          </Link>
        </div>
      </section>

      {/* Já é cliente */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-navy text-center mb-10">Já é cliente? Resolva rápido</h2>
          <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
            <ShortcutCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              title="Central / 2ª via"
              subtitle="Acesse sua conta"
              href={LINKS.sgpCentral}
            />
            <ShortcutCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
              title="Teste de Velocidade"
              subtitle="Veja sua conexão"
              href={LINKS.speedtest}
            />
            <ShortcutCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
              title="Vip's TV Play"
              subtitle="Assista agora"
              href={LINKS.tvPlayWeb}
            />
            <ShortcutCard
              icon={<WhatsAppIcon className="w-5 h-5" />}
              title="Suporte"
              subtitle="Falar no WhatsApp"
              href={waLink(WA_MESSAGES.atendimento)}
            />
          </div>
        </div>
      </section>

      {/* Precisa de ajuda para contratar */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-navy text-center mb-10">Precisa de ajuda para contratar?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href={waLink(WA_MESSAGES.assinar)} target="_blank" rel="noopener noreferrer" className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform">
              <WhatsAppIcon className="w-7 h-7 text-brand-green" />
              <span className="font-display font-semibold text-brand-navy">WhatsApp</span>
            </a>
            <a href={`tel:${CONTACTS.phone0800}`} className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform">
              <svg className="w-7 h-7 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              <span className="font-display font-semibold text-brand-navy">Ligar 0800</span>
            </a>
            <a href={`mailto:${CONTACTS.email}`} className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform">
              <svg className="w-7 h-7 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span className="font-display font-semibold text-brand-navy">E-mail</span>
            </a>
            <Link to="/atendimento" className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform">
              <svg className="w-7 h-7 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span className="font-display font-semibold text-brand-navy">Visite-nos</span>
            </Link>
          </div>
        </div>
      </section>

      <PromoBlock
        title="Estamos aqui para ajudar você"
        description="Nossa equipe de atendimento está pronta para resolver o que você precisa, do jeito mais rápido possível."
        cta={{ label: 'Fale conosco', to: '/atendimento' }}
        graphic={<FiberGraphic />}
      />
    </>
  )
}
```

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds — if any file still imports `Testimonials`, the build fails with a resolution error; nothing does by this point since `App.tsx` (Task 13) never referenced it and Home.tsx has just been fully replaced

Run: `npm run dev`, open `http://localhost:5173/`
Expected: the full Unifique-style home loads: mobile-launch hero with 3 green pill CTAs, navy services band, 3 PromoBlocks (alternating sides), coverage chips, "já é cliente" 2×2 grid, "precisa de ajuda" 4-card row, closing CTA banner

- [ ] **Step 4: Commit**

```bash
git add -A src/pages/Home.tsx
git rm src/components/Testimonials.tsx
git commit -m "feat: build final Home page, remove Testimonials"
```

### Task 21: Legacy hash-link redirects

**Files:**
- Create: `src/hooks/useLegacyHashRedirect.ts`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `useNavigate`, `useLocation` from `react-router-dom`.
- Produces: `useLegacyHashRedirect()` — on mount, if `window.location.hash` matches one of the old anchors, replaces the URL with the corresponding new route. Runs once at the `App` level so it covers direct hits on `/#planos` etc. regardless of which route React Router initially resolves `/` to.

- [ ] **Step 1: Create `src/hooks/useLegacyHashRedirect.ts`**

```ts
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const HASH_REDIRECTS: Record<string, string> = {
  '#planos': '/internet-fibra',
  '#cobertura': '/cobertura',
  '#tvplay': '/vips-mais',
  '#apps': '/vips-mais',
  '#rural': '/internet-rural',
  '#contato': '/atendimento',
}

export function useLegacyHashRedirect() {
  const navigate = useNavigate()

  useEffect(() => {
    const hash = window.location.hash
    const target = HASH_REDIRECTS[hash]
    if (target) {
      navigate(target, { replace: true })
    }
  }, [navigate])
}
```

- [ ] **Step 2: Call the hook from `src/App.tsx`**

```tsx
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import NotFound from './pages/NotFound'
import { routes } from './routes'
import { useLegacyHashRedirect } from './hooks/useLegacyHashRedirect'

export default function App() {
  useLegacyHashRedirect()

  return (
    <>
      <Header />
      <main>
        <Routes>
          {routes.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
```

- [ ] **Step 3: Verify**

Run: `npm run build`
Expected: succeeds

Run: `npm run dev`, open `http://localhost:5173/#planos`
Expected: the URL immediately replaces to `http://localhost:5173/internet-fibra` and the Internet Fibra page renders. Repeat for `#cobertura`, `#tvplay`, `#apps`, `#rural`, `#contato`.

- [ ] **Step 4: Commit**

```bash
git add src/hooks/useLegacyHashRedirect.ts src/App.tsx
git commit -m "feat: redirect legacy hash links to their new routes"
```

---

## Phase 5 — Prerendering, SEO, and cleanup

### Task 22: Add the SSR entry point and per-route HTML prerendering

**Files:**
- Create: `src/entry-server.tsx`
- Modify: `index.html`
- Create: `scripts/prerender.mjs`
- Modify: `package.json`
- Modify: `public/.htaccess`

**Interfaces:**
- Consumes: `routes` from `src/routes.tsx` (re-exported for the Node script); `App` from `src/App.tsx`.
- Produces: `render(url: string): { html: string }` (used only by `scripts/prerender.mjs`, which is plain Node/ESM, not type-checked by `tsc`).

- [ ] **Step 1: Create `src/entry-server.tsx`**

```tsx
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'

export { routes } from './routes'

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  )
  return { html }
}
```

- [ ] **Step 2: Add prerender markers to `index.html`**

Replace:

```html
    <meta name="description" content="Vip's Fibra — A internet da sua confiança no litoral sul da Bahia. Planos de fibra óptica a partir de R$69,90." />
    <title>Vip's Fibra — A Internet da Sua Confiança</title>
```

with:

```html
    <meta name="description" content="Vip's Fibra — A internet da sua confiança no litoral sul da Bahia. Planos de fibra óptica a partir de R$69,90." />
    <title>Vip's Fibra — A Internet da Sua Confiança</title>
    <!--app-head-->
```

Replace:

```html
    <div id="root"></div>
```

with:

```html
    <div id="root"><!--app-html--></div>
```

- [ ] **Step 3: Create `scripts/prerender.mjs`**

```js
import fs from 'node:fs'
import path from 'node:path'
import { render, routes } from '../dist-ssr/entry-server.js'

const SITE_URL = 'https://vipsfibra.com.br'
const clientDir = path.resolve('dist')
const template = fs.readFileSync(path.join(clientDir, 'index.html'), 'utf-8')

function writePage(outDir, html, title, description, canonicalPath) {
  const page = template
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content=".*?"\s*\/>/, `<meta name="description" content="${description}" />`)
    .replace('<!--app-head-->', `<link rel="canonical" href="${SITE_URL}${canonicalPath}" />`)
    .replace('<!--app-html-->', html)

  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), page)
}

for (const route of routes) {
  const { html } = render(route.path)
  const outDir = route.path === '/' ? clientDir : path.join(clientDir, route.path)
  const canonicalPath = route.path === '/' ? '' : route.path
  writePage(outDir, html, route.title, route.description, canonicalPath)
}

const { html: notFoundHtml } = render('/pagina-inexistente-404')
writePage(
  path.join(clientDir, '404'),
  notFoundHtml,
  "Página não encontrada — Vip's Fibra",
  "A página que você procura não existe ou foi movida.",
  '/404'
)

const urlEntries = routes
  .map((r) => `  <url><loc>${SITE_URL}${r.path === '/' ? '' : r.path}</loc></url>`)
  .join('\n')
fs.writeFileSync(
  path.join(clientDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`
)

fs.writeFileSync(
  path.join(clientDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`
)

fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })

console.log(`Prerendered ${routes.length} routes + 404 page.`)
```

- [ ] **Step 4: Update `package.json` scripts**

Replace:

```json
    "build": "tsc -b && vite build",
```

with:

```json
    "build": "tsc -b && vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs",
```

- [ ] **Step 5: Replace the full contents of `public/.htaccess`**

```
ErrorDocument 404 /404/index.html
```

Each prerendered route already physically exists as `dist/<route>/index.html`, so Apache's default `DirectoryIndex` serves it without any rewrite. Only truly unknown paths fall through to the 404 document, with Apache returning a real `404` status (not the old SPA fallback).

- [ ] **Step 6: Verify**

Run: `npm run build`
Expected: succeeds, prints `Prerendered 8 routes + 404 page.` (`/`, `/internet-fibra`, `/movel`, `/vips-mais`, `/internet-rural`, `/cobertura`, `/atendimento` = 7 routes once Task 19 is in — confirm the count matches the current `routes` array length)

Run: `npm run preview`, open each printed URL (e.g. `http://localhost:4173/internet-fibra/`)
Expected: each route loads fully-formed content (view-source should show the real page markup, not an empty `<div id="root"></div>`); the browser tab title matches the route's `title`
Expected: `http://localhost:4173/sitemap.xml` and `http://localhost:4173/robots.txt` return the generated files
Expected: `http://localhost:4173/does-not-exist` returns a 404 response showing the NotFound page

- [ ] **Step 7: Commit**

```bash
git add src/entry-server.tsx index.html scripts/prerender.mjs package.json public/.htaccess
git commit -m "feat: add Vite SSR prerendering, sitemap/robots generation and real 404 hosting"
```

### Task 23: Cleanup — unused assets, dead code, README

**Files:**
- Delete: `src/assets/react.svg`
- Delete: `src/assets/vite.svg`
- Delete: `src/App.css`
- Possibly delete: `src/assets/hero.png` (verify usage first)
- Modify: `README.md`

- [ ] **Step 1: Confirm nothing references the template leftovers**

Run: `grep -rn "react.svg\|vite.svg\|App.css\|assets/hero" src/`
Expected: no matches (if `App.css` still appears anywhere, e.g. a stray `import './App.css'`, remove that import first before deleting the file)

- [ ] **Step 2: Delete unused files**

```bash
git rm src/assets/react.svg src/assets/vite.svg src/App.css
```

If Step 1 showed no reference to `src/assets/hero.png` either, also run `git rm src/assets/hero.png`.

- [ ] **Step 3: Replace the full contents of `README.md`**

```markdown
# Vip's Fibra

Site institucional da Vip's Fibra — React + Vite + TypeScript + Tailwind, pré-renderizado por rota para SEO, hospedado como arquivos estáticos num Apache.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Mudar um preço, telefone ou link

Tudo que muda com frequência está em `src/data/`:

- `contacts.ts` — WhatsApp, 0800, e-mail, endereço, Instagram e as mensagens padrão dos CTAs.
- `links.ts` — Central do Assinante (SGP), teste de velocidade, Portal do Colaborador, TV Play.
- `internetPlans.ts` — os 6 planos de internet fibra (nome, velocidade, preço, benefícios).
- `mobilePlans.ts` — os 6 planos do Vip's Móvel (nome, franquia em GB, preço).
- `coverage.ts` — as localidades atendidas.
- `apps.ts` — apps em destaque e categorias do PlayHub.
- `homeOffer.ts` — o banner principal da home.

Nenhum componente deve ter número, preço ou URL externa escritos direto no código — se precisar mudar algo e não achar em `src/data/`, é sinal de que faltou centralizar.

## Build e deploy

```bash
npm run build
```

Isso gera o cliente, o bundle de SSR, roda o pré-render (`scripts/prerender.mjs`) e grava `dist/<rota>/index.html` para cada página, mais `dist/sitemap.xml` e `dist/robots.txt`. O conteúdo de `dist/` é o que vai para o Apache — ele já inclui `.htaccess`.

Para conferir o build antes de publicar:

```bash
npm run preview
```

## Rotas do site

| Rota | Conteúdo |
|---|---|
| `/` | Home |
| `/internet-fibra` | Planos de internet fibra |
| `/movel` | Planos de celular (Vip's Móvel) |
| `/vips-mais` | TV Play, apps PlayHub e DigiLivro |
| `/internet-rural` | Internet rural |
| `/cobertura` | Localidades atendidas |
| `/atendimento` | Canais de contato e acesso rápido |

Links antigos com âncora (`/#planos`, `/#cobertura`, `/#tvplay`, `/#apps`, `/#rural`, `/#contato`) redirecionam automaticamente para a rota nova equivalente.
```

- [ ] **Step 4: Verify**

Run: `npm run build`
Expected: succeeds

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: remove unused Vite template assets, write real README"
```

### Task 24: Full manual verification pass

**Files:** none (verification only)

- [ ] **Step 1: Full build + lint**

Run: `npm run build`
Expected: succeeds, prints the prerender summary line

Run: `npm run lint`
Expected: no errors (warnings about `react-hooks/exhaustive-deps` on the `useScrollReveal`/`useLegacyHashRedirect` effects are pre-existing style and acceptable; fix anything flagged as an actual error)

- [ ] **Step 2: Manual browser pass**

Run: `npm run preview`, then in a browser check:
- `/` — new Unifique-style home, mobile-launch hero, no Testimonials section anywhere on the site
- `/internet-fibra` — 6 plans, no "Promoção"/"a partir de"/strike-through price text anywhere
- `/movel` — 6 mobile plans, PLUS MÓVEL marked popular, no invented benefits
- `/vips-mais` — TV Play downloads, PlayHub apps + categories, DigiLivro block
- `/internet-rural`, `/cobertura`, `/atendimento` — render with header/footer and real content
- any unknown path (e.g. `/xyz`) — 404 page, and the HTTP response status is `404` (check via browser devtools Network tab)
- header dropdowns ("Para você", "Atendimento") open on hover/focus and every link resolves
- mobile viewport — hamburger opens the right-side sliding panel, not a top dropdown
- `/#planos`, `/#cobertura`, `/#tvplay`, `/#apps`, `/#rural`, `/#contato` — each redirects to its mapped route

- [ ] **Step 3: Report**

No commit for this task — it is a verification gate. If anything fails, fix it in the relevant earlier task's files and re-run Steps 1–2 before considering the plan complete.

---

## Self-Review Notes

- **Spec coverage:** every row of the "Mapa do site" table has a task (Tasks 14, 15, 16, 17, 18, 19, 20); the legacy hash redirects (Task 21), pré-renderização (Task 22), and limpeza (Task 23) sections of the spec are each covered by their own task; the "Dados centralizados" section maps 1:1 to Tasks 2–4.
- **Decisions applied:** Testimonials removed (Task 20), hero stat counters removed project-wide (Task 10), mobile plan cards show only name/GB/price (Tasks 6, 15), one single plan document (this file).
- **Known risk to watch during execution:** `react-router-dom/server`'s `StaticRouter` export path is correct for v6.x as pinned in Task 1; if a future `npm install` pulls a major version bump, re-check that import before Task 22.
