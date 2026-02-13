# Admin Panel Architecture Documentation

## 📋 Table of Contents
1. [Overview](#overview)
2. [Project Structure](#project-structure)
3. [Stream & Course Management](#stream--course-management)
4. [Filter Management](#filter-management)
5. [College Management](#college-management)
6. [Data Flow](#data-flow)
7. [Key Components](#key-components)
8. [Common Operations](#common-operations)

---

## 🎯 Overview

**Project**: JustEducation Admin Panel  
**Framework**: React 18 + Vite  
**Purpose**: Content management for streams, courses, colleges, and filters

### Responsibilities
- Create and manage Streams (Engineering, Medical, etc.)
- Define Courses within each Stream
- Manage college listings
- Configure filter options
- Sync data between systems

---

## 📁 Project Structure

```
admin/
├── src/
│   ├── pages/
│   │   ├── streams/
│   │   │   ├── StreamList.jsx        # List all streams
│   │   │   ├── StreamForm.jsx        # Create/Edit stream
│   │   │   └── CourseManager.jsx     # Manage courses in stream
│   │   │
│   │   ├── colleges/
│   │   │   ├── CollegeList.jsx       # List all colleges
│   │   │   └── CollegeForm.jsx       # Create/Edit college
│   │   │
│   │   ├── filters/
│   │   │   ├── FilterConfigList.jsx  # List filter configs
│   │   │   ├── FilterConfigForm.jsx  # Create/Edit filter
│   │   │   └── SyncPanel.jsx         # Sync courses to filters
│   │   │
│   │   └── Dashboard.jsx             # Admin dashboard
│   │
│   ├── components/
│   │   ├── CourseSelector.jsx        # Course selection component
│   │   ├── StreamCascade.jsx         # Stream → Course → Specialization
│   │   └── ...
│   │
│   ├── services/
│   │   └── api.js                    # API service layer
│   │
│   └── App.jsx                       # Root component
│
└── ARCHITECTURE.md (this file)       # Architecture documentation
```

---

## 🌊 Stream & Course Management

### Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Stream Hierarchy                        │
│                                                              │
│  Stream                                                      │
│    ├── Engineering                                          │
│    │   ├── B.Tech (Course)                                 │
│    │   ├── M.Tech (Course)                                 │
│    │   └── Diploma (Course)                                │
│    │                                                         │
│    ├── Medical                                              │
│    │   ├── MBBS (Course)                                   │
│    │   ├── BDS (Course)                                    │
│    │   └── BAMS (Course)                                   │
│    │                                                         │
│    └── Management                                           │
│        ├── MBA (Course)                                     │
│        └── PGDM (Course)                                    │
└─────────────────────────────────────────────────────────────┘
```

### Stream Model

```javascript
{
  name: "Engineering",       // Display name
  id: "engineering",          // URL-friendly ID
  description: "...",
  icon: "⚙️",
  color: "#3B82F6",          // Hex color
  subStreams: [              // Courses in this stream
    {
      name: "B.Tech",
      code: "BTECH",
      duration: "4 Years",
      description: "Bachelor of Technology"
    }
  ]
}
```

---

## 🔧 Filter Management

### Filter System Overview

The admin panel manages two types of filter data:

1. **FilterConfig** - Defines filter types
2. **FilterOptions** - Defines individual options

### FilterConfig

**Purpose**: Define what filters are available

**Example**:
```javascript
{
  filterId: "courses",
  label: "Courses",
  filterType: "checkbox",    // checkbox, radio, text, range
  order: 1,
  isActive: true,
  config: {
    multiSelect: true,
    searchable: true
  }
}
```

### FilterOption

**Purpose**: Define values for each filter

**Example**:
```javascript
{
  filterId: "courses",
  value: "B.Tech",
  label: "B.Tech (Engineering)",
  order: 0,
  isActive: true,
  metadata: {                 // ✅ CRITICAL
    streamId: "engineering",
    streamName: "Engineering",
    courseCode: "BTECH",
    duration: "4 Years"
  }
}
```

### Auto-Sync Feature

**Purpose**: Automatically generate course FilterOptions from Streams

**How It Works**:
```
1. Admin creates/updates Stream with courses
2. Admin clicks "Sync Courses" button
3. System calls POST /api/filters/sync-courses
4. Backend deletes old course options
5. Backend extracts all courses from all streams
6. Backend creates FilterOptions with metadata
7. Frontend can now filter courses by stream!
```

**Visual Flow**:
```
┌─────────────────────────────────────────────────────────────┐
│ 1. Admin Panel - Create Stream                              │
│    Stream: Engineering                                      │
│    Courses: [B.Tech, M.Tech]                                │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. Save to Database (streams collection)                    │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. Admin clicks "Sync Courses" button                       │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. POST /api/filters/sync-courses                           │
│    - Extract courses from streams                           │
│    - Generate FilterOptions with metadata                   │
│    - Save to filteroptions collection                       │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. FilterOptions Created                                    │
│    {                                                         │
│      filterId: "courses",                                   │
│      value: "B.Tech",                                       │
│      metadata: { streamId: "engineering" }  ✅              │
│    }                                                         │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 6. Frontend can now filter courses by stream!               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🏢 College Management

### College Form Structure

The admin form is organized into color-coded sections:

#### 1. Selection Section (Purple)
**Purpose**: Define stream, course, and specialization

**Fields**:
- Stream (dropdown) - Engineering, Medical, etc.
- Course (cascading) - Filtered by selected stream
- Specialization (text/select)

**Cascading Logic**:
```javascript
// When stream changes, reset course
if (stream !== previousStream) {
  setCourse('');
  setSpecialization('');
}

// Filter courses based on stream
const availableCourses = allCourses.filter(
  course => course.metadata.streamId === selectedStream
);
```

#### 2. Basic Details (Blue)
**Purpose**: College information

**Fields**:
- College Name
- Slug (auto-generated from name)
- Description
- Logo URL
- Establishment Year
- Ownership (Government/Private)

#### 3. Location (Green)
**Purpose**: Geographic information

**Fields**:
- Address
- City
- State
- Country
- Pin Code
- Coordinates (lat/lng)

#### 4. Admission (Orange)
**Purpose**: Admission criteria

**Fields**:
- Entrance Exams
- Eligibility
- Admission Process
- Application Deadlines

#### 5. Statistics (Red)
**Purpose**: Numbers and ratings

**Fields**:
- Total Students
- Faculty Count
- Placement Rate
- Average Package
- Rating (1-5)
- Accreditation

---

## 🔄 Data Flow

### Complete Admin Workflow

```
┌─────────────────────────────────────────────────────────────┐
│ PHASE 1: SETUP STREAMS & COURSES                            │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 1. Admin Panel → Stream Management                          │
│    Click "Add Stream"                                       │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. StreamForm.jsx                                           │
│    - Enter: Engineering, engineering, description           │
│    - Add courses: B.Tech, M.Tech                           │
│    - Click "Save"                                           │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. POST /api/streams                                        │
│    Body: { name, id, subStreams: [...] }                   │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. Database: streams collection                             │
│    Stream saved with courses                                │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ PHASE 2: SYNC COURSES TO FILTERS                            │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. Admin Panel → Filter Management                          │
│    Click "Sync Courses" button                             │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 6. SyncPanel.jsx                                            │
│    → POST /api/filters/sync-courses                         │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 7. Backend: filterController.syncCoursesFromStreams         │
│    - Fetch all streams                                      │
│    - Delete old course FilterOptions                        │
│    - Generate new FilterOptions with metadata               │
│    - Insert to database                                     │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 8. Database: filteroptions collection                       │
│    Course options created with metadata                     │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ PHASE 3: ADD COLLEGES                                       │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 9. Admin Panel → College Management                         │
│    Click "Add College"                                      │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 10. CollegeForm.jsx                                         │
│     - Select Stream: Engineering                            │
│     - Select Course: B.Tech (auto-filtered!)               │
│     - Fill college details                                  │
│     - Click "Save"                                          │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 11. POST /api/colleges                                      │
│     Body: { name, stream, courses, ... }                   │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 12. Database: colleges collection                           │
│     College saved                                           │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ PHASE 4: FRONTEND ACCESS                                    │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│ 13. User visits /engineering-colleges                       │
│     - Frontend fetches /api/filters/active                  │
│     - Gets courses with metadata                            │
│     - Filters to show only Engineering courses              │
│     - User can select B.Tech, M.Tech                        │
└─────────────────────────────────────────────────────────────┘
```

---

## 🧩 Key Components

### 1. StreamForm.jsx

**Purpose**: Create/Edit streams and their courses

**Key Features**:
- Stream name autofill (e.g., "Engineering" → id: "engineering")
- Dynamic course management
- Icon and color picker
- Validation

**Code Example**:
```jsx
const StreamForm = ({ stream, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    id: '',
    subStreams: []
  });
  
  const addCourse = () => {
    setFormData({
      ...formData,
      subStreams: [
        ...formData.subStreams,
        { name: '', code: '', duration: '' }
      ]
    });
  };
  
  const handleSubmit = async () => {
    await api.post('/streams', formData);
    onSave();
  };
  
  return (
    <form>
      <input
        placeholder="Stream Name"
        value={formData.name}
        onChange={(e) => setFormData({
          ...formData,
          name: e.target.value,
          id: e.target.value.toLowerCase()
        })}
      />
      
      <h3>Courses</h3>
      {formData.subStreams.map((course, i) => (
        <div key={i}>
          <input placeholder="Course Name" {...} />
          <input placeholder="Code" {...} />
          <input placeholder="Duration" {...} />
        </div>
      ))}
      
      <button type="button" onClick={addCourse}>Add Course</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </form>
  );
};
```

---

### 2. SyncPanel.jsx

**Purpose**: Sync courses from streams to filter options

**Key Features**:
- One-click sync
- Progress indication
- Success/Error feedback
- Sync history

**Code Example**:
```jsx
const SyncPanel = () => {
  const [syncing, setSyncing] = useState(false);
  const [result, setResult] = useState(null);
  
  const handleSync = async () => {
    setSyncing(true);
    try {
      const response = await api.post('/filters/sync-courses');
      setResult({
        success: true,
        message: response.data.message,
        count: response.data.data.synced
      });
    } catch (error) {
      setResult({
        success: false,
        message: error.response.data.message
      });
    } finally {
      setSyncing(false);
    }
  };
  
  return (
    <div>
      <h2>Sync Courses to Filters</h2>
      <p>
        This will sync all courses from streams to the filter options.
        Any existing course filter options will be replaced.
      </p>
      
      <button onClick={handleSync} disabled={syncing}>
        {syncing ? 'Syncing...' : 'Sync Courses'}
      </button>
      
      {result && (
        <div className={result.success ? 'success' : 'error'}>
          {result.message}
          {result.count && ` (${result.count} courses)`}
        </div>
      )}
    </div>
  );
};
```

---

### 3. CollegeForm.jsx (New Cascading Design)

**Purpose**: Create/Edit colleges with stream-aware course selection

**Key Features**:
- Stream → Course → Specialization cascade
- Auto-filtered courses based on stream
- Color-coded sections
- Auto-generated slug

**Code Example**:
```jsx
const CollegeForm = ({ college, onSave }) => {
  const [selectedStream, setSelectedStream] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [courses, setCourses] = useState([]);
  
  // Fetch all courses from filters
  useEffect(() => {
    api.get('/filters/active').then(res => {
      const courseFilter = res.data.data.find(f => f.filterId === 'courses');
      setCourses(courseFilter.options);
    });
  }, []);
  
  // Filter courses when stream changes
  const availableCourses = useMemo(() => {
    if (!selectedStream) return [];
    return courses.filter(
      c => c.metadata.streamId === selectedStream
    );
  }, [selectedStream, courses]);
  
  // Reset course when stream changes
  useEffect(() => {
    setSelectedCourse('');
  }, [selectedStream]);
  
  return (
    <form>
      {/* Selection Section (Purple) */}
      <section className="bg-purple-50">
        <h3>Selection</h3>
        
        <select 
          value={selectedStream}
          onChange={(e) => setSelectedStream(e.target.value)}
        >
          <option value="">Select Stream</option>
          <option value="engineering">Engineering</option>
          <option value="medical">Medical</option>
          {/* ... */}
        </select>
        
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          disabled={!selectedStream}
        >
          <option value="">Select Course</option>
          {availableCourses.map(course => (
            <option key={course.value} value={course.value}>
              {course.label}
            </option>
          ))}
        </select>
      </section>
      
      {/* Basic Details Section (Blue) */}
      <section className="bg-blue-50">
        <h3>Basic Details</h3>
        {/* College name, description, etc. */}
      </section>
      
      {/* Other sections... */}
    </form>
  );
};
```

---

## 🛠️ Common Operations

### Operation 1: Add New Stream with Courses

**Steps**:
1. Navigate to **Stream Management**
2. Click **"Add Stream"**
3. Fill in details:
   - Name: "Commerce"
   - ID: "commerce" (auto-filled)
   - Description: "Commerce colleges"
   - Icon: "📊"
   - Color: "#10B981"
4. Add courses:
   - B.Com (BCOM, 3 Years)
   - M.Com (MCOM, 2 Years)
5. Click **"Save"**
6. Navigate to **Filter Management**
7. Click **"Sync Courses"** ✅ **CRITICAL STEP**
8. Verify success message

**Result**: B.Com and M.Com now appear in course filters with correct metadata

---

### Operation 2: Add Course to Existing Stream

**Steps**:
1. Navigate to **Stream Management**
2. Find and edit **"Engineering"** stream
3. Click **"Add Course"**
4. Fill in:
   - Name: "B.Arch"
   - Code: "BARCH"
   - Duration: "5 Years"
5. Click **"Save"**
6. Navigate to **Filter Management**
7. Click **"Sync Courses"** ✅ **CRITICAL STEP**

**Result**: B.Arch added to Engineering course list

---

### Operation 3: Update Course Information

**Steps**:
1. Navigate to **Stream Management**
2. Edit the relevant stream
3. Update course details
4. Click **"Save"**
5. **Sync Courses** ✅ **CRITICAL STEP**

**Important**: Frontend will NOT see changes until sync is run!

---

### Operation 4: Add College with Cascading Selection

**Steps**:
1. Navigate to **College Management**
2. Click **"Add College"**
3. **Selection Section**:
   - Stream: Engineering (dropdown)
   - Course: B.Tech (auto-filtered to only Engineering courses!)
   - Specialization: Computer Science
4. **Basic Details**: Fill college info
5. **Location**: Add address, city, state
6. **Admission**: Add criteria
7. **Statistics**: Add numbers
8. Click **"Save"**

**Result**: College saved and appears in /engineering-colleges listings

---

## ⚠️ Common Issues & Solutions

### Issue 1: Courses Not Filtered by Stream in College Form

**Problem**: All courses showing regardless of selected stream

**Cause**: Metadata missing from filter options

**Solution**: Run course sync
```
1. Go to Filter Management
2. Click "Sync Courses"
3. Wait for success message
4. Refresh College Form
```

---

### Issue 2: New Courses Not Appearing in Frontend

**Problem**: Added course to stream but not visible

**Cause**: Forgot to run sync

**Solution**: 
```
1. After adding/updating stream courses
2. Go to Filter Management
3. Click "Sync Courses"
4. Verify success message
```

**Remember**: ✅ **ALWAYS SYNC AFTER STREAM CHANGES**

---

### Issue 3: Duplicate Courses After Multiple Syncs

**Problem**: B.Tech appears twice in course list

**Cause**: Old sync logic didn't delete before inserting

**Solution**: Already fixed in backend
```javascript
// Backend deletes old entries first
await FilterOption.deleteMany({ filterId: 'courses' });
```

**If still occurring**: Check backend logs for errors

---

## 🎯 Admin Workflow Checklist

### ✅ Setting Up New Stream

- [ ] Create stream in Stream Management
- [ ] Add all courses to stream
- [ ] Save stream
- [ ] **Run "Sync Courses"** ← CRITICAL!
- [ ] Verify courses appear in Filter Management
- [ ] Test in frontend at /:stream-colleges

### ✅ Updating Stream/Courses

- [ ] Edit stream in Stream Management
- [ ] Make changes to courses
- [ ] Save stream
- [ ] **Run "Sync Courses"** ← CRITICAL!
- [ ] Verify changes in Filter Management
- [ ] Test in frontend

### ✅ Adding College

- [ ] Ensure stream exists
- [ ] Ensure courses are synced
- [ ] Go to College Management
- [ ] Click "Add College"
- [ ] Select stream (dropdown)
- [ ] Select course (auto-filtered!)
- [ ] Fill all sections
- [ ] Save college
- [ ] Verify in frontend listing

---

## 🚀 Best Practices

### DO:
✅ Always run "Sync Courses" after stream changes  
✅ Use consistent naming (Engineering, not engineering)  
✅ Include course codes and durations  
✅ Test in frontend after major changes  
✅ Document any custom workflows

### DON'T:
❌ Manually create course FilterOptions (use sync!)  
❌ Skip sync after stream updates  
❌ Change stream IDs after colleges exist  
❌ Delete streams without checking college dependencies  
❌ Edit FilterOptions directly (use streams!)

---

## 📚 Quick Reference

### Important Pages

| Page | URL | Purpose |
|------|-----|---------|
| Dashboard | `/admin` | Overview |
| Streams | `/admin/streams` | Manage streams/courses |
| Colleges | `/admin/colleges` | Manage colleges |
| Filters | `/admin/filters` | Manage filters & sync |

### API Endpoints Used

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/streams` | GET/POST/PUT/DELETE | Stream CRUD |
| `/api/filters/sync-courses` | POST | Sync courses |
| `/api/filters/active` | GET | Get all filters |
| `/api/colleges` | GET/POST/PUT/DELETE | College CRUD |

---

## 🔗 System Integration

```
Admin Panel → Backend API → Database → Frontend
     ↓            ↓            ↓          ↓
  Streams    Filter Sync  FilterOptions  Filters
  Colleges      ↓            ↓          Display
     ↓       Metadata    Client-Side    ↓
  Frontend    Storage     Filtering    Users
```

---

**Last Updated**: 2026-02-11  
**Version**: 1.0  
**Maintained By**: Development Team

