# 11 — Frontend: College Pages & Components

> College is the FIRST and MOST complex entity. Build it as the reference implementation.

---

## College Detail Page — `CollegeDetails.jsx`

### Full Page Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│ HEADER (shared MainLayout)                                          │
│ Breadcrumb: Home > Colleges > Engineering > IIT Delhi               │
├─────────────────────────────────────────────────────────────────────┤
│ HERO HEADER (shared EntityHeroHeader)                               │
│ Gallery + Name + Badges + Rating + CTAs                             │
├─────────────────────────────────────────────────────────────────────┤
│ TAB NAVIGATION (shared EntityTabNavigation)                         │
│ [Overview] [Courses] [Admissions] [Placements] [Cut-Off]           │
│ [Scholarships] [Hostel] [Reviews] [Gallery] [FAQ]                  │
├─────────────────────────────────────────────┬───────────────────────┤
│ MAIN CONTENT (left 70%)                     │ SIDEBAR (right 30%)   │
│                                             │                       │
│ ─── OVERVIEW SECTION ───                    │ ┌─── Quick Facts ───┐ │
│ (shared EntityOverview)                     │ │ Est: 1961         │ │
│ About text + Key Highlights table           │ │ Type: Government  │ │
│                                             │ │ NAAC: A++         │ │
│ ─── COURSES & FEES SECTION ───              │ │ NIRF: #5          │ │
│ (college-specific CoursesSection)           │ │ Campus: 600 acre  │ │
│ UG/PG/Diploma tabs                         │ └───────────────────┘ │
│ Course cards: name, duration, fees, seats   │                       │
│                                             │ ┌─── Contact ───────┐ │
│ ─── ADMISSIONS SECTION ─── 🆕              │ │ 📞 +91-11-2659... │ │
│ (college-specific AdmissionSection)         │ │ ✉️ admissions@... │ │
│ Process steps, dates, exams, eligibility    │ │ 🌐 iitd.ac.in    │ │
│ Documents required, counselling info        │ │ 📍 Hauz Khas, ND │ │
│                                             │ │ [Get Directions]  │ │
│ ─── PLACEMENTS SECTION ─── 🆕              │ └───────────────────┘ │
│ (college-specific PlacementSection)         │                       │
│ ┌──────────┬─────────┬──────────┐          │ ┌─── Similar ───────┐ │
│ │ Avg Pkg  │ Highest │ Placement│          │ │ IIT Bombay        │ │
│ │ 12 LPA   │ 2 Cr    │ 94%     │          │ │ BITS Pilani       │ │
│ └──────────┴─────────┴──────────┘          │ │ DTU Delhi         │ │
│ Top Recruiters: Google, Microsoft...        │ └───────────────────┘ │
│ Year-wise Trend chart (bar/line)            │                       │
│                                             │                       │
│ ─── CUT-OFF SECTION ─── 🆕                 │                       │
│ (college-specific CutOffSection)            │                       │
│ Year selector → Exam tabs → Category cols   │                       │
│ ┌──────────┬──────────┬──────────┐         │                       │
│ │ Course   │ Opening  │ Closing  │         │                       │
│ │ CSE      │ 125      │ 985     │         │                       │
│ │ ECE      │ 1200     │ 3500    │         │                       │
│ └──────────┴──────────┴──────────┘         │                       │
│                                             │                       │
│ ─── SCHOLARSHIPS SECTION ─── 🆕            │                       │
│ (college-specific ScholarshipSection)       │                       │
│ Table: Name, Amount, Eligibility, Type      │                       │
│                                             │                       │
│ ─── HOSTEL SECTION ───                      │                       │
│ (existing HostelSection — keep)             │                       │
│ Room types, fees, mess, facilities          │                       │
│                                             │                       │
│ ─── REVIEWS SECTION ───                     │                       │
│ (shared ReviewsSection)                     │                       │
│ Rating breakdown + category ratings         │                       │
│ Review list + Write Review button           │                       │
│                                             │                       │
│ ─── GALLERY SECTION ───                     │                       │
│ (shared GallerySection)                     │                       │
│ Categorized images + videos                 │                       │
│                                             │                       │
│ ─── FAQ SECTION ───                         │                       │
│ (shared FAQSection)                         │                       │
│ Accordion Q&A                               │                       │
├─────────────────────────────────────────────┴───────────────────────┤
│ FOOTER (shared MainLayout)                                          │
└─────────────────────────────────────────────────────────────────────┘
```

### Data Fetching (in the page component)

```
1. Extract slug from URL params: useParams()
2. Call useCollege(slug) hook which:
   a. Fetches: GET /api/colleges/:slug → college data + programs
   b. Fetches: GET /api/reviews/college/:id → review stats + recent reviews
   c. Fetches: GET /api/colleges?streamId=xxx&limit=5 → similar colleges
3. Sets page meta: <Helmet><title>{college.name} - Fees, Admissions | JustEducation</title></Helmet>
4. Renders: loading state → error state → full page
```

---

## College-Specific Components (NOT shared)

### `AdmissionSection.jsx` 🆕
```
Displays:
  - Admission process as numbered steps (1. Apply → 2. Exam → 3. Counselling)
  - Important dates table (Event | Date)
  - Accepted entrance exams as badges
  - Eligibility criteria text
  - Documents required as checklist
  - Apply Now button (links to applicationLink)
  - Counselling details text block
```

### `PlacementSection.jsx` 🆕
```
Displays:
  - Stats cards: Average Package, Highest Package, Placement %, Total Offers
  - Top recruiters as company logos/names
  - Year-wise trend: bar chart or table (year, avg pkg, highest, %)
  - Sector-wise placement breakdown (if available)
