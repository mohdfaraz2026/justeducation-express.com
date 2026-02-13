# 02 — Complete Folder Structure (All 3 Applications)

## Backend Structure

```
backend/
├── server.js                              → Entry point, middleware setup, route mounting
├── package.json                           → Dependencies & scripts
├── .env                                   → Environment variables
│
├── src/
│   ├── config/
│   │   └── database.js                    → MongoDB connection (mongoose.connect)
│   │
│   ├── models/                            → Mongoose schemas (1 file per entity)
│   │   ├── Stream.js                      → ✅ Exists
│   │   ├── Course.js                      → ✅ Exists
│   │   ├── Specialization.js              → ✅ Exists
│   │   ├── College.js                     → ✅ Exists (ENHANCE with new fields)
│   │   ├── CollegeProgram.js              → ✅ Exists
│   │   ├── City.js                        → ✅ Exists
│   │   ├── State.js                       → ✅ Exists
│   │   ├── Admin.js                       → ✅ Exists
│   │   ├── School.js                      → 🆕 Create
│   │   ├── CoachingCenter.js              → 🆕 Create
│   │   ├── Library.js                     → 🆕 Create
│   │   ├── Review.js                      → 🆕 Create (polymorphic)
│   │   └── Exam.js                        → 🆕 Create (future)
│   │
│   ├── controllers/                       → Business logic (1 file per entity)
│   │   ├── baseController.js              → 🆕 Factory: createCRUD(Model, name, opts)
│   │   ├── streamController.js            → ✅ Exists
│   │   ├── collegeController.js           → ✅ Exists (ENHANCE)
│   │   ├── courseController.js            → ✅ Exists
│   │   ├── cityController.js              → ✅ Exists
│   │   ├── stateController.js             → ✅ Exists
│   │   ├── adminController.js             → ✅ Exists
│   │   ├── uploadController.js            → ✅ Exists
│   │   ├── schoolController.js            → 🆕 Create (extends baseController)
│   │   ├── coachingController.js          → 🆕 Create (extends baseController)
│   │   ├── libraryController.js           → 🆕 Create (extends baseController)
│   │   ├── reviewController.js            → 🆕 Create
│   │   ├── searchController.js            → 🆕 Create
│   │   ├── compareController.js           → 🆕 Create
│   │   └── homepageController.js          → 🆕 Create
│   │
│   ├── routes/                            → Express routers (1 file per entity)
│   │   ├── streamRoutes.js                → ✅ Exists
│   │   ├── collegeRoutes.js               → ✅ Exists (ENHANCE)
│   │   ├── courseRoutes.js                → ✅ Exists
│   │   ├── cityRoutes.js                  → ✅ Exists
│   │   ├── stateRoutes.js                 → ✅ Exists
│   │   ├── adminRoutes.js                 → ✅ Exists
│   │   ├── uploadRoutes.js                → ✅ Exists
│   │   ├── schoolRoutes.js                → 🆕 Create
│   │   ├── coachingRoutes.js              → 🆕 Create
│   │   ├── libraryRoutes.js               → 🆕 Create
│   │   ├── reviewRoutes.js                → 🆕 Create
│   │   ├── searchRoutes.js                → 🆕 Create
│   │   ├── compareRoutes.js               → 🆕 Create
│   │   └── homepageRoutes.js              → 🆕 Create
│   │
│   ├── middleware/
│   │   ├── auth.js                        → ✅ JWT verification middleware
│   │   ├── errorHandler.js                → ✅ Centralized error handler
│   │   └── validate.js                    → 🆕 Express-validator middleware
│   │
│   ├── utils/
│   │   ├── slug.js                        → 🆕 Auto-generate slug from name
│   │   ├── response.js                    → 🆕 sendSuccess/sendError helpers
│   │   └── queryBuilder.js                → 🆕 Build Mongoose query from req.query
│   │
│   └── seeders/                           → Sample data seeders
│       ├── seedStreams.js                  → ✅ Exists
│       ├── seedColleges.js                → ✅ Exists (ENHANCE with new fields)
│       ├── seedSchools.js                 → 🆕 Create (10 schools)
│       ├── seedCoaching.js                → 🆕 Create (10 coaching centers)
│       └── seedLibraries.js               → 🆕 Create (10 libraries)
│
└── storage/                               → Uploaded media (served statically)
    ├── colleges/
    ├── schools/
    ├── coaching/
    └── libraries/
```

---

## Frontend Structure

