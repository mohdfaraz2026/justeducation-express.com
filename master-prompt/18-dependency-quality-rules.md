# 18 — Dependency Graph, Quality Rules & Critical Information

---

## Dependency Graph: What Blocks What

```
LAYER 0 (No dependencies — build FIRST):
  └── utils/response.js
  └── utils/slug.js
  └── utils/queryBuilder.js
  └── middleware/errorHandler.js update
  └── middleware/validate.js

LAYER 1 (Depends on Layer 0):
  └── controllers/baseController.js (uses response, slug, queryBuilder)

LAYER 2 (Depends on Layer 1):
  ┌── College.js model enhancement (no code dependency, but must exist before controller update)
  └── collegeController.js update (uses baseController)
  └── Review.js model
  └── reviewController.js (uses baseController)
  └── searchController.js (queries multiple models)
  └── compareController.js (queries multiple models)
  └── homepageController.js

LAYER 3 (Depends on Layer 2 backend being complete):
  ┌── Frontend entityConfig.js (needs API routes to exist)
  ├── Shared components (needs config + API)
  └── Entity-specific components

LAYER 4 (Depends on Layer 3):
  └── Entity detail + listing pages (compose shared + specific components)

LAYER 5 (Depends on Layer 4):
  └── Search, Compare, Homepage sections
```

### Parallelization Opportunities

```
CAN run in parallel:
  ✅ All Layer 0 utilities (no dependencies on each other)
  ✅ School model + Coaching model + Library model (after Layer 1 is done)
  ✅ School components + School listing page (after school backend done)
  ✅ Admin form steps for different entities (after shared admin components done)
  ✅ Frontend components for entities (after backend routes exist for that entity)

MUST run sequentially:
  ❌ baseController.js → entity controllers (factory must exist first)
  ❌ Entity model → entity controller → entity routes → entity seeder
  ❌ Shared frontend components → entity pages (pages compose shared components)
  ❌ MultiStepForm → entity admin forms (forms use MultiStepForm wrapper)
```

---

## 10 Critical Rules (Non-negotiables)

### Rule 1: ONE MODEL PER FILE
```
NEVER put two Mongoose models in one file.
✅ models/College.js, models/School.js
❌ models/index.js with College + School + CoachingCenter
```

### Rule 2: ALWAYS USE THE BASE CONTROLLER FACTORY
```
Every entity controller MUST extend baseController.createCRUD()
Add custom methods only when standard CRUD is insufficient.
✅ const baseOps = createCRUD(School, 'School', options);
❌ Manually writing getAll, getById, create, update, delete per controller
```

### Rule 3: ENTITY CONFIG DRIVES EVERYTHING
```
Shared components must NEVER hardcode entity-specific values.
All entity-specific behavior comes from config objects.
✅ config.ratingCategories.map(cat => ...)
❌ if (entityType === 'college') { show placements } else if (entityType === 'school') { ... }
```

### Rule 4: SLUG IS THE PUBLIC IDENTIFIER
```
Frontend URLs use slugs, NEVER MongoDB _ids.
API detail endpoints accept slugs.
✅ /college/iit-delhi → getBySlug('iit-delhi')
❌ /college/65f4a1b2c3d4e5f6a7b8c9d0
```

### Rule 5: ALL API RESPONSES USE STANDARD FORMAT
```
Always use sendSuccess() and sendError() from utils/response.js
✅ sendSuccess(res, data, 'Colleges fetched', 200, pagination)
❌ res.json({ colleges: data })
```

### Rule 6: VALIDATION BEFORE DATABASE
```
Express-validator middleware runs BEFORE controller logic.
Don't catch validation in controllers.
✅ router.post('/', protect, validateSchool, controller.create)
❌ if (!req.body.name) { return res.status(400)... }
```

### Rule 7: REVIEWS ARE MODERATED
```
Every review must go through admin approval.
No review is public until status.isApproved = true.
Frontend ONLY queries approved reviews.
```

### Rule 8: FILTERS SYNC WITH URL
```
Every filter change updates URL query params.
Page load reads URL params → applies as filters.
This makes filtered pages shareable and bookmarkable.
✅ /colleges?streamId=xxx&cityId=yyy&minRating=4
```

### Rule 9: MOBILE-FIRST RESPONSIVE
```
All frontend pages must work on mobile (375px+).
Key mobile adaptations:
  - Filter sidebar → bottom sheet
  - Gallery → horizontal swipe carousel
  - Compare table → stacked cards
  - Sticky apply bar → bottom CTA
  - Tab navigation → horizontal scroll
```

### Rule 10: TEST EACH STEP BEFORE MOVING ON
```
After every file creation:
  1. Server starts without errors
  2. API endpoint returns correct response
  3. Frontend component renders without console errors
  4. Data flows correctly from DB → API → Frontend
Never "batch implement" multiple files and test at the end.
```

---

## Data Flow Verification Checklist

Every entity must pass this complete flow test before moving to the next:

```
1. ☐ Admin creates entity via admin form
2. ☐ Data saved correctly in MongoDB (check all fields)
3. ☐ API returns entity in listing: GET /api/{entities}
4. ☐ API returns entity detail: GET /api/{entities}/:slug
5. ☐ Frontend listing page shows entity with correct data
6. ☐ Frontend detail page shows ALL sections with data
7. ☐ Filters on listing page work correctly
8. ☐ Pagination works
9. ☐ Sort options work
10.☐ User can submit a review for this entity
11.☐ Admin can approve/reject the review
12.☐ Approved review appears on detail page
13.☐ Entity appears in search suggestions
14.☐ Entity can be added to compare
15.☐ Entity appears on homepage (if featured)
```

---

## Common Pitfalls to AVOID

```
❌ Using res.send() instead of sendSuccess/sendError
❌ Forgetting to add { timestamps: true } to schema
❌ Not populating references (cityId shows ObjectId instead of city name)
❌ Hardcoding port numbers (use process.env.PORT)
❌ Not handling loading states (blank page while data fetches)
❌ Not handling error states (white screen on API failure)
❌ Forgetting CORS headers for frontend → backend calls
❌ Forgetting to register new routes in server.js
❌ Using _id in URLs instead of slugs
❌ Not adding isActive filter to public queries (showing draft entries)
❌ Forgetting to add the new entity to search query
❌ Not updating the aggregated rating when new review is approved
❌ Missing error boundaries in React components
❌ Uploading images without size/type validation
❌ Not escaping user input in search queries (injection risk)
```

---

## File Reference Quick Index

When implementing, cross-reference these files:

| Topic | File |
|-------|------|
| Project overview & philosophy | `00-overview.md` |
| How systems interlink | `01-architecture.md` |
| Complete folder structure | `02-folder-structure.md` |
| College schema | `03-database-college.md` |
| School schema | `04-database-school.md` |
| Coaching schema | `05-database-coaching.md` |
| Library schema | `06-database-library.md` |
| Stream, Course, Review, etc. | `07-database-shared.md` |
| All API endpoints | `08-api-routes.md` |
| Controller factory & utils | `09-backend-patterns.md` |
| Shared frontend components | `10-frontend-shared.md` |
| College frontend | `11-frontend-college.md` |
| School frontend | `12-frontend-school.md` |
| Coaching frontend | `13-frontend-coaching.md` |
| Library, Compare, Search, Home | `14-frontend-library-and-features.md` |
| Admin panel structure | `15-admin-panel.md` |
| Design system & SEO | `16-design-seo-env.md` |
| Phases & task breakdown | `17-implementation-phases.md` |
| Rules & dependencies | `18-dependency-quality-rules.md` (this file) |
