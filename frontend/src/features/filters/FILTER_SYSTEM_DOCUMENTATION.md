# Complete Filter & URL System Documentation
## How JustEducation's Filter System Works

> **Complete Technical Guide**  
> Understanding URL structure, routing, filtering, and data flow

---

## 📍 URL Structure Analysis

### Your Current URL
```
http://localhost:5173/engineering-colleges/be-b-tech?city=nagpur&state=punjab&specialisation=qqq
```

### URL Breakdown

| Part | Value | Purpose | Source |
|------|-------|---------|--------|
| **Protocol** | `http://` | Standard web protocol | - |
| **Host** | `localhost:5173` | Vite dev server | - |
| **Path Part 1** | `/engineering-colleges` | Stream identifier | Route param `:streamSlug-colleges` |
| **Path Part 2** | `/be-b-tech` | Course slug (optional) | Route param `:courseSlug` |
| **Query: city** | `nagpur` | City filter (slugified) | User selection → slugified |
| **Query: state** | `punjab` | State filter (slugified) | User selection → slugified |
| **Query: specialisation** | `qqq` | Specialisation filter (slugified) | User selection → slugified |

---

## 🗺️ Complete System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER VISITS URL                          │
│  /engineering-colleges/be-b-tech?city=nagpur&state=punjab       │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                   1. REACT ROUTER (App.jsx)                      │
│  Route: /:streamSlug-colleges/:courseSlug                       │
│  Matches → Renders FilterPage component                         │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│              2. FILTER PAGE (FilterPage.jsx)                     │
│  • Extracts streamSlug from URL path                            │
│  • Extracts courseSlug from URL path                            │
│  • Passes to useFilters hook                                    │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│              3. useFilters HOOK (useFilters.js)                  │
│  A. Parse URL query params (city, state, etc.)                  │
│  B. Convert slugs to readable text (fromSlug)                   │
│  C. Initialize filter state                                     │
│  D. Sync with localStorage                                      │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│        4. DYNAMIC FILTER SIDEBAR (DynamicFilterSidebar.jsx)     │
│  A. Fetch filter configs from backend (/filters/active)         │
│  B. Apply stream-based filtering (show relevant courses)        │
│  C. Render filter UI components                                 │
│  D. Handle user selections                                      │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│           5. USER SELECTS FILTER (e.g., "Nagpur")               │
│  updateFilters({ city: "Nagpur" })                              │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│              6. useFilters UPDATES URL (useFilters.js)           │
│  A. Convert "Nagpur" → "nagpur" (toSlug)                        │
│  B. Update URL query params                                     │
│  C. Update localStorage                                         │
│  → URL becomes: ...?city=nagpur                                 │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│            7. FETCH COLLEGES (FilterPage.jsx)                    │
│  A. Build query params from filters                             │
│  B. Call collegesAPI.getAll(params)                             │
│  C. Backend filters colleges by criteria                        │
│  D. Display results                                             │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Complete Data Flow (Step by Step)

### Scenario: User Visits URL
```
URL: /engineering-colleges/be-b-tech?city=nagpur&state=punjab
```

#### Step 1: React Router Matches Route
**File**: `App.jsx`
```javascript
<Route path=":streamSlug-colleges/:courseSlug" element={<FilterPage />} />
```

**What happens**:
- `:streamSlug` = `engineering`
- `:courseSlug` = `be-b-tech`
- Renders `<FilterPage />` component

---

#### Step 2: FilterPage Extracts Path Params
**File**: `FilterPage.jsx`
```javascript
const { streamSlug, courseSlug } = useParams();
// streamSlug = "engineering"
// courseSlug = "be-b-tech"

// Manual fallback parsing
const match = location.pathname.match(/\/([a-z-]+)-colleges/);
const defaultStream = match ? match[1] : '';
// defaultStream = "engineering"
```

**What happens**:
- Extracts stream from URL path
- Extracts course from URL path (optional)
- Passes `defaultStream` to `useFilters`

---

#### Step 3: useFilters Initializes Filter State
**File**: `useFilters.js`

**3A. Parse Query Params**
```javascript
// URL query: ?city=nagpur&state=punjab&specialisation=qqq

const fromSlug = (slug) => {
    return slug.split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

for (let [key, value] of searchParams.entries()) {
    const readableKey = fromSlug(key);    // "city" → "City"
    const readableValue = fromSlug(value); // "nagpur" → "Nagpur"
    
    initialFilters[readableKey] = readableValue;
}

// Result:
{
    City: "Nagpur",
    State: "Punjab", 
    Specialisation: "Qqq"
}
```

