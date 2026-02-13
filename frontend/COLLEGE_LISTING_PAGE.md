# College Listing Page Documentation

## Page Overview

**Route**: `/[city]/[stream]-colleges/[course]?[filters]`  
**Component**: `FilterPage.jsx`  
**Purpose**: Display filtered list of colleges with sidebar filters

## Layout Structure

```
┌─────────────────────────────────────────────────────┐
│  Breadcrumb: Home > Pune > Engineering > B.Tech     │
├─────────────┬───────────────────────────────────────┤
│             │  Sort Controls                        │
│  Filter     │  (Rating, Fees, Name)                 │
│  Sidebar    │                                       │
│             ├───────────────────────────────────────┤
│  □ City     │  College Card 1                       │
│  □ Courses  │  [Logo] Name, Location, Rating        │
│  □ State    │  Programs, Fees, Facilities           │
│  □ Spec     │                                       │
│  □ Owner    ├───────────────────────────────────────┤
│  □ Approval │  College Card 2                       │
│  ⭐ Rating  │  [Logo] Name, Location, Rating        │
│  💰 Fees    │  Programs, Fees, Facilities           │
│             │                                       │
│  [Clear]    ├───────────────────────────────────────┤
│             │  College Card 3                       │
│             │  ...                                  │
│             │                                       │
│             ├───────────────────────────────────────┤
│             │  Pagination (1 2 3 ... 10)            │
└─────────────┴───────────────────────────────────────┘
```

## Components

### 1. Breadcrumb Component
**Location**: `src/shared/components/ui/Breadcrumb.jsx`

Features:
- Hierarchical navigation
- Clickable path segments
- Shows: Home > City > Stream > Course > Filters
- URL-aware (auto-updates with route)

### 2. FilterSidebar Component
**Location**: `src/features/filters/components/DynamicFilterSidebar.jsx`

Features:
- Dynamic filter rendering
- Stream-based filtering
- Multi-select support
- Search functionality
- Clear all button
- Filter counts
- Collapsible sections

Filters Displayed:
1. City (checkbox, searchable)
2. Courses (checkbox, stream-filtered)
3. State (select dropdown)
4. Specialisation (select, course-filtered)
5. Ownership (checkbox)
6. Approval (checkbox)
7. Rating (radio)
8. Fees (range/checkbox)

### 3. SortControls Component
**Location**: `src/features/filters/components/SortControls.jsx`

Options:
- Sort by: Rating (default), Fees, Name, Established Year
- Order: Ascending, Descending
- Display: Results count

### 4. CollegeCard Component
**Location**: `src/features/colleges/components/CollegeCard.jsx`

Displays:
- College logo
- College name (clickable → details page)
- Location (City, State)
- Rating (stars + number)
- Programs offered
- Fees range
- Facilities (icons)
- Quick actions (Compare, Save, Apply)

### 5. Pagination Component
**Location**: `src/shared/components/ui/Pagination.jsx`

Features:
- Page numbers
- Previous/Next buttons
- Jump to page
- Results per page: 20
- URL parameter: `?page=2`

## Data Flow

### 1. URL Parsing
```javascript
URL: /pune/engineering-colleges/btech?specialisation=cse

Parsed:
{
  city: "Pune",
  stream: "engineering",
  courses: ["Btech"],
  specialisation: "Cse"
}
```

### 2. Filter State Management
```javascript
const { filters, updateFilters } = useFilters(defaultStream, initialFilters)

filters = {
  stream: "engineering",
  City: "Pune",
  courses: ["Btech"],
  Specialisation: "Cse"
}
```

### 3. API Request
```javascript
GET /api/colleges?
  stream=engineering
  &City=Pune
  &courses=Btech
  &Specialisation=Cse
  &sortBy=rating
  &order=desc
  &page=1
  &limit=20
```

### 4. Backend Filtering
```javascript
let query = {
  stream: "engineering",
  "location.city": "Pune",
  "programs.courseName": { $in: ["Btech"] },
  "programs.specializations": { $in: ["CSE"] }
}

const colleges = await College.find(query)
  .sort({ rating: -1 })
  .limit(20)
  .skip(0)
```

