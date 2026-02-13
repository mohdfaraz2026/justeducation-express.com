# 10 — Frontend: Shared Components & Config System

> These components are built ONCE and used across ALL entity types (College, School, Coaching, Library). This is the core of the reusability strategy.

---

## Shared Component Specifications

### 1. `<EntityHeroHeader>` — Hero Section (Top of every detail page)

```
Props: entity (data), config (entityConfig)

Layout:
┌─────────────────────────────────────────────────────────────────┐
│ ┌──────────────────────────┐  ┌──────┐ ┌──────┐               │
│ │                          │  │ img2 │ │ img3 │               │
│ │       MAIN IMAGE         │  │      │ │      │               │
│ │       (large)            │  ├──────┤ ├──────┤               │
│ │                          │  │ img4 │ │ +N   │               │
│ └──────────────────────────┘  └──────┘ └──────┘               │
│                                                                 │
│ LOGO  Entity Name                              [Apply Now] btn │
│ 📍 City, State  |  Est. 1961  |  Government                   │
│                                                                 │
│ ⭐ 4.2/5 (156 reviews)  |  NAAC A++  |  NIRF #5              │
│                                                                 │
│ [🏛️ AICTE] [🎓 UGC] [📊 NBA]  (approval badges)              │
└─────────────────────────────────────────────────────────────────┘

Features:
  - Gallery: 1 large + 4 small images (click to open lightbox)
  - Name, city, state, establishment year, ownership
  - Rating with star count + review count
  - Accreditation badges
  - Approval badges
  - CTA buttons: Apply Now, Download Brochure, Compare
  - Share button: WhatsApp, Facebook, Twitter, Copy Link
  - Color accent from config.color

Mobile: Gallery becomes swipeable carousel. CTAs become sticky bottom bar.
```

### 2. `<EntityTabNavigation>` — Sticky Tabs

```
Props: config (entityConfig), activeTab

Layout:
┌─────────────────────────────────────────────────────────────────┐
│ [Overview] [Courses] [Admissions] [Placements] [Reviews] [FAQ] │
└─────────────────────────────────────────────────────────────────┘

Behavior:
  - Reads tabs from config.tabConfig
  - Sticks to top on scroll (sticky positioning)
  - Active tab highlighted with config.color underline
  - Click scrolls to corresponding section (smooth scroll)
  - Updates as user scrolls (intersection observer)
  - Horizontal scroll on mobile (no wrapping)
```

### 3. `<EntityOverview>` — About Section

```
Props: entity, config

Layout:
  ABOUT {Entity Name}
  [Description text with Read More/Less toggle]

  KEY HIGHLIGHTS
  ┌──────────────┬──────────────┬──────────────┬──────────────┐
  │ Founded      │ Ownership    │ Campus       │ Students     │
  │ 1961         │ Government   │ 600 Acres    │ 12,000+      │
  ├──────────────┼──────────────┼──────────────┼──────────────┤
  │ Faculty      │ Ratio        │ Ranking      │ Approvals    │
  │ 650+         │ 18:1         │ NIRF #5      │ AICTE, UGC   │
  └──────────────┴──────────────┴──────────────┴──────────────┘

  - Config-driven: different highlight fields for each entity type
  - College: Founded, Ownership, Campus, Students, Faculty, Ratio, NIRF, Approvals
  - School: Founded, Board, Medium, Classes, Students, Teachers, Ratio, Affiliation
  - Coaching: Founded, Exams, Students, Branches, Selections, Faculty
  - Library: Founded, Type, Books, Members, Open Days
```

### 4. `<ReviewsSection>` — Ratings & Reviews

```
Props: entityType, entityId, config

Layout:
  REVIEWS & RATINGS
  ┌──────────────────────────────┬──────────────────────────────┐
  │ ⭐ 4.2 / 5                  │ Rating Breakdown             │
  │ Based on 156 reviews         │ Academics     ████████░░ 4.3 │
  │                              │ Faculty       ███████░░░ 4.1 │
  │ 5⭐ ████████████████ 80     │ Infrastructure████████░░ 4.2 │
  │ 4⭐ ██████████░░░░░░ 45     │ Placements    █████████░ 4.5 │
  │ 3⭐ ████░░░░░░░░░░░░ 20     │ Campus Life   ███████░░░ 4.0 │
  │ 2⭐ ██░░░░░░░░░░░░░░  8     │ Value/Money   █████████░ 4.4 │
  │ 1⭐ █░░░░░░░░░░░░░░░  3     │                              │
  └──────────────────────────────┴──────────────────────────────┘

  [Write a Review] button → opens WriteReviewModal

  RECENT REVIEWS
  ┌────────────────────────────────────────────────────────────┐
  │ 👤 Aarav Sharma  |  Student  |  B.Tech CSE 2020-2024     │
  │ ⭐⭐⭐⭐½ (4.5)  |  2 months ago                          │
  │ "Great college with amazing placements"                    │
  │ ✅ Good faculty  ✅ Modern labs  ❌ Hostel food average    │
  │ 👍 12 found helpful                                        │
  └────────────────────────────────────────────────────────────┘

  - Rating categories driven by config.ratingCategories
  - Fetches from: GET /api/reviews/{entityType}/{entityId}
  - Sort options: Most Recent, Most Helpful, Highest Rating, Lowest Rating
  - Pagination: Load more / infinite scroll
```