**3B. Set Stream from Path**
```javascript
if (defaultStream && !initialFilters.stream) {
    initialFilters.stream = defaultStream; // "engineering"
}

// Final filter state:
{
    stream: "engineering",
    City: "Nagpur",
    State: "Punjab",
    Specialisation: "Qqq"
}
```

---

#### Step 4: DynamicFilterSidebar Fetches Filters
**File**: `DynamicFilterSidebar.jsx`

**4A. Fetch Filter Configs**
```javascript
const response = await fetch(`${API_URL}/filters/active`);
// Returns all active filter configurations from database
```

**Backend Returns** (Example):
```json
{
  "success": true,
  "data": [
    {
      "filterId": "courses",
      "displayName": "Courses",
      "type": "checkbox",
      "options": [
        {
          "value": "BE / B.Tech",
          "metadata": {
            "streamId": "engineering",
            "streamName": "Engineering"
          }
        },
        {
          "value": "Diploma in Engineering",
          "metadata": {
            "streamId": "engineering",
            "streamName": "Engineering"
          }
        }
      ]
    },
    {
      "filterId": "city",
      "displayName": "City",
      "type": "checkbox",
      "options": [
        { "value": "Nagpur" },
        { "value": "Pune" },
        { "value": "Mumbai" }
      ]
    }
  ]
}
```

**4B. Filter Courses by Stream**
```javascript
const activeFilters = useMemo(() => {
    let filteredFilters = [...rawFilters];
    
    // Hide stream filter from sidebar
    filteredFilters = filteredFilters.filter(f => f.filterId !== 'stream');
    
    // Filter courses to show only engineering courses
    const selectedStream = filters.stream; // "engineering"
    
    if (selectedStream) {
        filteredFilters = filteredFilters.map(filter => {
            if (filter.filterId === 'courses') {
                return {
                    ...filter,
                    options: filter.options.filter(opt => {
                        const streamId = opt.metadata?.streamId;
                        return streamId === selectedStream;
                    })
                };
            }
            return filter;
        });
    }
    
    return filteredFilters;
}, [rawFilters, filters.stream]);
```

**Result**: Sidebar shows only Engineering courses

---

#### Step 5: User Clicks Filter (e.g., "Pune")
**File**: `DynamicFilterSidebar.jsx`

```javascript
const handleFilterChange = (filterId, value) => {
    onFilterChange({ [filterId]: value });
    // onFilterChange is passed from FilterPage
    // which calls useFilters.updateFilters
};

// User clicks "Pune" in City filter
handleFilterChange('city', 'Pune');
```

---

#### Step 6: useFilters Updates URL
**File**: `useFilters.js`

**6A. Update Filter State**
```javascript
updateFilters({ city: 'Pune' });

// New filter state:
{
    stream: "engineering",
    City: "Pune",        // Changed!
    State: "Punjab",
    Specialisation: "Qqq"
}
```

**6B. Build URL with Slugs**
```javascript
const toSlug = (text) => {
    return text.toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '-')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '').replace(/-+$/, '');
};

Object.keys(filters).forEach(key => {
    if (key === 'stream') return; // Skip stream (in path)
    
    if (filters[key]) {
        const slugKey = toSlug(key);      // "City" → "city"
        const slugValue = toSlug(filters[key]); // "Pune" → "pune"
        params[slugKey] = slugValue;
    }
});

// URL params:
{
    city: "pune",
    state: "punjab",
    specialisation: "qqq"
}

// Final URL:
// /engineering-colleges/be-b-tech?city=pune&state=punjab&specialisation=qqq
```

**6C. Update Browser URL**
```javascript
setSearchParams(params, { replace: true });
// Browser URL bar updates immediately
```

**6D. Save to localStorage**
```javascript
const toStore = { ...filters };
delete toStore.stream; // Don't persist stream

localStorage.setItem('justedu_filters', JSON.stringify(toStore));
```

---

#### Step 7: Fetch Filtered Colleges
**File**: `FilterPage.jsx`

**7A. Build API Request**
```javascript
useEffect(() => {
    const fetchColleges = async () => {
        const params = {
            ...filters,  // All filter values
            sortBy,      // "rating"
            order,       // "desc"
            page,        // 1
            limit: 20
        };
        
        const response = await collegesAPI.getAll(params);
        // Backend filters colleges by all criteria
        setColleges(response.data.colleges);
    };
    
    fetchColleges();
}, [filters, sortBy, order, page]);
```

