# Backend Database Schema Documentation

**Project:** JustEducation Platform  
**Database:** MongoDB (Mongoose ODM)  
**Last Updated:** 2026-02-12  
**Total Models:** 10 (5 Legacy + 5 New Normalized)

---

## 📊 Schema Overview

### **Legacy Models** (Currently in Production)
1. **Admin** - User authentication and authorization
2. **College** - Main college data (⚠️ NEEDS REFACTORING)
3. **Stream** - Education streams with embedded courses
4. **FilterConfig** - UI filter configuration (⚠️ DEPRECATED)
5. **FilterOption** - Filter dropdown options (⚠️ DEPRECATED)

### **New Normalized Models** (Phase 1A - Ready to Use)
6. **State** - Normalized state collection
7. **City** - Normalized city collection with state references
8. **Course** - Courses without embedded specializations
9. **Specialization** - Separate specialization collection
10. **CollegeProgram** - Junction table for college-course-specialization

---

## 🔍 Detailed Schema Analysis

### 1. **Admin** ✅ GOOD
```javascript
{
  username: String (unique, required),
  email: String (unique, lowercase, validated),
  password: String (hashed with bcrypt, select: false),
  role: Enum['admin', 'super-admin'],
  timestamps: true
}
```

**✅ Professional Aspects:**
- Password hashing with bcrypt
- Email validation regex
- Role-based access control
- `select: false` on password field
- Pre-save hook for password hashing

**❌ Issues:** None

**✨ Rating:** 10/10 - Professional

---

### 2. **Stream** ⚠️ MIXED
```javascript
{
  id: String (unique, lowercase),          // ❌ Should use _id
  name: String,
  totalColleges: Number,
  description: String,
  color: String,
  image: String,
  icon: String (emoji),
  subStreams: [{                           // ❌ Embedded array
    name: String,
    code: String,
    duration: String,
    description: String,
    specialisations: [{                    // ❌ Nested embedded array
      name: String,
      code: String
    }]
  }],
  isActive: Boolean,
  timestamps: true
}
```

**✅ Professional Aspects:**
- Virtual `slug` property
- Timestamps enabled

**❌ Issues:**
1. **Custom `id` field instead of using `_id`** - Anti-pattern
2. **Deeply nested embedded arrays** (`subStreams.specialisations`)
   - Hard to query individual courses or specializations
   - Cannot reference in other collections
   - Update anomalies
3. **No indexes** defined
4. **`totalColleges` is redundant** - Should be calculated dynamically

**✨ Rating:** 4/10 - Needs normalization

**💡 Recommendation:**
```javascript
// Keep Stream simple
{
  name: String,
  slug: String (unique),
  icon: String,
  description: String,
  isActive: Boolean
}
// Move subStreams to Course model with streamId reference
// Move specialisations to Specialization model with courseId reference
```

---

### 3. **College** ❌ PROBLEMATIC
```javascript
{
  // Basic info
  name: String,
  shortName: String,
  
  // ❌ ISSUE: Denormalized location
  location: {
    city: String,              // Should be ObjectId reference
    state: String,             // Should be ObjectId reference
    address: String,
    mapLink: String,
    region: String
  },
  
  established: String,         // ❌ Should be Number (year)
  students: String,            // ❌ Should be Number
  stream: String,              // ❌ Should be ObjectId reference to Stream
  ownership: Enum,
  rating: Number,
  description: String,
  logo: String,
  heroBackground: String,
  
  // ❌ ISSUE: Redundant filter fields on main model
  courseLevel: [String],
  credentialType: String,
  modeOfStudy: [String],
  programType: [String],
  courseDuration: [String],
  collegeCategory: String,
  universityType: String,
  
  // ❌ ISSUE: Embedded arrays (should be separate collections)
  approvalAgencies: [String],
  accreditations: [{
    type: String,
    grade: String,
    validUntil: Date
  }],
  
  // Placement details
  placementDetails: {
    available: Boolean,
    averagePackage: { min: Number, max: Number },
    highestPackage: Number,
    placementPercentage: Number,
    topRecruiters: [String]
  },
  
  gender: Enum,
  admissionStatus: Enum,
  contact: { phone, email, website },
  address: { ... },           // ❌ Duplicate with location
  
  // ❌ ISSUE: Embedded programs (should be junction table)
  programs: [{
    name: String,
    duration: String,
    seats: Number,
    exams: [String],
    medianSalary: String,
    fees: { min: Number, max: Number },
    eligibility: String,
    rating: Number,
    category: String,
    categoryName: String,
    categoryDisplayName: String
  }],
  
  // More embedded data
  specializations: [String],   // ❌ Duplicate with programs
  selectedSubStreams: [String],
  examsAccepted: [String],
  facilities: [String],
  
  // Complex nested objects
  quickFacts: { ... },
  rankings: { ... },
  studyOptions: { ... },
  features: { ... },
  
  mediaGallery: [{            // ⚠️ Large array
    type: Enum['image', 'video'],
    src: String,
    alt: String,
    thumbnail: String,
    isUploaded: Boolean,
    filename: String,
    category: String
  }],
  
  hostel: [{ ... }],          // ❌ Should be separate collection
  
  clicks: Number,
  brochureUrl: String,
  isActive: Boolean,
  timestamps: true
}
```

