# Streams, Courses & Specializations Complete Reference

## 📋 Overview

This document provides **COMPLETE** information about all streams, courses, and specializations in the JustEducation platform:
- All streams available in the system
- Courses under each stream
- Specializations for each course
- Database structure
- API endpoints
- UI components
- Data relationships

---

## 🎓 Complete Stream Hierarchy

```
STREAM
  ├── COURSES (Programs)
  │     ├── SPECIALIZATIONS
  │     ├── Fees Information
  │     ├── Duration
  │     └── Eligibility
  └── Metadata
        ├── Description
        ├── Icon/Image
        └── Popular Status
```

---

## 🌊 All Available Streams

### 1. **Engineering** 🔧

**Stream ID**: `engineering`  
**Display Name**: Engineering  
**Icon**: ⚙️  
**Popular**: Yes  
**Description**: Technical and engineering programs including B.Tech, M.Tech, Diploma, etc.

#### Courses Available

##### 1.1 **BE / B.Tech** (Bachelor of Engineering / Bachelor of Technology)
**Course Code**: `btech`  
**Duration**: 4 years  
**Eligibility**: 10+2 with Physics, Chemistry, Mathematics  
**Typical Fees**: ₹50,000 - ₹5,00,000 per year

**Specializations**:
- Computer Science Engineering (CSE)
- Information Technology (IT)
- Electronics & Communication Engineering (ECE)
- Electrical Engineering (EE)
- Mechanical Engineering (ME)
- Civil Engineering (CE)
- Chemical Engineering (ChE)
- Aerospace Engineering (AE)
- Automobile Engineering
- Biotechnology
- Instrumentation Engineering
- Production Engineering
- Industrial Engineering
- Mining Engineering
- Petroleum Engineering
- Agricultural Engineering
- Environmental Engineering

##### 1.2 **M.Tech** (Master of Technology)
**Course Code**: `mtech`  
**Duration**: 2 years  
**Eligibility**: B.Tech or equivalent  
**Typical Fees**: ₹80,000 - ₹3,00,000 per year

**Specializations**:
- Computer Science & Engineering
- VLSI Design
- Embedded Systems
- Structural Engineering
- Power Systems
- Thermal Engineering
- Machine Design
- Communication Systems
- Signal Processing
- Artificial Intelligence & Machine Learning
- Data Science
- Robotics
- Nanotechnology

##### 1.3 **ME** (Master of Engineering)
**Course Code**: `me`  
**Duration**: 2 years  
**Eligibility**: BE or equivalent  
**Typical Fees**: ₹70,000 - ₹2,50,000 per year

**Specializations**: (Similar to M.Tech)

##### 1.4 **Diploma in Engineering**
**Course Code**: `diploma-engineering`  
**Duration**: 3 years  
**Eligibility**: 10th pass  
**Typical Fees**: ₹20,000 - ₹1,00,000 per year

**Specializations**:
- Computer Engineering
- Mechanical Engineering
- Electrical Engineering
- Civil Engineering
- Electronics & Telecommunication
- Automobile Engineering
- Chemical Engineering

---

### 2. **Medical** 🏥

**Stream ID**: `medical`  
**Display Name**: Medical  
**Icon**: 🩺  
**Popular**: Yes  
**Description**: Medical, dental, pharmacy, and healthcare programs

#### Courses Available

##### 2.1 **MBBS** (Bachelor of Medicine, Bachelor of Surgery)
**Course Code**: `mbbs`  
**Duration**: 5.5 years (including internship)  
**Eligibility**: 10+2 with PCB, NEET qualified  
**Typical Fees**: ₹50,000 - ₹25,00,000 per year

**Specializations** (After MBBS - MD/MS):
- General Medicine
- General Surgery
- Pediatrics
- Obstetrics & Gynecology
- Orthopedics
- Radiology
- Anesthesiology
- Dermatology
- Psychiatry
- Ophthalmology
- ENT (Ear, Nose, Throat)
- Cardiology
- Neurology
- Nephrology
- Gastroenterology

##### 2.2 **BDS** (Bachelor of Dental Surgery)
**Course Code**: `bds`  
**Duration**: 5 years (including internship)  
**Eligibility**: 10+2 with PCB, NEET qualified  
**Typical Fees**: ₹1,00,000 - ₹10,00,000 per year

**Specializations** (After BDS - MDS):
- Oral & Maxillofacial Surgery
- Orthodontics
- Prosthodontics
- Periodontics
- Endodontics
- Pedodontics
- Oral Pathology
- Public Health Dentistry