### 5. Display Results
```javascript
{colleges.map(college => (
  <CollegeCard key={college._id} college={college} />
))}
```

## Filter Interactions

### Select City → Update URL
```javascript
User clicks: "Mumbai"

updateFilters({ City: "Mumbai" })

URL changes: /mumbai/engineering-colleges/btech?specialisation=cse

Page re-renders with Mumbai colleges
```

### Select Course → Filter Specialisations
```javascript
User selects: "M.Tech"

updateFilters({ courses: ["Btech", "Mtech"] })

Specialisation dropdown updates:
- Shows specialisations for both B.Tech AND M.Tech
- OR shows combined list
```

### Clear Filters → Reset
```javascript
User clicks: "Clear All"

clearFilters()

URL: /engineering-colleges
Filters: { stream: "engineering" }
All colleges in engineering stream shown
```

## State Management

### useFilters Hook
```javascript
const {
  filters,        // Current filter state
  sortBy,         // Sort field
  order,          // asc/desc
  page,           // Page number
  updateFilters,  // Update specific filters
  clearFilters,   // Reset all (except stream)
  updateSort,     // Change sort
  setPage         // Change page
} = useFilters(defaultStream, initialFilters)
```

### localStorage Persistence
```javascript
// Saves on filter change
localStorage.setItem('college_filters', JSON.stringify({
  City: "Pune",
  courses: ["Btech"],
  Specialisation: "CSE"
}))

// Loads on page mount
const savedFilters = JSON.parse(localStorage.getItem('college_filters'))
```

## SEO Optimization

### Dynamic Meta Tags
```javascript
<DynamicHelmet
  title={`${stream} Colleges in ${city} | ${course}`}
  description={`Find best ${stream} colleges in ${city} offering ${course}`}
  keywords={[stream, city, course, "colleges", "admission"]}
  canonicalUrl={`/${city}/${stream}-colleges/${course}`}
/>
```

### Structured Data (Schema.org)
```javascript
{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Engineering Colleges in Pune",
  "description": "List of engineering colleges in Pune",
  "url": "/pune/engineering-colleges",
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [...]
  }
}
```

## Loading States

### Initial Load
```javascript
{loading ? (
  <div className="spinner">Loading colleges...</div>
) : colleges.length > 0 ? (
  <CollegeList colleges={colleges} />
) : (
  <NoResults />
)}
```

### Filter Change
```javascript
// Debounced filter updates
useEffect(() => {
  const timer = setTimeout(() => {
    fetchColleges(filters)
  }, 300)
  
  return () => clearTimeout(timer)
}, [filters])
```

## Responsive Design

### Desktop (>1024px)
- Sidebar: Fixed left (25% width)
- Content: Right (75% width)
- 2-column card layout

### Tablet (768px - 1024px)
- Sidebar: Collapsible drawer
- Content: Full width
- 1-column card layout

### Mobile (<768px)
- Sidebar: Bottom sheet/modal
- Content: Full width
- Stack layout
- Sticky filter button

## Performance Optimizations

### Pagination
- Limit: 20 results per page
- Lazy load images
- Virtual scrolling for large lists

### Caching
```javascript
// Cache filter configs
const filterConfigs = useMemo(() => 
  fetchFilterConfigs(), 
  []
)

// Cache parsed URL
const initialFilters = useMemo(() =>
  parseOptimizedUrl(pathname, searchParams),
  [pathname, searchParams]
)
```

### Debouncing
```javascript
// Debounce search input
const debouncedSearch = useDebouncedValue(searchQuery, 300)
```

## Analytics Events

```javascript
// Track filter selections
trackEvent('filter_applied', {
  filter: 'city',
  value: 'Pune',
  stream: 'engineering'
})

// Track college card clicks
trackEvent('college_clicked', {
  collegeId: college._id,
  position: index,
  filters: filters
})

// Track pagination
trackEvent('page_changed', {
  from: 1,
  to: 2,
  totalResults: 150
})
```
