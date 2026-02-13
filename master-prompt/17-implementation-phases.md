# 17 — Implementation Phases: Micromanaged Task Breakdown

> Execute in strict order. Each task has a verification step. Do NOT skip ahead.

---

## PHASE 1: FOUNDATION + COLLEGE ENHANCEMENT
**Goal**: Build all shared infrastructure + enhance College to reference quality.

### Step 1.1: Backend Utilities (Build FIRST — everything depends on these)
```
☐ 1.1.1  Create utils/response.js                    → sendSuccess(), sendError()
          VERIFY: Import and use in one existing controller. Server starts.

☐ 1.1.2  Create utils/slug.js                        → generateSlug(), ensureUniqueSlug()
          VERIFY: Write a console.log test: generateSlug("IIT Delhi") === "iit-delhi"

☐ 1.1.3  Create utils/queryBuilder.js                → buildFilterQuery()
          VERIFY: Test with sample query params → correct Mongoose filter object

☐ 1.1.4  Create middleware/validate.js                → Base validation middleware
          VERIFY: Test with invalid body → returns 400 with field errors

☐ 1.1.5  Create controllers/baseController.js        → createCRUD factory
          VERIFY: Use it for an existing entity (e.g., Stream) and test all 5 ops

☐ 1.1.6  Update middleware/errorHandler.js            → Catch all error types
          VERIFY: Throw various errors → all caught and formatted correctly
```

### Step 1.2: Enhance College Model
```
☐ 1.2.1  Add ALL new fields to College.js            → admission, placement, cutOff, hostel,
          (see 03-database-college.md for full list)     scholarships, rankings, accreditations,
          VERIFY: Start server. No model errors.          approvals, campus, location, enhanced media

☐ 1.2.2  Add all indexes to College schema
          VERIFY: Check MongoDB index list: db.colleges.getIndexes()

☐ 1.2.3  Update collegeController.js to use baseController
          Plus add custom logic for:
            - Populate programs on getBySlug
            - Include review stats
            - Include similar colleges
          VERIFY: GET /api/colleges → returns data
          VERIFY: GET /api/colleges/:slug → returns full data with programs + reviews

☐ 1.2.4  Update collegeRoutes.js with all query param filters
          VERIFY: GET /api/colleges?ownership=Government&minRating=4 → filtered results

☐ 1.2.5  Update college seeders with ALL new fields
          VERIFY: Run seeder → check MongoDB: db.colleges.findOne() shows all fields
```

### Step 1.3: Review System
```
☐ 1.3.1  Create Review model (Review.js)             → Polymorphic schema
          VERIFY: Server starts. create a test review via MongoDB shell

☐ 1.3.2  Create reviewController.js                  → getReviews, submitReview,
                                                         markHelpful, approve, reject
          VERIFY: POST a review → check DB → approve it → check status

☐ 1.3.3  Create reviewRoutes.js                      → Public + admin routes
          VERIFY: POST /api/reviews/college/{id} → 201
          VERIFY: GET /api/reviews/college/{id} → returns approved reviews

☐ 1.3.4  Mount review routes in server.js
          VERIFY: All review endpoints respond
```

### Step 1.4: Search & Compare
```
☐ 1.4.1  Create searchController.js                  → suggest(), fullSearch()
          VERIFY: GET /api/search/suggest?q=iit → returns grouped results

☐ 1.4.2  Create compareController.js                 → compare()
          VERIFY: GET /api/compare?type=college&ids=id1,id2 → returns both

☐ 1.4.3  Create homepageController.js                → featured()
          VERIFY: GET /api/homepage/featured → returns all sections
```

