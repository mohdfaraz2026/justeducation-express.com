# Frontend Architecture Documentation

## 📋 Table of Contents
1. [Overview](#overview)
2. [Project Structure](#project-structure)
3. [URL Structure & Optimization](#url-structure--optimization) **⭐ NEW**
4. [Filter System](#filter-system)
5. [Data Flow](#data-flow)
6. [Key Components](#key-components)
7. [Routing](#routing)
8. [State Management](#state-management)
9. [API Integration](#api-integration)
10. [History & Documentation](#history--documentation) **⭐ NEW**
11. [Common Issues & Solutions](#common-issues--solutions)

---

## 🎯 Overview

**Project**: JustEducation - College/University Discovery Platform  
**Framework**: React 18 + Vite  
**Router**: React Router v7.12.0  
**Styling**: Tailwind CSS  
**Last Major Update**: 2026-02-11 (URL Structure Optimization)

### Purpose
A platform for students to discover and compare educational institutions across different streams (Engineering, Medical, Management, etc.) with advanced filtering capabilities.

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── layouts/
│   │   │   ├── MainLayout.jsx      # App-wide layout with Header/Footer
│   │   │   ├── Header.jsx          # Navigation header
│   │   │   └── Footer.jsx          # Page footer
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── homepage/
│   │   │   └── Home.jsx            # Landing page with stream cards
│   │   │
│   │   ├── filter/
│   │   │   ├── FilterPage.jsx      # Main filter page (/:streamSlug-colleges)
│   │   │   │
│   │   │   ├── components/
│   │   │   │   ├── DynamicFilterSidebar.jsx  # Left sidebar with filters
│   │   │   │   ├── SortControls.jsx          # Sort options (rating, fees, etc.)
│   │   │   │   ├── CollegeListCard.jsx       # College card display
│   │   │   │   ├── Pagination.jsx            # Page navigation
│   │   │   │   │
│   │   │   │   └── filters/
│   │   │   │       ├── CourseFilter.jsx      # Course multi-select filter
│   │   │   │       ├── CheckboxFilter.jsx    # Generic checkbox filter
│   │   │   │       ├── RadioFilter.jsx       # Generic radio filter
│   │   │   │       └── TextFilter.jsx        # Text input filter
│   │   │   │
│   │   │   └── hooks/
│   │   │       └── useFilters.js   # Filter state management hook
│   │   │
│   │   ├── universityViewPage/
│   │   │   └── CollegeDetails.jsx  # College detail page
│   │   │
│   │   └── ...
│   │
│   ├── services/
│   │   └── api.js                  # API service layer
│   │
│   ├── data/
│   │   └── streams.js              # Static stream data (Engineering, Medical, etc.)
│   │
│   ├── App.jsx                     # Root component with routing
│   ├── main.jsx                    # App entry point
│   └── index.css                   # Global styles
│
└── ARCHITECTURE.md (this file)     # Architecture documentation
```

---

## 🔍 Filter System

### Overview
The filter system allows users to filter colleges by stream, courses, location, fees, and other criteria. It uses **client-side filtering** for performance.

### Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                       User Journey                          │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  Home.jsx - Stream Selection (Engineering, Medical, etc.)   │
│  URL: /                                                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ Click "Engineering"
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  FilterPage.jsx - College Listing with Filters              │
│  URL: /engineering-colleges                                 │
│                                                              │
│  ┌──────────────────────┐  ┌────────────────────────────┐  │
│  │ DynamicFilterSidebar │  │   College Cards            │  │
│  │ (Left Panel)         │  │   (Right Panel)            │  │
│  │                      │  │                            │  │
│  │ • Stream (Hidden)    │  │   [College 1]             │  │
│  │ • Courses ✓          │  │   [College 2]             │  │
│  │ • City               │  │   [College 3]             │  │
│  │ • Fees               │  │   ...                      │  │
│  │ • Ownership          │  │                            │  │
│  │ • Rating             │  │   [Pagination]            │  │
│  └──────────────────────┘  └────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Key Design Decisions

#### 1. Client-Side Filtering ✅
**Decision**: Fetch all filter options once, filter in browser

**Rationale**:
- ⚡ Instant filtering (no API calls on filter change)
- 🚀 Better UX (no loading spinners)
- 💰 Reduced server load
- 📊 Only ~43 courses total (small dataset)

**Flow**:
```
1. User visits /engineering-colleges
2. DynamicFilterSidebar fetches ALL 43 courses (one-time API call)
3. useMemo filters based on filters.stream = "engineering"
4. Only 3 Engineering courses shown
5. User switches to /medical-colleges
6. No API call! Instantly shows MBBS, BDS from existing data
```

#### 2. URL-Based Stream Selection ✅
**Decision**: Stream is part of URL path, not query param

**Rationale**:
- ✅ SEO-friendly URLs: `/engineering-colleges` vs `/colleges?stream=engineering`
- ✅ Shareable, bookmarkable URLs
- ✅ Semantic routing

**Implementation**:
```jsx
// Route: /:streamSlug-colleges
// URL: /engineering-colleges
// Extracted: streamSlug = "engineering"
```

#### 3. Metadata-Based Filtering ✅
**Decision**: Course options include metadata (streamId, streamName)

**Rationale**:
- ✅ Enables client-side filtering
- ✅ Single source of truth
- ✅ Flexible for future filters

**Example**:
```json
{
  "filterId": "courses",
  "options": [
    {
      "value": "B.Tech",
      "label": "B.Tech (Engineering)",
      "metadata": {
        "streamId": "engineering",
        "streamName": "Engineering",
        "duration": "4 Years"
      }
    }
  ]
}
```

---

## 🔄 Data Flow

### Complete Request Flow

```
┌─────────────────────────────────────────────────────────────┐
│ 1. USER NAVIGATES TO /engineering-colleges                  │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. App.jsx - Route Matches                                  │
│    <Route path=":streamSlug-colleges" element={<FilterPage/>│
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. FilterPage.jsx - Extract Stream from URL                 │
│    - Manual parsing: /engineering-colleges → "engineering"  │
│    - Passes to useFilters(defaultStream)                    │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. useFilters.js - Initialize Filter State                  │
│    - Sets filters.stream = "engineering"                    │
│    - Syncs with URL query params                            │
│    - Loads from localStorage (if any)                       │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. DynamicFilterSidebar.jsx - Fetch Filters                 │
│    API: GET /filters/active                                 │
│    Response: All 43 courses with metadata                   │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 6. DynamicFilterSidebar.jsx - Client-Side Filter            │
│    useMemo(() => {                                          │
│      return courses.filter(course =>                        │
│        course.metadata.streamId === "engineering"           │
│      );                                                      │
│    }, [rawFilters, filters.stream]);                        │
│                                                              │
│    Result: 3 courses (B.Tech, M.Tech, Diploma)             │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 7. FilterPage.jsx - Fetch Colleges                          │
│    API: GET /colleges?stream=engineering&page=1&limit=12    │
│    Response: College list matching filters                  │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 8. RENDER - Display Results                                 │
│    - Left: 3 Engineering courses in filter                  │
│    - Right: College cards                                   │
└─────────────────────────────────────────────────────────────┘
```

### User Interaction Flow

```
┌─────────────────────────────────────────────────────────────┐
│ USER CLICKS "B.Tech" CHECKBOX                               │
└─────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────┐
│ CourseFilter.jsx                                            │
│   handleToggle("B.Tech")                                    │
│   → onChange(["B.Tech"])                                    │
└─────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────┐
│ DynamicFilterSidebar.jsx                                    │
│   handleFilterChange("courses", ["B.Tech"])                 │
│   → onFilterChange({ courses: ["B.Tech"] })                 │
└─────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────┐
│ FilterPage.jsx                                              │
│   updateFilters({ courses: ["B.Tech"] })                    │
└─────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────┐
│ useFilters.js                                               │
│   1. setFilters({ ...filters, courses: ["B.Tech"] })        │
│   2. Update URL: ?courses=B.Tech                            │
│   3. Save to localStorage                                   │
└─────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────┐
│ FilterPage.jsx - useEffect Triggered                        │
│   fetchColleges({ stream: "engineering", courses: ["B.Tech"]│
└─────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────┐
│ API Call                                                    │
│   GET /colleges?stream=engineering&courses=B.Tech           │
└─────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────┐
│ Re-render with Filtered Colleges                            │
└─────────────────────────────────────────────────────────────┘
```

---

## 🧩 Key Components

### 1. FilterPage.jsx
**Location**: `src/pages/filter/FilterPage.jsx`

**Purpose**: Main container for college listing and filtering

**Responsibilities**:
- Extract stream from URL
- Manage filter state via `useFilters` hook
- Fetch college data from API
- Render sidebar and college cards
- Handle pagination and sorting

**Key Code**:
```jsx
const FilterPage = () => {
    const location = useLocation();
    
    // Extract "engineering" from "/engineering-colleges"
    const match = location.pathname.match(/\/([a-z-]+)-colleges/);
    const defaultStream = match ? match[1] : '';
    
    // Initialize filters
    const { filters, updateFilters, clearFilters } = useFilters(defaultStream);
    
    // Fetch colleges whenever filters change
    useEffect(() => {
        fetchColleges({ ...filters, page, sortBy, order });
    }, [filters, page, sortBy, order]);
    
    return (
        <div>
            <DynamicFilterSidebar 
                filters={filters}
                onFilterChange={updateFilters}
                onClearFilters={clearFilters}
            />
            <CollegeListCards colleges={colleges} />
        </div>
    );
};
```

**Important Notes**:
- ⚠️ Uses manual URL parsing because `useParams()` doesn't work with `:streamSlug-colleges` pattern (React Router v7 bug)
- ✅ This is intentional and professional - not a hack!

---

### 2. DynamicFilterSidebar.jsx
**Location**: `src/pages/filter/components/DynamicFilterSidebar.jsx`

**Purpose**: Display and manage all filter options

**Responsibilities**:
- Fetch all filter configurations from `/filters/active`
- Apply client-side filtering based on selected stream
- Render appropriate filter components (Checkbox, Radio, Course, etc.)
- Handle filter changes and pass to parent

**Key Code**:
```jsx
const DynamicFilterSidebar = ({ filters, onFilterChange, onClearFilters }) => {
    const [rawFilters, setRawFilters] = useState([]);
    
    // Fetch ALL filters once
    useEffect(() => {
        fetch('/filters/active')
            .then(res => res.json())
            .then(data => setRawFilters(data.data));
    }, []);
    
    // Filter courses based on selected stream
    const activeFilters = useMemo(() => {
        return rawFilters.map(filter => {
            if (filter.filterId === 'courses') {
                return {
                    ...filter,
                    options: filter.options.filter(opt =>
                        opt.metadata?.streamId === filters.stream
                    )
                };
            }
            return filter;
        });
    }, [rawFilters, filters.stream]);
    
    return (
        <div>
            {activeFilters.map(filter => renderFilter(filter))}
        </div>
    );
};
```

**Important Notes**:
- ✅ Fetches ALL 43 courses once (client-side filtering)
- ✅ Stream filter is ALWAYS hidden (determined by URL)
- ✅ Uses `useMemo` for performance optimization

---

### 3. useFilters.js Hook
**Location**: `src/pages/filter/hooks/useFilters.js`

**Purpose**: Centralized filter state management

**Responsibilities**:
- Manage filter state
- Sync filters with URL query parameters
- Persist filters to localStorage
- Provide update and clear functions

**Key Code**:
```jsx
const useFilters = (defaultStream) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [filters, setFilters] = useState(() => {
        const initialFilters = {};
        
        // Load from URL query params
        searchParams.forEach((value, key) => {
            initialFilters[key] = value.includes(',') 
                ? value.split(',') 
                : value;
        });
        
        // Load from localStorage if no URL params
        if (Object.keys(initialFilters).length === 0) {
            const stored = localStorage.getItem('college_filters');
            if (stored) Object.assign(initialFilters, JSON.parse(stored));
        }
        
        // Set default stream
        if (defaultStream) {
            initialFilters.stream = defaultStream;
        }
        
        return initialFilters;
    });
    
    // Update URL when filters change
    useEffect(() => {
        const params = {};
        Object.keys(filters).forEach(key => {
            if (key === 'stream') return; // Stream is in URL path
            if (filters[key]) {
                params[key] = Array.isArray(filters[key]) 
                    ? filters[key].join(',') 
                    : filters[key];
            }
        });
        setSearchParams(params, { replace: true });
    }, [filters]);
    
    // Update localStorage
    useEffect(() => {
        const toStore = { ...filters };
        delete toStore.stream; // Don't persist stream
        localStorage.setItem('college_filters', JSON.stringify(toStore));
    }, [filters]);
    
    return { filters, updateFilters, clearFilters };
};
```

**Important Notes**:
- ⚠️ Stream is NOT in URL query params (it's in the path)
- ⚠️ Courses ARE in URL query params (for shareable links)
- ✅ Uses `replace: true` to avoid polluting browser history

---

### 4. CourseFilter.jsx
**Location**: `src/pages/filter/components/filters/CourseFilter.jsx`

**Purpose**: Specialized multi-select filter for courses

**Features**:
- Search functionality
- Multi-select with checkboxes
- "X selected" counter
- Clear all button

**Key Code**:
```jsx
const CourseFilter = ({ filter, selectedValues, onChange }) => {
    const [searchTerm, setSearchTerm] = useState('');
    
    const handleToggle = (value) => {
        const newValues = selectedValues.includes(value)
            ? selectedValues.filter(v => v !== value)
            : [...selectedValues, value];
        onChange(newValues);
    };
    
    const filteredOptions = filter.options.filter(opt =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return (
        <div>
            <input 
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            {filteredOptions.map(option => (
                <label key={option.value}>
                    <input
                        type="checkbox"
                        checked={selectedValues.includes(option.value)}
                        onChange={() => handleToggle(option.value)}
                    />
                    {option.label}
                </label>
            ))}
        </div>
    );
};
```

---

## 🛣️ Routing

### Route Configuration
**File**: `src/App.jsx`

```jsx
<Routes>
    <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        
        {/* Stream-based filter pages */}
        <Route path=":streamSlug-colleges" element={<FilterPage />} />
        <Route path=":streamSlug-colleges/:courseSlug" element={<FilterPage />} />
        
        {/* College detail */}
        <Route path="college/:id" element={<CollegeDetails />} />
    </Route>
</Routes>
```

### URL Patterns

| URL | Route | Component | Description |
|-----|-------|-----------|-------------|
| `/` | `index` | `Home` | Landing page |
| `/engineering-colleges` | `:streamSlug-colleges` | `FilterPage` | Engineering colleges |
| `/medical-colleges` | `:streamSlug-colleges` | `FilterPage` | Medical colleges |
| `/engineering-colleges/btech` | `:streamSlug-colleges/:courseSlug` | `FilterPage` | B.Tech colleges |
| `/college/123` | `college/:id` | `CollegeDetails` | College detail page |

### Query Parameters

| Parameter | Type | Example | Description |
|-----------|------|---------|-------------|
| `courses` | string (comma-separated) | `?courses=B.Tech,M.Tech` | Selected courses |
| `city` | string | `?city=Mumbai` | City filter |
| `fees` | string | `?fees=0-100000` | Fee range |
| `page` | number | `?page=2` | Current page |
| `sortBy` | string | `?sortBy=rating` | Sort field |
| `order` | string | `?order=desc` | Sort order |

---

## 📦 State Management

### State Location

```
FilterPage.jsx
  ├── Local State
  │   ├── colleges (array)
  │   ├── loading (boolean)
  │   ├── totalResults (number)
  │   └── page (number)
  │
  └── useFilters Hook
      ├── filters (object)
      ├── sortBy (string)
      ├── order (string)
      └── Methods:
          ├── updateFilters()
          ├── clearFilters()
          └── updateSort()

DynamicFilterSidebar.jsx
  ├── Local State
  │   ├── rawFilters (array) - All filter configs
  │   ├── expandedSections (object)
  │   └── loading (boolean)
  │
  └── Computed State (useMemo)
      └── activeFilters - Filtered based on stream
```

### State Persistence

| State | URL | localStorage | Session |
|-------|-----|--------------|---------|
| `stream` | ✅ (path) | ❌ | ❌ |
| `courses` | ✅ (query) | ✅ | ❌ |
| `city` | ✅ (query) | ✅ | ❌ |
| `fees` | ✅ (query) | ✅ | ❌ |
| `page` | ✅ (query) | ❌ | ❌ |
| `sortBy` | ✅ (query) | ❌ | ❌ |

---

## 🔌 API Integration

### API Service Layer
**File**: `src/services/api.js`

```javascript
const API_URL = import.meta.env.VITE_API_URL;

export const collegesAPI = {
    // Get filtered colleges
    getColleges: async (filters) => {
        const response = await fetch(`${API_URL}/colleges`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(filters)
        });
        return response.json();
    },
    
    // Get college by ID
    getCollegeById: async (id) => {
        const response = await fetch(`${API_URL}/colleges/${id}`);
        return response.json();
    }
};

export const filtersAPI = {
    // Get all active filters
    getActiveFilters: async () => {
        const response = await fetch(`${API_URL}/filters/active`);
        return response.json();
    }
};
```

### API Endpoints Used

| Endpoint | Method | Purpose | Response |
|----------|--------|---------|----------|
| `/filters/active` | GET | Get all filter configs | Filter configs with options |
| `/colleges` | POST | Get filtered colleges | Paginated college list |
| `/colleges/:id` | GET | Get college details | Single college object |
| `/streams` | GET | Get all streams | Stream list |

---

## ⚠️ Common Issues & Solutions

### Issue 1: useParams() Returns Undefined

**Problem**: `useParams()` doesn't extract `:streamSlug` from URL pattern `:streamSlug-colleges`

**Cause**: React Router v7 bug with hyphenated route patterns

**Solution**: Manual URL parsing (PROFESSIONAL APPROACH)
```jsx
const match = location.pathname.match(/\/([a-z-]+)-colleges/);
const defaultStream = match ? match[1] : '';
```

**Status**: ✅ Working, intentional, professional

---

### Issue 2: All Courses Showing Instead of Stream-Specific

**Problem**: Filter shows all 43 courses regardless of stream

**Cause**: `filters.stream` is undefined

**Root Cause**: Stream not being extracted from URL

**Solution**: Ensure manual URL parsing is working (see Issue 1)

**Verification**:
```javascript
// Check console
console.log('Selected stream:', filters.stream); // Should be "engineering"
console.log('Filtered courses:', activeFilters.find(f => f.filterId === 'courses').options.length); // Should be 3
```

---

### Issue 3: Filter Selections Not Working

**Problem**: Clicking checkboxes doesn't update selection

**Cause**: Prop name mismatch

**Solution**: Ensure props match
```jsx
// FilterPage.jsx - CORRECT
<DynamicFilterSidebar
    onFilterChange={updateFilters}  // Not updateFilters
    onClearFilters={clearFilters}   // Not clearFilters
/>
```

---

### Issue 4: Refresh Loses Filter Selections

**Problem**: Page refresh clears course selections

**Cause**: Courses not in URL query parameters

**Solution**: Ensure `useFilters.js` includes courses in URL
```javascript
// useFilters.js - CORRECT
Object.keys(filters).forEach(key => {
    if (key === 'stream') return; // Only stream excluded
    // courses SHOULD be added to params
});
```

---

### Issue 5: Browser Back Button Not Working

**Problem**: Takes many clicks to go back to homepage

**Cause**: Each filter change creates new history entry

**Solution**: Use `replace: true` in setSearchParams
```javascript
setSearchParams(params, { replace: true }); // ✅ Correct
```

---

## 🎯 Quick Reference

### Component Hierarchy
```
App.jsx
└── MainLayout
    ├── Header
    ├── FilterPage
    │   ├── DynamicFilterSidebar
    │   │   └── CourseFilter / CheckboxFilter / RadioFilter
    │   ├── SortControls
    │   ├── CollegeListCard (multiple)
    │   └── Pagination
    └── Footer
```

### Data Flow
```
URL → FilterPage → useFilters → filters state
                              ↓
                    DynamicFilterSidebar → Fetch /filters/active
                              ↓
                    useMemo → Filter courses by stream
                              ↓
                    CourseFilter → User selection
                              ↓
                    onFilterChange → updateFilters
                              ↓
                    useFilters → Update URL & localStorage
                              ↓
                    FilterPage → Fetch colleges with new filters
```

### Key Files to Remember

| File | Purpose | When to Modify |
|------|---------|----------------|
| `FilterPage.jsx` | Main filter page | Adding new filter features |
| `DynamicFilterSidebar.jsx` | Filter sidebar | Changing filter display logic |
| `useFilters.js` | Filter state | Changing filter persistence |
| `App.jsx` | Routes | Adding new pages/routes |
| `streams.js` | Stream data | Adding new streams |
| `api.js` | API calls | Adding new endpoints |

---

## 📚 External Dependencies

### Production
- `react` (18.x) - UI library
- `react-dom` (18.x) - DOM rendering
- `react-router-dom` (7.12.0) - Routing
- `react-icons` - Icon library

### Development
- `vite` - Build tool
- `@vitejs/plugin-react` - React plugin
- `tailwindcss` - CSS framework
- `postcss` - CSS processing
- `autoprefixer` - CSS prefixing

---

## 🚀 Getting Started

### For New Developers

1. **Read this document first**
2. **Understand the filter flow** (see Data Flow section)
3. **Look at key components**:
   - `FilterPage.jsx`
   - `DynamicFilterSidebar.jsx`
   - `useFilters.js`
4. **Run the app**: `npm run dev`
5. **Test filtering**: Visit `/engineering-colleges`

### For AI Assistants

1. **Understand manual URL parsing** is intentional
2. **Client-side filtering** is the design choice
3. **Filter state** is managed by `useFilters` hook
4. **Metadata is crucial** for filtering courses by stream
5. **Don't suggest changing route patterns** - they're SEO-friendly

---

## 📝 Notes for Future Developers

### DO:
✅ Keep manual URL parsing in `FilterPage.jsx`  
✅ Maintain client-side filtering approach  
✅ Use metadata for all filter options  
✅ Keep stream in URL path, not query params  
✅ Document major changes in this file

### DON'T:
❌ Remove manual URL parsing (it's needed!)  
❌ Change to server-side filtering without good reason  
❌ Move stream to query parameters (breaks SEO)  
❌ Remove metadata from filter options  
❌ Delete debug logs without testing first

---

**Last Updated**: 2026-02-11  
**Version**: 1.0  
**Maintained By**: Development Team

