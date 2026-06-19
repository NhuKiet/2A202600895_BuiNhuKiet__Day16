# VinLifeSkill — Product Requirements (PRD)

## Original problem statement
Build the STUDENT role dashboard for VinLifeSkill, matching the existing app's
blue-white style (with green/orange accents). Reuse the robot mascot from the
login page. Fully responsive and clean.

Sections required:
- Top header (logo + user identity + logout)
- Hero banner (mascot, greeting, circular progress ring)
- 3 stat cards (assigned / completed / in-progress)
- "Hoạt động của tôi" — responsive grid of activity cards with status accent,
  class badge, status pill, title, teacher, skill chip, progress bar, action button.

## User personas
- Học sinh (Student) — primary persona for this dashboard.

## Architecture
- Frontend-only static dashboard (React 19 + CRACO + Tailwind + shadcn/ui).
- Backend (FastAPI + MongoDB) untouched — boilerplate route `GET /api/` only.
- Data is mocked in `src/pages/StudentDashboard.jsx`.

## Files implemented (2026-12)
- `src/App.js` — single route `/` → `StudentDashboard`.
- `src/pages/StudentDashboard.jsx` — full page (header, hero, stats, activities).
- `src/components/RobotMascot.jsx` — reusable inline SVG mascot.
- `src/components/VinLifeSkillLogo.jsx` — reusable logo lockup.
- `src/constants/testIds/student.js` — exhaustive data-testid registry.
- `src/index.css` — Be Vietnam Pro font + Tailwind tokens.
- `public/index.html` — page title.

## What's been implemented (2026-12)
- Top header with VinLifeSkillLogo, gradient avatar (NA), name "Nguyễn An",
  role "Học sinh", logout icon button.
- Hero banner with blue→green gradient, robot mascot, greeting, subtitle,
  glass-style progress card with animated circular ring (30%, 3/10 tình huống).
- Three stat cards: Nhiệm vụ được giao (4, blue), Đã hoàn thành (1, green),
  Đang thực hiện (1, amber). Stats computed from activity list.
- Activity grid (1 / 2 / 3 cols responsive) with 4 mocked activities matching
  the screenshot: class badge, status pill, title, teacher, skill chip,
  progress bar, contextual action button ("Trò chuyện với AI" or "Xem lại").
- All interactive + critical informational elements tagged with `data-testid`.

## Prioritized backlog
### P1 — Next phase
- Login page reusing `RobotMascot` + auth flow (JWT or Emergent Google Auth).
- Real backend models: User, Class, Assignment, Activity, Scenario, ChatSession.
- Wire "Trò chuyện với AI" to an LLM chat screen (Emergent Universal Key).

### P2
- Teacher dashboard (assign activities, view student progress).
- Scenario authoring + grading.
- Notifications & due-date reminders.
