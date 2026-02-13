# Filter Fields Complete Reference Guide

## 📋 Overview

This document provides **COMPLETE** information about every filter field in the JustEducation platform:
- Field names and data types
- How data is stored (URL, state, localStorage, database)
- Validation rules
- UI components used
- Dependencies and relationships

---

## 🗂️ Filter Fields Reference

### 1. **Stream** 🎯

**Field Name**: `stream`  
**Data Type**: `String`  
**Required**: Yes (for filter page)  
**Component**: Hidden (derived from URL path)

#### Storage Locations
```javascript
// URL (Path-based)
/engineering-colleges  → stream: "engineering"
/medical-colleges     → stream: "medical"
/management-colleges  → stream: "management"

// State (useFilters)
filters.stream = "engineering"

// LocalStorage
NOT STORED (always derived from URL)

// Database (College Model)
college.stream = ObjectId (ref: 'Stream')
```

#### Validation
- Must match existing stream slug
- Valid values: `engineering`, `medical`, `management`, `law`, `arts`, `science`, etc.
- Cannot be empty on filter page

#### UI Display
- Stream filter is HIDDEN on filter page
- Pre-selected based on URL path
- User cannot change without navigating to different URL

#### Examples
```javascript
// Valid
stream: "engineering"
stream: "medical"
stream: "management"

// Invalid
stream: "" // ❌ Empty
stream: "invalid-stream" // ❌ Non-existent
```

---

### 2. **City** 🏙️

**Field Name**: `City` (Note: Capital C)  
**Data Type**: `String`  
**Required**: No  
**Component**: TextFilter (autocomplete/select)

#### Storage Locations
```javascript
// URL (NEW Optimized - Path)
/pune/engineering-colleges  → City: "Pune"
/mumbai/medical-colleges   → City: "Mumbai"

// URL (OLD - Query Param)
/engineering-colleges?city=pune  → City: "Pune"

// State (useFilters)
filters.City = "Pune"

// LocalStorage
localStorage: { City: "Pune" }

// Database (College Model)
college.location.city = "Pune"
```

#### Validation
- Must be valid city name
- Case-insensitive in URL (auto-capitalized)
- String length: 2-50 characters
- Special characters allowed (e.g., "New Delhi")

#### URL Slug Conversion
```javascript
toSlug("Pune")      → "pune"
toSlug("New Delhi") → "new-delhi"
fromSlug("pune")    → "Pune"
fromSlug("new-delhi") → "New Delhi"
```

#### UI Display
- Dropdown or autocomplete
- Shows all available cities
- Can type to search
- Clear button to remove filter

#### Examples
```javascript
// Valid
City: "Pune"
City: "Mumbai"
City: "New Delhi"
City: "Bengaluru"

// Stored in URL as
/pune/...
/mumbai/...
/new-delhi/...
/bengaluru/...
```

---

### 3. **State** 🗺️

**Field Name**: `State`  
**Data Type**: `String`  
**Required**: No  
**Component**: Select dropdown

#### Storage Locations
```javascript
// URL (Query Param ONLY - never in path)
?state=maharashtra

// State (useFilters)
filters.State = "Maharashtra"

// LocalStorage
localStorage: { State: "Maharashtra" }

// Database (College Model)
college.location.state = "Maharashtra"
```

#### Validation
- Must be valid Indian state name
- Case-insensitive
- Valid values: Maharashtra, Karnataka, Delhi, etc.

#### URL Slug Conversion
```javascript
toSlug("Maharashtra")        → "maharashtra"
toSlug("Uttar Pradesh")      → "uttar-pradesh"
toSlug("Tamil Nadu")         → "tamil-nadu"
fromSlug("uttar-pradesh")    → "Uttar Pradesh"
```

#### UI Display
- Select dropdown with all Indian states
- Alphabetically sorted
- Shows alongside City filter

#### Examples
```javascript
// Valid
State: "Maharashtra"
State: "Karnataka"
State: "Uttar Pradesh"
State: "Tamil Nadu"

// URL Query
?state=maharashtra
?state=uttar-pradesh
```

---

### 4. **Courses** 📚

**Field Name**: `courses`  
**Data Type**: `Array<String>` (can be multiple)  
**Required**: No  
**Component**: CourseFilter (specialized checkbox list)

