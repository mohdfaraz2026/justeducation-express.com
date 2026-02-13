# 15 — Admin Panel: Complete Structure

> The admin panel manages ALL entities (Colleges, Schools, Coaching, Libraries) and Reviews. It uses multi-step forms for entity creation/editing.

---

## Admin Routes — `admin/src/App.jsx`

```jsx
<Routes>
  <Route path="/login" element={<Login />} />

  <Route path="/" element={<AdminLayout />}>
    <Route index element={<DashboardPage />} />

    {/* COLLEGES */}
    <Route path="colleges" element={<CollegeList />} />
    <Route path="colleges/create" element={<CollegeForm />} />
    <Route path="colleges/edit/:id" element={<CollegeForm />} />

    {/* SCHOOLS */}
    <Route path="schools" element={<SchoolList />} />
    <Route path="schools/create" element={<SchoolForm />} />
    <Route path="schools/edit/:id" element={<SchoolForm />} />

    {/* COACHING */}
    <Route path="coaching" element={<CoachingList />} />
    <Route path="coaching/create" element={<CoachingForm />} />
    <Route path="coaching/edit/:id" element={<CoachingForm />} />

    {/* LIBRARIES */}
    <Route path="libraries" element={<LibraryList />} />
    <Route path="libraries/create" element={<LibraryForm />} />
    <Route path="libraries/edit/:id" element={<LibraryForm />} />

    {/* REVIEWS */}
    <Route path="reviews" element={<ReviewsDashboard />} />
    <Route path="reviews/:id" element={<ReviewDetail />} />

    {/* MASTER DATA */}
    <Route path="streams" element={<StreamsManager />} />
    <Route path="courses" element={<CoursesManager />} />
    <Route path="specializations" element={<SpecializationsManager />} />
    <Route path="cities" element={<CitiesManager />} />
    <Route path="states" element={<StatesManager />} />
  </Route>
</Routes>
```

---

## Admin Sidebar — Navigation

```
📊 Dashboard                    → /
├── 🎓 Colleges                 → /colleges
├── 🏫 Schools                  → /schools
├── 📚 Coaching                 → /coaching
├── 📖 Libraries                → /libraries
├── ⭐ Reviews                  → /reviews
└── ⚙️ Master Data              → expandable
    ├── Streams                 → /streams
    ├── Courses                 → /courses
    ├── Specializations         → /specializations
    ├── Cities                  → /cities
    └── States                  → /states
```

---

## Dashboard — `DashboardPage.jsx` 🆕

```
Stats Cards:
┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐
│ 🎓 245      │ │ 🏫 120      │ │ 📚 45       │ │ 📖 30       │
│ Colleges    │ │ Schools     │ │ Coaching    │ │ Libraries   │
└────────────┘ └────────────┘ └────────────┘ └────────────┘
┌────────────┐ ┌────────────┐
│ ⭐ 1,250    │ │ ⏳ 15       │
│ Reviews     │ │ Pending     │
└────────────┘ └────────────┘

Recent Activity:
  - "Allen Kota added" — 2 hours ago
  - "DPS Dehradun updated" — 5 hours ago
  - "5 reviews approved" — 1 day ago

Quick Actions:
  [+ Add College] [+ Add School] [+ Add Coaching] [+ Add Library]
```

---

## Shared Admin Components

### `<MultiStepForm>` 🆕

```
Props: steps, currentStep, onStepChange, onSave

Layout:
┌─────────────────────────────────────────────────────────────┐
│ STEP INDICATOR                                               │
│ ① Basic Info ── ② Academics ── ③ Fees ── ④ Media ── ⑤ SEO │
│     ✅            🔵 current      ⚪       ⚪        ⚪     │
├─────────────────────────────────────────────────────────────┤
│ STEP CONTENT (rendered per step)                             │
│                                                              │
│ [Current step's form fields here]                            │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ [← Previous]                             [Next →] [Save All]│
└─────────────────────────────────────────────────────────────┘

Behavior:
  - Shows progress indicator with numbered steps
  - Validates current step before allowing next
  - "Save" at any step saves all data collected so far
  - Green check ✅ for completed steps
  - Can navigate back to completed steps
  - Auto-saves draft on step change (optional)
```

### `<EntityListTable>` 🆕