**✅ Professional Aspects:**
- Timestamps enabled
- Some validation (enums, required fields)
- Indexes on common query fields

**❌ Critical Issues:**
1. **388 lines** - Monolithic schema
2. **Denormalized location data** - `city` and `state` as strings
3. **Embedded arrays everywhere** - programs, approvals, facilities, hostel
4. **Duplicate fields** - `address` appears twice, `specializations` redundant
5. **Inconsistent data types** - `established` and `students` as String
6. **No referential integrity** - `stream` as String instead of ObjectId
7. **Many null/optional fields** - Schema bloat
8. **Update anomalies** - Change city name = update 1000+ colleges

**✨ Rating:** 2/10 - Needs complete refactoring

**💡 Critical Refactoring Needed:**
```javascript
// Simplified, normalized College model
{
  name: String,
  slug: String (unique),
  streamId: ObjectId → Stream,
  cityId: ObjectId → City,
  stateId: ObjectId → State,
  establishmentYear: Number,
  ownership: Enum,
  rating: { overall: Number, totalReviews: Number },
  contact: { phone, email, website },
  media: { logo, cover, galleryIds: [ObjectId → Media] },
  status: { isActive, isFeatured, isVerified },
  timestamps: true
}

// Move to separate collections:
// - programs → CollegeProgram (junction table)
// - approvals → CollegeApproval
// - facilities → CollegeFacility
// - hostel → CollegeHostel
// - rankings → CollegeRanking
```

---

### 4. **FilterConfig** ❌ DEPRECATED
```javascript
{
  filterId: String (unique, pattern: /^[a-z-]+$/),
  displayName: String,
  type: Enum['checkbox', 'radio', 'select', 'range'],
  streamId: String,          // ❌ Should be ObjectId
  isActive: Boolean,
  order: Number,
  config: {
    multiSelect: Boolean,
    showSearch: Boolean,
    placeholder: String,
    min: Number,
    max: Number,
    step: Number
  },
  dataSource: {
    type: Enum['static', 'dynamic'],
    query: String,
    field: String
  },
  timestamps: true
}
```

**❌ Issues:**
1. **UI configuration in database** - Anti-pattern
2. **Should live in frontend code** as constants
3. **Database overhead** for simple UI settings
4. **`streamId` as String** instead of ObjectId

**✨ Rating:** 2/10 - Should not exist

**💡 Recommendation:** Delete and move to `frontend/src/constants/filterConfig.js`

---

### 5. **FilterOption** ❌ DEPRECATED
```javascript
{
  filterId: String,          // ❌ No reference to FilterConfig
  streamId: String,          // ❌ Should be ObjectId
  options: [{
    value: String,
    label: String,
    count: Number,
    metadata: Mixed
  }],
  isActive: Boolean,
  timestamps: true
}
```

**❌ Issues:**
1. **Redundant** - Options should be fetched dynamically
2. **Manual count updates** - Prone to stale data
3. **No referential integrity**

**✨ Rating:** 1/10 - Should not exist

**💡 Recommendation:** Delete and use dynamic aggregation queries

---

### 6. **State** ✅ EXCELLENT (New)
```javascript
{
  name: String (unique, required),
  slug: String (unique, lowercase),
  code: String (uppercase, maxLength: 3),  // MH, KA, DL
  country: String (default: 'India'),
  meta: {
    totalCities: Number,
    totalColleges: Number
  },
  isActive: Boolean,
  timestamps: true
}
```

**✅ Professional Aspects:**
- Proper normalization
- Unique slug for URLs
- State code standardization
- Metadata for statistics
- Indexed fields

**❌ Issues:** None

**✨ Rating:** 10/10 - Professional

---

### 7. **City** ✅ EXCELLENT (New)
```javascript
{
  name: String (required),
  slug: String (lowercase, unique),
  stateId: ObjectId → State (required),  // ✅ Reference
  coordinates: {
    lat: Number (-90 to 90),
    lng: Number (-180 to 180)
  },
  meta: {
    totalColleges: Number,
    popular: Boolean
  },
  isActive: Boolean,
  timestamps: true
}
```

