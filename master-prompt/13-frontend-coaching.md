# 13 — Frontend: Coaching Center Pages & Components

---

## Coaching Detail Page — `CoachingDetails.jsx`

### Page Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ Breadcrumb: Home > Coaching > JEE > Allen Career Institute      │
├─────────────────────────────────────────────────────────────────┤
│ HERO HEADER (shared — color: #D97706 Amber)                     │
│ Gallery + Name + Exam Focus badges + Branches count + Rating    │
├─────────────────────────────────────────────────────────────────┤
│ [Overview] [Programs] [Faculty] [Results] [Branches]            │
│ [Reviews] [Gallery] [FAQ]                                       │
├────────────────────────────────────────┬────────────────────────┤
│ MAIN CONTENT                           │ SIDEBAR                │
│                                        │                        │
│ ─── OVERVIEW ─── (shared)              │ Quick Facts:           │
│ About + Teaching Methodology +         │ Founded: 1988          │
│ Highlights: Founded, Exams, Students,  │ Students: 2L+          │
│ Branches, Selection Rate               │ Branches: 45           │
│                                        │ Selection: 45%         │
│ ─── PROGRAMS ─── (coaching) 🆕        │ Exam Focus: JEE, NEET  │
│ Program comparison cards:              │                        │
│ ┌──────────────────────────────────┐  │ Contact + Map          │
│ │ JEE 2-Year Classroom            │  │                        │
│ │ Target: JEE Main + Advanced     │  │ Similar:               │
│ │ Duration: 2 Years | Fee: ₹3.5L  │  │ FIITJEE, Aakash        │
│ │ Mode: Offline | Batch: Regular  │  │                        │
│ │ Timing: Morning 7-10AM          │  │                        │
│ │ ✅ Study Material ✅ Tests      │  │                        │
│ │ ✅ Online Dashboard ✅ Mentor    │  │                        │
│ │ [Apply / Enquire]               │  │                        │
│ └──────────────────────────────────┘  │                        │
│ + More program cards...                │                        │
│                                        │                        │
│ ─── FACULTY ─── (coaching) 🆕         │                        │
│ Faculty profile cards:                 │                        │
│ ┌──────────────────────────────────┐  │                        │
│ │ [Photo] Dr. Rajesh Kumar         │  │                        │
│ │ PhD IIT Delhi | 20+ Years        │  │                        │
│ │ Physics — Mechanics & Optics     │  │                        │
│ │ 🏆 500+ IIT selections          │  │                        │
│ └──────────────────────────────────┘  │                        │
│                                        │                        │
│ ─── RESULTS ─── (coaching) 🆕         │                        │
│ Year selector → Exam tabs              │                        │
│ Stats: Total Selections, Top 100 count │                        │
│ Toppers with rank, photo, testimonial  │                        │
│ ┌──────────────────────────────────┐  │                        │
│ │ [Photo] Aman Gupta | AIR 3      │  │                        │
│ │ JEE Advanced 2024 | 315/360     │  │                        │
│ │ "Allen's approach helped me..."   │  │                        │
│ └──────────────────────────────────┘  │                        │
│                                        │                        │
│ ─── BRANCHES ─── (coaching) 🆕        │                        │
│ Branch list with map:                  │                        │
│ Delhi — Sector 14, Dwarka | +91-...   │                        │
│ Mumbai — Marine Lines | +91-...       │                        │
│ Kota — Main Branch (HQ) | +91-...    │                        │
│ [Show on Map] → embedded Google Map    │                        │
│                                        │                        │
│ ─── REVIEWS + GALLERY + FAQ ── (shared)│                        │
│ Review categories: Teaching, Material, │                        │
│ Results, Facilities, Value for Money   │                        │
└────────────────────────────────────────┴────────────────────────┘
```

---

## Coaching-Specific Components

### `CoachingPrograms.jsx` 🆕
```
Displays program cards in grid (2 cols desktop, 1 mobile):
  - Program name, Target exam, Duration, Fee, Batch type, Class mode
  - Batch timings, Eligibility
  - Features as checkmark tags
  - "Enquire Now" CTA button
  - Filter tabs: All | JEE | NEET | Foundation | Online
```

### `CoachingFaculty.jsx` 🆕
```
Faculty profile cards in grid (3 cols desktop):
  - Circular photo, Name, Qualification, Experience
  - Subject + Specialization
  - Key achievements (first 2-3 shown)
  - Expand to see full achievements
```

### `CoachingResults.jsx` 🆕
```
  - Year selector dropdown
  - Exam tabs (JEE Advanced | JEE Main | NEET)
  - Stats cards: Total Selections, Top 100, Top 1000
  - Topper carousel: Photo + Name + Rank + Marks + Testimonial
  - Overall selection rate: big number with progress bar
```

### `CoachingBranches.jsx` 🆕
```
  - Branch list with expand/collapse
  - Each: City, Address, Phone (clickable), Map link
  - Main branch highlighted with badge
  - Optional: embedded map with pin markers
  - Total branches count header
```

### `CoachingSchedule.jsx` 🆕 (optional)
```
  - Shows batch timing matrix
  - Rows: Programs | Columns: Morning, Afternoon, Evening, Weekend
```

---

## Coaching Config — `coachingConfig.js`

```javascript
export const coachingConfig = {
    key: 'coaching',
    apiPath: '/coaching',
    detailRoute: '/coaching',
    listingRoute: '/coaching',
    label: 'Coaching Center',
    pluralLabel: 'Coaching Centers',
    icon: '📚',
    color: '#D97706',  // Amber

    ratingCategories: [
        { key: 'teaching', label: 'Teaching Quality', icon: '👨‍🏫' },
        { key: 'studyMaterial', label: 'Study Material', icon: '📖' },
        { key: 'results', label: 'Results', icon: '🏆' },
        { key: 'infrastructure', label: 'Facilities', icon: '🏛️' },
        { key: 'valueForMoney', label: 'Value for Money', icon: '💰' }
    ],

    filterConfig: [
        { key: 'examFocus', label: 'Target Exam', type: 'checkbox',
          options: ['JEE', 'NEET', 'UPSC', 'CAT', 'GATE', 'CLAT', 'NDA', 'SSC', 'Banking', 'Foundation'] },
        { key: 'classMode', label: 'Mode', type: 'checkbox',
          options: ['Offline', 'Online', 'Hybrid'] },
        { key: 'cityId', label: 'City', type: 'select', apiSource: '/cities' },
        { key: 'stateId', label: 'State', type: 'select', apiSource: '/states' },
        { key: 'feesRange', label: 'Fee Range', type: 'range', min: 0, max: 500000, step: 25000 },
        { key: 'rating', label: 'Min Rating', type: 'range', min: 0, max: 5, step: 0.5 }
    ],

    tabConfig: [
        { key: 'overview', label: 'Overview', icon: 'Info' },
        { key: 'programs', label: 'Programs', icon: 'BookOpen' },
        { key: 'faculty', label: 'Faculty', icon: 'Users' },
        { key: 'results', label: 'Results', icon: 'Trophy' },
        { key: 'branches', label: 'Branches', icon: 'MapPin' },
        { key: 'reviews', label: 'Reviews', icon: 'Star' },
        { key: 'gallery', label: 'Gallery', icon: 'Image' },
        { key: 'faq', label: 'FAQ', icon: 'HelpCircle' }
    ],

    highlightFields: [
        { key: 'foundedYear', label: 'Founded' },
        { key: 'examFocus', label: 'Exams', format: (v) => v.join(', ') },
        { key: 'totalStudents', label: 'Students' },
        { key: 'totalBranches', label: 'Branches' },
        { key: 'results.overallSelectionRate', label: 'Selection Rate', suffix: '%' }
    ],

    cardFields: ['examFocus', 'city', 'rating', 'totalBranches', 'programs.0.fee']
};
```
