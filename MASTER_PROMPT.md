# 🎓 JustEducation — Full-Stack Master Implementation Prompt

> **Goal**: Build a production-grade education discovery platform (Shiksha × CollegeDekho × JustDial) with **Frontend**, **Backend**, and **Admin Panel** — professionally linked.

---

## 📁 PROJECT & TECH STACK

```
c:\Office\just education\
├── frontend\       → Public website    (React 19 + Vite 7 + Tailwind v4)   → Port 5173
├── backend\        → REST API          (Express 4 + Mongoose 8 + MongoDB)  → Port 5000
├── admin\          → Admin dashboard   (React 19 + Vite 7 + Tailwind v4)   → Port 5174
```

**Libraries**: react-router-dom v7, axios, lucide-react, react-icons, react-helmet-async, jsonwebtoken, bcryptjs, multer, express-validator, helmet, morgan, cors

**Ports**: Backend=5000, Frontend=5173, Admin=5174

---

## 🧠 DEVELOPMENT PHILOSOPHY

| # | Principle | Why |
|---|-----------|-----|
| 1 | **Reusability-First** | Build ONE shared component, use across ALL entity types. Never duplicate. |
| 2 | **Bottom-Up Build** | Database → Controller → Route → Admin Form → Frontend Page. Each layer tested before next. |
| 3 | **Factory Pattern** | One base controller factory, one base form factory. New entity = plug-in config. |
| 4 | **Module Completion** | Finish ONE entity type end-to-end before starting the next. |
| 5 | **Seeder Before UI** | Always seed sample data first, then build UI against real data. |
| 6 | **Convention Over Config** | Same naming, same folder structure, same patterns across every entity. |
| 7 | **Config-Driven** | Filters, tabs, forms driven by config objects, not hardcoded per entity. |

> **Golden Rule**: Build the SYSTEM, not the PAGES. A reusable `<EntityDetailPage>` + config = unlimited entity types.

### Mandatory Feature Flow (for EVERY feature)

```
Step 1:  MODEL       → Define schema in backend/src/models/
Step 2:  CONTROLLER  → Write CRUD in backend/src/controllers/
Step 3:  ROUTES      → Register in backend/src/routes/
Step 4:  MOUNT       → Add to backend/server.js
Step 5:  TEST API    → Verify in browser: GET /api/xxx
Step 6:  SEED        → Seed 5-10 sample records
Step 7:  ADMIN FORM  → Build admin create/edit
Step 8:  ADMIN LIST  → Build admin listing
Step 9:  DETAIL PAGE → Build frontend detail page
Step 10: LIST PAGE   → Build frontend listing + filters
Step 11: E2E TEST    → Admin creates → Frontend displays
```

---

## 🏗️ HOW EVERYTHING LINKS TOGETHER

### Data Flow

```
┌─────────────┐         ┌──────────────┐         ┌───────────────┐
│  FRONTEND   │  Axios  │   BACKEND    │ Mongoose │   MONGODB     │
│  (React)    │ ──────▶ │   (Express)  │ ───────▶ │   Database    │
│  Port 5173  │ ◀────── │   Port 5000  │ ◀─────── │   Port 27017  │
└─────────────┘  JSON   └──────────────┘  BSON    └───────────────┘
       │                       ▲
┌─────────────┐                │ Same API, same endpoints
│   ADMIN     │ ───────────────┘
│   Port 5174 │
└─────────────┘
```

### Service Layer Pattern (Both frontend & admin use this)

```javascript
// services/api.js — Shared Axios instance
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });

// services/collegeService.js — One per entity
export const collegeService = {
    getAll: (params) => api.get('/colleges', { params }),
    getBySlug: (slug) => api.get(`/colleges/${slug}`),
    create: (data) => api.post('/colleges', data),
    update: (id, data) => api.put(`/colleges/${id}`, data),
    delete: (id) => api.delete(`/colleges/${id}`)
};
// Same pattern: schoolService, coachingService, libraryService, reviewService
```

### Entity Config System (The Speed Multiplier)

```javascript
// One config per entity — drives ALL shared components
const ENTITY_CONFIG = {
    college: {
        apiPath: '/colleges', detailRoute: '/college', listingRoute: '/colleges',
        label: 'College', icon: '🎓', color: '#2563EB',
        ratingCategories: ['academics', 'faculty', 'infrastructure', 'placements', 'campusLife', 'valueForMoney'],
        filterConfig: ['stream', 'course', 'city', 'state', 'ownership', 'feesRange', 'rating', 'approvals', 'naacGrade', 'hostel'],
        tabConfig: ['overview', 'courses', 'admissions', 'placements', 'cutoff', 'scholarship', 'hostel', 'reviews', 'gallery', 'faq']
    },
    school: {
        apiPath: '/schools', detailRoute: '/school', listingRoute: '/schools',
        label: 'School', icon: '🏫', color: '#059669',
        ratingCategories: ['academics', 'teachers', 'safety', 'infrastructure', 'extracurricular'],
        filterConfig: ['board', 'medium', 'gender', 'city', 'state', 'ownership', 'feesRange', 'rating'],
        tabConfig: ['overview', 'fees', 'admissions', 'facilities', 'results', 'extracurricular', 'reviews', 'gallery', 'faq']
    },
    coaching: {
        apiPath: '/coaching', detailRoute: '/coaching', listingRoute: '/coaching',
        label: 'Coaching Center', icon: '📚', color: '#D97706',
        ratingCategories: ['teaching', 'studyMaterial', 'results', 'facilities', 'valueForMoney'],
        filterConfig: ['examFocus', 'city', 'state', 'classMode', 'feesRange', 'rating'],
        tabConfig: ['overview', 'programs', 'faculty', 'results', 'branches', 'reviews', 'gallery', 'faq']
    },
    library: {
        apiPath: '/libraries', detailRoute: '/library', listingRoute: '/libraries',
        label: 'Library', icon: '📖', color: '#7C3AED',
        ratingCategories: ['collection', 'ambiance', 'facilities', 'staff', 'accessibility'],
        filterConfig: ['type', 'city', 'state', 'rating'],
        tabConfig: ['overview', 'membership', 'collection', 'facilities', 'reviews', 'gallery', 'faq']
    }
};
```

### Backend Controller Factory (Build ONCE)

