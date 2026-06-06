# KhelOS Design System

This document is the canonical design reference for the KhelOS Elite Dashboard.
All components, layouts, and tokens must follow these guidelines.

---

## 1. Product Identity

**Name**: KhelOS — The world's first AI-powered Digital Operating System for Sports.
**Audience**: Athletes (grassroots to elite), coaches, talent scouts, federations.
**Voice**: Technical, premium, futuristic, trustworthy. Inspired by Bloomberg Terminal
meets Strava. We use monospaced "ledger" typography for data and a clean sans-serif
for narrative copy.

**Core principles**:
1. **Ledger-first**: Every number is verifiable, every action is logged.
2. **Glanceable density**: Show 6+ data points in a single card without crowding.
3. **Real-time proof**: Streams, pulses, and live-status badges are encouraged.
4. **Dark + light contrast**: Sidebar is deep indigo-black; content area is light.
5. **Mobile-first responsive**: Every layout must work from 360px upward.

---

## 2. Color Tokens (Tailwind v4 `@theme`)

All colors are bound via CSS variables in `src/index.css`. **Do not invent colors
outside this palette.** When you need a tint/shade not listed, pick the closest
existing token.

### Brand
| Token | Hex | Use |
|---|---|---|
| `indigo-50` … `indigo-950` | default scale | Primary brand, CTAs, active nav |
| `purple-500/600/700` | default | AI modules, secondary accent |
| `rose-500/600` | default | Destructive, alerts, like actions |
| `emerald-500/600` | default | Verified, success, ready states |
| `amber-400/500/600` | default | Gold medals, warnings, premium |
| `cyan-500`, `sky-400/500` | default | Cool accent, hydration |
| `orange-500/600` | default | Streaks, hot activity |
| `slate-50` … `slate-950` | default scale | Neutrals, text, borders |

### Surfaces
- App background: `bg-slate-50` (light) / `bg-[#0d0b18]` (sidebar dark)
- Card surface: `bg-white` with `border-slate-200`
- Subtle inset: `bg-slate-50/70` (used for grouped form rows)
- Glass / elevated: `bg-slate-900` → `bg-indigo-950` gradients
- Sidebar dark: `#0d0b18` base, `#1e1c31` border, `white/5` inner panels

### Text contrast rules
- Primary text on white: `text-slate-900` (headings), `text-slate-700` (body)
- Secondary text: `text-slate-500`
- Tertiary / labels: `text-slate-400`
- On dark surfaces: `text-white`, `text-slate-300`, `text-indigo-300` (accent)

### Status
- Verified: `bg-emerald-50 text-emerald-700 border-emerald-200`
- Warning: `bg-amber-50 text-amber-700 border-amber-200`
- Danger: `bg-rose-50 text-rose-700 border-rose-200`
- Info: `bg-indigo-50 text-indigo-700 border-indigo-200`
- AI badge: `bg-purple-50 text-purple-700 border-purple-200`

---

## 3. Typography

| Role | Class | Notes |
|---|---|---|
| Display / h1 | `text-2xl sm:text-3xl font-black tracking-tight` | Hero, page titles |
| Section h2 | `text-lg font-black text-slate-900` | Tab headers |
| Card title | `text-sm font-bold text-slate-800` | Component titles |
| Body | `text-xs text-slate-600 font-medium` | Default paragraph |
| Label / mono | `text-[10px] uppercase font-mono tracking-wider text-slate-400` | Tags, eyebrows |
| Numeric data | `font-mono font-black` | Times, scores, counts |
| Quote / advice | `text-[11px] text-slate-300 leading-relaxed font-sans` | Coach tips |

**Font families** (defined in `index.css`):
- Sans: Inter
- Mono: JetBrains Mono
- Display: Space Grotesk

Use `font-sans` (default), `font-mono`, `font-display` to switch.

---

## 4. Spacing, Radius, Shadows

- Spacing scale: default Tailwind (`p-1 … p-12`, `gap-2 … gap-6`). Avoid
  arbitrary `p-3.5` / `p-4.5`; use `p-3` / `p-4` and add `space-y-1` instead.
