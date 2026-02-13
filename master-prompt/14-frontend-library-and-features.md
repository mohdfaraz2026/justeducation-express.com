# 14 — Frontend: Library Pages & Components

---

## Library Detail Page — `LibraryDetails.jsx`

### Page Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ Breadcrumb: Home > Libraries > Dehradun Public Library           │
├─────────────────────────────────────────────────────────────────┤
│ HERO HEADER (shared — color: #7C3AED Purple)                    │
│ Gallery + Name + Type badge + Books count + Rating              │
├─────────────────────────────────────────────────────────────────┤
│ [Overview] [Membership] [Collection] [Facilities]               │
│ [Reviews] [Gallery] [FAQ]                                       │
├────────────────────────────────────────┬────────────────────────┤
│ MAIN CONTENT                           │ SIDEBAR                │
│                                        │                        │
│ ─── OVERVIEW ─── (shared)              │ Quick Facts:           │
│ About + Highlights                     │ Type: Public           │
│                                        │ Books: 1.5L+           │
│ ─── TIMING ─── (library) 🆕           │ Members: 8,500         │
│ ┌──────────────────────────────────┐  │ Founded: 1956          │
│ │ 🕐 Open: 8:00 AM - 9:00 PM     │  │                        │
│ │ 📅 Mon-Sat (Closed: Sunday)     │  │ Timing:                │
│ │ 📌 Extended hours during exams   │  │ 8AM-9PM Mon-Sat        │
│ └──────────────────────────────────┘  │                        │
│                                        │ Contact + Map          │
│ ─── MEMBERSHIP ─── (library) 🆕       │                        │
│ Pricing cards (like SaaS pricing):     │                        │
│ ┌────────┐ ┌────────┐ ┌────────┐     │                        │
│ │Student │ │Monthly │ │Annual  │     │                        │
│ │₹200/mo │ │₹500/mo │ │₹4000/yr│     │                        │
│ │3 books │ │5 books │ │8 books │     │                        │
│ │Reading │ │Reading │ │Reading │     │                        │
│ │WiFi   │ │WiFi   │ │WiFi   │     │                        │
│ │       │ │Study  │ │Study  │     │                        │
│ │       │ │Room   │ │Locker │     │                        │
│ │[Join] │ │[Join] │ │[Join] │     │                        │
│ └────────┘ └────────┘ └────────┘     │                        │
│ ⭐ Popular plan highlighted            │                        │
│                                        │                        │
│ ─── COLLECTION ─── (library) 🆕       │                        │
│ Stats: 1.5L Books | 25K E-Books |     │                        │
│        500 Journals | 120 Magazines    │                        │
│ Genres: tag cloud                      │                        │
│ Languages available                    │                        │
│ Special collections info               │                        │
│ Online catalog link                    │                        │
│                                        │                        │
│ ─── FACILITIES ─── (library) 🆕       │                        │
│ Grid with ✅/❌:                       │                        │
│ ✅ Reading Room  ✅ AC  ✅ WiFi        │                        │
│ ✅ Study Rooms  ✅ Lockers  ✅ Print   │                        │
│ ✅ Silent Zone  ❌ Cafe  ✅ Parking    │                        │
│                                        │                        │
│ ─── REVIEWS + GALLERY + FAQ (shared)   │                        │
│ Review categories: Collection,         │                        │
│ Ambiance, Facilities, Staff,           │                        │
│ Accessibility                          │                        │
└────────────────────────────────────────┴────────────────────────┘
```

---

## Library-Specific Components

### `LibraryTiming.jsx` 🆕
```
  - Open/close time with clock icon
  - Open days as day pills (Mon-Sat green, Sun red)
  - Holiday list
  - Special timing notes (e.g., exam season hours)
```

### `LibraryMembership.jsx` 🆕
```
  - SaaS-style pricing cards (side-by-side)
  - Each plan: Name, Fee, Duration, Deposit, Books Allowed, Benefits
  - "Popular" badge on most chosen plan
  - "Join Now" CTA button on each card
  - Eligibility note per plan
```

### `LibraryCollection.jsx` 🆕
```
  - Stats counters: Books, E-Books, Journals, Magazines, Newspapers
  - Genre tag cloud (clickable tags)
  - Languages available as badges
  - E-Book / Digital access info
  - Rare collection highlight section
  - Online catalog search link
```

### `LibraryFacilities.jsx` 🆕
```
  - Icon grid same pattern as SchoolFacilities
  - Facilities specific to libraries: Reading Room, Study Rooms, etc.
```

---

## Library Config — `libraryConfig.js`

```javascript
export const libraryConfig = {
    key: 'library',
    apiPath: '/libraries',
    detailRoute: '/library',
    listingRoute: '/libraries',
    label: 'Library',
    pluralLabel: 'Libraries',
    icon: '📖',
    color: '#7C3AED',  // Purple

    ratingCategories: [
        { key: 'collection', label: 'Collection', icon: '📚' },
        { key: 'ambiance', label: 'Ambiance', icon: '🏛️' },
        { key: 'infrastructure', label: 'Facilities', icon: '🪑' },
        { key: 'staff', label: 'Staff', icon: '👨‍💼' },
        { key: 'accessibility', label: 'Accessibility', icon: '♿' }
    ],

    filterConfig: [
        { key: 'type', label: 'Library Type', type: 'checkbox',
          options: ['Public', 'Private', 'University', 'Digital', 'Community', 'Government'] },
        { key: 'cityId', label: 'City', type: 'select', apiSource: '/cities' },
        { key: 'stateId', label: 'State', type: 'select', apiSource: '/states' },
        { key: 'rating', label: 'Min Rating', type: 'range', min: 0, max: 5, step: 0.5 },
        { key: 'hasWifi', label: 'WiFi Available', type: 'boolean' },
        { key: 'hasStudyRoom', label: 'Study Room', type: 'boolean' }
    ],

    tabConfig: [
        { key: 'overview', label: 'Overview', icon: 'Info' },
        { key: 'timing', label: 'Timing', icon: 'Clock' },
        { key: 'membership', label: 'Membership', icon: 'CreditCard' },
        { key: 'collection', label: 'Collection', icon: 'Library' },
        { key: 'facilities', label: 'Facilities', icon: 'Building' },
        { key: 'reviews', label: 'Reviews', icon: 'Star' },
        { key: 'gallery', label: 'Gallery', icon: 'Image' },
        { key: 'faq', label: 'FAQ', icon: 'HelpCircle' }
    ],

    highlightFields: [
        { key: 'foundedYear', label: 'Founded' },
        { key: 'type', label: 'Type' },
        { key: 'totalBooks', label: 'Books' },
        { key: 'totalMembers', label: 'Members' },
        { key: 'timing.openDays', label: 'Open Days', format: (v) => v.length + ' days/week' }
    ],

    cardFields: ['type', 'city', 'rating', 'totalBooks', 'timing.openTime']
};
```

---

# 15 — Frontend: Compare, Search & Homepage

---

## Compare Feature

### Compare Page — `ComparePage.jsx`

```
URL: /compare?type=college&ids=id1,id2,id3

Layout (horizontal scroll table):
┌────────────────┬──────────┬──────────┬──────────┬──────────┐
│ ATTRIBUTE      │ College 1│ College 2│ College 3│ College 4│
├────────────────┼──────────┼──────────┼──────────┼──────────┤
│ [Logo+Name]    │ IIT D    │ IIT B    │ BITS P   │ DTU      │
│ City           │ Delhi    │ Mumbai   │ Pilani   │ Delhi    │
│ Rating         │ ⭐ 4.5  │ ⭐ 4.7  │ ⭐ 4.3  │ ⭐ 4.1  │
│ Ownership      │ Govt     │ Govt     │ Private  │ Govt     │
│ Established    │ 1961     │ 1958     │ 1964     │ 1941     │
│ NAAC           │ A++      │ A++      │ A+       │ A+       │
│ NIRF Rank      │ #5       │ #3       │ #28      │ #36      │
│ Avg Package    │ 20 LPA   │ 25 LPA   │ 12 LPA   │ 10 LPA   │
│ Highest Pkg    │ 2 Cr     │ 2.5 Cr   │ 1.2 Cr   │ 80 LPA   │
│ Placement %    │ 94%      │ 96%      │ 90%      │ 88%      │
│ Campus         │ 600 acre │ 550 acre │ 300 acre │ 164 acre │
│ Hostel Fee     │ ₹85K     │ ₹90K     │ ₹1.2L    │ ₹50K     │
│ ... more rows  │          │          │          │          │
└────────────────┴──────────┴──────────┴──────────┴──────────┘

Features:
  - Up to 4 entities side-by-side
  - Highlight best value in each row (green)
  - "Add Another" button → search modal
  - "Remove" button per entity
  - Color-coded headers per entity type
  - Mobile: cards stack vertically with comparison points
  - Different comparison attributes per entity type (config-driven)
  - Share comparison link
```

### Compare Flow

```
1. User on listing page → checks "Compare" checkbox on cards
2. CompareBar appears at bottom: "3 colleges selected [Compare Now]"
3. Click "Compare Now" → navigates to /compare?type=college&ids=id1,id2,id3
4. ComparePage fetches: GET /api/compare?type=college&ids=id1,id2,id3
5. Renders comparison table with all attributes
```

---

## Global Search

### Search Flow

```
1. GlobalSearchBar in header → user types → debounce 300ms
2. GET /api/search/suggest?q=iit → grouped results dropdown:
   ┌──────────────────────────────┐
   │ 🎓 Colleges                  │
   │   IIT Delhi                   │
   │   IIT Bombay                  │
   │   IIT Madras                  │
   │ 🏫 Schools                    │
   │   IIT Foundation School       │
   │ 📚 Coaching                   │
   │   IITians Pace                │
   │ 📖 Libraries                  │
   │   IIT Delhi Central Library   │
   │ 🔗 Streams                    │
   │   Engineering                 │
   │ ──────────────────────────── │
   │ 🔍 See all results for "iit"  │
   └──────────────────────────────┘
3. Click result → navigate to detail page
4. Press Enter or click "See all" → /search?q=iit
```

### Search Results Page — `SearchResultsPage.jsx`

```
URL: /search?q=iit&type=college

Layout:
  Entity type tabs: [All] [Colleges] [Schools] [Coaching] [Libraries]
  Results count: "24 results for 'iit'"
  Result cards (entity-appropriate — uses EntityListCard with correct config)
  Pagination
```

---

## Homepage Enhancement

### Homepage Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER + GlobalSearchBar                                         │
├─────────────────────────────────────────────────────────────────┤
│ HERO SECTION                                                     │
│ "Find the Best Education Near You"                               │
│ [Search Bar — large, prominent]                                  │
│ Quick filters: Colleges | Schools | Coaching | Libraries         │
├─────────────────────────────────────────────────────────────────┤
│ STATS BAR                                                        │
│ 5,000+ Colleges | 2,000+ Schools | 500+ Coaching | 300+ Libraries│
├─────────────────────────────────────────────────────────────────┤
│ EXPLORE BY CATEGORY                                              │
│ [🎓 Colleges] [🏫 Schools] [📚 Coaching] [📖 Libraries]        │
│ (cards with illustration + count + browse CTA)                   │
├─────────────────────────────────────────────────────────────────┤
│ TOP COLLEGES                                                     │
│ Horizontal scroll: 6 featured college cards                      │
│ [See All Colleges →]                                             │
├─────────────────────────────────────────────────────────────────┤
│ TOP SCHOOLS                                                      │
│ Horizontal scroll: 6 featured school cards                       │
│ [See All Schools →]                                              │
├─────────────────────────────────────────────────────────────────┤
│ TOP COACHING CENTERS                                             │
│ Horizontal scroll: 6 featured coaching cards                     │
│ [See All Coaching →]                                             │
├─────────────────────────────────────────────────────────────────┤
│ EXPLORE BY STREAM                                                │
│ Engineering | Medical | Management | Law | Arts | Commerce | ... │
│ (stream cards with icon + college count)                         │
├─────────────────────────────────────────────────────────────────┤
│ EXPLORE BY CITY                                                  │
│ Delhi | Mumbai | Bangalore | Pune | Hyderabad | Chennai | ...    │
│ (city cards with landmark image + institution count)             │
├─────────────────────────────────────────────────────────────────┤
│ EXPLORE BY EXAM                                                  │
│ JEE Main | NEET | CAT | GATE | UPSC | CLAT | ...                │
│ (exam cards linking to related colleges/coaching)                │
├─────────────────────────────────────────────────────────────────┤
│ RECENT REVIEWS (Carousel)                                        │
│ Latest approved reviews from across all entities                 │
├─────────────────────────────────────────────────────────────────┤
│ FOOTER                                                           │
│ About | Contact | Privacy | Links by stream | Links by city      │
└─────────────────────────────────────────────────────────────────┘

Data: GET /api/homepage/featured → returns all sections
```

---

## Frontend Routes — Complete `App.jsx`

```jsx
<Routes>
  <Route path="/" element={<MainLayout />}>
    <Route index element={<HomePage />} />
    <Route path="about" element={<About />} />

    {/* COLLEGES */}
    <Route path="colleges" element={<FilterPage type="college" />} />
    <Route path="college/:slug" element={<CollegeDetails />} />
    <Route path=":stream-colleges" element={<FilterPage type="college" />} />
    <Route path=":city/:stream-colleges" element={<FilterPage type="college" />} />

    {/* UNIVERSITIES */}
    <Route path="universities" element={<FilterPage type="university" />} />
    <Route path="university/:slug" element={<CollegeDetails />} />

    {/* SCHOOLS */}
    <Route path="schools" element={<SchoolListingPage />} />
    <Route path="school/:slug" element={<SchoolDetails />} />
    <Route path=":board-schools" element={<SchoolListingPage />} />
    <Route path=":board-schools/:city" element={<SchoolListingPage />} />

    {/* COACHING */}
    <Route path="coaching" element={<CoachingListingPage />} />
    <Route path="coaching/:slug" element={<CoachingDetails />} />
    <Route path=":exam-coaching" element={<CoachingListingPage />} />

    {/* LIBRARIES */}
    <Route path="libraries" element={<LibraryListingPage />} />
    <Route path="library/:slug" element={<LibraryDetails />} />

    {/* COMPARE & SEARCH */}
    <Route path="compare" element={<ComparePage />} />
    <Route path="search" element={<SearchResultsPage />} />
  </Route>
</Routes>
```