**7B. Backend Query**
```javascript
// Backend receives:
{
    stream: "engineering",
    City: "Pune",
    State: "Punjab",
    Specialisation: "Qqq",
    sortBy: "rating",
    order: "desc",
    page: 1,
    limit: 20
}

// MongoDB query (example):
db.colleges.find({
    stream: "engineering",
    "location.city": "Pune",
    "location.state": "Punjab",
    "programs.specialisation": "Qqq"
})
.sort({ rating: -1 })
.limit(20)
```

**7C. Display Results**
```javascript
{colleges.map((college) => (
    <CollegeCard key={college._id} college={college} />
))}
```

---

## 🛣️ Routing Configuration

### App.jsx Routes
```javascript
<Routes>
    <Route path="/" element={<MainLayout />}>
        {/* Home */}
        <Route index element={<HomePage />} />
        
        {/* Filter Routes */}
        <Route path="filter" element={<FilterPage />} />
        
        {/* Dynamic Stream Routes: /engineering-colleges */}
        <Route path=":streamSlug-colleges" element={<FilterPage />} />
        
        {/* Stream + Course: /engineering-colleges/btech */}
        <Route path=":streamSlug-colleges/:courseSlug" element={<FilterPage />} />
        
        {/* College Details */}
        <Route path="college/:id" element={<CollegeDetails />} />
    </Route>
</Routes>
```

### Route Matching Examples

| URL | Matched Route | Params Extracted |
|-----|---------------|------------------|
| `/filter` | `filter` | None |
| `/engineering-colleges` | `:streamSlug-colleges` | `streamSlug="engineering"` |
| `/engineering-colleges/be-b-tech` | `:streamSlug-colleges/:courseSlug` | `streamSlug="engineering"`, `courseSlug="be-b-tech"` |
| `/medical-colleges/mbbs` | `:streamSlug-colleges/:courseSlug` | `streamSlug="medical"`, `courseSlug="mbbs"` |

---

## 🔧 Key Components

### 1. FilterPage.jsx
**Responsibility**: Main filter page orchestrator

```javascript
const FilterPage = () => {
    const { streamSlug, courseSlug } = useParams();
    
    // Extract stream from URL
    const defaultStream = streamSlug?.replace('-colleges', '');
    
    // Initialize filters with stream
    const { filters, updateFilters, clearFilters } = useFilters(defaultStream);
    
    // Fetch colleges based on filters
    useEffect(() => {
        fetchColleges(filters);
    }, [filters]);
    
    return (
        <DynamicFilterSidebar 
            filters={filters}
            onFilterChange={updateFilters}
        />
    );
};
```

---

### 2. useFilters.js Hook
**Responsibility**: Filter state management & URL sync

**Key Functions**:

#### Initialize from URL
```javascript
const [filters, setFilters] = useState(() => {
    // Parse query params
    // Convert slugs to readable text
    // Merge with localStorage
    // Set default stream
});
```

#### Update URL on Filter Change
```javascript
useEffect(() => {
    // Convert filter values to slugs
    // Update URL query params
    // Save to localStorage
}, [filters]);
```

#### Provide Update Methods
```javascript
return {
    filters,          // Current filter state
    updateFilters,    // Update specific filters
    clearFilters,     // Reset all filters
    sortBy, order, page,
    updateSort, setPage
};
```

---

### 3. DynamicFilterSidebar.jsx
**Responsibility**: Fetch & render filter UI

**Key Features**:

#### A. Fetch Filter Configs
```javascript
useEffect(() => {
    fetchActiveFilters(); // GET /filters/active
}, []); // Only once on mount
```

#### B. Stream-Based Filtering
```javascript
const activeFilters = useMemo(() => {
    // Hide stream filter
    // Show only courses for selected stream
    // Show only specs for selected course/stream
}, [rawFilters, filters.stream, filters.courses]);
```

#### C. Render Filters
```javascript
{activeFilters.map((filter) => (
    <FilterSection filter={filter}>
        {renderFilter(filter)}
    </FilterSection>
))}
```

---

## 💾 State Management

### Filter State Object
```javascript
{
    stream: "engineering",           // From URL path
    City: "Nagpur",                  // From query param (converted from slug)
    State: "Punjab",                 // From query param (converted from slug)
    Specialisation: "Qqq",           // From query param (converted from slug)
    courses: ["Be B Tech"],          // From query param (converted from slug)
    Approval: "Ugc"                  // From query param (converted from slug)
}
```

### localStorage Persistence
```javascript
// Saved to localStorage (without stream)
{
    "City": "Nagpur",
    "State": "Punjab",
    "Specialisation": "Qqq",
    "courses": ["Be B Tech"],
    "Approval": "Ugc"
}
```