### Step 1.5: Frontend Shared Components (Build BEFORE entity pages)
```
☐ 1.5.1  Create entityConfig.js                      → All entity config objects
          VERIFY: Import and log each config

☐ 1.5.2  Build EntityHeroHeader component             → Gallery + info + CTAs
          VERIFY: Render with mock college data → shows correctly

☐ 1.5.3  Build EntityTabNavigation                    → Sticky tabs with scroll
          VERIFY: Click tab → scrolls to section. Scroll → tab updates.

☐ 1.5.4  Build EntityOverview                         → About + highlights table
          VERIFY: Render with college config → shows college-specific fields

☐ 1.5.5  Build ReviewsSection + WriteReviewModal      → Rating display + form
          VERIFY: Displays ratings. Submit review → saved in DB.

☐ 1.5.6  Build DynamicFilterSidebar                   → Config-driven filters
          VERIFY: Render with college config → shows all college filters

☐ 1.5.7  Build EntityListCard                         → Generic listing card
          VERIFY: Render with college data → shows correct fields

☐ 1.5.8  Build GallerySection, FAQSection, ContactSidebar,
          QuickFactsSidebar, BreadcrumbNav, Pagination, SortControls
          VERIFY: Each component renders correctly with mock data

☐ 1.5.9  Build GlobalSearchBar                        → Search + auto-suggest
          VERIFY: Type → suggestions appear. Click → navigates.

☐ 1.5.10 Build CompareBar                             → Sticky bottom bar
          VERIFY: Select items → bar shows. Click Compare → navigates.
```

### Step 1.6: College Frontend Pages
```
☐ 1.6.1  Build AdmissionSection.jsx (college-specific)
          VERIFY: Shows process steps, dates, exams, eligibility

☐ 1.6.2  Build PlacementSection.jsx (college-specific)
          VERIFY: Shows stats cards, recruiters, year-wise trend

☐ 1.6.3  Build CutOffSection.jsx (college-specific)
          VERIFY: Year selector, exam tabs, category table

☐ 1.6.4  Build ScholarshipSection.jsx (college-specific)
          VERIFY: Shows scholarship cards/table

☐ 1.6.5  Update CollegeDetails.jsx                    → Use all shared + specific components
          VERIFY: Navigate to /college/iit-delhi → full page renders with ALL sections

☐ 1.6.6  Build/Update CollegeListingPage.jsx          → Filters + listing
          VERIFY: /colleges → shows list. Filters work. Pagination works.
```

### Step 1.7: Admin College Enhancement
```
☐ 1.7.1  Build shared MultiStepForm component
          VERIFY: Renders steps. Can navigate forward/back.

☐ 1.7.2  Build shared EntityListTable component
          VERIFY: Shows table with actions. Search/filter works.

☐ 1.7.3  Build shared DynamicMultiRowEditor component
          VERIFY: Add rows, delete rows, edit data.

☐ 1.7.4  Build shared MediaUploader component
          VERIFY: Upload image → shows preview → saves URL.

☐ 1.7.5  Add new form steps to CollegeForm             → Placements, CutOff, Scholarships,
                                                           Rankings, FAQ, SEO
          VERIFY: Create college with ALL fields → check DB → all saved

☐ 1.7.6  Build DashboardPage                          → Stats + recent activity
          VERIFY: Dashboard shows correct counts from API
```

### ✅ PHASE 1 QUALITY GATE
```
Before proceeding to Phase 2, ALL must pass:
☐ Server starts without errors
☐ All existing features still work (streams, courses, cities, states)
☐ College CRUD works with all new fields
☐ Reviews can be submitted and approved
☐ Search suggests results
☐ Compare returns data
☐ Homepage featured endpoint works
☐ All shared components render correctly
☐ College detail page loads with all sections
☐ College listing with filters works
☐ Admin can create/edit college with all steps
```

---

## PHASE 2: SCHOOLS
**Goal**: Add complete School entity using the shared infrastructure built in Phase 1.

```
☐ 2.1   Create School.js model with ALL fields        → (see 04-database-school.md)
         VERIFY: Server starts.

☐ 2.2   Create schoolController.js using baseController
         VERIFY: Can create a school via API

☐ 2.3   Create schoolRoutes.js + mount in server.js
         VERIFY: All CRUD endpoints respond

☐ 2.4   Create school seeder with 10+ realistic Indian schools
         VERIFY: Run seeder → data appears in DB with all fields

☐ 2.5   Create schoolConfig.js for frontend
         VERIFY: Config imports correctly

☐ 2.6   Build school-specific components:
         SchoolFees, SchoolAdmission, SchoolFacilities,
         SchoolResults, SchoolExtraCurricular
         VERIFY: Each component renders with mock data

☐ 2.7   Build SchoolDetails.jsx (detail page)
         → Uses shared: HeroHeader, TabNav, Overview, Reviews, Gallery, FAQ, Contact
         → Uses specific: Fees, Admission, Facilities, Results, ExtraCurricular
         VERIFY: /school/dps-dehradun → full page renders

☐ 2.8   Build SchoolListingPage.jsx
         → Uses shared: DynamicFilterSidebar, EntityListCard, Pagination, Sort
         VERIFY: /schools → list with filters + pagination

☐ 2.9   Build admin SchoolForm.jsx (9-step form)
         → Uses shared: MultiStepForm, DynamicMultiRowEditor, MediaUploader
         VERIFY: Create school in admin → appears on frontend

☐ 2.10  Build admin SchoolList.jsx
         → Uses shared: EntityListTable
         VERIFY: Table shows schools. Edit/delete works.

☐ 2.11  Update admin sidebar + routes for Schools
         VERIFY: Schools appears in sidebar. All routes work.

☐ 2.12  Update Homepage to show "Top Schools" section
         VERIFY: Homepage shows school cards

☐ 2.13  Update GlobalSearchBar to include schools
         VERIFY: Search for school → appears in suggestions

☐ 2.14  Update compare to support schools
         VERIFY: Compare 2 schools → table shows school attributes
```