##### 2.3 **B.Pharm** (Bachelor of Pharmacy)
**Course Code**: `bpharm`  
**Duration**: 4 years  
**Eligibility**: 10+2 with PCM/PCB  
**Typical Fees**: ₹50,000 - ₹2,00,000 per year

**Specializations** (M.Pharm):
- Pharmaceutics
- Pharmacology
- Pharmaceutical Chemistry
- Pharmacognosy
- Clinical Pharmacy
- Pharmaceutical Analysis
- Quality Assurance

##### 2.4 **BAMS** (Bachelor of Ayurvedic Medicine and Surgery)
**Course Code**: `bams`  
**Duration**: 5.5 years  
**Eligibility**: 10+2 with PCB, NEET qualified  
**Typical Fees**: ₹50,000 - ₹5,00,000 per year

##### 2.5 **BHMS** (Bachelor of Homeopathic Medicine and Surgery)
**Course Code**: `bhms`  
**Duration**: 5.5 years  
**Eligibility**: 10+2 with PCB, NEET qualified  
**Typical Fees**: ₹50,000 - ₹3,00,000 per year

##### 2.6 **BUMS** (Bachelor of Unani Medicine and Surgery)
**Course Code**: `bums`  
**Duration**: 5.5 years  
**Eligibility**: 10+2 with PCB, NEET qualified  
**Typical Fees**: ₹50,000 - ₹3,00,000 per year

##### 2.7 **B.Sc Nursing**
**Course Code**: `bsc-nursing`  
**Duration**: 4 years  
**Eligibility**: 10+2 with PCB  
**Typical Fees**: ₹50,000 - ₹2,00,000 per year

**Specializations**:
- Pediatric Nursing
- Psychiatric Nursing
- Community Health Nursing
- Medical-Surgical Nursing
- Obstetric & Gynecological Nursing

##### 2.8 **BPT** (Bachelor of Physiotherapy)
**Course Code**: `bpt`  
**Duration**: 4.5 years  
**Eligibility**: 10+2 with PCB  
**Typical Fees**: ₹1,00,000 - ₹3,00,000 per year

---

### 3. **Management** 📊

**Stream ID**: `management`  
**Display Name**: Management  
**Icon**: 💼  
**Popular**: Yes  
**Description**: Business, management, and administration programs

#### Courses Available

##### 3.1 **MBA** (Master of Business Administration)
**Course Code**: `mba`  
**Duration**: 2 years  
**Eligibility**: Graduation in any discipline  
**Typical Fees**: ₹2,00,000 - ₹25,00,000 per year

**Specializations**:
- Finance
- Marketing
- Human Resources (HR)
- Operations Management
- Information Technology
- International Business
- Healthcare Management
- Retail Management
- Supply Chain Management
- Business Analytics
- Entrepreneurship
- Hospitality Management
- Banking & Insurance
- Digital Marketing

##### 3.2 **BBA** (Bachelor of Business Administration)
**Course Code**: `bba`  
**Duration**: 3 years  
**Eligibility**: 10+2 in any stream  
**Typical Fees**: ₹50,000 - ₹3,00,000 per year

**Specializations**:
- Finance
- Marketing
- Human Resources
- International Business
- Entrepreneurship
- Aviation Management

##### 3.3 **PGDM** (Post Graduate Diploma in Management)
**Course Code**: `pgdm`  
**Duration**: 2 years  
**Eligibility**: Graduation in any discipline  
**Typical Fees**: ₹3,00,000 - ₹20,00,000 per year

**Specializations**: (Similar to MBA)

##### 3.4 **BMS** (Bachelor of Management Studies)
**Course Code**: `bms`  
**Duration**: 3 years  
**Eligibility**: 10+2 in any stream  
**Typical Fees**: ₹50,000 - ₹2,00,000 per year

---

### 4. **Law** ⚖️

**Stream ID**: `law`  
**Display Name**: Law  
**Icon**: ⚖️  
**Popular**: No  
**Description**: Legal education and law programs

#### Courses Available

##### 4.1 **LLB** (Bachelor of Laws)
**Course Code**: `llb`  
**Duration**: 3 years (after graduation)  
**Eligibility**: Graduation in any discipline  
**Typical Fees**: ₹50,000 - ₹3,00,000 per year

**Specializations**:
- Corporate Law
- Criminal Law
- Constitutional Law
- International Law
- Intellectual Property Rights
- Cyber Law
- Tax Law
- Environmental Law

