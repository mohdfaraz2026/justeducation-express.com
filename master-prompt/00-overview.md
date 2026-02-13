# 00 — Project Overview & Development Philosophy

## What We're Building

**JustEducation** — A production-grade education discovery platform where students/parents can discover, compare, and review educational institutions across India. Think **Shiksha + CollegeDekho + JustDial** for education.

### 7 Entity Types

| Entity | Examples | Key Differentiator |
|--------|---------|-------------------|
| **Colleges** | IIT Delhi, BITS Pilani, VIT | Programs, Placements, CutOffs, Rankings |
| **Universities** | DU, JNU, Anna University | Same model as College with `institutionType: "University"` |
| **Schools** | DPS, KV, Ryan International | Board, Class Range, Results, Extra-Curricular |
| **Coaching Centers** | Allen, FIITJEE, Aakash | Exam Focus, Faculty, Branches, Results/Toppers |
| **Libraries** | Public Library, British Council | Membership Plans, Collection, Timing |
| **Study Abroad** _(future)_ | Leverage Edu, IDP | Country, University Partners, Visa |
| **Skill Institutes** _(future)_ | NIIT, Aptech | Certifications, Job Guarantee |

---

## Tech Stack

| Layer | Technology | Version | Port |
|-------|-----------|---------|------|
| **Frontend** | React + Vite + Tailwind CSS | React 19, Vite 7, Tailwind v4 | 5173 |
| **Backend** | Express + Mongoose + MongoDB | Express 4, Mongoose 8 | 5000 |
| **Admin Panel** | React + Vite + Tailwind CSS | React 19, Vite 7, Tailwind v4 | 5174 |
| **Database** | MongoDB | Latest | 27017 |

### Key Libraries

**Backend**: cors, helmet, morgan, jsonwebtoken, bcryptjs, multer, express-validator, dotenv, axios
**Frontend/Admin**: react-router-dom v7, axios, lucide-react, react-icons, react-helmet-async

### Project Root

```
c:\Office\just education\
├── frontend\       → Public-facing website
├── backend\        → REST API server
├── admin\          → Admin dashboard
├── PLATFORM_STRUCTURE.md  → Wireframe reference
└── master-prompt\  → This folder (implementation guide)
```

---

## Development Philosophy — 7 Principles

### 1. Reusability-First
Build ONE shared component and use it across ALL entity types. College detail header, School detail header, Coaching detail header — they ALL use the same `<EntityHeroHeader>` component with different config.

**Result**: Adding a new entity type = ~30% new code. 70% is immediately reused.

### 2. Bottom-Up Build Order
For every single feature, build in this EXACT order:

```
DATABASE MODEL → CONTROLLER → ROUTE → MOUNT IN SERVER → TEST API →
SEED DATA → ADMIN FORM → ADMIN LIST → FRONTEND DETAIL → FRONTEND LISTING → E2E TEST
```

**NEVER** jump to frontend before backend is confirmed working. **NEVER** build UI before seed data exists.

### 3. Factory Pattern
One `baseController.js` factory function handles ALL CRUD operations for ANY entity. Entity-specific controllers only add custom logic (like special populates or filters). New entity = call factory with new model.

### 4. Module Completion
Finish ONE entity type completely end-to-end (backend + admin + frontend + seed + test) before starting the next. Half-built modules create confusion and integration bugs.

### 5. Seeder Before UI
Always create a seeder with 10+ realistic sample records BEFORE building any UI. Design against real data, not empty states.

### 6. Convention Over Configuration
Same naming pattern, same folder structure, same file organization across every entity. If you see `features/colleges/pages/CollegeDetails.jsx`, you know `features/schools/pages/SchoolDetails.jsx` exists in the same structure.

### 7. Config-Driven Architecture
Filters, tabs, rating categories, form steps — ALL driven by config objects, not hardcoded per entity. One `entityConfig` object defines the entire behavior of an entity type.

---

## The Golden Rule

> **Build the SYSTEM, not the PAGES.**
>
> A reusable `<EntityDetailPage>` + config object = unlimited entity types with zero duplication.
> Hardcoded `<CollegePage>`, `<SchoolPage>`, `<CoachingPage>` = 3× work + 3× bugs + 3× maintenance.

---

## Environment Variables

```env
# Backend (.env)
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/justeducation
JWT_SECRET=your-secret-key
CLIENT_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174

# Frontend (.env)
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=JustEducation

# Admin (.env)
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=JustEducation Admin
```