```javascript
// controllers/baseController.js — Factory for any entity
const createCRUD = (Model, entityName, populateFields = []) => ({
    getAll: async (req, res) => {
        // Extract: page, limit, sort, order, search + entity-specific filters from req.query
        // Build Mongoose query dynamically
        // Apply populate(populateFields)
        // Return { success, message, data, pagination: { page, limit, total, totalPages } }
    },
    getBySlug: async (req, res) => {
        // Find by slug, populate all refs, return full detail
    },
    create: async (req, res) => {
        // Validate, auto-generate slug, create, return
    },
    update: async (req, res) => {
        // Find by ID, update, return
    },
    delete: async (req, res) => {
        // Find by ID, soft-delete or remove, return
    }
});

// controllers/collegeController.js
const collegeController = createCRUD(College, 'College', ['streamId', 'cityId', 'stateId']);
// Override specific methods if needed, e.g., getBySlug with extra program populate
```

### Upload/Storage Link

```
backend/storage/
├── colleges/    → College images
├── schools/     → School images
├── coaching/    → Coaching images
├── libraries/   → Library images

Access URL: http://localhost:5000/storage/{entity}/image.jpg
Upload via: POST /api/upload/{entity} (multer middleware)
```

### Standard API Response (ALL endpoints follow this)

```json
{
    "success": true,
    "message": "Colleges fetched successfully",
    "data": { ... } or [ ... ],
    "pagination": { "page": 1, "limit": 20, "total": 245, "totalPages": 13 }
}
```

---

## 🗄️ COMPLETE DATABASE SCHEMAS

### EXISTING MODELS (Enhance — Don't Replace)

#### 1. Stream — `backend/src/models/Stream.js` ✅ Complete

```
name (String, required, unique, indexed)
slug (String, required, unique, lowercase)
icon (String, default: '🎓')
description (String, required)
color (String, default: 'from-blue-600 to-cyan-600')
totalColleges (Number, default: 0)
isActive (Boolean, default: true)
timestamps: true
Indexes: text(name), isActive
```

#### 2. Course — `backend/src/models/Course.js` ✅ Complete

```
name (String, required)
slug (String, required, unique, lowercase)
fullName (String) — e.g., "Bachelor of Engineering / Bachelor of Technology"
streamId (ObjectId → Stream, required)
duration: { years: Number, months: Number }
level (String, enum: undergraduate/postgraduate/diploma/certificate/doctorate, required)
eligibility: { qualification: String, subjects: [String], minPercentage: Number, entranceExams: [String] }
feesRange: { minAnnual: Number, maxAnnual: Number, currency: String (default: 'INR') }
description (String)
careerOptions ([String])
isActive (Boolean, default: true)
timestamps: true
Indexes: streamId, level, text(name)
```

#### 3. Specialization — `backend/src/models/Specialization.js` ✅ Complete

```
name (String, required)
slug (String, required, lowercase)
shortName (String) — e.g., 'CSE', 'IT', 'ECE'
courseId (ObjectId → Course, required)
streamId (ObjectId → Stream, required)
description (String)
careerOptions ([String])
isActive (Boolean, default: true)
timestamps: true
Indexes: compound-unique(slug+courseId), courseId, streamId, text(name)
```

#### 4. CollegeProgram — `backend/src/models/CollegeProgram.js` ✅ Complete

```
collegeId (ObjectId → College, required)
courseId (ObjectId → Course, required)
specializationIds ([ObjectId → Specialization])
fees: { annual: Number, total: Number, currency: String (default: 'INR') }
admission: {
    totalSeats: Number,
    reservedSeats: { general: Number, obc: Number, sc: Number, st: Number, ews: Number },
    entranceExams: [String],
    eligibility: String
}
duration (String)
medianSalary (Number)
isActive (Boolean, default: true)
timestamps: true
Indexes: compound-unique(collegeId+courseId), courseId, specializationIds
```

#### 5. City — `backend/src/models/City.js` ✅ Existing
#### 6. State — `backend/src/models/State.js` ✅ Existing
#### 7. Admin — `backend/src/models/Admin.js` ✅ Existing

---

#### 8. College — `backend/src/models/College.js` 🔧 NEEDS ENHANCEMENT

**Current fields (KEEP):**
```
name, slug, streamId(→Stream), cityId(→City), stateId(→State), establishmentYear, 
ownership (enum: Government/Private/Autonomous/Semi-Government), 
contact: { phone, email, website, address },
media: { logo, coverImage, gallery: [String] },
rating: { overall (0-5), totalReviews },
description (maxlength 2000),
status: { isActive, isFeatured, isVerified },
seo: { title, description, keywords[] }
Virtual: programs → CollegeProgram
```

**NEW fields to ADD:**
```
institutionType (String, enum: College/University, default: 'College', indexed)

affiliation (String) — "Autonomous", "State University", "Deemed", "Central"

campus: {
    sizeInAcres: Number,
    totalStudents: Number,
    totalFaculty: Number,
    studentFacultyRatio: String
}

approvals: [String] — ["AICTE", "UGC", "NBA"]

accreditations: [{
    body: String,        // "NAAC"
    grade: String,       // "A++"
    validUntil: Date
}]

rankings: [{
    source: String,      // "NIRF", "QS World", "India Today"
    rank: Number,
    year: Number,
    category: String     // "Engineering", "Overall", "Management"
}]

placement: {
    percentage: Number,
    averagePackage: Number,
    medianPackage: Number,
    highestPackage: Number,
    lowestPackage: Number,
    totalOffers: Number,
    topRecruiters: [String],
    year: Number,
    yearWiseTrend: [{
        year: Number,
        avgPackage: Number,
        highestPackage: Number,
        placementPercent: Number
    }]
}

admission: {
    process: [String],
    importantDates: [{ event: String, date: Date }],
    acceptedExams: [String],
    eligibilityCriteria: String,
    applicationLink: String,
    counsellingDetails: String,
    documentsRequired: [String]
}

cutOff: [{
    year: Number,
    exam: String,
    course: String,
    category: String,        // "General", "OBC", "SC", "ST", "EWS"
    openingRank: Number,
    closingRank: Number
}]

hostel: {
    available: Boolean,
    totalHostels: Number,
    boysHostels: Number,
    girlsHostels: Number,
    roomTypes: [String],     // ["Single", "Double", "Triple"]
    annualFees: Number,
    messType: String,        // "Veg", "Non-Veg", "Both"
    facilities: [String]
}

facilities: [String] — ["Library", "Sports", "Labs", "WiFi", "Cafeteria", "Gym", "Medical Center", "Auditorium", "Transport"]

scholarships: [{
    name: String,
    amount: String,
    eligibility: String,
    type: String,            // "Merit", "Need-Based", "Category"
    applicationProcess: String
}]

faqs: [{ question: String, answer: String }]

highlights: [String]

// ENHANCED contact (replace existing):
contact: {
    phone: String,
    email: String,
    website: String,
    address: String,
    socialMedia: {
        facebook: String, twitter: String, linkedin: String,
        instagram: String, youtube: String
    }
}

// NEW location sub-document:
location: {
    latitude: Number,
    longitude: Number,
    googleMapLink: String,
    pincode: String
}

// ENHANCED media (replace existing):
media: {
    logo: String,
    coverImage: String,
    gallery: [{
        url: String,
        caption: String,
        category: String     // "campus", "infrastructure", "hostel", "events", "labs"
    }],
    videos: [{
        url: String,
        title: String,
        type: String         // "campus-tour", "placement", "student-life"
    }],
    virtualTourLink: String,
    brochureUrl: String
}

// ENHANCED status:
status: { isActive, isFeatured, isVerified, isPremium: Boolean }
```

