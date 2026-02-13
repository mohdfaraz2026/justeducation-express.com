# 16 — Design System, SEO & Environment

---

## Design System

### Color Palette

```
PRIMARY COLORS (per entity type):
  College:    #2563EB (Blue 600)       → bg-blue-600
  School:     #059669 (Emerald 600)    → bg-emerald-600
  Coaching:   #D97706 (Amber 600)      → bg-amber-600
  Library:    #7C3AED (Violet 600)     → bg-violet-600

NEUTRAL:
  Background: #F8FAFC (Slate 50)
  Card:       #FFFFFF (White)
  Text:       #1E293B (Slate 800)
  Secondary:  #64748B (Slate 500)
  Border:     #E2E8F0 (Slate 200)
  Hover BG:   #F1F5F9 (Slate 100)

STATUS COLORS:
  Success:    #10B981 (Emerald 500) — Featured, Verified, Active, Approved
  Warning:    #F59E0B (Amber 500) — Pending, Draft
  Error:      #EF4444 (Red 500) — Rejected, Reported, Inactive
  Info:       #3B82F6 (Blue 500) — Links, Highlights

RATING:
  Stars:      #F59E0B (Amber 500) — Star fill color
  Star empty: #E2E8F0 (Slate 200) — Star outline
```

### Typography

```
FONT FAMILY: 'Inter', sans-serif  (import from Google Fonts)

HEADING SIZES:
  H1:  text-3xl  (30px, font-bold, tracking-tight)  → Page titles
  H2:  text-2xl  (24px, font-semibold)               → Section headings
  H3:  text-xl   (20px, font-semibold)               → Sub-section headings
  H4:  text-lg   (18px, font-medium)                 → Card titles

BODY:
  Body: text-base (16px, font-normal)                → Main text
  Small: text-sm  (14px, font-normal)                → Secondary text, labels
  Tiny: text-xs   (12px, font-medium)                → Badges, tags, metadata

LINE HEIGHT: leading-relaxed (1.625) for body text
LETTER SPACING: tracking-tight for headings
```

### Spacing & Layout

```
CONTAINER:  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
CARD:       bg-white rounded-xl shadow-sm border border-slate-200 p-6
            hover: shadow-md transition-shadow duration-200
SECTION:    py-12 (48px vertical padding between page sections)
GAP:        gap-6 (24px between grid items)

GRID:
  Listing: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
  Detail: grid-cols-1 lg:grid-cols-3 (2/3 content + 1/3 sidebar)
  Facility icons: grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4
  Compare: grid-cols-2 md:grid-cols-3 lg:grid-cols-5

BREAKPOINTS:
  sm: 640px    → Tablet portrait
  md: 768px    → Tablet landscape
  lg: 1024px   → Desktop
  xl: 1280px   → Large desktop

SIDEBAR:
  Desktop: sticky top-20, fixed 320px width
  Mobile: hidden (content flows full-width)
```

### Component Patterns

```
BUTTONS:
  Primary: bg-{entity-color} text-white px-6 py-2.5 rounded-lg font-medium
           hover: brightness-90 transition
  Secondary: border border-{entity-color} text-{entity-color} px-6 py-2.5 rounded-lg
  Ghost: text-slate-600 hover:bg-slate-100 px-4 py-2 rounded-lg

BADGES:
  Approval: bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full text-xs font-medium
  NAAC: bg-green-50 text-green-700 (same sizing)
  Status: bg-{status-color}-50 text-{status-color}-700

CARDS:
  Entity card: rounded-xl border hover:shadow-md transition p-0 overflow-hidden
  Stat card: rounded-lg bg-gradient-to-r from-{color}-50 to-{color}-100 p-4
  Quick fact: rounded-lg bg-slate-50 p-3 flex items-center gap-3

TABS:
  Active: text-{entity-color} border-b-2 border-{entity-color} font-medium
  Inactive: text-slate-500 hover:text-slate-700

INPUTS (Admin):
  Border: border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-{entity-color}
  Label: text-sm font-medium text-slate-700 mb-1
  Error: text-red-500 text-xs mt-1
```

### Animations

```
PAGE TRANSITIONS: Fade-in on route change (0.2s)
CARD HOVER: translateY(-2px) + shadow-md (0.2s ease)
SKELETON LOADING: pulse animation (bg-slate-200 animate-pulse rounded)
ACCORDION: max-height transition (0.3s ease)
TAB CONTENT: fade + slide transition (0.2s)
MODAL: backdrop fade + content scale-up (0.2s)
TOAST: slide-in-right (0.3s)
COUNTER STATS: Count-up animation on scroll into view
SCROLL REVEAL: Fade-up on scroll (intersection observer)
```

---

## SEO Strategy

### URL Structure (SEO-Friendly)

```
COLLEGE URLS:
  /colleges                          → "Top Colleges in India 2025"
  /engineering-colleges              → "Engineering Colleges in India"
  /delhi/engineering-colleges        → "Engineering Colleges in Delhi"
  /college/iit-delhi                 → "IIT Delhi - Fees, Admissions, Placements"

SCHOOL URLS:
  /schools                           → "Top Schools in India 2025"
  /cbse-schools                      → "CBSE Schools in India"
  /cbse-schools/delhi                → "CBSE Schools in Delhi"
  /school/dps-dehradun               → "DPS Dehradun - Fees, Admission, Results"

COACHING URLS:
  /coaching                          → "Top Coaching Centers in India"
  /jee-coaching                      → "JEE Coaching Centers"
  /jee-coaching/kota                 → "JEE Coaching in Kota"
  /coaching/allen-kota               → "Allen Kota - Programs, Results, Fees"

LIBRARY URLS:
  /libraries                         → "Top Libraries in India"
  /library/delhi-public-library      → "Delhi Public Library - Timings, Membership"
```

### Meta Tags (Auto-generated from entity data)

```html
<!-- College detail page example -->
<title>{college.name} - Fees, Admissions, Placements, Rankings {year} | JustEducation</title>
<meta name="description" content="{college.name} is a {ownership} {institutionType} in {city}, {state}.
  Established in {year}. NAAC {naacGrade}. NIRF Rank #{rank}. Average placement: ₹{avgPackage} LPA.
  Offers {courseCount} programs." />
<meta property="og:title" content="{college.name} | JustEducation" />
<meta property="og:description" content="{shortDescription}" />
<meta property="og:image" content="{college.media.coverImage}" />
<meta property="og:type" content="website" />
<link rel="canonical" href="https://justeducation.com/college/{slug}" />
```

### Structured Data (JSON-LD)

```json
{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "{college.name}",
  "url": "https://justeducation.com/college/{slug}",
  "address": { ... },
  "aggregateRating": { "ratingValue": "4.2", "reviewCount": "156" },
  "image": "{coverImage}",
  "description": "{description}"
}
```

---

## Environment Variables

### Backend `.env`

```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/justeducation
JWT_SECRET=your-jwt-secret-key-min-32-chars
JWT_EXPIRE=7d
NODE_ENV=development
UPLOAD_PATH=./storage
MAX_FILE_SIZE=5242880
FRONTEND_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
```

### Frontend `.env`

```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_STORAGE_URL=http://localhost:5000/storage
VITE_APP_NAME=JustEducation
VITE_APP_DESCRIPTION=Find the Best Education Near You
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
```

### Admin `.env`

```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_STORAGE_URL=http://localhost:5000/storage
VITE_APP_NAME=JustEducation Admin
```
