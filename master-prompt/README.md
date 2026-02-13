# 🎓 JustEducation — Master Prompt Collection

> **19 focused prompt files** covering every aspect of the platform. Feed them to any AI or developer in order.

## How to Use

1. **Start with `00-overview.md`** — understand the project, philosophy, and golden rules
2. **Read `01-architecture.md`** — learn how all 3 apps interlink
3. **Reference schema files** (`03-07`) when building backend models
4. **Reference frontend files** (`10-14`) when building React components
5. **Follow `17-implementation-phases.md`** — execute tasks in strict order
6. **Obey `18-dependency-quality-rules.md`** — never skip rules

---

## 📁 File Index

| # | File | What It Covers | Size Focus |
|---|------|---------------|------------|
| 00 | [00-overview.md](./00-overview.md) | Project setup, tech stack, 7 dev principles, golden rule, 11-step feature flow | Project foundation |
| 01 | [01-architecture.md](./01-architecture.md) | Data flow, service layer, entity config system, controller factory, storage, auth, API response format | System interlinking |
| 02 | [02-folder-structure.md](./02-folder-structure.md) | Complete folder tree for backend + frontend + admin with ✅/🆕 markers + naming conventions | What exists vs what to create |
| 03 | [03-database-college.md](./03-database-college.md) | College schema (ALL fields: placement, admission, cutoff, hostel, scholarships, rankings) + CollegeProgram | Most complex entity |
| 04 | [04-database-school.md](./04-database-school.md) | School schema (board, class-wise fees, facilities checkboxes, results/toppers, extracurricular) | Schools differ from colleges |
| 05 | [05-database-coaching.md](./05-database-coaching.md) | CoachingCenter schema (exam focus, programs, faculty profiles, results/toppers, branches) | Multi-branch coaching |
| 06 | [06-database-library.md](./06-database-library.md) | Library schema (membership plans, collection, timing, facilities) | Library-specific features |
| 07 | [07-database-shared.md](./07-database-shared.md) | Stream, Course, Specialization, Review (polymorphic), Admin, City, State, Exam models | Shared infrastructure |
| 08 | [08-api-routes.md](./08-api-routes.md) | Every API endpoint with HTTP method, query params, request body, response shape | Complete API map |
| 09 | [09-backend-patterns.md](./09-backend-patterns.md) | Controller factory, route pattern, response helpers, slug util, query builder, middleware, seeders | Backend reusability |
| 10 | [10-frontend-shared.md](./10-frontend-shared.md) | 14 shared components: HeroHeader, TabNav, Overview, Reviews, Filters, Cards, Search, Compare, etc. | Build once, use everywhere |
| 11 | [11-frontend-college.md](./11-frontend-college.md) | College detail page layout, college-specific components, listing page, entity config | Reference implementation |
| 12 | [12-frontend-school.md](./12-frontend-school.md) | School detail page, school-specific components, listing page, entity config | School frontend |
| 13 | [13-frontend-coaching.md](./13-frontend-coaching.md) | Coaching detail page, coaching-specific components (programs, faculty, results, branches), config | Coaching frontend |
| 14 | [14-frontend-library-and-features.md](./14-frontend-library-and-features.md) | Library frontend + Compare page + Global Search + Homepage layout + App.jsx routes | Features + cross-cutting |
| 15 | [15-admin-panel.md](./15-admin-panel.md) | Admin routes, sidebar, dashboard, shared components, form steps for ALL 4 entities, reviews admin | Complete admin panel |
| 16 | [16-design-seo-env.md](./16-design-seo-env.md) | Color palette, typography, spacing, component patterns, animations, SEO strategy, env variables | Visual design + config |
| 17 | [17-implementation-phases.md](./17-implementation-phases.md) | 4 phases with individual tasks + verification steps + quality gates | Execution order |
| 18 | [18-dependency-quality-rules.md](./18-dependency-quality-rules.md) | Dependency graph, 10 critical rules, data flow checklist, pitfalls, file reference index | Guard rails |

---

## Quick Start for AI/Developer

```
"I'm building JustEducation, an education discovery platform.
Read the master-prompt folder files in order (00 → 18).
Start with Phase 1. Follow every step. Verify before moving on.
Never skip the quality gates."
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite + Tailwind CSS |
| Admin | React + Vite + Tailwind CSS |
| Backend | Node.js + Express + MongoDB/Mongoose |
| Auth | JWT (admin only) |
| Storage | Local disk → `/storage/{entity}/` |
| Deployment | Vercel (frontend/admin) + Railway/Render (backend) |