**✅ Professional Aspects:**
- Normalized with State reference
- Compound unique index (name + stateId)
- Coordinates for map integration
- Proper constraints

**❌ Issues:** None

**✨ Rating:** 10/10 - Professional

---

### 8. **Course** ✅ EXCELLENT (New)
```javascript
{
  name: String (required),
  slug: String (unique, lowercase),
  fullName: String,
  streamId: ObjectId → Stream (required),
  duration: { years: Number, months: Number },
  level: Enum['undergraduate', 'postgraduate', 'diploma', 'certificate', 'doctorate'],
  eligibility: {
    qualification: String,
    subjects: [String],
    minPercentage: Number,
    entranceExams: [String]
  },
  feesRange: {
    minAnnual: Number,
    maxAnnual: Number,
    currency: String (default: 'INR')
  },
  description: String,
  careerOptions: [String],
  isActive: Boolean,
  timestamps: true
}
```

**✅ Professional Aspects:**
- No embedded specializations (normalized)
- Proper references
- Structured eligibility
- Career options

**❌ Issues:** None

**✨ Rating:** 9/10 - Professional

---

### 9. **Specialization** ✅ EXCELLENT (New)
```javascript
{
  name: String (required),
  slug: String (lowercase),
  shortName: String,             // CSE, IT, ECE
  courseId: ObjectId → Course,
  streamId: ObjectId → Stream,   // For faster filtering
  description: String,
  careerOptions: [String],
  isActive: Boolean,
  timestamps: true
}
```

**✅ Professional Aspects:**
- Separate collection (not embedded)
- Compound unique index (slug + courseId)
- References both course and stream
- Queryable independently

**❌ Issues:** None

**✨ Rating:** 10/10 - Professional

---

### 10. **CollegeProgram** ✅ EXCELLENT (New)
```javascript
{
  collegeId: ObjectId → College (required),
  courseId: ObjectId → Course (required),
  specializationIds: [ObjectId → Specialization],
  fees: {
    annual: Number,
    total: Number,
    currency: String (default: 'INR')
  },
  admission: {
    totalSeats: Number,
    reservedSeats: { general, obc, sc, st, ews },
    entranceExams: [String],
    eligibility: String
  },
  duration: String,
  medianSalary: Number,
  isActive: Boolean,
  timestamps: true
}
```

**✅ Professional Aspects:**
- Junction table pattern
- Many-to-many relationships
- Compound unique index (collegeId + courseId)
- Enables complex queries

**❌ Issues:** None

**✨ Rating:** 10/10 - Professional

---

## 📈 Overall Professional Assessment

### **Scoring Summary**

| Model | Rating | Status | Action Needed |
|-------|--------|--------|---------------|
| Admin | 10/10 | ✅ Good | None |
| **Stream** | 4/10 | ⚠️ Needs Work | Normalize courses & specializations |
| **College** | 2/10 | ❌ Critical | Complete refactoring required |
| FilterConfig | 2/10 | ❌ Deprecated | Delete, move to frontend |
| FilterOption | 1/10 | ❌ Deprecated | Delete |
| State | 10/10 | ✅ Excellent | None |
| City | 10/10 | ✅ Excellent | None |
| Course | 9/10 | ✅ Excellent | None |
| Specialization | 10/10 | ✅ Excellent | None |
| CollegeProgram | 10/10 | ✅ Excellent | None |

**Average Legacy Models:** 3.8/10 ❌  
**Average New Models:** 9.8/10 ✅

---

## 🚨 Critical Issues to Fix

### **Priority 1: College Model Refactoring**
```javascript
// Current (WRONG):
{
  location: { city: "Pune", state: "Maharashtra" },
  programs: [{ courseName: "B.Tech", specializations: ["CSE"] }]
}

// Should be (RIGHT):
{
  cityId: ObjectId("..."),
  stateId: ObjectId("...")
}
// + Use CollegeProgram junction table
```

**Impact:** Data integrity, query performance, maintainability

### **Priority 2: Stream Model Normalization**
```javascript
// Current (WRONG):
{
  subStreams: [{
    name: "B.Tech",
    specialisations: ["CSE", "IT"]
  }]
}

// Should be (RIGHT):
// Use Course and Specialization models
```

**Impact:** Cannot query courses independently

### **Priority 3: Remove Filter Collections**
Delete `FilterConfig` and `FilterOption` models entirely. Move configuration to:
```javascript
// frontend/src/constants/filterConfig.js
export const FILTER_CONFIG = {
  city: { type: 'select', displayName: 'City', ... }
}
```

---

## ✅ What's Already Professional