---

### NEW MODELS TO CREATE

#### 9. School — `backend/src/models/School.js` 🆕

```
name (String, required, indexed)
slug (String, required, unique, lowercase)
board (String, enum: CBSE/ICSE/State Board/IB/IGCSE/Cambridge, required, indexed)
medium (String, enum: English/Hindi/Bilingual)
gender (String, enum: Co-Ed/Boys/Girls)
schoolType (String, enum: Day School/Boarding/Both)
classRange: { from: String, to: String }   — "Nursery" to "XII"
establishedYear (Number)
ownership (String, enum: Government/Private/Trust/Missionary)

cityId (ObjectId → City, required, indexed)
stateId (ObjectId → State, required, indexed)

contact: {
    phone: String, email: String, website: String, address: String,
    socialMedia: { facebook, twitter, linkedin, instagram, youtube }
}

location: { latitude: Number, longitude: Number, googleMapLink: String, pincode: String }

// Academic Info
studentTeacherRatio (String)
totalStudents (Number)
totalTeachers (Number)
curriculumHighlights ([String])

// Fees — class-wise
feeStructure: [{
    classGroup: String,      // "Nursery-KG", "I-V", "VI-VIII", "IX-X", "XI-XII"
    annualFee: Number,
    admissionFee: Number,
    transportFee: Number
}]
scholarshipAvailable (Boolean)

// Admission
admission: {
    process: [String],
    ageRequirements: String,
    documentsRequired: [String],
    applicationDates: { from: Date, to: Date },
    hasEntranceTest: Boolean,
    applicationLink: String
}

// Facilities
facilities: {
    smartClassrooms: Boolean, scienceLabs: Boolean, computerLab: Boolean,
    library: Boolean, sports: [String], playground: Boolean, swimmingPool: Boolean,
    auditorium: Boolean, transport: Boolean, cafeteria: Boolean,
    medicalRoom: Boolean, acClassrooms: Boolean
}

// Results & Achievements
results: {
    board10th: { passRate: Number, topPercentage: Number, year: Number },
    board12th: { passRate: Number, topPercentage: Number, year: Number },
    toppers: [{ name: String, marks: String, year: Number, exam: String }],
    olympiadResults: [String],
    sportsAchievements: [String]
}

// Extra-Curricular
extraCurricular: {
    clubs: [String], sports: [String], arts: [String], annualEvents: [String]
}

// Common fields (same structure as College)
media: { logo, coverImage, gallery[{url,caption,category}], videos[{url,title,type}], virtualTourLink }
rating: { overall (0-5), totalReviews }
seo: { title, description, keywords[] }
status: { isActive, isFeatured, isVerified }
faqs: [{ question, answer }]
highlights: [String]
description (String)

timestamps: true
Indexes: board, cityId, stateId, gender, ownership, 'rating.overall', text(name,description)
```

#### 10. CoachingCenter — `backend/src/models/CoachingCenter.js` 🆕

```
name (String, required, indexed)
slug (String, required, unique, lowercase)
foundedYear (Number)
examFocus ([String]) — ["JEE", "NEET", "UPSC", "CAT", "GATE", "CLAT", "NDA", "SSC"]
teachingMethodology (String)
totalStudents (Number)
totalBranches (Number)

cityId (ObjectId → City, required, indexed)  — headquarters
stateId (ObjectId → State, required, indexed)

contact: { phone, email, website, address, socialMedia }
location: { latitude, longitude, googleMapLink, pincode }

// Branches
branches: [{
    city: String, address: String, phone: String,
    mapLink: String, isMainBranch: Boolean
}]

// Programs/Courses
programs: [{
    name: String,            // "JEE 2-Year Classroom"
    targetExam: String,      // "JEE Main + Advanced"
    duration: String,        // "2 Years"
    fee: Number,
    batchType: String,       // "Regular" / "Weekend" / "Crash Course" / "Online"
    classMode: String,       // "Offline" / "Online" / "Hybrid"
    batchTimings: [String],  // ["Morning 7-10AM", "Evening 5-8PM"]
    eligibility: String,
    features: [String]
}]

// Faculty
faculty: [{
    name: String, photo: String, qualification: String,
    experience: String, subject: String, achievements: [String]
}]

// Results & Toppers
results: {
    yearWise: [{
        year: Number, exam: String, totalSelections: Number,
        topRanks: [{ name: String, rank: Number, photo: String, testimonial: String }]
    }],
    overallSelectionRate: Number
}

// Study Material
studyMaterial: {
    included: Boolean,
    type: String,            // "Printed" / "Digital" / "Both"
    testSeries: Boolean,
    mockTestsCount: Number
}

// Common fields
media: { logo, coverImage, gallery[], testimonialVideos[{url,title}] }
rating: { overall, totalReviews }
seo: { title, description, keywords[] }
status: { isActive, isFeatured, isVerified }
faqs: [{ question, answer }]
highlights: [String]
description (String)

timestamps: true
Indexes: examFocus, cityId, stateId, 'rating.overall', text(name,description)
```