### 5. `<WriteReviewModal>` — Submit Review Form

```
Fields:
  - Overall Rating (required, 1-5 stars)
  - Category ratings (driven by config — shows relevant categories per entity)
  - Review Title
  - Review Content (min 50 chars)
  - Pros (add multiple)
  - Cons (add multiple)
  - Name (required)
  - Email (required, not displayed publicly)
  - Role (dropdown: Student/Alumni/Parent/Faculty/Visitor)
  - Course (text field — for colleges)
  - Batch (text field — e.g., "2020-2024")

Submits to: POST /api/reviews/{entityType}/{entityId}
Shows: "Thank you! Your review will appear after moderation."
```

### 6. `<GallerySection>` — Image Gallery

```
Category tabs: All | Campus | Infrastructure | Events | Labs | Hostel
Image grid: 3 columns (desktop), 2 columns (tablet), 1 column (mobile)
Click image → full-screen lightbox with prev/next navigation
Video section below images (YouTube embeds)
```

### 7. `<FAQSection>` — FAQ Accordion

```
Accordion-style expandable Q&A
Click question → answer expands with smooth animation
Only one open at a time
Reads from entity.faqs array
```

### 8. `<ContactSidebar>` — Right Sidebar Contact Widget

```
Sticky sidebar (follows scroll)
Shows: Phone (clickable), Email (clickable), Website (link), Address, Map embed
Social media icons
"Get Directions" button → opens Google Maps
```

### 9. `<QuickFactsSidebar>` — Info Cards

```
Config-driven quick facts:
  College: [Established, Ownership, Approvals, NAAC, NIRF, Campus Size]
  School: [Board, Medium, Gender, Classes, Established]
  Coaching: [Founded, Exams, Branches, Selection Rate]
  Library: [Type, Books, Members, Open Days]
```

### 10. `<DynamicFilterSidebar>` — Listing Page Filters

```
Props: config (entityConfig), onFilterChange, activeFilters

Reads config.filterConfig to render:
  - select → Dropdown (fetches options from API if apiSource provided)
  - checkbox → Checkbox group
  - range → Range slider with min/max labels
  - boolean → Toggle switch

Behavior:
  - Filters sync with URL query parameters (shareable URLs)
  - Applying filter updates URL + triggers API call
  - "Clear All" resets all filters
  - Mobile: renders as bottom sheet / full-screen drawer
  - Shows applied filter count badge
```

### 11. `<EntityListCard>` — Listing Card

```
Props: entity, config, onCompareToggle

Layout:
┌─────────────────────────────────────────────────────────────┐
│ [Logo]  Entity Name                    ⭐ 4.2 (156 reviews) │
│         📍 City, State  |  Est. 1961  |  Government         │
│         [AICTE] [NAAC A++]                                   │
│                                                              │
│  💰 ₹2.5L - ₹4L   📊 94% Placement   📈 12 LPA avg        │
│                                        [Compare ☐] [Details→]│
└─────────────────────────────────────────────────────────────┘

  - Fields shown driven by config.cardFields
  - Compare checkbox adds to compare bar
  - Click → navigate to detail page
  - Hover: subtle lift animation + shadow
```

### 12. `<CompareBar>` — Sticky Bottom Compare Bar

```
Appears when user selects items for comparison (via checkbox on cards)
Shows: Selected entity thumbnails (up to 4) + "Compare Now" button + "Clear"
Fixed to bottom of viewport
Click "Compare Now" → navigate to /compare?type=xxx&ids=id1,id2
```

### 13. `<GlobalSearchBar>` — Header Search

```
Location: Top header bar
Behavior:
  1. User types → debounce 300ms → GET /api/search/suggest?q=...
  2. Dropdown shows grouped results:
     🎓 Colleges: IIT Delhi, IIT Bombay...
     🏫 Schools: DPS Dehradun, KV No.1...
     📚 Coaching: Allen Kota, FIITJEE Delhi...
     📖 Libraries: Delhi Public Library...
  3. Click result → navigate to detail page
  4. Press Enter → navigate to /search?q=...
  5. ESC / click outside → close dropdown
```

### 14. Other Shared Components

```
<BreadcrumbNav> — Home > Colleges > Engineering > IIT Delhi
<Pagination> — Page 1 2 3 ... 13 with prev/next
<SortControls> — Sort by: Rating | Fees | Name | Newest
<ShareWidget> — WhatsApp, Facebook, Twitter, Copy Link
<EmptyState> — No results illustration with message
<StickyApplyBar> — Mobile-only bottom sticky CTA (Apply Now | Call)
<BrochureDownload> — Modal: enter email → download PDF
<StarRating> — Reusable 1-5 star display (filled/half/empty)
```
