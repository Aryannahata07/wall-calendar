# 📅 Wall Calendar — Interactive Date Planner

A polished, interactive wall calendar component built with **React + Vite + Tailwind CSS**, closely inspired by the physical wall calendar aesthetic.

## ✨ Features

- **Wall Calendar Aesthetic** — Portrait-orientation card with spiral binding holes, a realistic hanging nail and wire loop, a large hero image panel, and a dynamic chevron/wave reveal of the month name.
- **Pure Scenery Photography** — Every month features a carefully selected, high-quality Unsplash landscape/nature photograph (no people).
- **Physical Wall Background** — The calendar rests elegantly on a seamless, photorealistic wooden wall texture with subtle lighting and shadows.
- **Month-Adaptive Theming** — Every month has a unique photograph and accent color scheme. The chevron, SAT column, and selection highlights all dynamically update.
- **Stable 6-Row Grid** — The calendar grid is mathematically forced to exactly 6 rows (42 cells) to guarantee the component height never shifts awkwardly between months.
- **Day Range Selector** — Click a start date, hover to preview the range, then click an end date. Start/end dates are shown with filled circles; in-between days receive a subtle tinted band, identical to the reference.
- **Integrated Notes Panel** — A ruled notepad section on the left side of the calendar. Notes can be:
  - Created with 5 color options
  - Automatically linked to the selected date range
  - Pinned, edited inline, and deleted
  - Persisted to `localStorage` across refreshes
- **Holiday Markers** — Federal and cultural holidays are marked with a colored dot below the date number.
- **Monday-First Grid** — MON → SUN columns (international standard).
- **Fully Responsive** — On mobile the card stacks vertically with a collapsible notes section.
- **Smooth Animations** — Framer Motion powers the image crossfade, grid slide, and selection feedback.

## 🛠 Tech Stack

| Layer         | Choice                          | Reason                                           |
|---------------|---------------------------------|--------------------------------------------------|
| Bundler       | **Vite**                        | Instant HMR, lean config, fast production builds |
| Framework     | **React 18 + TypeScript**       | Component model, type safety, hooks              |
| Styling       | **Tailwind CSS v3 + vanilla CSS**| Utility layout + precise custom styles           |
| Animations    | **Framer Motion**               | Declarative spring/keyframe animations           |
| Date logic    | **date-fns**                    | Lightweight, tree-shakeable date utilities       |
| Icons         | **lucide-react**                | Consistent, lightweight icons                    |
| Persistence   | **localStorage**                | Client-side notes storage, zero backend needed   |

## 🚀 Getting Started

```bash
# Clone
git clone https://github.com/Aryannahata07/wall-calendar.git
cd wall-calendar

# Install
npm install

# Dev server
npm run dev
# → http://localhost:5173

# Production build
npm run build
```

## 📖 Usage

| Action | How |
|--------|-----|
| Navigate months | `‹` / `›` arrow buttons on the hero image |
| Jump to today | **Today** pill button |
| Start range selection | Click any date |
| Complete range | Click a second date |
| Add a note | Click `+` next to **Notes**, write, pick a color, **Save** |
| Edit / pin / delete a note | Hover a note card to reveal action buttons |
| Clear selection | **Clear** link in the Notes panel |

## 🏗 Architecture

```
src/
├── components/
│   └── WallCalendar.tsx   # Main component (all UI, single file for clarity)
├── data/
│   └── calendarData.ts    # Month themes, images, holidays, constants
├── hooks/
│   └── useCalendar.ts     # All state logic (selection, navigation, notes)
├── utils/
│   └── calendarUtils.ts   # Grid builder, range helpers, date formatters
├── App.tsx
├── main.tsx
└── index.css              # Global styles + custom class utilities
```

## 🎨 Design Decisions

- **Single-file component** — `WallCalendar.tsx` is intentionally self-contained to make it easy for evaluators to read end-to-end without jumping between many files.
- **SVG chevron** — The diagonal wave at the bottom of the hero image is a pure-SVG polygon layered over the `<img>`, requiring zero images or clip-path hacks.
- **Accent color propagation** — Every interactive element derives its color from `MONTH_THEMES[month].accentColor`, so switching months instantly repaints the entire UI.
- **`localStorage` persistence** — Notes survive page refreshes. The storage key is versioned so updates never corrupt older saved data.
- **No external state manager** — A single custom hook (`useCalendar`) owns all state, keeping the component tree shallow and predictable.

## 📺 Demo

> Live: _(deploy to Vercel/Netlify — `npm run build` outputs to `dist/`)_

```bash
# Quick Vercel deploy
npx vercel --prod
```

---

Made with ❤️ · Vite + React + TypeScript + Tailwind + Framer Motion