### **New Models (State, City, Course, Specialization, CollegeProgram)**
- ✅ Proper normalization (3NF)
- ✅ ObjectId references with `.populate()`
- ✅ Compound unique indexes
- ✅ No denormalized data
- ✅ Clean separation of concerns
- ✅ Timestamps on all
- ✅ Validation constraints

### **Admin Model**
- ✅ Password security (bcrypt)
- ✅ Email validation
- ✅ Role-based access
- ✅ Proper hooks

---

## 💡 Recommendations for Professional Standards

### **1. Naming Conventions**
```javascript
// ❌ Inconsistent
College { location.city: String }  // lowercase
FilterConfig { displayName: String } // camelCase

// ✅ Standardize
// Database: snake_case or camelCase (pick one)
// API: camelCase
// URLs: kebab-case
```

### **2. Index Strategy**
```javascript
// Essential indexes for College:
collegeSchema.index({ cityId: 1, streamId: 1 });
collegeSchema.index({ stateId: 1 });
collegeSchema.index({ 'rating.overall': -1 });
collegeSchema.index({ establishmentYear: 1 });
collegeSchema.index({ name: 'text' });
```

### **3. Virtual Populations**
```javascript
// Add virtuals for reverse populations
collegeSchema.virtual('programs', {
  ref: 'CollegeProgram',
  localField: '_id',
  foreignField: 'collegeId'
});
```

### **4. Consistent Validation**
```javascript
// Add consistent validation messages
{
  name: {
    type: String,
    required: [true, 'College name is required'],
    trim: true,
    maxlength: [200, 'Name cannot exceed 200 characters']
  }
}
```

### **5. Audit Fields**
```javascript
// Add to all models:
{
  createdBy: { type: ObjectId, ref: 'Admin' },
  updatedBy: { type: ObjectId, ref: 'Admin' },
  deletedAt: Date,  // For soft deletes
  timestamps: true
}
```

---

## 🎯 Migration Path to Professional Schema

### **Phase 1: Foundation** ✅ COMPLETE
- ✅ Created State, City, Course, Specialization, CollegeProgram models
- ✅ Migration scripts ready

### **Phase 2: Data Migration** (Next)
1. Run `npm run migrate:all` to populate State/City
2. Populate Course from Stream.subStreams
3. Populate Specialization from Stream.subStreams.specialisations
4. Migrate College.programs to CollegeProgram

### **Phase 3: College Refactoring**
1. Add `cityId`, `stateId` to College
2. Update College documents with references
3. Remove `location.city`, `location.state` strings
4. Remove `programs` embedded array

### **Phase 4: Stream Simplification**
1. Remove `subStreams` from Stream
2. Update queries to use Course/Specialization models
3. Update admin UI to manage courses separately

### **Phase 5: Cleanup**
1. Drop FilterConfig collection
2. Drop FilterOption collection
3. Move config to frontend
4. Update API endpoints

---

## 📚 Professional Best Practices Being Followed

### ✅ **Database Design**
| Principle | Status | Evidence |
|-----------|--------|----------|
| Normalization | ✅ NEW / ❌ LEGACY | New models in 3NF, legacy denormalized |
| Referential Integrity | ✅ NEW / ❌ LEGACY | New models use ObjectId refs |
| Indexing Strategy | ⚠️ PARTIAL | Some indexes, needs optimization |
| Single Responsibility | ✅ NEW / ❌ LEGACY | New models focused, College bloated |
| Data Consistency | ❌ LEGACY | Duplicate data in College |

### ✅ **Mongoose Patterns**
- ✅ Schema validation
- ✅ Timestamps
- ✅ Virtuals (Stream)
- ✅ Pre-save hooks (Admin)
- ✅ Custom methods (Admin.comparePassword)
- ⚠️ Population (needs virtual populations)

### ✅ **Security**
- ✅ Password hashing
- ✅ `select: false` on sensitive fields
- ⚠️ Missing input sanitization
- ⚠️ Missing rate limiting schemas

---

## 🏆 Final Verdict

**Current Schema State:** **5/10** (Mixed)

**Why:**
- ✅ New normalized models are **excellent** (9.8/10 average)
- ❌ Legacy models are **problematic** (3.8/10 average)
- ⚠️ In transition state between old and new

**Path Forward:** Complete the refactoring by:
1. Migrating data to new models
2. Refactoring College model
3. Simplifying Stream model
4. Removing Filter collections

**Estimated Timeline:** 2-3 weeks for full professional refactoring

**Professional Grade After Refactoring:** **9/10**

---

**Conclusion:** You're on the right track with the new normalized models! The foundation is professional and well-designed. Complete the migration to achieve a fully professional database architecture.