#### 11. Library — `backend/src/models/Library.js` 🆕

```
name (String, required, indexed)
slug (String, required, unique, lowercase)
type (String, enum: Public/Private/University/Digital/Community, indexed)
foundedYear (Number)
totalBooks (Number)
totalMembers (Number)

cityId (ObjectId → City, required, indexed)
stateId (ObjectId → State, required, indexed)

contact: { phone, email, website, address }
location: { latitude, longitude, googleMapLink, pincode }

// Timing
timing: {
    openDays: [String],      // ["Monday", "Tuesday", ...]
    openTime: String,        // "8:00 AM"
    closeTime: String,       // "10:00 PM"
    holidays: [String]
}

// Membership Plans
membershipPlans: [{
    name: String,            // "Monthly", "Yearly", "Student"
    fee: Number,
    duration: String,
    benefits: [String],
    booksAllowed: Number
}]

// Collection
collection: {
    genres: [String],
    hasEBooks: Boolean, hasJournals: Boolean, hasNewspapers: Boolean,
    hasMagazines: Boolean, hasResearchPapers: Boolean,
    rareCollections: String
}

// Facilities
facilities: {
    readingRoom: Boolean, acRoom: Boolean, wifi: Boolean,
    digitalAccess: Boolean, studyRooms: Boolean,
    printingService: Boolean, lockers: Boolean
}

// Common fields
media: { logo, coverImage, gallery[] }
rating: { overall, totalReviews }
seo: { title, description, keywords[] }
status: { isActive, isFeatured, isVerified }
faqs: [{ question, answer }]
description (String)

timestamps: true
Indexes: type, cityId, stateId, 'rating.overall', text(name,description)
```

#### 12. Review — `backend/src/models/Review.js` 🆕 (Polymorphic)

```
entityType (String, enum: College/School/CoachingCenter/Library, required, indexed)
entityId (ObjectId, required, indexed) — references ANY entity

ratings: {
    overall: Number (1-5, required),
    // College/University specific:
    academics: Number, faculty: Number, infrastructure: Number,
    placements: Number, campusLife: Number, valueForMoney: Number,
    // School specific:
    teachers: Number, safety: Number, extracurricular: Number,
    // Coaching specific:
    teaching: Number, studyMaterial: Number, results: Number,
    // Library specific:
    collection: Number, ambiance: Number, staff: Number, accessibility: Number
}

review: {
    title: String,
    content: String (required),
    pros: [String],
    cons: [String]
}

author: {
    name: String (required),
    email: String (required),
    role: String,            // "Student", "Alumni", "Parent", "Faculty"
    course: String,
    batch: String,           // "2020-2024"
    verified: Boolean (default: false)
}

helpful: { count: Number (default: 0), users: [String] }

status: {
    isApproved: Boolean (default: false),
    isReported: Boolean (default: false)
}

timestamps: true
Indexes: compound(entityType+entityId), 'status.isApproved', 'ratings.overall'
```

#### 13. Exam — `backend/src/models/Exam.js` 🆕 (Future)

```
name, slug, fullName, conductedBy, level (National/State),
forStreams: [String], eligibility, examPattern,
importantDates: [{ event, date }], officialWebsite, description,
seo: { title, description, keywords[] }, isActive
```

---

## 🔌 COMPLETE API ROUTE MAP

### Existing (Enhance)

```
GET    /api/streams                    → All active streams
GET    /api/streams/:slug              → Single stream with courses
GET    /api/courses                    → All courses (filter: ?streamId=xxx)
GET    /api/courses/:slug              → Single course
GET    /api/colleges                   → Colleges list (filter, paginate, sort, search)
GET    /api/colleges/:slug             → Full college detail (populate all)
POST   /api/colleges                   → Create college (admin, auth)
PUT    /api/colleges/:id               → Update college (admin, auth)
DELETE /api/colleges/:id               → Delete college (admin, auth)
GET    /api/states                     → All states
GET    /api/cities                     → Cities (filter: ?stateId=xxx)
POST   /api/upload/{entity}            → Upload media (multer)
POST   /api/admin/login                → Admin JWT login
GET    /api/health                     → Health check
```

### New Routes

```
── SCHOOLS ──
GET    /api/schools                    → List (filter: board, medium, gender, city, state, ownership, fees, rating)
GET    /api/schools/:slug              → Full detail
POST   /api/schools                    → Create (admin, auth)
PUT    /api/schools/:id                → Update (admin, auth)
DELETE /api/schools/:id                → Delete (admin, auth)

── COACHING ──
GET    /api/coaching                   → List (filter: examFocus, city, state, classMode, fees, rating)
GET    /api/coaching/:slug             → Full detail
POST   /api/coaching                   → Create (admin, auth)
PUT    /api/coaching/:id               → Update (admin, auth)
DELETE /api/coaching/:id               → Delete (admin, auth)

── LIBRARIES ──
GET    /api/libraries                  → List (filter: type, city, state, rating)
GET    /api/libraries/:slug            → Full detail
POST   /api/libraries                  → Create (admin, auth)
PUT    /api/libraries/:id              → Update (admin, auth)
DELETE /api/libraries/:id              → Delete (admin, auth)

── REVIEWS (Polymorphic) ──
GET    /api/reviews/:entityType/:entityId  → Reviews for any entity (paginated)
POST   /api/reviews/:entityType/:entityId  → Submit review (public)
PUT    /api/reviews/:id/helpful            → Mark helpful
GET    /api/admin/reviews/pending          → Pending (admin, auth)
PUT    /api/admin/reviews/:id/approve      → Approve (admin, auth)
DELETE /api/admin/reviews/:id              → Delete (admin, auth)

── SEARCH ──
GET    /api/search?q=keyword&type=college  → Full search with pagination
GET    /api/search/suggest?q=keyword       → Auto-suggest (grouped by entity type)

── COMPARE ──
GET    /api/compare?type=college&ids=id1,id2,id3  → Side-by-side data (max 4)

── HOMEPAGE ──
GET    /api/homepage/featured              → Featured per entity type + stats
```

### Standard Query Params (ALL listing endpoints)