```

### `CutOffSection.jsx` 🆕
```
Displays:
  - Year selector dropdown (2024, 2023, 2022...)
  - Exam tabs (JEE Advanced | JEE Main | GATE)
  - Table: Course | Category | Opening Rank | Closing Rank
  - Categories as column tabs: General | OBC | SC | ST | EWS
```

### `ScholarshipSection.jsx` 🆕
```
Displays:
  - Cards/table: Scholarship Name | Amount | Eligibility | Type
  - Application process info
  - "Merit" / "Need-Based" / "Category" badges
```

---

## College Listing Page — `CollegeListingPage.jsx`

```
┌─────────────────────────────────────────────────────────────────────┐
│ HEADER + BREADCRUMB                                                 │
├────────────────┬────────────────────────────────────────────────────┤
│ FILTER SIDEBAR │ MAIN CONTENT                                       │
│ (shared)       │                                                    │
│                │ "245 Engineering Colleges in India"                 │
│ Stream ▼       │ Sort by: [Rating ▼]                               │
│ Course ▼       │                                                    │
│ City ▼         │ ┌─────────────────────────────────────────────┐   │
│ State ▼        │ │ CollegeListCard (EntityListCard with config) │   │
│ Ownership ☐    │ └─────────────────────────────────────────────┘   │
│ Approvals ☐    │ ┌─────────────────────────────────────────────┐   │
│ Fees ──●── ₹   │ │ CollegeListCard                              │   │
│ Rating ──●──   │ └─────────────────────────────────────────────┘   │
│ NAAC Grade ☐   │ ... more cards ...                                │
│ Hostel ☐       │                                                    │
│ [Clear All]    │ [Pagination: ← 1 2 3 ... 13 →]                   │
├────────────────┴────────────────────────────────────────────────────┤
│ Compare Bar (if items selected)                                     │
└─────────────────────────────────────────────────────────────────────┘

URL patterns:
  /colleges                          → All colleges
  /engineering-colleges              → Stream filtered
  /delhi/engineering-colleges        → City + Stream
  /colleges?streamId=xxx&cityId=yyy  → Query param filtered

Data: GET /api/colleges?page=1&limit=20&sort=rating.overall&...filters
```

---

## College Entity Config — `collegeConfig.js`

```javascript
export const collegeConfig = {
    key: 'college',
    apiPath: '/colleges',
    detailRoute: '/college',
    listingRoute: '/colleges',
    label: 'College',
    pluralLabel: 'Colleges',
    icon: '🎓',
    color: '#2563EB',

    ratingCategories: [
        { key: 'academics', label: 'Academics', icon: '📚' },
        { key: 'faculty', label: 'Faculty', icon: '👨‍🏫' },
        { key: 'infrastructure', label: 'Infrastructure', icon: '🏛️' },
        { key: 'placements', label: 'Placements', icon: '💼' },
        { key: 'campusLife', label: 'Campus Life', icon: '🎉' },
        { key: 'valueForMoney', label: 'Value for Money', icon: '💰' }
    ],

    filterConfig: [
        { key: 'streamId', label: 'Stream', type: 'select', apiSource: '/streams' },
        { key: 'courseId', label: 'Course', type: 'select', dependsOn: 'streamId', apiSource: '/courses' },
        { key: 'cityId', label: 'City', type: 'select', apiSource: '/cities' },
        { key: 'stateId', label: 'State', type: 'select', apiSource: '/states' },
        { key: 'ownership', label: 'Ownership', type: 'checkbox',
          options: ['Government', 'Private', 'Autonomous', 'Semi-Government'] },
        { key: 'approvals', label: 'Approvals', type: 'checkbox',
          options: ['AICTE', 'UGC', 'NBA', 'BCI', 'COA'] },
        { key: 'feesRange', label: 'Annual Fees', type: 'range', min: 0, max: 2500000, step: 50000 },
        { key: 'rating', label: 'Min Rating', type: 'range', min: 0, max: 5, step: 0.5 },
        { key: 'hasHostel', label: 'Hostel Available', type: 'boolean' }
    ],

    tabConfig: [
        { key: 'overview', label: 'Overview', icon: 'Info' },
        { key: 'courses', label: 'Courses & Fees', icon: 'BookOpen' },
        { key: 'admissions', label: 'Admissions', icon: 'FileText' },
        { key: 'placements', label: 'Placements', icon: 'Briefcase' },
        { key: 'cutoff', label: 'Cut-Off', icon: 'BarChart' },
        { key: 'scholarships', label: 'Scholarships', icon: 'Award' },
        { key: 'hostel', label: 'Hostel', icon: 'Home' },
        { key: 'reviews', label: 'Reviews', icon: 'Star' },
        { key: 'gallery', label: 'Gallery', icon: 'Image' },
        { key: 'faq', label: 'FAQ', icon: 'HelpCircle' }
    ],

    highlightFields: [
        { key: 'establishmentYear', label: 'Founded' },
        { key: 'ownership', label: 'Ownership' },
        { key: 'campus.sizeInAcres', label: 'Campus', suffix: ' Acres' },
        { key: 'campus.totalStudents', label: 'Students' },
        { key: 'campus.totalFaculty', label: 'Faculty' },
        { key: 'campus.studentFacultyRatio', label: 'Student:Faculty' }
    ],

    cardFields: ['ownership', 'city', 'rating', 'approvals', 'placement.averagePackage', 'placement.percentage']
};
```