```
Props: columns, data, onEdit, onDelete, onToggleStatus

Layout:
┌─────────────────────────────────────────────────────────────┐
│ [Search Box] [Filter: Status ▼]         [+ Create New]      │
├──────┬───────────┬──────────┬──────┬───────────┬───────────┤
│ Logo │ Name      │ City     │ ⭐   │ Status    │ Actions   │
├──────┼───────────┼──────────┼──────┼───────────┼───────────┤
│ [img]│ IIT Delhi │ Delhi    │ 4.5  │ 🟢 Active │ ✏️ 🗑️ 👁️ │
│ [img]│ VIT       │ Vellore  │ 4.1  │ 🟡 Draft  │ ✏️ 🗑️ 👁️ │
├──────┴───────────┴──────────┴──────┴───────────┴───────────┤
│ Showing 1-20 of 245           [← 1 2 3 4 5 ... 13 →]      │
└─────────────────────────────────────────────────────────────┘

Actions:
  ✏️ Edit → navigate to /entity/edit/:id
  🗑️ Delete → confirm dialog → DELETE API
  👁️ View → open frontend detail page in new tab
  Toggle active/inactive
  Bulk select + bulk actions
```

### `<DynamicMultiRowEditor>` 🆕

```
For array fields like scholarships, faculty, branches, programs:

┌─────────────────────────────────────────────────────────────┐
│ Scholarships                                     [+ Add]    │
├─────────────────────────────────────────────────────────────┤
│ ┌─── Row 1 ────────────────────────────────────── [🗑️] ──┐ │
│ │ Name: [Merit Scholarship     ]                          │ │
│ │ Amount: [₹50,000/yr          ] Type: [Merit ▼]         │ │
│ │ Eligibility: [90%+ in 12th    ]                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│ ┌─── Row 2 ────────────────────────────────────── [🗑️] ──┐ │
│ │ Name: [Need-Based Grant      ]                          │ │
│ │ Amount: [₹1,00,000/yr        ] Type: [Need-Based ▼]    │ │
│ │ Eligibility: [Income < 8 LPA  ]                         │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

Used for: Scholarships, Faculty, Branches, Programs, Fee Structure,
         Cut-offs, Rankings, Toppers, Important Dates, FAQs
```

### `<MediaUploader>` 🆕

```
Drag-drop zone + file browser
Preview thumbnails before upload
Upload to: POST /api/upload/{entity}
Return URL: /storage/{entity}/filename.jpg
Category selector: Campus, Labs, Events, etc.
Caption text field
Delete button per image
Reorder with drag-and-drop
```

---

## College Form Steps (14 steps — most comprehensive)

```
Step 1: Basic Info
  → name, slug (auto), institutionType, ownership, establishedYear, streamId, cityId, stateId,
    affiliation, description, highlights

Step 2: Contact & Location
  → phone, email, website, address, socialMedia, latitude, longitude, googleMapLink, pincode

Step 3: Campus Details
  → campus.sizeInAcres, totalStudents, totalFaculty, studentFacultyRatio, facilities

Step 4: Programs (CollegeProgram)
  → DynamicMultiRowEditor: courseId, specializationIds, fees, admission, duration

Step 5: Approvals & Accreditations
  → approvals (checkbox list), accreditations (multi-row: body, grade, validUntil)

Step 6: Rankings
  → DynamicMultiRowEditor: source, rank, year, category

Step 7: Placement Data
  → percentage, avgPackage, highestPackage, lowestPackage, totalOffers, year
  → topRecruiters (tag input), yearWiseTrend (multi-row)

Step 8: Admission Details
  → process (ordered list), importantDates (multi-row), acceptedExams (tags),
    eligibility, applicationLink, documentsRequired (tag input), counsellingDetails

Step 9: Cut-Off Data
  → DynamicMultiRowEditor: year, exam, course, category, openingRank, closingRank

Step 10: Scholarships
  → DynamicMultiRowEditor: name, amount, eligibility, type, applicationProcess

Step 11: Hostel
  → available, totalHostels, boys/girls, roomTypes, annualFees, messType, messFee, facilities

Step 12: Media Gallery
  → MediaUploader for logo, coverImage, gallery, videos, virtualTourLink, brochureUrl

Step 13: FAQ
  → DynamicMultiRowEditor: question, answer

Step 14: SEO & Status
  → seo.title, seo.description, seo.keywords, isActive, isFeatured, isVerified, isPremium
```