### URL Representation
```
/engineering-colleges/be-b-tech?city=nagpur&state=punjab&specialisation=qqq&approval=ugc
```

---

## 🔄 Slug Conversion System

### toSlug() - Readable → URL-friendly
```javascript
"BE / B.Tech" → "be-b-tech"
"Nagpur"      → "nagpur"
"4+ Rating"   → "4-rating"
"M.Tech CSE"  → "mtech-cse"
```

**Rules**:
1. Lowercase
2. Spaces → hyphens
3. Remove special characters (/, ., +, etc.)
4. Multiple hyphens → single hyphen
5. Trim hyphens from ends

### fromSlug() - URL-friendly → Readable
```javascript
"be-b-tech"   → "Be B Tech"
"nagpur"      → "Nagpur"
"4-rating"    → "4 Rating"
"mtech-cse"   → "Mtech Cse"
```

**Rules**:
1. Split by hyphens
2. Capitalize first letter of each word
3. Join with spaces

---

## 🎯 Complete Example Flow

### User Journey: Finding Engineering Colleges in Nagpur

#### 1. User Lands on Homepage
```
URL: http://localhost:5173/
```

#### 2. User Clicks "Engineering Colleges"
```javascript
// HomePage.jsx
<Link to="/engineering-colleges">Engineering</Link>

// Navigates to:
URL: /engineering-colleges
```

#### 3. FilterPage Loads
```
Stream: "engineering" (from URL path)
Filters: { stream: "engineering" }
URL: /engineering-colleges
```

#### 4. Sidebar Fetches Filters
```
Backend: GET /filters/active
Returns: All filter configs
Filters: Only Engineering courses shown (stream-based filtering)
```

#### 5. User Selects "BE / B.Tech"
```javascript
updateFilters({ courses: ["BE / B.Tech"] })

// URL updates to:
/engineering-colleges?courses=be-b-tech
```

#### 6. User Selects City: "Nagpur"
```javascript
updateFilters({ city: "Nagpur" })

// URL updates to:
/engineering-colleges?courses=be-b-tech&city=nagpur
```

#### 7. User Selects State: "Maharashtra"
```javascript
updateFilters({ state: "Maharashtra" })

// URL updates to:
/engineering-colleges?courses=be-b-tech&city=nagpur&state=maharashtra
```

#### 8. Backend Fetches Filtered Colleges
```javascript
GET /colleges?stream=engineering&courses=BE / B.Tech&City=Nagpur&State=Maharashtra

// MongoDB filters:
{
    stream: "engineering",
    "programs.courseName": "BE / B.Tech",
    "location.city": "Nagpur",
    "location.state": "Maharashtra"
}

// Returns matching colleges
```

#### 9. User Shares URL
```
URL: /engineering-colleges?courses=be-b-tech&city=nagpur&state=maharashtra

// Friend opens link
// All filters automatically applied!
// Same results shown
```

---

## 📊 URL Pattern Summary

### Supported URL Patterns

| Pattern | Example | Description |
|---------|---------|-------------|
| Base filter page | `/filter` | Generic filter page |
| Stream filter | `/engineering-colleges` | Stream-specific colleges |
| Stream + Course | `/engineering-colleges/btech` | Stream + specific course |
| With filters | `/engineering-colleges?city=pune` | Stream + query filters |
| Full | `/engineering-colleges/btech?city=pune&approval=ugc` | Complete filtered URL |

---

## 🔍 Debugging Guide

### Check Filter State
```javascript
// In FilterPage.jsx
console.log('Current filters:', filters);
```

### Check URL Params
```javascript
// In useFilters.js
console.log('Query params:', Object.fromEntries(searchParams));
```

### Check Stream Detection
```javascript
// In FilterPage.jsx
console.log('Detected stream:', defaultStream);
```

### Check Backend Request
```javascript
// In FilterPage.jsx
console.log('Fetching with params:', params);
```

---

## ✅ System Benefits

1. ✅ **SEO-Friendly URLs** - Clean, readable, shareable
2. ✅ **State Persistence** - Works with browser back/forward
3. ✅ **localStorage Backup** - Filters saved across sessions
4. ✅ **Shareable Links** - Copy URL, share exact filter state
5. ✅ **Stream-Based Filtering** - Only relevant courses shown
6. ✅ **Dynamic Filters** - Filters loaded from database
7. ✅ **Professional URLs** - No ugly encoded characters

---

**Complete Filter System** ✅  
**URL Structure** ✅  
**State Management** ✅  
**SEO Optimized** ✅