```
?page=1&limit=20&sort=rating.overall&order=desc&search=keyword
&cityId=xxx&stateId=xxx&ownership=Government
&minFees=0&maxFees=500000&minRating=3
&approvals=AICTE,UGC&naacGrade=A++,A+
+ entity-specific: board, medium, gender, examFocus, classMode, type
```

---

_Continued in Part 2 below..._
## 🖥️ COMPLETE FRONTEND STRUCTURE

### Existing (Keep & Enhance)

```
frontend/src/
├── App.jsx                              → Main router
├── main.jsx                             → Entry point
├── index.css                            → Global styles
│
├── features/
│   ├── home/pages/HomePage.jsx          → Homepage (enhance with all entities)
│   ├── colleges/pages/CollegeDetails.jsx → College detail page
│   ├── filters/pages/FilterPage.jsx     → College listing + filters
│   └── streams/                         → Stream data
│
├── pages/
│   ├── homepage/Home.jsx                → Legacy homepage
│   │   └── homecomponents/              → Hero, cards, etc.
│   ├── listing/
│   │   ├── EngineeringListing.jsx       → Stream listing
│   │   ├── AddCollege.tsx               → Add college form
│   │   └── components/                  → 11 form/list components
│   ├── universityViewPage/
│   │   ├── CollegeDetails.jsx           → Detail page
│   │   └── components/                  → 16 section components:
│   │       ├── CollegeHeader.jsx        →   Hero gallery + info
│   │       ├── TabNavigation.jsx        →   Sticky tabs
│   │       ├── OverviewSection.jsx      →   About + highlights
│   │       ├── CoursesSection.jsx       →   Course list
│   │       ├── CourseCategories.jsx     →   UG/PG/Diploma tabs
│   │       ├── CourseCard.jsx           →   Individual course
│   │       ├── CoursesFeesSection.jsx   →   Fees table
│   │       ├── HostelSection.jsx        →   Hostel info
│   │       ├── ReviewsSection.jsx       →   Reviews + ratings
│   │       ├── PhotosSection.jsx        →   Photo gallery
│   │       ├── VideosSection.jsx        →   Video section
│   │       ├── FAQSection.jsx           →   FAQ accordion
│   │       ├── ContactSidebar.jsx       →   Contact widget
│   │       ├── FacilitiesSidebar.jsx    →   Facilities list
│   │       ├── GallerySidebar.jsx       →   Mini gallery
│   │       └── QuickFactsSidebar.jsx    →   Quick facts
│   ├── filter/
│   │   ├── FilterPage.jsx              → Filter listing page
│   │   ├── components/                 → 6 filter components
│   │   └── hooks/useFilters.js         → Filter state/URL sync
│   └── about/About.jsx                 → About page
│
├── shared/components/layouts/           → MainLayout, Header, Footer
├── hooks/                               → Custom hooks
├── services/                            → API service layer
└── data/                                → Static data
```

### New Pages & Components to Create

```
── SHARED COMPONENTS (Build FIRST — reuse everywhere) ──
frontend/src/shared/components/
├── EntityHeroHeader.jsx        → Gallery + Name + Badges + CTAs (configurable)
├── EntityTabNavigation.jsx     → Sticky section tabs (config-driven)
├── EntityOverview.jsx          → About + Key Highlights table
├── ReviewsSection.jsx          → Star ratings + category breakdown + review list (polymorphic)
├── WriteReviewModal.jsx        → Review submission form
├── StarRating.jsx              → Star rating display/input
├── GallerySection.jsx          → Image grid with lightbox + category tabs
├── FAQSection.jsx              → Accordion FAQ
├── ContactSidebar.jsx          → Phone, Email, Website, Map
├── QuickFactsSidebar.jsx       → Quick info cards (config-driven)
├── SimilarEntities.jsx         → Related items sidebar
├── DynamicFilterSidebar.jsx    → Filters driven by entity config
├── EntityListCard.jsx          → Generic listing card (configurable fields)
├── CompareBar.jsx              → Sticky bottom bar for selected comparisons
├── GlobalSearchBar.jsx         → Search with auto-suggest dropdown
├── SearchSuggestions.jsx       → Grouped suggestions (colleges, schools, etc.)
├── BreadcrumbNav.jsx           → Dynamic breadcrumbs
├── Pagination.jsx              → Page navigation
├── SortControls.jsx            → Sort dropdown
├── ShareWidget.jsx             → Share via WhatsApp, FB, Twitter, Link
├── BrochureDownload.jsx        → Download brochure modal
├── EmptyState.jsx              → No results illustration
└── StickyApplyBar.jsx          → Mobile bottom CTA bar

── COLLEGE ENHANCEMENT (New sections for existing detail page) ──
frontend/src/features/colleges/components/
├── AdmissionSection.jsx        → Admission process, dates, exams, eligibility
├── PlacementSection.jsx        → Stats table + top recruiters + year trend chart
├── CutOffSection.jsx           → Year/category tabs + opening/closing rank table
├── ScholarshipSection.jsx      → Scholarship table
└── ... (keep existing 16 components)

── SCHOOLS ──
frontend/src/features/schools/
├── pages/
│   ├── SchoolListingPage.jsx   → Listing with board/city/gender/fees filters
│   └── SchoolDetails.jsx       → Full detail (uses shared + specific components)
├── components/
│   ├── SchoolListCard.jsx      → Card: name, board, medium, fees, rating
│   ├── SchoolHeader.jsx        → Hero (or use shared EntityHeroHeader)
│   ├── SchoolOverview.jsx      → About + academic info
│   ├── SchoolFees.jsx          → Class-wise fee table
│   ├── SchoolAdmission.jsx     → Admission process + age criteria
│   ├── SchoolFacilities.jsx    → Facility grid (checkmarks)
│   ├── SchoolResults.jsx       → Board results + toppers
│   └── SchoolExtraCurricular.jsx → Clubs, sports, arts
├── hooks/
│   └── useSchools.js           → API calls + state
└── config/
    └── schoolConfig.js         → Tabs, filters, rating categories

── COACHING CENTERS ──
frontend/src/features/coaching/
├── pages/
│   ├── CoachingListingPage.jsx → Listing with exam/city/mode filters
│   └── CoachingDetails.jsx     → Full detail page
├── components/
│   ├── CoachingListCard.jsx    → Card: name, exams, branches, fee range, rating
│   ├── CoachingHeader.jsx      → Hero header
│   ├── CoachingOverview.jsx    → About + methodology
│   ├── CoachingPrograms.jsx    → Programs table (name, exam, duration, fee, mode)
│   ├── CoachingFaculty.jsx     → Faculty profile cards
│   ├── CoachingResults.jsx     → Selections + toppers with testimonials
│   ├── CoachingBranches.jsx    → Branch list with map
│   └── CoachingSchedule.jsx    → Batch timings
├── hooks/
│   └── useCoaching.js
└── config/
    └── coachingConfig.js

── LIBRARIES ──
frontend/src/features/libraries/
├── pages/
│   ├── LibraryListingPage.jsx  → Listing with type/city filters
│   └── LibraryDetails.jsx      → Full detail page
├── components/
│   ├── LibraryListCard.jsx     → Card: name, type, books count, timing, rating
│   ├── LibraryHeader.jsx       → Hero header
│   ├── LibraryOverview.jsx     → About + history
│   ├── LibraryMembership.jsx   → Plans comparison table
│   ├── LibraryCollection.jsx   → Collection stats + genres
│   ├── LibraryFacilities.jsx   → Facility grid
│   └── LibraryTiming.jsx       → Open days/hours display
├── hooks/
│   └── useLibraries.js
└── config/
    └── libraryConfig.js

── COMPARE ──
frontend/src/features/compare/
├── pages/ComparePage.jsx       → Side-by-side table (up to 4)
├── components/
│   ├── CompareTable.jsx        → Horizontal scroll comparison
│   ├── CompareSelector.jsx     → Search + select entities to compare
│   └── CompareBar.jsx          → Sticky bottom bar (selected items count)
└── hooks/
    └── useCompare.js

── SEARCH ──
frontend/src/features/search/
├── pages/SearchResultsPage.jsx → Full search results with facets
├── components/
│   ├── SearchResultCard.jsx    → Result card per entity type
│   └── SearchFilters.jsx       → Type filter tabs
└── hooks/
    └── useSearch.js
```