#### Storage Locations
```javascript
// URL (NEW Optimized - First course in path, rest in query)
/pune/engineering-colleges/btech  → courses: ["Btech"]
/pune/engineering-colleges/btech?courses=mtech,me  
  → courses: ["Btech", "Mtech", "Me"]

// URL (OLD - Query Param)
?courses=btech,mtech

// State (useFilters)
filters.courses = ["Btech", "Mtech"]

// LocalStorage
localStorage: { courses: ["Btech", "Mtech"] }

// Database (College Model)
college.programs = [
  { name: "B.Tech", streamId: ObjectId },
  { name: "M.Tech", streamId: ObjectId }
]
```

#### Validation
- Must be array (even if single value)
- Each course must belong to selected stream
- Maximum 10 courses selected at once
- Cannot select courses from different streams

#### Stream Dependency
```javascript
// Engineering Stream
Valid courses: ["BE/B.Tech", "M.Tech", "ME", "Diploma"]

// Medical Stream  
Valid courses: ["MBBS", "BDS", "B.Pharm", "BAMS"]

// Management Stream
Valid courses: ["MBA", "BBA", "PGDM"]
```

#### URL Slug Conversion
```javascript
toSlug("BE / B.Tech")     → "be-b-tech"
toSlug("M.Tech")          → "m-tech"
fromSlug("be-b-tech")     → "Be B Tech"
```

#### UI Display
- Checkbox list filtered by stream
- Only shows courses for selected stream
- Multi-select capability
- Shows count of selected courses

#### Examples
```javascript
// Single course
courses: ["Btech"]
// URL: /pune/engineering-colleges/btech

// Multiple courses
courses: ["Btech", "Mtech", "Diploma"]
// URL: /pune/engineering-colleges/btech?courses=mtech,diploma

// Invalid
courses: ["MBBS", "Btech"] // ❌ Mixed streams
```

---

### 5. **Specialisation** 🎓

**Field Name**: `Specialisation` (Note: Capital S)  
**Data Type**: `String`  
**Required**: No  
**Component**: Select dropdown

#### Storage Locations
```javascript
// URL (Always Query Param)
?specialisation=computer-science-engineering

// State (useFilters)
filters.Specialisation = "Computer Science Engineering"

// LocalStorage
localStorage: { Specialisation: "CSE" }

// Database (College Model)
college.programs[0].specializations = ["CSE", "IT", "ECE"]
```

#### Validation
- Must match available specialisations
- Related to course selected
- Single selection only

#### Common Values
```javascript
// Engineering
"Computer Science Engineering"
"Information Technology"
"Electronics & Communication"
"Mechanical Engineering"
"Civil Engineering"

// Medical (if applicable)
"General Surgery"
"Cardiology"
"Pediatrics"
```

#### URL Slug Conversion
```javascript
toSlug("Computer Science Engineering") → "computer-science-engineering"
toSlug("Electronics & Communication")  → "electronics-communication"
fromSlug("computer-science-engineering") → "Computer Science Engineering"
```

#### UI Display
- Dropdown filtered by selected course
- Shows only relevant specialisations
- Single-select

#### Examples
```javascript
// Valid
Specialisation: "Computer Science Engineering"
// URL: ?specialisation=computer-science-engineering

Specialisation: "Mechanical Engineering"
// URL: ?specialisation=mechanical-engineering
```

---

### 6. **Ownership** 🏛️

**Field Name**: `Ownership`  
**Data Type**: `Array<String>`  
**Required**: No  
**Component**: CheckboxFilter

#### Storage Locations
```javascript
// URL (Query Param)
?ownership=government,private

// State (useFilters)
filters.Ownership = ["Government", "Private"]

// LocalStorage
localStorage: { Ownership: ["Government"] }

// Database (College Model)
college.ownership = "Government" | "Private" | "Public-Private Partnership"
```

#### Validation
- Valid values: `Government`, `Private`, `Public-Private Partnership`, `Autonomous`
- Can select multiple
- Case-insensitive

#### URL Slug Conversion
```javascript
toSlug("Government")              → "government"
toSlug("Private")                 → "private"
toSlug("Public-Private Partnership") → "public-private-partnership"
```

#### UI Display
- Checkbox list
- Multi-select
- Shows count badge

#### Valid Values
```javascript
[
  "Government",
  "Private",
  "Public-Private Partnership",
  "Autonomous"
]
```

#### Examples
```javascript
// Single
Ownership: ["Government"]
// URL: ?ownership=government

// Multiple
Ownership: ["Government", "Private"]
// URL: ?ownership=government,private
```

---

### 7. **Approval** ✅

**Field Name**: `Approval`  
**Data Type**: `Array<String>`  
**Required**: No  
**Component**: CheckboxFilter