##### 4.2 **BA LLB** (Integrated BA + LLB)
**Course Code**: `ballb`  
**Duration**: 5 years  
**Eligibility**: 10+2 in any stream  
**Typical Fees**: ₹1,00,000 - ₹3,00,000 per year

##### 4.3 **BBA LLB** (Integrated BBA + LLB)
**Course Code**: `bballb`  
**Duration**: 5 years  
**Eligibility**: 10+2 in any stream  
**Typical Fees**: ₹1,50,000 - ₹4,00,000 per year

##### 4.4 **LLM** (Master of Laws)
**Course Code**: `llm`  
**Duration**: 1-2 years  
**Eligibility**: LLB or equivalent  
**Typical Fees**: ₹80,000 - ₹5,00,000 per year

---

### 5. **Arts & Humanities** 🎨

**Stream ID**: `arts`  
**Display Name**: Arts & Humanities  
**Icon**: 🎭  
**Popular**: No  
**Description**: Liberal arts, humanities, and social sciences

#### Courses Available

##### 5.1 **BA** (Bachelor of Arts)
**Course Code**: `ba`  
**Duration**: 3 years  
**Eligibility**: 10+2 in any stream  
**Typical Fees**: ₹10,000 - ₹1,00,000 per year

**Specializations**:
- English Literature
- History
- Political Science
- Economics
- Sociology
- Psychology
- Philosophy
- Geography
- Hindi Literature
- Journalism & Mass Communication

##### 5.2 **MA** (Master of Arts)
**Course Code**: `ma`  
**Duration**: 2 years  
**Eligibility**: BA in relevant subject  
**Typical Fees**: ₹20,000 - ₹1,50,000 per year

---

### 6. **Science** 🔬

**Stream ID**: `science`  
**Display Name**: Science  
**Icon**: 🧪  
**Popular**: No  
**Description**: Pure and applied science programs

#### Courses Available

##### 6.1 **B.Sc** (Bachelor of Science)
**Course Code**: `bsc`  
**Duration**: 3 years  
**Eligibility**: 10+2 with PCM/PCB  
**Typical Fees**: ₹20,000 - ₹2,00,000 per year

**Specializations**:
- Physics
- Chemistry
- Mathematics
- Biology
- Botany
- Zoology
- Microbiology
- Biotechnology
- Computer Science
- Electronics
- Statistics
- Environmental Science

##### 6.2 **M.Sc** (Master of Science)
**Course Code**: `msc`  
**Duration**: 2 years  
**Eligibility**: B.Sc in relevant subject  
**Typical Fees**: ₹30,000 - ₹2,50,000 per year

---

### 7. **Computer Applications** 💻

**Stream ID**: `computer`  
**Display Name**: Computer Applications  
**Icon**: 💻  
**Popular**: Yes  
**Description**: Computer science and IT programs

#### Courses Available

##### 7.1 **BCA** (Bachelor of Computer Applications)
**Course Code**: `bca`  
**Duration**: 3 years  
**Eligibility**: 10+2 with Mathematics  
**Typical Fees**: ₹40,000 - ₹2,00,000 per year

**Specializations**:
- Software Development
- Web Development
- Mobile App Development
- Database Management
- Cloud Computing
- Cyber Security

##### 7.2 **MCA** (Master of Computer Applications)
**Course Code**: `mca`  
**Duration**: 2-3 years  
**Eligibility**: BCA or B.Sc with Mathematics  
**Typical Fees**: ₹60,000 - ₹3,00,000 per year

---

### 8. **Commerce** 💰

**Stream ID**: `commerce`  
**Display Name**: Commerce  
**Icon**: 📈  
**Popular**: No  
**Description**: Commerce, accounting, and finance programs

#### Courses Available

##### 8.1 **B.Com** (Bachelor of Commerce)
**Course Code**: `bcom`  
**Duration**: 3 years  
**Eligibility**: 10+2 with Commerce (preferred)  
**Typical Fees**: ₹20,000 - ₹1,50,000 per year

**Specializations**:
- Accounting & Finance
- Banking & Insurance
- Taxation
- E-Commerce
- Financial Markets

##### 8.2 **M.Com** (Master of Commerce)
**Course Code**: `mcom`  
**Duration**: 2 years  
**Eligibility**: B.Com or equivalent  
**Typical Fees**: ₹30,000 - ₹2,00,000 per year

---

### 9. **Architecture** 🏛️

**Stream ID**: `architecture`  
**Display Name**: Architecture  
**Icon**: 🏗️  
**Popular**: No  
**Description**: Architecture and planning programs

