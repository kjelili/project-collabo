# Remotion — Project Collabo Demo Video

This folder contains the **Remotion** composition for the Project Collabo demo video. It follows the Cursor rules in `.cursor/rules/remotion.mdc` and `remotion-generator.mdc`: deterministic, schema-driven (Zod), no `Date.now()` or `Math.random()` in render.

## Structure

- **Root.tsx** — Registers the `ProjectCollaboDemo` composition (default export for Remotion CLI).
- **compositions/project-collabo-demo/**
  - **Main.tsx** — Composition entry (Intro → Body → Outro sequences).
  - **schema.ts** — Zod schema, default props, `calculateMetadata`.
  - **constants.ts** — FPS, dimensions, z-index tiers.
  - **scenes/Intro.tsx** — Intro scene with fade-in and title/subtitle.
  - **index.ts** — Public exports.

## Prerequisites

- Remotion and related packages are in `package.json` (remotion, @remotion/cli, @remotion/bundler, @remotion/renderer).
- Run `npm install` from the project root.

**Note:** Remotion 4 targets React 18. If you use React 19 in the Next.js app, you may see peer warnings. The Remotion entry is separate from the Next.js app; you can run Remotion Studio and render from this repo, or copy the `remotion/` folder into a dedicated Remotion project with React 18.

## Commands (from project root)

### Open Remotion Studio (preview + scrub timeline)
```bash
npm run remotion:studio
```
Or:
```bash
npx remotion studio remotion/Root.tsx
```

### Render demo video to file
```bash
npm run remotion:render
```
Or:
```bash
npx remotion render remotion/Root.tsx ProjectCollaboDemo out/demo.mp4
```

Output is written to **out/demo.mp4** (create `out/` if it doesn’t exist).

### Optional: specify props
You can override default props (e.g. `durationInFrames`) via a props file:
```bash
npx remotion render remotion/Root.tsx ProjectCollaboDemo out/demo.mp4 --props=remotion/props.json
```
Where `remotion/props.json` contains valid JSON matching the schema (e.g. `{"title":"Project Collabo","subtitle":"...","durationInFrames":300}`).

## Verification

1. **Studio:** Run `npm run remotion:studio`, select composition `ProjectCollaboDemo`, press Play. Intro → body → outro should play without errors.
2. **Render:** Run `npm run remotion:render`. After it finishes, open `out/demo.mp4` and confirm the video plays and matches the composition.

## When to generate the demo video

Per your requirements: generate the demo video **after** the app build is completed, tested, and verified. Suggested order:

1. `npm run build` (Next.js) — passes.
2. Manual test of landing and app (dashboard, navigation, sign-out).
3. Run `npm run remotion:render` and verify `out/demo.mp4`.