#### Storage Locations
```javascript
// URL (Query Param)
?approval=aicte,ugc

// State (useFilters)
filters.Approval = ["AICTE", "UGC"]

// LocalStorage
localStorage: { Approval: ["AICTE"] }

// Database (College Model)
college.approvals = ["AICTE", "UGC", "NAAC"]
```

#### Valid Values
```javascript
[
  "AICTE",      // All India Council for Technical Education
  "UGC",        // University Grants Commission
  "NAAC",       // National Assessment and Accreditation Council
  "NBA",        // National Board of Accreditation
  "MCI",        // Medical Council of India
  "NCTE",       // National Council for Teacher Education
  "BCI",        // Bar Council of India
  "PCI"         // Pharmacy Council of India
]
```

#### URL Slug Conversion
```javascript
toSlug("AICTE") → "aicte"
toSlug("UGC")   → "ugc"
// All uppercase acronyms become lowercase
```

#### UI Display
- Checkbox list
- Multi-select
- Shows as badges when selected

#### Examples
```javascript
Approval: ["AICTE", "UGC", "NAAC"]
// URL: ?approval=aicte,ugc,naac
```

---

### 8. **Rating** ⭐

**Field Name**: `Rating`  
**Data Type**: `String` (range descriptor)  
**Required**: No  
**Component**: RadioFilter

#### Storage Locations
```javascript
// URL (Query Param)
?rating=4-star-rating

// State (useFilters)
filters.Rating = "4+ Star Rating"

// LocalStorage
localStorage: { Rating: "4+ Star Rating" }

// Database (College Model)
college.rating = 4.5 (Number)
```

#### Valid Values
```javascript
[
  "5 Star Rating",
  "4+ Star Rating",
  "3+ Star Rating",
  "2+ Star Rating"
]
```

#### Backend Filtering Logic
```javascript
// When Rating = "4+ Star Rating"
college.rating >= 4

// When Rating = "5 Star Rating"
college.rating >= 4.5  // Exact 5 stars rare, so 4.5+

// When Rating = "3+ Star Rating"
college.rating >= 3
```

#### URL Slug Conversion
```javascript
toSlug("4+ Star Rating") → "4-star-rating"
toSlug("5 Star Rating")  → "5-star-rating"
fromSlug("4-star-rating") → "4 Star Rating"
```

#### UI Display
- Radio buttons (single selection)
- Shows star icons
- Displays count of colleges in each category

#### Examples
```javascript
Rating: "4+ Star Rating"
// URL: ?rating=4-star-rating
// Backend: WHERE college.rating >= 4
```

---

### 9. **Fees Range** 💰

**Field Name**: `Fees` or `FeesRange`  
**Data Type**: `String` (range descriptor)  
**Required**: No  
**Component**: CheckboxFilter or RangeSlider

#### Storage Locations
```javascript
// URL (Query Param)
?fees=50000-100000

// State (useFilters)
filters.Fees = "50000-100000"

// LocalStorage
localStorage: { Fees: "50000-100000" }

// Database (College Model)
college.programs[0].fees.annual = 75000
```

#### Valid Values (Ranges)
```javascript
[
  "0-50000",           // Under 50k
  "50000-100000",      // 50k - 1L
  "100000-200000",     // 1L - 2L
  "200000-500000",     // 2L - 5L
  "500000+"            // Above 5L
]
```

#### Backend Filtering Logic
```javascript
// When Fees = "50000-100000"
college.programs.some(p => 
  p.fees.annual >= 50000 && p.fees.annual <= 100000
)
```

#### UI Display
- Checkbox list with ranges
- OR Range slider with min/max
- Shows formatted currency (₹)

#### Examples
```javascript
Fees: "50000-100000"
// URL: ?fees=50000-100000
// Display: ₹50,000 - ₹1,00,000
```

---

### 10. **Sort By** 📊

**Field Name**: `sortBy`  
**Data Type**: `String`  
**Required**: No (default: "rating")  
**Component**: SortControls (dropdown/buttons)

#### Storage Locations
```javascript
// URL (Query Param)
?sortBy=fees&order=asc

// State (useFilters)
sortBy: "fees"
order: "asc"

// LocalStorage
NOT STORED (always from URL or default)
```

#### Valid Values
```javascript
[
  "rating",     // Sort by college rating
  "fees",       // Sort by annual fees  
  "name",       // Sort alphabetically
  "established" // Sort by establishment year
]
```

#### Order Values
```javascript
"asc"   // Ascending (low to high)
"desc"  // Descending (high to low)
```

#### Default Values
```javascript
sortBy: "rating"
order: "desc"  // Highest rated first
```