### Frontend Routes — `App.jsx`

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
    <Route path=":city/:stream-colleges/:course" element={<FilterPage type="college" />} />

    {/* UNIVERSITIES (reuse CollegeDetails with institutionType=University) */}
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
    <Route path=":exam-coaching/:city" element={<CoachingListingPage />} />

    {/* LIBRARIES */}
    <Route path="libraries" element={<LibraryListingPage />} />
    <Route path="library/:slug" element={<LibraryDetails />} />

    {/* COMPARE & SEARCH */}
    <Route path="compare" element={<ComparePage />} />
    <Route path="search" element={<SearchResultsPage />} />

    {/* LEGACY (backward compat) */}
    <Route path="filter" element={<FilterPage />} />
    <Route path="filter/:streamId" element={<FilterPage />} />
    <Route path="add-college" element={<AddCollege />} />
    <Route path="colleges/engineering" element={<EngineeringListing />} />
  </Route>
</Routes>
```

---

## 🛠️ COMPLETE ADMIN PANEL STRUCTURE

### Existing Admin (Keep & Enhance)

```
admin/src/
├── features/
│   ├── colleges/
│   │   ├── BasicInfoForm.tsx       → Name, Stream, City, Ownership
│   │   ├── AcademicsForm.tsx       → Academic details
│   │   ├── ProgramsForm.tsx        → Course + specialization + fees (26KB — complex)
│   │   ├── AdmissionForm.tsx       → Admission info
│   │   ├── FacilitiesForm.tsx      → Facilities checkboxes
│   │   ├── HostelForm.tsx          → Hostel details
│   │   ├── MediaGalleryForm.tsx    → Image upload + gallery
│   │   ├── ContactAddressForm.tsx  → Contact + address
│   │   └── index.ts               → Exports
```

### New Admin Forms & Pages

```
── COLLEGE ENHANCEMENT (Add new form steps) ──
admin/src/features/colleges/components/
├── PlacementForm.tsx           → Placement stats, recruiters, year-wise trend
├── CutOffForm.tsx              → Year/exam/course/category/rank table editor
├── ScholarshipForm.tsx         → Multi-row scholarship editor
├── RankingsForm.tsx            → Multi-row rankings editor
├── FAQForm.tsx                 → Multi-row Q&A editor
├── SEOForm.tsx                 → Meta title, description, keywords
└── ... (keep existing forms)

── SHARED ADMIN COMPONENTS ──
admin/src/shared/components/
├── MultiStepForm.jsx           → Step indicator + navigation + validation per step
├── EntityListTable.jsx         → Reusable table with search, sort, filter, pagination
├── DynamicMultiRowEditor.jsx   → Add/remove rows dynamically (for faqs, rankings, etc.)
├── MediaUploader.jsx           → Drag-drop image/video upload with preview
├── SlugPreview.jsx             → Auto-generated slug from name
├── FormSection.jsx             → Collapsible form section with title
└── ConfirmDialog.jsx           → Delete confirmation modal

── SCHOOLS MANAGEMENT ──
admin/src/features/schools/
├── pages/
│   ├── SchoolList.jsx          → Table: name, board, city, status | search, filter
│   └── SchoolForm.jsx          → Multi-step form (9 steps):
├── components/
│   ├── SchoolBasicInfo.jsx     → Step 1: Name, Board, Medium, Gender, Type, Estd, Ownership
│   ├── SchoolFeeStructure.jsx  → Step 2: Class-wise fees editor (multi-row)
│   ├── SchoolAdmission.jsx     → Step 3: Process, Age, Docs, Dates, Entrance Test
│   ├── SchoolFacilities.jsx    → Step 4: Checkboxes grid (smart class, labs, sports, etc.)
│   ├── SchoolResults.jsx       → Step 5: 10th/12th results, toppers, olympiads
│   ├── SchoolExtraCurricular.jsx → Step 6: Clubs, sports, arts, events (multi-row)
│   ├── SchoolMedia.jsx         → Step 7: Logo + gallery upload
│   ├── SchoolContact.jsx       → Step 8: Contact + address + map
│   └── SchoolSEO.jsx           → Step 9: SEO fields
└── hooks/
    └── useSchoolForm.js        → Form state, validation, API calls

