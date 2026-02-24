# Project Collabo — Build & Process Documentation

This document describes the step-by-step build process, design decisions, and how to verify and run the app. **Streamlit is not used**; the app is a Next.js 15 (App Router) web application.

---

## 1. Prerequisites & Setup

### Requirements
- Node.js 18+
- npm (or pnpm/yarn)
- SQLite (for Prisma; default)

### Initial Setup (one-time)
```bash
cd "project collabo"
npm install
npx prisma generate
npx prisma migrate dev
```

### Verify Step 1
- `node_modules` exists and no install errors.
- `prisma/schema.prisma` has been applied (e.g. `prisma/migrations` present).

---

## 2. Design System & Cursor Rules

The project follows Cursor rules in `.cursor/rules/`:

- **architecture.mdc** — Vertical-slice / feature-based structure (spirit applied to `app/` and `components/`).
- **react-typescript.mdc** — Function components, strict TypeScript, Zod at boundaries, accessibility.
- **tailwind.mdc** — Token-first styling, focus-visible, consistent spacing.
- **remotion.mdc** & **remotion-generator.mdc** — Deterministic Remotion compositions for demo video.
- **testing.mdc** — Behavior-focused tests, accessible queries (RTL).

### Design Tokens (implemented)
- **Primary**: `#0052cc` (Jira-style blue).
- **Spacing scale**: 4px base (e.g. 2, 3, 4, 5, 6, 8, 10, 12 in Tailwind units).
- **Typography**: 1–2 fonts (Geist Sans + Geist Mono) via `app/layout.tsx`.
- **Motion**: Subtle only (fade-in-up, hover transitions); no distracting animation.
- **Accessibility**: High contrast, `:focus-visible` outline, touch targets ≥ 44px where applicable.

---

## 3. Project Structure

```
app/
  layout.tsx          # Root layout (fonts, metadata)
  page.tsx            # Home → LandingPage
  globals.css         # Tailwind, tokens, animations
  (app)/              # App shell (sidebar + header)
    layout.tsx
    dashboard/
    search/
    reviews/
    ...
  api/
    health/
    search/
components/
  landing/
  layout/
  dashboard/
lib/
  prisma.ts
prisma/
  schema.prisma
remotion/             # Demo video (Remotion)
  Root.tsx
  compositions/
    project-collabo-demo/
```

---

## 4. Build Steps (Verification Order)

### Step 4.1 — Install & DB
```bash
npm install
npx prisma generate
npx prisma migrate dev
```
**Verify:** No errors; `.next` not required yet.

### Step 4.2 — Lint
```bash
npm run lint
```
**Verify:** No lint errors (fix any reported).

### Step 4.3 — Production Build
```bash
npm run build
```
**Verify:** Build completes; no TypeScript or build errors.

### Step 4.4 — Run Locally
```bash
npm run dev
```
- Open `http://localhost:3000` → landing page.
- Open `http://localhost:3000/dashboard` → app (sidebar + dashboard).
**Verify:** Landing and app load; navigation and sign-out work.

### Step 4.5 — Demo Video (Remotion)
See section 7 below. Remotion runs in a separate entry (not inside Next.js).
```bash
npx remotion studio remotion/Root.tsx
# or
npx remotion render remotion/Root.tsx ProjectCollaboDemo out/demo.mp4
```
**Verify:** Composition renders without errors and output video plays.

---

## 5. Landing Page

- **Goal:** Catchy, beautiful, professional.
- **Implementation:** Hero with gradient and soft blur orbs, clear headline and CTA, stats strip, feature grid with hover lift and staggered fade-in, bottom CTA, footer.
- **Motion:** `animate-fade-in-up` with delays; hover scale on primary buttons.
- **Responsive:** Stack and font sizes adapt; touch-friendly tap targets.

---

## 6. UI/UX (App Shell & Pages)

- **Shell:** Dark sidebar (`#172b4d`), blue primary, breadcrumb, Create button, global search, notifications, profile.
- **Content:** Light gray background (`#f4f5f7`), white cards, consistent borders and shadows.
- **Lists/Tables:** Jira-style issue list (e.g. Reviews: Key, Summary, Status, Assignee, Updated).
- **Accessibility:** Focus-visible rings, contrast, semantic HTML.
- **Responsiveness:** Flexible grid, responsive typography and spacing, bottom nav on mobile; experience should feel native on phone/tablet, not a squeezed desktop.

---

## 7. Demo Video (Remotion)

- **Location:** `remotion/` (see remotion rules).
- **Composition:** `ProjectCollaboDemo` — deterministic, schema-driven (Zod), no `Date.now()`/random in render.
- **Content:** Intro → product highlights (landing + app UI) → CTA.
- **Render:** After app is built and tested, render via CLI or Remotion Studio; output e.g. `out/demo.mp4`.

Full render instructions, Studio usage, and verification steps are in **`remotion/README.md`**.

---

## 8. Documentation References

- **This file:** Build and process.
- **.cursor/rules/** — Architecture, React/TS, Tailwind, Remotion, testing.
- **.snapshots/readme.md** — Snapshots directory purpose.
- **remotion/README.md** — Remotion usage and render commands.

---

## 9. Process Summary (What Was Done)

1. **Documentation:** BUILD.md (this file) and remotion/README.md created; process and verification steps documented.
2. **Design system:** Spacing scale and a11y tokens (e.g. `--touch-target: 44px`, `--color-primary`) added in `app/globals.css`; `prefers-reduced-motion` respected.
3. **Landing:** Catchy hero, gradient/blur, staggered fade-in, blue CTA buttons, touch-friendly min heights and focus-visible on key controls.
4. **UI/UX:** App uses Jira-style shell (dark sidebar, blue primary), consistent spacing, high-contrast text; layout is responsive with mobile bottom nav.
5. **Remotion:** Demo composition `ProjectCollaboDemo` added under `remotion/` (schema-driven, deterministic); scripts `remotion:studio` and `remotion:render` in package.json.
6. **No Streamlit:** Entire app is Next.js + React; no Streamlit interface.

---

## 10. Checklist Before Release

- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.
- [ ] Manual test: landing, dashboard, navigation, sign-out, key pages.
- [ ] Remotion composition renders and demo video is generated and verified.
- [ ] No Streamlit usage; all UI is Next.js + React.