```
frontend/
├── index.html
├── package.json
├── vite.config.js
├── .env
│
├── src/
│   ├── main.jsx                           → Entry point
│   ├── App.jsx                            → Router (all routes)
│   ├── index.css                          → Global styles + Tailwind
│   │
│   ├── config/
│   │   └── entityConfig.js                → 🆕 Config objects for all entity types
│   │
│   ├── services/                          → API service layer
│   │   ├── api.js                         → Axios instance
│   │   ├── collegeService.js              → College API calls
│   │   ├── schoolService.js               → 🆕 School API calls
│   │   ├── coachingService.js             → 🆕 Coaching API calls
│   │   ├── libraryService.js              → 🆕 Library API calls
│   │   ├── reviewService.js               → 🆕 Review API calls
│   │   ├── searchService.js               → 🆕 Search API calls
│   │   └── compareService.js              → 🆕 Compare API calls
│   │
│   ├── shared/                            → Shared across ALL entity types
│   │   ├── components/
│   │   │   ├── EntityHeroHeader.jsx       → 🆕 Gallery + name + badges + CTAs
│   │   │   ├── EntityTabNavigation.jsx    → 🆕 Sticky section tabs
│   │   │   ├── EntityOverview.jsx         → 🆕 About + highlights table
│   │   │   ├── ReviewsSection.jsx         → 🆕 Ratings + reviews list
│   │   │   ├── WriteReviewModal.jsx       → 🆕 Review form modal
│   │   │   ├── StarRating.jsx             → 🆕 Star display/input
│   │   │   ├── GallerySection.jsx         → 🆕 Image grid + lightbox
│   │   │   ├── FAQSection.jsx             → 🆕 Accordion FAQ
│   │   │   ├── ContactSidebar.jsx         → 🆕 Phone/email/website/map
│   │   │   ├── QuickFactsSidebar.jsx      → 🆕 Quick info cards
│   │   │   ├── SimilarEntities.jsx        → 🆕 Related items
│   │   │   ├── DynamicFilterSidebar.jsx   → 🆕 Config-driven filters
│   │   │   ├── EntityListCard.jsx         → 🆕 Generic listing card
│   │   │   ├── CompareBar.jsx             → 🆕 Sticky bottom compare bar
│   │   │   ├── GlobalSearchBar.jsx        → 🆕 Search + auto-suggest
│   │   │   ├── BreadcrumbNav.jsx          → 🆕 Dynamic breadcrumbs
│   │   │   ├── Pagination.jsx             → Pagination controls
│   │   │   ├── SortControls.jsx           → Sort dropdown
│   │   │   ├── ShareWidget.jsx            → 🆕 Social share buttons
│   │   │   ├── EmptyState.jsx             → 🆕 No results illustration
│   │   │   └── StickyApplyBar.jsx         → 🆕 Mobile bottom CTA
│   │   │
│   │   └── layouts/
│   │       ├── MainLayout.jsx             → ✅ Header + Footer wrapper
│   │       ├── Header.jsx                 → ✅ Nav + search
│   │       └── Footer.jsx                 → ✅ Footer
│   │
│   ├── features/
│   │   ├── home/
│   │   │   └── pages/HomePage.jsx         → ✅ Enhance with all entity sections
│   │   │
│   │   ├── colleges/                      → ✅ Exists (ENHANCE)
│   │   │   ├── pages/
│   │   │   │   ├── CollegeDetails.jsx     → Full detail page
│   │   │   │   └── CollegeListingPage.jsx → Listing with filters
│   │   │   ├── components/
│   │   │   │   ├── CollegeHeader.jsx      → ✅ Hero (migrate to shared)
│   │   │   │   ├── OverviewSection.jsx    → ✅ About
│   │   │   │   ├── CoursesSection.jsx     → ✅ Courses
│   │   │   │   ├── CoursesFeesSection.jsx → ✅ Fees
│   │   │   │   ├── HostelSection.jsx      → ✅ Hostel
│   │   │   │   ├── ReviewsSection.jsx     → ✅ Reviews (migrate to shared)
│   │   │   │   ├── FAQSection.jsx         → ✅ FAQ (migrate to shared)
│   │   │   │   ├── AdmissionSection.jsx   → 🆕 Admission details
│   │   │   │   ├── PlacementSection.jsx   → 🆕 Placement stats
│   │   │   │   ├── CutOffSection.jsx      → 🆕 Cut-off tables
│   │   │   │   └── ScholarshipSection.jsx → 🆕 Scholarship list
│   │   │   ├── hooks/
│   │   │   │   └── useCollege.js
│   │   │   └── config/
│   │   │       └── collegeConfig.js
│   │   │
│   │   ├── schools/                       → 🆕 Create entire folder
│   │   │   ├── pages/
│   │   │   │   ├── SchoolDetails.jsx
│   │   │   │   └── SchoolListingPage.jsx
│   │   │   ├── components/
│   │   │   │   ├── SchoolListCard.jsx
│   │   │   │   ├── SchoolOverview.jsx
│   │   │   │   ├── SchoolFees.jsx
│   │   │   │   ├── SchoolAdmission.jsx
│   │   │   │   ├── SchoolFacilities.jsx
│   │   │   │   ├── SchoolResults.jsx
│   │   │   │   └── SchoolExtraCurricular.jsx
│   │   │   ├── hooks/useSchools.js
│   │   │   └── config/schoolConfig.js
│   │   │
│   │   ├── coaching/                      → 🆕 Create entire folder
│   │   │   ├── pages/
│   │   │   │   ├── CoachingDetails.jsx
│   │   │   │   └── CoachingListingPage.jsx
│   │   │   ├── components/
│   │   │   │   ├── CoachingListCard.jsx
│   │   │   │   ├── CoachingOverview.jsx
│   │   │   │   ├── CoachingPrograms.jsx
│   │   │   │   ├── CoachingFaculty.jsx
│   │   │   │   ├── CoachingResults.jsx
│   │   │   │   ├── CoachingBranches.jsx
│   │   │   │   └── CoachingSchedule.jsx
│   │   │   ├── hooks/useCoaching.js
│   │   │   └── config/coachingConfig.js
│   │   │
│   │   ├── libraries/                     → 🆕 Create entire folder
│   │   │   ├── pages/
│   │   │   │   ├── LibraryDetails.jsx
│   │   │   │   └── LibraryListingPage.jsx
│   │   │   ├── components/
│   │   │   │   ├── LibraryListCard.jsx
│   │   │   │   ├── LibraryOverview.jsx
│   │   │   │   ├── LibraryMembership.jsx
│   │   │   │   ├── LibraryCollection.jsx
│   │   │   │   ├── LibraryFacilities.jsx
│   │   │   │   └── LibraryTiming.jsx
│   │   │   ├── hooks/useLibraries.js
│   │   │   └── config/libraryConfig.js
│   │   │
│   │   ├── compare/                       → 🆕 Create entire folder
│   │   │   ├── pages/ComparePage.jsx
│   │   │   ├── components/
│   │   │   │   ├── CompareTable.jsx
│   │   │   │   └── CompareSelector.jsx
│   │   │   └── hooks/useCompare.js
│   │   │
│   │   └── search/                        → 🆕 Create entire folder
│   │       ├── pages/SearchResultsPage.jsx
│   │       ├── components/
│   │       │   ├── SearchResultCard.jsx
│   │       │   └── SearchFilters.jsx
│   │       └── hooks/useSearch.js
│   │
│   └── hooks/                             → Global hooks
│       ├── useFilters.js                  → ✅ Exists
│       └── useDebounce.js                 → 🆕 For search typing delay
```