── COACHING MANAGEMENT ──
admin/src/features/coaching/
├── pages/
│   ├── CoachingList.jsx        → Table: name, exams, city, branches, status
│   └── CoachingForm.jsx        → Multi-step form (8 steps):
├── components/
│   ├── CoachingBasicInfo.jsx   → Step 1: Name, Founded, Exam Focus, Methodology
│   ├── CoachingPrograms.jsx    → Step 2: Programs editor (multi-row: name, exam, fee, mode, timing)
│   ├── CoachingFaculty.jsx     → Step 3: Faculty profiles (name, photo, qual, subject)
│   ├── CoachingResults.jsx     → Step 4: Year-wise results + toppers (with photo upload)
│   ├── CoachingBranches.jsx    → Step 5: Branch editor (city, address, phone, map)
│   ├── CoachingMedia.jsx       → Step 6: Logo + gallery + testimonial videos
│   ├── CoachingContact.jsx     → Step 7: Contact + HQ address
│   └── CoachingSEO.jsx         → Step 8: SEO fields
└── hooks/
    └── useCoachingForm.js

── LIBRARY MANAGEMENT ──
admin/src/features/libraries/
├── pages/
│   ├── LibraryList.jsx         → Table: name, type, city, books, status
│   └── LibraryForm.jsx         → Multi-step form (7 steps):
├── components/
│   ├── LibraryBasicInfo.jsx    → Step 1: Name, Type, Founded, Books, Members
│   ├── LibraryMembership.jsx   → Step 2: Plans editor (multi-row)
│   ├── LibraryCollection.jsx   → Step 3: Genres, e-books, journals (checkboxes)
│   ├── LibraryFacilities.jsx   → Step 4: Facilities checkboxes
│   ├── LibraryTiming.jsx       → Step 5: Open days, times, holidays
│   ├── LibraryMedia.jsx        → Step 6: Logo + gallery
│   └── LibrarySEO.jsx          → Step 7: SEO fields

── REVIEWS MANAGEMENT ──
admin/src/features/reviews/
├── pages/
│   ├── ReviewsDashboard.jsx    → Tabs: Pending | Approved | Reported
│   └── ReviewDetail.jsx        → Single review view with approve/reject/delete
├── components/
│   ├── ReviewCard.jsx          → Review preview card
│   └── ReviewFilters.jsx       → Filter by entity type, rating, date

── MASTER DATA MANAGEMENT ──
admin/src/features/masterData/
├── StreamsManager.jsx          → CRUD table for Streams (already exists — enhance)
├── CoursesManager.jsx          → CRUD table for Courses (already exists — enhance)
├── SpecializationsManager.jsx  → CRUD table for Specializations
├── CitiesManager.jsx           → CRUD table for Cities
├── StatesManager.jsx           → CRUD table for States
└── ExamsManager.jsx            → CRUD table for Exams (future)

── DASHBOARD ──
admin/src/features/dashboard/
└── DashboardPage.jsx           → Stats cards (total colleges/schools/coaching/libraries),
                                   pending reviews count, recent additions, quick action links
```

### Admin Routes — `admin/src/App.jsx`

```jsx
<Routes>
  <Route path="/login" element={<Login />} />
  <Route path="/" element={<AdminLayout />}>
    <Route index element={<DashboardPage />} />

    {/* Colleges */}
    <Route path="colleges" element={<CollegeList />} />
    <Route path="colleges/new" element={<CollegeForm />} />
    <Route path="colleges/:id/edit" element={<CollegeForm />} />

    {/* Schools */}
    <Route path="schools" element={<SchoolList />} />
    <Route path="schools/new" element={<SchoolForm />} />
    <Route path="schools/:id/edit" element={<SchoolForm />} />

    {/* Coaching */}
    <Route path="coaching" element={<CoachingList />} />
    <Route path="coaching/new" element={<CoachingForm />} />
    <Route path="coaching/:id/edit" element={<CoachingForm />} />

    {/* Libraries */}
    <Route path="libraries" element={<LibraryList />} />
    <Route path="libraries/new" element={<LibraryForm />} />
    <Route path="libraries/:id/edit" element={<LibraryForm />} />

    {/* Reviews */}
    <Route path="reviews" element={<ReviewsDashboard />} />
    <Route path="reviews/:id" element={<ReviewDetail />} />

    {/* Master Data */}
    <Route path="master/streams" element={<StreamsManager />} />
    <Route path="master/courses" element={<CoursesManager />} />
    <Route path="master/specializations" element={<SpecializationsManager />} />
    <Route path="master/cities" element={<CitiesManager />} />
    <Route path="master/states" element={<StatesManager />} />

    {/* Settings */}
    <Route path="settings" element={<Settings />} />
  </Route>
</Routes>
```

---

## 🎨 DESIGN SYSTEM

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#2563EB` | CTAs, links, active |
| College | `#2563EB` Blue | College brand |
| School | `#059669` Green | School brand |
| Coaching | `#D97706` Amber | Coaching brand |
| Library | `#7C3AED` Purple | Library brand |
| Background | `#F8FAFC` | Page bg |
| Card | `#FFFFFF` | Cards |
| Text | `#0F172A` | Body |
| Muted | `#64748B` | Secondary |
| Border | `#E2E8F0` | Borders |
| Star | `#FBBF24` | Ratings |
| Success | `#10B981` | Positive |
| Warning | `#F59E0B` | Caution |
| Error | `#EF4444` | Errors |
| Font | `Inter` (Google Fonts) | All |
| Radius | `12px` | Cards |
| Shadow | `0 1px 3px rgba(0,0,0,0.1)` | Default |
| Hover | `translateY(-2px)` + shadow up | Lift |

### Mobile Responsive

| Feature | Mobile |
|---------|--------|
| Gallery | Swipeable carousel |
| Tabs | Horizontal scroll |
| Filters | Bottom sheet drawer |
| Compare | Horizontal scroll table |
| CTA | Bottom fixed bar |
| Search | Full-screen overlay |
| Cards | Single column full width |

---

## 🔐 ENVIRONMENT VARIABLES

```env
# Backend .env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/justeducation
JWT_SECRET=your-secret-key
CLIENT_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174

# Frontend .env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=JustEducation

# Admin .env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=JustEducation Admin
```