- Radii: prefer `rounded-xl` (12px), `rounded-2xl` (16px), `rounded-3xl` (24px).
  Avoid `rounded-3xs` / `rounded-2xs` — they don't exist.
- Shadows:
  - Card: `shadow-sm`
  - Hover lift: `shadow-md`
  - Modal: `shadow-2xl`
  - **Never** use `shadow-3xs` (non-existent). Use `shadow-xs` if needed.

---

## 5. Layout Primitives

### Sidebar
- Width: `w-[270px]` on desktop (`lg:`+), drawer on mobile (`<lg`).
- Sticky: `sticky top-0 h-screen overflow-y-auto`.
- Active item: `bg-indigo-600 text-white` (no double-color overlay).
- Hidden: `hidden lg:flex` on desktop aside, drawer under `lg:hidden`.

### Top bar
- Search: `flex-1 max-w-[620px]`.
- Action group: 40×40 square buttons, 12px radius.
- Mobile: hamburger replaces sidebar; profile chip becomes compact.

### Bento grid
- Stat row: `grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5`.
- 3-col content: `grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr]`.
- Cards: `rounded-2xl bg-white border border-slate-200 p-5`.

### Floating action button
- Bottom-right, `fixed bottom-6 right-6 z-40`.
- Pill shape, gradient (amber→rose→pink) only for primary creation CTAs.

---

## 6. Responsive Breakpoints

| Breakpoint | Min-width | Target |
|---|---|---|
| (default) | 0 | Mobile portrait — single column |
| `sm` | 640 | Large phone / phablet |
| `md` | 768 | Tablet — 2-col where useful |
| `lg` | 1024 | Small laptop — sidebar appears |
| `xl` | 1280 | Desktop — full bento |
| `2xl` | 1536 | Wide — content max-w centered |

**Rules**:
- Use `grid-cols-1` by default, then `md:grid-cols-2`, then `lg:grid-cols-3/4/6`.
- Tables must wrap in `overflow-x-auto` containers.
- Modals must use `p-4` and `max-w-*` with `w-full` to be mobile-friendly.
- All images use `object-cover` and have aspect ratio containers.

---

## 7. Component Contracts

Every component must:
1. Accept typed `Props` (no `any`).
2. Be `export default function ComponentName({...}: Props)`.
3. Wrap content in a single root `<div>` with `id` for testing.
4. Use semantic Tailwind tokens from §2–§4.
5. Be fully responsive per §6.
6. Emit log events via `onAddLog` callback (where state-changing).
7. Never hardcode `Lorem ipsum`. Use real, contextual copy.

---

## 8. Motion

Use `motion/react` for entrance/exit. Durations: 150–250ms.
- Card hover: `hover:shadow-md hover:-translate-y-0.5 transition-all duration-200`.
- Tab change: `AnimatePresence mode="wait"`.
- Modal: `initial scale: 0.95 → animate scale: 1, opacity 1`.

---

## 9. Accessibility

- Every interactive element must be a `<button>` or `<a>` (no divs with onClick).
- Icon-only buttons: add `aria-label` or `title`.
- Color is never the only signal (pair with icon + text).
- Focus rings: leave default (don't `outline-none` without replacement).

---

## 10. Forbidden Patterns (will fail review)

- ❌ `bg-slate-805`, `text-slate-650`, `text-indigo-650` (non-existent scales)
- ❌ `shadow-3xs`, `rounded-3xs`, `rounded-2xs` (non-existent)
- ❌ `text-md` (use `text-base` or `text-lg`)
- ❌ `hover:scale-102`, `hover:scale-103` (use `hover:scale-105`)
- ❌ `bg-amber-55 bg-amber-50` (duplicate conflicting classes)
- ❌ `backdrop-blur-3xs` (use `backdrop-blur-sm` or `backdrop-blur`)
- ❌ Lorem ipsum, placeholder names, fake addresses
- ❌ Inline `style` for values achievable with Tailwind classes
- ❌ `<div onClick={...}>` without keyboard handler

If a layout requires a value not in the design system, **add it to §2–§6 first**,
then implement.