#### Examples
```javascript
// Sort by rating (highest first)
sortBy: "rating", order: "desc"
// URL: DEFAULT (not shown)

// Sort by fees (lowest first)
sortBy: "fees", order: "asc"
// URL: ?sortBy=fees&order=asc
```

---

### 11. **Page** 📄

**Field Name**: `page`  
**Data Type**: `Number`  
**Required**: No (default: 1)  
**Component**: Pagination

#### Storage Locations
```javascript
// URL (Query Param)
?page=2

// State (useFilters)
page: 2

// LocalStorage
NOT STORED
```

#### Validation
- Must be positive integer
- Cannot exceed total pages
- Auto-resets to 1 when filters change

#### Examples
```javascript
page: 1   // First page (default, not in URL)
page: 2   // URL: ?page=2
page: 5   // URL: ?page=5
```

---

## 🔗 Filter Relationships & Dependencies

### Stream → Courses Dependency
```javascript
if (stream === "engineering") {
  availableCourses = ["BE/B.Tech", "M.Tech", "ME", "Diploma"]
}

if (stream === "medical") {
  availableCourses = ["MBBS", "BDS", "B.Pharm", "BAMS", "MD"]
}
```

### City ↔ State Relationship
```javascript
// When City is selected, State can be auto-inferred
City: "Pune" → State: "Maharashtra" (auto)
City: "Mumbai" → State: "Maharashtra" (auto)
City: "Bangalore" → State: "Karnataka" (auto)
```

### Course → Specialisation Dependency
```javascript
if (courses.includes("BE/B.Tech")) {
  availableSpecs = ["CSE", "IT", "ECE", "Mechanical", "Civil"]
}

if (courses.includes("MBA")) {
  availableSpecs = ["Finance", "Marketing", "HR", "Operations"]
}
```

---

## 📦 Complete Data Flow

### 1. URL → State
```javascript
// URL: /pune/engineering-colleges/btech?specialisation=cse
parseOptimizedUrl(pathname, searchParams)
// Returns:
{
  City: "Pune",
  stream: "engineering",
  courses: ["Btech"],
  Specialisation: "Cse"
}
```

### 2. State → URL
```javascript
// State:
filters = {
  City: "Pune",
  stream: "engineering",
  courses: ["Btech"],
  Specialisation: "CSE"
}

buildOptimizedUrl(filters)
// Returns: /pune/engineering-colleges/btech?specialisation=cse
```

### 3. State → LocalStorage
```javascript
// Only these fields are persisted
localStorage.setItem('college_filters', JSON.stringify({
  City: "Pune",
  courses: ["Btech"],
  Specialisation: "CSE",
  Ownership: ["Government"],
  Approval: ["AICTE"],
  Rating: "4+ Star Rating"
  // stream, State, page, sortBy NOT stored
}))
```

### 4. State → Backend (API Request)
```javascript
// API Request
GET /api/colleges?
  stream=engineering
  &City=Pune
  &courses=Btech
  &Specialisation=CSE
  &Ownership=Government
  &Approval=AICTE,UGC
  &Rating=4+ Star Rating
  &sortBy=rating
  &order=desc
  &page=1
  &limit=20
```

---

## 🎯 Filter Priority & Hierarchy

### URL Structure Priority (SEO-Optimized)
```
1. City      (HIGHEST)  - In URL path
2. Stream    (HIGH)     - In URL path  
3. Course    (MEDIUM)   - In URL path (first course only)
4. Filters   (LOW)      - In query params
```

### Filter Application Order
```javascript
1. Stream    (Filter colleges by stream)
2. City      (Filter by location)
3. Courses   (Filter by programs offered)
4. Rest      (Apply remaining filters)
5. Sort      (Order results)
6. Paginate  (Limit results)
```

---

## 📋 Field Summary Table

| Field | Type | Location | Required | Multi | Default |
|-------|------|----------|----------|-------|---------|
| `stream` | String | URL Path | Yes | No | - |
| `City` | String | URL Path/Query | No | No | - |
| `State` | String | Query | No | No | - |
| `courses` | Array | Path+Query | No | Yes | [] |
| `Specialisation` | String | Query | No | No | - |
| `Ownership` | Array | Query | No | Yes | [] |
| `Approval` | Array | Query | No | Yes | [] |
| `Rating` | String | Query | No | No | - |
| `Fees` | String | Query | No | No | - |
| `sortBy` | String | Query | No | No | "rating" |
| `order` | String | Query | No | No | "desc" |
| `page` | Number | Query | No | No | 1 |

---

**Last Updated**: 2026-02-11  
**Version**: 2.0 (Optimized URL Structure)