---

## ⚡ PHASED IMPLEMENTATION — Micromanaged

### PHASE 1: Foundation & College Enhancement

#### 1.1 Backend Foundation
| # | Task | Verify |
|---|------|--------|
| 1 | Create `baseController.js` factory: `createCRUD(Model, entityName, populateFields)` — handles getAll (pagination, search, sort, filter), getBySlug, create, update, delete | Server runs |
| 2 | Create `utils/slug.js` — auto-slug from name, handle duplicates | "IIT Delhi" → "iit-delhi" |
| 3 | Create `utils/response.js` — `sendSuccess()`, `sendError()` helpers | Consistent JSON |
| 4 | Extend College model with ALL new fields | Model validates |
| 5 | Update collegeController to use factory + college-specific populates | `GET /api/colleges` works |
| 6 | Update collegeRoutes with all filter params | Filters work |
| 7 | Create `collegeSeeder.js` — 10 complete colleges | Data in DB |

#### 1.2 Review System
| # | Task | Verify |
|---|------|--------|
| 1 | Create Review model (polymorphic) | Model loads |
| 2 | Create reviewController (getReviews, submit, helpful, approve, delete) | API works |
| 3 | Create reviewRoutes (public + admin) + register in server.js | Routes live |

#### 1.3 Admin Enhancement
| # | Task | Verify |
|---|------|--------|
| 1 | Create shared `<MultiStepForm>` component | Steps render |
| 2 | Add PlacementForm, CutOffForm, ScholarshipForm, RankingsForm, FAQForm to college | Forms save |
| 3 | Update existing forms for new fields | All fields persist |
| 4 | Add Reviews Management page | Admin can approve/reject |

#### 1.4 Frontend Enhancement
| # | Task | Verify |
|---|------|--------|
| 1 | Build shared EntityHeroHeader, EntityTabNavigation | Render correctly |
| 2 | Build shared ReviewsSection, FAQSection, GallerySection, ContactSidebar, QuickFactsSidebar | Render correctly |
| 3 | Build college-specific: AdmissionSection, PlacementSection, CutOffSection, ScholarshipSection | Display data |
| 4 | Wire CollegeDetails to use all components | Full page works |
| 5 | Build shared DynamicFilterSidebar, enhance CollegeListCard | Filters work |
| 6 | **E2E**: Admin creates full college → Frontend displays everything | ✅ Phase 1 Done |

### PHASE 2: Schools (Backend → Admin → Frontend)
| # | Task | Verify |
|---|------|--------|
| 1 | Create School model + controller (using factory) + routes + register | API works |
| 2 | Seed 10 schools | Data in DB |
| 3 | Create SchoolForm (9 steps) + SchoolList in admin | Admin CRUD works |
| 4 | Create schoolConfig.js | Config ready |
| 5 | Create school-specific components (Fees, Results, Facilities, ExtraCurricular) | Render |
| 6 | Create SchoolDetails using shared + specific components | Page works |
| 7 | Create SchoolListCard + SchoolListingPage | Listing works |
| 8 | Add routes + Homepage section | ✅ Phase 2 Done |

### PHASE 3: Coaching Centers (Same pattern)
| # | Task | Verify |
|---|------|--------|
| 1 | Model + Controller + Routes + Register + Seed | API works |
| 2 | CoachingForm (8 steps) + CoachingList in admin | Admin CRUD works |
| 3 | coachingConfig.js + specific components (Programs, Faculty, Results, Branches, Schedule) | Render |
| 4 | CoachingDetails + CoachingListingPage + routes + homepage | ✅ Phase 3 Done |

### PHASE 4: Libraries + Compare + Search
| # | Task | Verify |
|---|------|--------|
| 1 | Library: Model → Controller → Routes → Seed → Admin → Frontend | Full library works |
| 2 | Compare: Backend endpoint + CompareBar + ComparePage | Compare up to 4 |
| 3 | Search: Suggest endpoint + GlobalSearchBar + SearchResultsPage | Search works |
| 4 | Homepage: All entity sections + Explore by Exam/City | ✅ Phase 4 Done |

---

## 📊 DEPENDENCY GRAPH

```
Phase 1.1 (Backend Foundation + Factory)
    ↓
Phase 1.2 (Reviews) + Phase 1.3 (Admin Enhancement)
    ↓
Phase 1.4 (Frontend Enhancement)
    ↓
Phase 2 (Schools)  ←── can partially overlap with late Phase 1
    ↓
Phase 3 (Coaching) ←── can partially overlap with late Phase 2
    ↓
Phase 4.1 (Libraries)
Phase 4.2 (Compare) ←── needs ≥2 entities
Phase 4.3 (Search)  ←── needs ≥2 entities
Phase 4.4 (Homepage) ←── needs all entities
```

---

## ✅ QUALITY GATES (Before marking ANY phase complete)

| Gate | Check |
|------|-------|
| API Works | Every endpoint returns correct JSON with pagination |
| Admin Creates | Can create entity with ALL fields via admin |
| Admin Lists | List shows entities with search, sort, filter |
| Frontend Detail | Detail page renders ALL sections with real data |
| Frontend Filters | Listing filters, sorts, paginates correctly |
| SEO Ready | Meta title, description, keywords on detail page |
| Mobile OK | Page renders on 375px width |
| No Errors | Zero JS errors in browser console |
| Reviews Work | Reviews work for the entity type |
| Seed Data | ≥10 seeded records with complete data |

---

## 🚨 CRITICAL RULES

1. **NEVER duplicate** — if 3 entities need it, make it shared
2. **ALWAYS seed before UI** — never build against empty states
3. **ALWAYS test API before frontend** — hit endpoint in browser first
4. **ALWAYS use factory controller** — new entity = config, not new logic
5. **ALWAYS follow folder convention** — `features/{entity}/pages/`, `/components/`, `/hooks/`
6. **NEVER hardcode filters** — data-driven from backend
7. **ALWAYS auto-generate slugs** — admin never types slugs manually
8. **ALWAYS standard response** — `{ success, message, data, pagination }`
9. **NEVER start new phase** until previous passes ALL quality gates
10. **ALWAYS commit** after completing each phase

---

> **This is the complete master prompt. Follow phase-by-phase, task-by-task. Build the system, not the pages.**