---

## School Form Steps (9 steps)

```
1. Basic Info → name, slug, board, medium, gender, schoolType, classRange, establishedYear,
               ownership, cityId, stateId, affiliationNumber, description, highlights
2. Contact & Location → phone, email, website, address, socialMedia, lat/lng, pincode
3. Academic Info → studentTeacherRatio, totalStudents, totalTeachers, curriculumHighlights
4. Fee Structure → DynamicMultiRowEditor: classGroup, annualFee, admissionFee, transportFee,
                   uniformFee, booksFee + scholarshipAvailable, scholarshipDetails
5. Admission → process, ageRequirements, documentsRequired, applicationDates, hasEntranceTest,
              entranceTestDetails, applicationLink
6. Facilities → boolean checkboxes grid (20+ facilities)
7. Results & Achievements → board10th, board12th stats + toppers (multi-row)
                           + competitiveResults, olympiadResults, sportsAchievements
8. Extra-Curricular → clubs (tags), sports (tags), arts (tags), annualEvents (tags)
9. Media, FAQ, SEO → gallery, videos, FAQs, seo fields, status toggles
```

---

## Coaching Form Steps (8 steps)

```
1. Basic Info → name, slug, foundedYear, teachingMethodology, examFocus, description, highlights
2. Contact & Location → phone, email, website, address, socialMedia, lat/lng, pincode, cityId, stateId
3. Programs → DynamicMultiRowEditor: name, targetExam, duration, fee, batchType, classMode,
             eligibility, startDate, batchTimings, features
4. Faculty → DynamicMultiRowEditor: name, photo, qualification, experience, subject,
            specialization, achievements
5. Results → overallSelectionRate + yearWise multi-row: year, exam, totalSelections,
            top100Count, toppers sub-rows
6. Branches → DynamicMultiRowEditor: name, city, state, address, phone, mapLink, isMainBranch
7. Study Material → included, type, testSeries, counts, onlinePlatform details
8. Media, FAQ, SEO → gallery, testimonialVideos, FAQs, seo, status
```

---

## Library Form Steps (7 steps)

```
1. Basic Info → name, slug, type, foundedYear, managedBy, affiliations, description, highlights
2. Contact & Location → phone, email, website, address, socialMedia, lat/lng, pincode, cityId, stateId
3. Timing → openDays, closedDays, openTime, closeTime, holidays, specialTimings
4. Membership Plans → DynamicMultiRowEditor: name, fee, duration, depositAmount,
                     booksAllowed, renewalFee, eligibility, benefits, isPopular
5. Collection → totalBooks, totalEBooks, genres (tags), languages (tags),
               boolean toggles, catalogSystem, onlinePortal
6. Facilities → boolean checkboxes grid
7. Media, FAQ, SEO → gallery, FAQs, seo, status, programs/events
```

---

## Reviews Admin — `ReviewsDashboard.jsx` 🆕

```
Tabs: [Pending (15)] [Approved (1,250)] [Reported (3)]

Table per tab:
┌──────────────────┬───────────┬─────┬───────────┬──────────┐
│ Entity           │ Author    │ ⭐  │ Date      │ Actions  │
├──────────────────┼───────────┼─────┼───────────┼──────────┤
│ 🎓 IIT Delhi     │ Aarav S.  │ 4.5 │ 2 hrs ago │ ✅ ❌ 👁️ │
│ 🏫 DPS Dehradun  │ Priya K.  │ 3.0 │ 5 hrs ago │ ✅ ❌ 👁️ │
└──────────────────┴───────────┴─────┴───────────┴──────────┘

✅ Approve → PUT /api/admin/reviews/:id/approve
❌ Reject → PUT /api/admin/reviews/:id/reject
👁️ View → navigate to ReviewDetail (see full review, rating breakdown)
🗑️ Delete → DELETE /api/admin/reviews/:id
```

---

## Master Data Managers

### `StreamsManager.jsx`, `CoursesManager.jsx`, etc.

```
Simple CRUD interface:
  - Table: ID, Name, Slug, Status, Actions (Edit/Delete)
  - Modal form for Create/Edit
  - Courses: includes streamId dropdown, duration, level
  - Specializations: includes courseId + streamId dropdowns
  - Cities: includes stateId dropdown
  - States: includes code field

These are lookup tables — simple forms, not multi-step.
```
