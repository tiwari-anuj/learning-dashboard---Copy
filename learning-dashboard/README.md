# LearnOS — Next-Gen Student Dashboard

A high-fidelity, animated student dashboard built with Next.js App Router, Supabase, Tailwind CSS v4, and Framer Motion.

---

## Tech Stack

| Tool | Version | Role |
|---|---|---|
| Next.js | 16 | Framework (App Router) |
| React | 19 | UI library |
| Supabase | 2.x | PostgreSQL BaaS |
| Tailwind CSS | 4 | Utility-first styling |
| Framer Motion | 12 | Animations |
| Lucide React | Latest | Icons |
| TypeScript | 5 | Type safety |

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/your-username/learning-dashboard
cd learning-dashboard
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Run this SQL in the Supabase SQL editor:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamptz default now()
);

-- Seed data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Layers'),
  ('TypeScript Mastery', 48, 'Code2'),
  ('System Design Fundamentals', 91, 'Network'),
  ('CSS Architecture', 33, 'Palette');
```

3. Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Architecture Decisions

### Server / Client Component Split

The dashboard uses a deliberate split between Server and Client Components:

| Component | Type | Why |
|---|---|---|
| `app/page.tsx` | Server | Renders the shell, passes static data |
| `CoursesSection` | Server (async) | Fetches from Supabase securely on the server — no API key exposure |
| `HeroTile`, `ActivityTile`, `StatsTile` | Client | Require Framer Motion animations (`'use client'`) |
| `CourseCard` | Client | `useInView` hook for scroll-triggered progress bar animation |
| `Sidebar`, `MobileNav` | Client | Interactive state (active item, collapsed) |
| `BentoGrid`, `BentoCard` | Client | Framer Motion stagger container + spring hover |

The `SUPABASE_SERVICE_ROLE_KEY` is only accessed inside `CoursesSection` (a Server Component), so it is never sent to the browser. If the env var is missing, the app gracefully falls back to static seed data.

### Animation Strategy (Zero Layout Shifts)

All animations use **only `transform` and `opacity`** — never `width`, `height`, `top`, `left`, or `margin`. This satisfies the CLS (Cumulative Layout Shift) requirement:

- **Staggered entrance**: `BentoGrid` uses `staggerChildren: 0.08` in its `variants`; each `BentoCard` wraps children in `motion.article` with `y: 24 → 0` + `opacity: 0 → 1`
- **Hover elevation**: `whileHover={{ scale: 1.015 }}` with `type: 'spring', stiffness: 300, damping: 20`
- **Progress bars**: animate `scaleX` via `width` on a pre-measured track — contained inside `overflow-hidden` so no reflow
- **Sidebar active pill**: `layoutId="nav-active-pill"` enables FLIP-based layout animation

### Suspense / Loading States

`CoursesSection` is wrapped in `<Suspense fallback={<CoursesSkeleton />}>` in `page.tsx`. While the server awaits the Supabase query, React streams the skeleton. The skeleton uses a CSS `shimmer` keyframe animation (background-position sweep) — hardware-accelerated, no JS.

### Responsive Design

- **Mobile (<768px)**: Single-column grid, sidebar replaced by fixed bottom nav bar
- **Tablet (768–1024px)**: 2-column grid, sidebar collapses to icon-only via animated `width` spring
- **Desktop (>1024px)**: 4-column grid, full sidebar

---

## Deployment (Vercel)

1. Push to a public GitHub repo
2. Import into [Vercel](https://vercel.com)
3. Add the three env vars from `.env.example` under **Project → Settings → Environment Variables**
4. Deploy

---

## Challenges

- **Tailwind v4 + `@theme`**: v4 moves away from `tailwind.config.js` entirely. All design tokens (colors, fonts) live in `globals.css` under `@theme {}`. This took adjustment but keeps theming co-located with styles.
- **Dynamic Lucide icons from DB strings**: `icon_name` is a plain string (e.g. `"Layers"`). Rather than a manual switch, `CourseCard` accesses the `lucide-react` namespace object dynamically and falls back to `BookOpen` for unknown names.
- **Server Component + Framer Motion**: Framer Motion components must be client-side. The solution is to keep the async data-fetching (`CoursesSection`) as a Server Component, then pass the fetched `Course` data as props into the client `CourseCard`.