#### Courses Available

##### 9.1 **B.Arch** (Bachelor of Architecture)
**Course Code**: `barch`  
**Duration**: 5 years  
**Eligibility**: 10+2 with PCM + NATA/JEE  
**Typical Fees**: ₹1,00,000 - ₹5,00,000 per year

##### 9.2 **M.Arch** (Master of Architecture)
**Course Code**: `march`  
**Duration**: 2 years  
**Eligibility**: B.Arch  
**Typical Fees**: ₹1,50,000 - ₹4,00,000 per year

---

### 10. **Hotel Management** 🏨

**Stream ID**: `hotel-management`  
**Display Name**: Hotel Management  
**Icon**: 🍽️  
**Popular**: No  
**Description**: Hospitality and hotel management programs

#### Courses Available

##### 10.1 **BHM** (Bachelor of Hotel Management)
**Course Code**: `bhm`  
**Duration**: 3-4 years  
**Eligibility**: 10+2 in any stream  
**Typical Fees**: ₹1,00,000 - ₹4,00,000 per year

**Specializations**:
- Food & Beverage Service
- Front Office Operations
- Housekeeping Management
- Culinary Arts
- Event Management

---

## 🗄️ Database Structure

### Stream Model Schema

```javascript
{
  _id: ObjectId,
  streamId: "engineering",              // Unique slug
  displayName: "Engineering",           // Display name
  icon: "⚙️",                          // Icon/emoji
  description: "Technical programs...", // Description
  popular: true,                        // Featured stream?
  isActive: true,                       // Is stream active?
  metadata: {
    totalColleges: 5000,                // Number of colleges
    avgFees: 150000,                    // Average fees
    topCourses: ["btech", "mtech"]      // Popular courses
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Course Model Schema

```javascript
{
  _id: ObjectId,
  courseId: "btech",                    // Unique slug
  displayName: "BE / B.Tech",           // Display name
  streamId: ObjectId,                   // Reference to Stream
  streamName: "engineering",            // Stream slug
  duration: "4 years",                  // Course duration
  eligibility: "10+2 with PCM",         // Eligibility criteria
  fees: {
    min: 50000,                         // Minimum fees
    max: 500000,                        // Maximum fees
    currency: "INR"
  },
  specializations: [                    // Available specializations
    "Computer Science Engineering",
    "Information Technology",
    "Electronics & Communication"
  ],
  description: "Bachelor degree...",    // Description
  isActive: true,
  createdAt: Date,
  updatedAt: Date
}
```

### College Program Schema (in College Model)

```javascript
{
  college: {
    _id: ObjectId,
    name: "IIT Delhi",
    stream: ObjectId,                   // Reference to Stream
    programs: [                         // Courses offered
      {
        courseId: ObjectId,             // Reference to Course
        courseName: "BE / B.Tech",      // Display name
        specializations: [              // Offered specs
          "Computer Science",
          "Mechanical Engineering"
        ],
        fees: {
          annual: 200000,
          currency: "INR"
        },
        seats: 100,
        duration: "4 years",
        eligibility: "JEE Advanced"
      }
    ]
  }
}
```

---

## 📡 API Endpoints

### Get All Streams
```
GET /api/streams

Response:
{
  "success": true,
  "count": 10,
  "data": [
    {
      "streamId": "engineering",
      "displayName": "Engineering",
      "icon": "⚙️",
      "popular": true,
      "totalColleges": 5000
    }
  ]
}
```

### Get Stream by ID
```
GET /api/streams/:streamId

Response:
{
  "success": true,
  "data": {
    "streamId": "engineering",
    "displayName": "Engineering",
    "courses": [
      {
        "courseId": "btech",
        "displayName": "BE / B.Tech",
        "specializations": [...]
      }
    ]
  }
}
```

### Get Courses by Stream
```
GET /api/courses?stream=engineering

Response:
{
  "success": true,
  "count": 4,
  "data": [
    {
      "courseId": "btech",
      "displayName": "BE / B.Tech",
      "streamName": "engineering",
      "duration": "4 years",
      "specializations": [...]
    }
  ]
}
```

### Get Specializations by Course
```
GET /api/courses/:courseId/specializations

Response:
{
  "success": true,
  "data": {
    "courseId": "btech",
    "specializations": [
      "Computer Science Engineering",
      "Information Technology",
      "Electronics & Communication"
    ]
  }
}
```

---

## 🎨 UI Components

### StreamCard Component
**Location**: `src/features/streams/components/StreamCard.jsx`

```javascript
<StreamCard 
  streamId="engineering"
  displayName="Engineering"
  icon="⚙️"
  totalColleges={5000}
  onClick={() => navigate('/engineering-colleges')}