---

## Admin Structure

```
admin/
├── index.html
├── package.json
├── vite.config.js
├── .env
│
├── src/
│   ├── main.jsx
│   ├── App.jsx                            → Router (admin routes)
│   ├── index.css
│   │
│   ├── services/                          → Same pattern as frontend
│   │   ├── api.js                         → Axios with JWT interceptor
│   │   ├── collegeService.js
│   │   ├── schoolService.js               → 🆕
│   │   ├── coachingService.js             → 🆕
│   │   ├── libraryService.js              → 🆕
│   │   └── reviewService.js               → 🆕
│   │
│   ├── shared/                            → Shared admin components
│   │   ├── components/
│   │   │   ├── MultiStepForm.jsx          → 🆕 Step indicator + nav
│   │   │   ├── EntityListTable.jsx        → 🆕 Reusable table
│   │   │   ├── DynamicMultiRowEditor.jsx  → 🆕 Add/remove rows
│   │   │   ├── MediaUploader.jsx          → 🆕 Drag-drop upload
│   │   │   ├── SlugPreview.jsx            → 🆕 Auto slug from name
│   │   │   ├── FormSection.jsx            → 🆕 Collapsible section
│   │   │   └── ConfirmDialog.jsx          → 🆕 Delete confirmation
│   │   └── layouts/
│   │       └── AdminLayout.jsx            → Sidebar + topbar + content
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   └── pages/Login.jsx            → ✅ Exists
│   │   │
│   │   ├── dashboard/
│   │   │   └── pages/DashboardPage.jsx    → 🆕 Stats + quick actions
│   │   │
│   │   ├── colleges/                      → ✅ Exists (ENHANCE)
│   │   │   ├── pages/
│   │   │   │   ├── CollegeList.jsx
│   │   │   │   └── CollegeForm.jsx
│   │   │   └── components/
│   │   │       ├── BasicInfoForm.tsx      → ✅
│   │   │       ├── AcademicsForm.tsx      → ✅
│   │   │       ├── ProgramsForm.tsx       → ✅
│   │   │       ├── AdmissionForm.tsx      → ✅
│   │   │       ├── FacilitiesForm.tsx     → ✅
│   │   │       ├── HostelForm.tsx         → ✅
│   │   │       ├── MediaGalleryForm.tsx   → ✅
│   │   │       ├── ContactAddressForm.tsx → ✅
│   │   │       ├── PlacementForm.jsx      → 🆕
│   │   │       ├── CutOffForm.jsx         → 🆕
│   │   │       ├── ScholarshipForm.jsx    → 🆕
│   │   │       ├── RankingsForm.jsx       → 🆕
│   │   │       ├── FAQForm.jsx            → 🆕
│   │   │       └── SEOForm.jsx            → 🆕
│   │   │
│   │   ├── schools/                       → 🆕
│   │   │   ├── pages/
│   │   │   │   ├── SchoolList.jsx
│   │   │   │   └── SchoolForm.jsx         → 9-step form
│   │   │   └── components/
│   │   │       ├── SchoolBasicInfo.jsx
│   │   │       ├── SchoolFeeStructure.jsx
│   │   │       ├── SchoolAdmission.jsx
│   │   │       ├── SchoolFacilities.jsx
│   │   │       ├── SchoolResults.jsx
│   │   │       ├── SchoolExtraCurricular.jsx
│   │   │       ├── SchoolMedia.jsx
│   │   │       ├── SchoolContact.jsx
│   │   │       └── SchoolSEO.jsx
│   │   │
│   │   ├── coaching/                      → 🆕
│   │   │   ├── pages/
│   │   │   │   ├── CoachingList.jsx
│   │   │   │   └── CoachingForm.jsx       → 8-step form
│   │   │   └── components/
│   │   │       ├── CoachingBasicInfo.jsx
│   │   │       ├── CoachingPrograms.jsx
│   │   │       ├── CoachingFaculty.jsx
│   │   │       ├── CoachingResults.jsx
│   │   │       ├── CoachingBranches.jsx
│   │   │       ├── CoachingMedia.jsx
│   │   │       ├── CoachingContact.jsx
│   │   │       └── CoachingSEO.jsx
│   │   │
│   │   ├── libraries/                     → 🆕
│   │   │   ├── pages/
│   │   │   │   ├── LibraryList.jsx
│   │   │   │   └── LibraryForm.jsx        → 7-step form
│   │   │   └── components/
│   │   │       ├── LibraryBasicInfo.jsx
│   │   │       ├── LibraryMembership.jsx
│   │   │       ├── LibraryCollection.jsx
│   │   │       ├── LibraryFacilities.jsx
│   │   │       ├── LibraryTiming.jsx
│   │   │       ├── LibraryMedia.jsx
│   │   │       └── LibrarySEO.jsx
│   │   │
│   │   ├── reviews/                       → 🆕
│   │   │   └── pages/
│   │   │       ├── ReviewsDashboard.jsx   → Pending/Approved/Reported tabs
│   │   │       └── ReviewDetail.jsx       → View + approve/reject
│   │   │
│   │   └── masterData/                    → 🆕
│   │       ├── StreamsManager.jsx         → CRUD for Streams
│   │       ├── CoursesManager.jsx         → CRUD for Courses
│   │       ├── SpecializationsManager.jsx → CRUD for Specializations
│   │       ├── CitiesManager.jsx          → CRUD for Cities
│   │       └── StatesManager.jsx          → CRUD for States
│   │
│   └── hooks/
│       └── useAuth.js                     → JWT token management
```

---

## Naming Convention Rules

| Item | Convention | Example |
|------|-----------|---------|
| Model file | `PascalCase.js` | `CoachingCenter.js` |
| Controller file | `camelCase + Controller.js` | `coachingController.js` |
| Route file | `camelCase + Routes.js` | `coachingRoutes.js` |
| React page | `PascalCase.jsx` | `CoachingDetails.jsx` |
| React component | `PascalCase.jsx` | `CoachingPrograms.jsx` |
| Hook file | `use + PascalCase.js` | `useCoaching.js` |
| Config file | `camelCase + Config.js` | `coachingConfig.js` |
| Service file | `camelCase + Service.js` | `coachingService.js` |
| Feature folder | `camelCase` (plural) | `coaching/` |
| API route | `lowercase` (plural) | `/api/coaching` |
| URL slug | `lowercase-kebab` | `/coaching/allen-kota` |