### ✅ PHASE 2 QUALITY GATE
```
☐ All Phase 1 features still work (regression check)
☐ School CRUD fully works
☐ School detail page has all sections
☐ School listing with filters works
☐ Admin can create/edit schools with all steps
☐ Reviews work for schools
☐ Schools appear in search and homepage
```

---

## PHASE 3: COACHING CENTERS
**Goal**: Add complete CoachingCenter entity. Same pattern as Phase 2.

```
☐ 3.1   Create CoachingCenter.js model               → (see 05-database-coaching.md)
☐ 3.2   Create coachingController.js + routes + mount
☐ 3.3   Create coaching seeder (10+ centers)
☐ 3.4   Create coachingConfig.js
☐ 3.5   Build coaching-specific components:
         CoachingPrograms, CoachingFaculty, CoachingResults,
         CoachingBranches, CoachingSchedule
☐ 3.6   Build CoachingDetails.jsx (detail page)
☐ 3.7   Build CoachingListingPage.jsx (listing with filters)
☐ 3.8   Build admin CoachingForm.jsx (8-step form)
☐ 3.9   Build admin CoachingList.jsx + routes + sidebar
☐ 3.10  Update Homepage, Search, Compare for coaching

VERIFY after each: same pattern as Phase 2
```

### ✅ PHASE 3 QUALITY GATE (same checklist as Phase 2 but for coaching)

---

## PHASE 4: LIBRARIES + POLISH
**Goal**: Add Library entity + polish everything + production readiness.

### Step 4A: Libraries
```
☐ 4.1   Create Library.js model                      → (see 06-database-library.md)
☐ 4.2   Create libraryController.js + routes + mount
☐ 4.3   Create library seeder (10+ libraries)
☐ 4.4   Create libraryConfig.js
☐ 4.5   Build library-specific components:
         LibraryTiming, LibraryMembership, LibraryCollection,
         LibraryFacilities
☐ 4.6   Build LibraryDetails.jsx (detail page)
☐ 4.7   Build LibraryListingPage.jsx (listing with filters)
☐ 4.8   Build admin LibraryForm.jsx (7-step form)
☐ 4.9   Build admin LibraryList.jsx + routes + sidebar
☐ 4.10  Update Homepage, Search, Compare for libraries
```

### Step 4B: Polish & Cross-cutting
```
☐ 4.11  Compare Page — full implementation with type switch
☐ 4.12  Search Results Page — full implementation with type tabs
☐ 4.13  Homepage — all sections populated from API
☐ 4.14  Admin Reviews Dashboard — pending/approved/reported tabs
☐ 4.15  Master Data managers (Streams, Courses, Specializations, Cities, States)
☐ 4.16  Mobile responsiveness pass on ALL pages
☐ 4.17  Loading states (skeleton screens) on ALL pages
☐ 4.18  Error states (error boundaries, network error pages)
☐ 4.19  SEO: meta tags, structured data, sitemap
☐ 4.20  Performance: lazy loading images, route code-splitting
```

### ✅ PHASE 4 QUALITY GATE
```
☐ ALL entities work end-to-end (CRUD + detail + listing + filters)
☐ ALL review categories show correctly per entity type
☐ Compare works for all entity types
☐ Search returns all entity types
☐ Homepage shows all sections
☐ Admin can manage all entities
☐ All forms save all fields
☐ Mobile responsive on all pages
☐ Loading + error states everywhere
☐ No console errors
☐ No broken links or images
```