/>
```

### CourseFilter Component
**Location**: `src/features/filters/components/FilterInputs/CourseFilter.jsx`

Shows courses filtered by selected stream

```javascript
<CourseFilter 
  stream="engineering"
  selectedCourses={["btech", "mtech"]}
  onChange={(courses) => updateFilters({ courses })}
/>
```

### SpecializationDropdown Component
**Location**: `src/features/filters/components/FilterInputs/SpecializationDropdown.jsx`

Shows specializations filtered by selected course

```javascript
<SpecializationDropdown
  course="btech"
  selectedSpec="Computer Science Engineering"
  onChange={(spec) => updateFilters({ specialisation: spec })}
/>
```

---

## 🔗 Data Relationships

### Stream → Course (One-to-Many)
```
Engineering Stream
  ├── BE / B.Tech
  ├── M.Tech
  ├── ME
  └── Diploma
```

### Course → Specialization (One-to-Many)
```
BE / B.Tech
  ├── Computer Science Engineering
  ├── Information Technology
  ├── Electronics & Communication
  ├── Mechanical Engineering
  └── Civil Engineering
```

### Course → College (Many-to-Many)
```
BE / B.Tech Course
  ├── IIT Delhi
  ├── IIT Bombay
  ├── NIT Trichy
  └── BITS Pilani

IIT Delhi College
  ├── BE / B.Tech
  ├── M.Tech
  └── PhD
```

---

## 🔍 Filter Dependencies

### Stream Selection → Course Options
```javascript
if (stream === "engineering") {
  availableCourses = ["btech", "mtech", "me", "diploma"]
}

if (stream === "medical") {
  availableCourses = ["mbbs", "bds", "bpharm", "bams"]
}

if (stream === "management") {
  availableCourses = ["mba", "bba", "pgdm", "bms"]
}
```

### Course Selection → Specialization Options
```javascript
if (course === "btech") {
  availableSpecs = ["CSE", "IT", "ECE", "ME", "CE"]
}

if (course === "mba") {
  availableSpecs = ["Finance", "Marketing", "HR", "Operations"]
}

if (course === "mbbs") {
  availableSpecs = ["General Medicine", "Surgery", "Pediatrics"]
}
```

---

## 📊 Stream Summary Table

| Stream | Slug | Popular | Courses Count | Avg Fees (₹/year) |
|--------|------|---------|---------------|-------------------|
| Engineering | `engineering` | Yes | 4 | 1,50,000 |
| Medical | `medical` | Yes | 7 | 3,00,000 |
| Management | `management` | Yes | 4 | 2,00,000 |
| Law | `law` | No | 4 | 1,50,000 |
| Arts & Humanities | `arts` | No | 2 | 50,000 |
| Science | `science` | No | 2 | 80,000 |
| Computer | `computer` | Yes | 2 | 1,00,000 |
| Commerce | `commerce` | No | 2 | 60,000 |
| Architecture | `architecture` | No | 2 | 2,50,000 |
| Hotel Management | `hotel-management` | No | 1 | 2,00,000 |

---

## 💡 Usage Examples

### Example 1: Get Engineering Courses
```javascript
// Frontend
const stream = "engineering"
const courses = await getCoursesbyStream(stream)

// Returns:
[
  { courseId: "btech", displayName: "BE / B.Tech" },
  { courseId: "mtech", displayName: "M.Tech" },
  { courseId: "me", displayName: "ME" },
  { courseId: "diploma-engineering", displayName: "Diploma" }
]
```

### Example 2: Get B.Tech Specializations
```javascript
// Frontend
const course = "btech"
const specs = await getSpecializations(course)

// Returns:
[
  "Computer Science Engineering",
  "Information Technology",
  "Electronics & Communication",
  "Mechanical Engineering",
  "Civil Engineering"
]
```

### Example 3: Filter Colleges
```javascript
// API Request
GET /api/colleges?stream=engineering&courses=btech&specialisation=cse

// Backend Query
{
  stream: "engineering",
  "programs.courseName": "BE / B.Tech",
  "programs.specializations": { $in: ["Computer Science Engineering"] }
}
```

---

**Last Updated**: 2026-02-11  
**Total Streams**: 10  
**Total Course Types**: 40+  
**Total Specializations**: 200+
