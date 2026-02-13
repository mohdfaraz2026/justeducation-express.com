# Backend Architecture Documentation

## 📋 Table of Contents
1. [Overview](#overview)
2. [Project Structure](#project-structure)
3. [Filter System](#filter-system)
4. [Database Models](#database-models)
5. [API Endpoints](#api-endpoints)
6. [Controllers](#controllers)
7. [Middleware](#middleware)
8. [Data Flow](#data-flow)
9. [Common Operations](#common-operations)

---

## 🎯 Overview

**Project**: JustEducation Backend API  
**Framework**: Express.js + Node.js  
**Database**: MongoDB (Mongoose ODM)  
**Authentication**: JWT

### Purpose
RESTful API backend for the JustEducation platform, providing college data, filter configurations, and stream/course management.

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── models/
│   │   ├── College.js              # College schema
│   │   ├── Stream.js               # Stream schema (Engineering, Medical, etc.)
│   │   ├── FilterConfig.js         # Filter configuration schema
│   │   ├── FilterOption.js         # Filter options schema
│   │   └── User.js                 # User authentication
│   │
│   ├── controllers/
│   │   ├── collegeController.js    # College CRUD operations
│   │   ├── filterController.js     # Filter sync operations
│   │   ├── filterConfigController.js # Filter config management
│   │   └── authController.js       # Authentication
│   │
│   ├── routes/
│   │   ├── collegeRoutes.js        # /api/colleges routes
│   │   ├── filterRoutes.js         # /api/filters routes
│   │   ├── streamRoutes.js         # /api/streams routes
│   │   └── authRoutes.js           # /api/auth routes
│   │
│   ├── middleware/
│   │   ├── auth.js                 # JWT validation
│   │   ├── errorHandler.js         # Global error handling
│   │   └── cors.js                 # CORS configuration
│   │
│   ├── config/
│   │   └── database.js             # MongoDB connection
│   │
│   └── server.js                   # App entry point
│
└── ARCHITECTURE.md (this file)     # Architecture documentation
```

---

## 🔍 Filter System

### Overview
The backend provides a **dynamic filter configuration system** that allows:
- Admin to configure available filters
- Auto-sync courses from streams
- Frontend to fetch active filters with metadata

### Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Admin Panel                              │
│  Create/Update Streams with Courses                         │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│            POST /filters/sync-courses                       │
│  Syncs all courses from Stream collection                   │
│  to FilterOption collection with metadata                   │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                  FilterOption Collection                    │
│  Stores: B.Tech, MBBS, MBA, etc.                           │
│  With metadata: {streamId, streamName, duration}           │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│            GET /filters/active                              │
│  Returns all active filters with options                    │
│  Frontend filters client-side                               │
└─────────────────────────────────────────────────────────────┘
```

### Key Design Decisions

#### 1. Metadata-Driven Filtering ✅
**Decision**: Store streamId/streamName in filter option metadata

**Rationale**:
- ✅ Enables client-side filtering
- ✅ Single source of truth (Stream collection)
- ✅ Auto-sync keeps data updated
- ✅ No complex joins needed

**Implementation**:
```javascript
{
  filterId: "courses",
  value: "B.Tech",
  label: "B.Tech (Engineering)",
  metadata: {
    streamId: "engineering",
    streamName: "Engineering",
    courseCode: "BTECH",
    duration: "4 Years"
  }
}
```

#### 2. Auto-Sync from Streams ✅
**Decision**: Generate filter options from Stream collection

**Rationale**:
- ✅ No manual filter creation
- ✅ Always in sync with streams
- ✅ Reduces admin workload
- ✅ Prevents data inconsistency

**Flow**:
```
Stream.find()
  → Extract all subStreams (courses)
  → Generate FilterOption documents
  → Insert with metadata
```

#### 3. Separate Collections ✅
**Decision**: FilterConfig + FilterOption (not embedded)

**Rationale**:
- ✅ Flexible filter management
- ✅ Reusable options across filters
- ✅ Independent updates
- ✅ Better query performance

---

## 📊 Database Models

### 1. Stream Model
**File**: `src/models/Stream.js`

**Purpose**: Store education streams and their courses

**Schema**:
```javascript
{
  name: String,              // "Engineering"
  id: String,                // "engineering"
  description: String,
  icon: String,
  color: String,
  subStreams: [{             // Courses in this stream
    name: String,            // "B.Tech"
    code: String,            // "BTECH"
    duration: String,        // "4 Years"
    description: String
  }]
}
```

**Example Document**:
```json
{
  "_id": "65abc123...",
  "name": "Engineering",
  "id": "engineering",
  "description": "Engineering colleges and institutes",
  "icon": "⚙️",
  "color": "#3B82F6",
  "subStreams": [
    {
      "name": "B.Tech",
      "code": "BTECH",
      "duration": "4 Years",
      "description": "Bachelor of Technology"
    },
    {
      "name": "M.Tech",
      "code": "MTECH",
      "duration": "2 Years",
      "description": "Master of Technology"
    }
  ]
}
```

---

### 2. FilterConfig Model
**File**: `src/models/FilterConfig.js`

**Purpose**: Define available filters and their types

**Schema**:
```javascript
{
  filterId: String,          // "courses", "city", "fees"
  label: String,             // "Courses"
  filterType: String,        // "checkbox", "radio", "text", "range"
  order: Number,             // Display order
  isActive: Boolean,
  config: {                  // Filter-specific configuration
    multiSelect: Boolean,
    searchable: Boolean
  }
}
```

**Example Document**:
```json
{
  "_id": "65abc456...",
  "filterId": "courses",
  "label": "Courses",
  "filterType": "checkbox",
  "order": 1,
  "isActive": true,
  "config": {
    "multiSelect": true,
    "searchable": true
  }
}
```

---

### 3. FilterOption Model
**File**: `src/models/FilterOption.js`

**Purpose**: Store individual filter option values

**Schema**:
```javascript
{
  filterId: String,          // "courses"
  value: String,             // "B.Tech"
  label: String,             // "B.Tech (Engineering)"
  order: Number,
  isActive: Boolean,
  metadata: {                // Custom metadata (CRITICAL for filtering)
    streamId: String,        // "engineering"
    streamName: String,      // "Engineering"
    courseCode: String,      // "BTECH"
    duration: String         // "4 Years"
  }
}
```

**Example Document**:
```json
{
  "_id": "65abc789...",
  "filterId": "courses",
  "value": "B.Tech",
  "label": "B.Tech (Engineering)",
  "order": 0,
  "isActive": true,
  "metadata": {
    "streamId": "engineering",
    "streamName": "Engineering",
    "courseCode": "BTECH",
    "duration": "4 Years",
    "slug": "be-b-tech"
  }
}
```

---

### 4. College Model
**File**: `src/models/College.js`

**Purpose**: Store college/university information

**Schema** (abbreviated):
```javascript
{
  name: String,
  slug: String,
  stream: String,            // "engineering"
  courses: [String],         // ["B.Tech", "M.Tech"]
  location: {
    city: String,
    state: String,
    country: String
  },
  fees: {
    min: Number,
    max: Number
  },
  rating: Number,
  ownership: String,          // "government", "private"
  // ... additional fields
}
```

---

## 🔌 API Endpoints

### Filter Endpoints
**Base**: `/api/filters`

| Endpoint | Method | Auth | Purpose |
|----------|--------|------|---------|
| `/active` | GET | Public | Get all active filters with options |
| `/sync-courses` | POST | Protected | Sync courses from streams to filters |
| `/config` | GET | Protected | Get all filter configurations |
| `/config/:filterId` | GET | Public | Get specific filter config |
| `/options/:filterId` | GET | Public | Get options for a filter |

### Stream Endpoints
**Base**: `/api/streams`

| Endpoint | Method | Auth | Purpose |
|----------|--------|------|---------|
| `/` | GET | Public | Get all streams |
| `/:id` | GET | Public | Get stream by ID |
| `/` | POST | Protected | Create stream |
| `/:id` | PUT | Protected | Update stream |
| `/:id` | DELETE | Protected | Delete stream |

### College Endpoints
**Base**: `/api/colleges`

| Endpoint | Method | Auth | Purpose |
|----------|--------|------|---------|
| `/` | POST | Public | Get filtered colleges (filter in body) |
| `/:id` | GET | Public | Get college by ID |
| `/` | POST | Protected | Create college |
| `/:id` | PUT | Protected | Update college |
| `/:id` | DELETE | Protected | Delete college |

---

## 🎮 Controllers

### 1. filterController.js
**Purpose**: Sync courses from streams to filter options

**Key Function**: `syncCoursesFromStreams`

```javascript
exports.syncCoursesFromStreams = async (req, res) => {
    try {
        // 1. Fetch all streams
        const streams = await Stream.find({});
        
        // 2. Delete existing course options
        await FilterOption.deleteMany({ filterId: 'courses' });
        
        // 3. Extract courses from all streams
        const allCourses = [];
        let order = 0;
        
        streams.forEach(stream => {
            stream.subStreams.forEach(course => {
                allCourses.push({
                    filterId: 'courses',
                    value: course.name,
                    label: `${course.name} (${stream.name})`,
                    order: order++,
                    isActive: true,
                    metadata: {
                        streamName: stream.name,     // ✅ CRITICAL
                        streamId: stream.id,          // ✅ CRITICAL
                        courseCode: course.code,
                        duration: course.duration,
                        slug: course.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                    }
                });
            });
        });
        
        // 4. Insert new course options
        await FilterOption.insertMany(allCourses);
        
        res.status(200).json({
            success: true,
            message: `Synced ${allCourses.length} courses`,
            data: { synced: allCourses.length }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to sync courses',
            error: error.message
        });
    }
};
```

**When to Run**:
- After creating/updating a Stream
- After adding/removing courses in admin panel
- Periodically (optional)

---

### 2. filterConfigController.js
**Purpose**: Manage filter configurations and return active filters

**Key Function**: `getActiveFilters`

```javascript
exports.getActiveFilters = async (req, res) => {
    try {
        // 1. Get all active filter configs
        const filters = await FilterConfig.find({ isActive: true })
            .sort({ order: 1 });
        
        // 2. Fetch options for each filter
        const filtersWithOptions = await Promise.all(
            filters.map(async (filter) => {
                const options = await FilterOption.find({
                    filterId: filter.filterId,
                    isActive: true
                }).sort({ order: 1 }).lean();
                
                return {
                    ...filter.toObject(),
                    options: options  // ✅ Includes metadata!
                };
            })
        );
        
        res.status(200).json({
            success: true,
            count: filtersWithOptions.length,
            data: filtersWithOptions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch active filters',
            error: error.message
        });
    }
};
```

**Response Example**:
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "filterId": "courses",
      "label": "Courses",
      "filterType": "checkbox",
      "options": [
        {
          "value": "B.Tech",
          "label": "B.Tech (Engineering)",
          "metadata": {
            "streamId": "engineering",
            "streamName": "Engineering"
          }
        }
      ]
    }
  ]
}
```

---

## 🔄 Data Flow

### Complete Request Flow

```
┌─────────────────────────────────────────────────────────────┐
│ 1. ADMIN CREATES/UPDATES STREAM                             │
│    Admin Panel → POST /streams                              │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. STREAM SAVED TO DATABASE                                 │
│    {                                                         │
│      name: "Engineering",                                   │
│      subStreams: [{ name: "B.Tech" }, { name: "M.Tech" }]  │
│    }                                                         │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. ADMIN TRIGGERS SYNC                                      │
│    POST /filters/sync-courses                               │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. SYNC CONTROLLER RUNS                                     │
│    - Fetch all streams                                      │
│    - Delete old course FilterOptions                        │
│    - Extract courses from streams                           │
│    - Generate FilterOptions with metadata                   │
│    - Insert to database                                     │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. FILTEROPTIONS CREATED                                    │
│    {                                                         │
│      filterId: "courses",                                   │
│      value: "B.Tech",                                       │
│      metadata: { streamId: "engineering", ... }             │
│    }                                                         │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 6. FRONTEND REQUESTS FILTERS                                │
│    GET /filters/active                                      │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 7. BACKEND RETURNS FILTERS WITH OPTIONS                     │
│    [ { filterId: "courses", options: [...] } ]              │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 8. FRONTEND FILTERS CLIENT-SIDE                             │
│    - Receives all 43 courses                                │
│    - Filters by metadata.streamId === "engineering"         │
│    - Shows only 3 Engineering courses                       │
└─────────────────────────────────────────────────────────────┘
```

### College Search Flow

```
┌─────────────────────────────────────────────────────────────┐
│ FRONTEND: User selects filters                              │
│    stream: "engineering"                                    │
│    courses: ["B.Tech"]                                      │
│    city: "Mumbai"                                           │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ FRONTEND: POST /colleges                                    │
│    Body: { stream: "engineering", courses: ["B.Tech"], ... }│
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ BACKEND: collegeController.getColleges                      │
│    - Build MongoDB query from filters                       │
│    - Apply pagination                                       │
│    - Execute query                                          │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ DATABASE: MongoDB query                                     │
│    db.colleges.find({                                       │
│      stream: "engineering",                                 │
│      courses: { $in: ["B.Tech"] },                         │
│      "location.city": "Mumbai"                              │
│    })                                                        │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ BACKEND: Return results                                     │
│    {                                                         │
│      success: true,                                         │
│      data: [...colleges],                                   │
│      total: 25,                                             │
│      page: 1                                                │
│    }                                                         │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Common Operations

### Operation 1: Add New Stream with Courses

**Step 1: Create Stream**
```javascript
POST /api/streams

{
  "name": "Commerce",
  "id": "commerce",
  "description": "Commerce colleges",
  "subStreams": [
    {
      "name": "B.Com",
      "code": "BCOM",
      "duration": "3 Years"
    },
    {
      "name": "M.Com",
      "code": "MCOM",
      "duration": "2 Years"
    }
  ]
}
```

**Step 2: Sync Courses to Filters**
```javascript
POST /api/filters/sync-courses
Authorization: Bearer <token>

// Response:
{
  "success": true,
  "message": "Successfully synced 45 courses from 15 streams",
  "data": {
    "synced": 45,
    "streams": 15
  }
}
```

**Step 3: Verify**
```javascript
GET /api/filters/active

// Should now include B.Com and M.Com in courses filter
```

---

### Operation 2: Update Course in Existing Stream

**Step 1: Update Stream**
```javascript
PUT /api/streams/65abc123

{
  "subStreams": [
    {
      "name": "B.Tech",
      "code": "BTECH",
      "duration": "4 Years",
      "description": "Updated description"  // Changed
    }
  ]
}
```

**Step 2: Re-sync Courses**
```javascript
POST /api/filters/sync-courses
```

**Result**: FilterOptions automatically updated with new data

---

### Operation 3: Add New Filter Type

**Step 1: Create FilterConfig**
```javascript
POST /api/filters/config

{
  "filterId": "accreditation",
  "label": "Accreditation",
  "filterType": "checkbox",
  "order": 6,
  "isActive": true,
  "config": {
    "multiSelect": true
  }
}
```

**Step 2: Add FilterOptions**
```javascript
POST /api/filters/options

{
  "filterId": "accreditation",
  "value": "NAAC A+",
  "label": "NAAC A+",
  "order": 0,
  "isActive": true
}
```

**Step 3: Verify**
```javascript
GET /api/filters/active

// New filter appears in response
```

---

## ⚠️ Common Issues & Solutions

### Issue 1: Metadata Missing from Filter Options

**Problem**: Frontend receives filter options without metadata

**Cause**: Sync not run after adding/updating streams

**Solution**: Run sync endpoint
```bash
curl -X POST http://localhost:5000/api/filters/sync-courses \
  -H "Authorization: Bearer <token>"
```

**Verification**:
```javascript
GET /api/filters/active

// Check response:
{
  "filterId": "courses",
  "options": [{
    "value": "B.Tech",
    "metadata": {  // ✅ Should exist
      "streamId": "engineering",
      "streamName": "Engineering"
    }
  }]
}
```

---

### Issue 2: Duplicate Courses After Sync

**Problem**: Running sync multiple times creates duplicates

**Cause**: Sync doesn't delete old entries first

**Solution**: Already handled in code
```javascript
// Line 23 in filterController.js
await FilterOption.deleteMany({ filterId: 'courses' });
```

**If still occurring**: Check for errors in sync log

---

### Issue 3: Filter Options Not Appearing

**Problem**: New filter options don't show in frontend

**Cause**: FilterConfig not marked as active

**Solution**:
```javascript
PUT /api/filters/config/:id

{
  "isActive": true  // Ensure this is true
}
```

---

## 📚 Environment Variables

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/justeducation

# JWT
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=30d

# CORS
CORS_ORIGIN=http://localhost:5173
```

---

## 🎯 Quick Reference

### Important Files

| File | Purpose | When to Modify |
|------|---------|----------------|
| `filterController.js` | Sync logic | Adding new sync operations |
| `filterConfigController.js` | Filter API | Changing filter response |
| `Stream.js` | Stream model | Adding stream fields |
| `FilterOption.js` | Option model | Adding metadata fields |
| `filterRoutes.js` | Filter routes | Adding new endpoints |

### Key Collections

| Collection | Purpose | Documents |
|------------|---------|-----------|
| `streams` | Stream definitions | ~15 |
| `filterconfigs` | Filter types | ~10 |
| `filteroptions` | Filter values | ~100+ |
| `colleges` | College data | ~1000+ |

---

## 🚀 Best Practices

### DO:
✅ Run sync after stream changes  
✅ Include metadata in all filter options  
✅ Use consistent naming (streamId, not stream_id)  
✅ Validate filter inputs  
✅ Handle errors gracefully

### DON'T:
❌ Manually create course FilterOptions  
❌ Skip sync after stream updates  
❌ Remove metadata from options  
❌ Change FilterOption structure without frontend update  
❌ Delete streams without cleaning up FilterOptions

---

**Last Updated**: 2026-02-11  
**Version**: 1.0  
**Maintained By**: Development Team

