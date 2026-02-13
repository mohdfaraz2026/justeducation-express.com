# 07 — Database Schema: Shared Models

> These models are shared infrastructure used by ALL entity types.

---

## Stream — `backend/src/models/Stream.js` ✅ Exists & Complete

```
name                 String, required, unique, trim
    → "Engineering", "Medical", "Management", "Law", "Arts", "Commerce", "Science", "Design"
slug                 String, required, unique, lowercase, trim
icon                 String, default: '🎓'  → Emoji for UI
description          String, required, trim
color                String, default: 'from-blue-600 to-cyan-600'  → Tailwind gradient
totalColleges        Number, default: 0  → Auto-updated count
isActive             Boolean, default: true
timestamps: true
Indexes: text(name), isActive
```

---

## Course — `backend/src/models/Course.js` ✅ Exists & Complete

```
name                 String, required      → "B.Tech", "MBBS", "MBA", "B.Com"
slug                 String, required, unique, lowercase
fullName             String                → "Bachelor of Technology"
streamId             ObjectId → Stream, required
duration: { years: Number, months: Number }
level                String, required
    enum: [undergraduate, postgraduate, diploma, certificate, doctorate]
eligibility: {
    qualification    String     → "10+2"
    subjects         [String]   → ["Physics", "Chemistry", "Mathematics"]
    minPercentage    Number     → 60
    entranceExams    [String]   → ["JEE Main"]
}
feesRange: {
    minAnnual        Number     → 50000
    maxAnnual        Number     → 500000
    currency         String, default: 'INR'
}
description          String
careerOptions        [String]   → ["Software Engineer", "Data Scientist"]
isActive             Boolean, default: true
timestamps: true
Indexes: streamId, level, text(name)
```

---

## Specialization — `backend/src/models/Specialization.js` ✅ Exists & Complete

```
name                 String, required      → "Computer Science & Engineering"
slug                 String, required, lowercase
shortName            String                → "CSE"
courseId              ObjectId → Course, required
streamId             ObjectId → Stream, required
description          String
careerOptions        [String]
isActive             Boolean, default: true
timestamps: true
Indexes: compound-unique(slug, courseId), courseId, streamId, text(name)
```

---

## Review — `backend/src/models/Review.js` 🆕 Polymorphic

> ONE review model for ALL entity types. The `entityType` + `entityId` combo points to any entity.

```
entityType           String, required, indexed
    enum: [College, School, CoachingCenter, Library]
    → Tells us WHICH collection this review belongs to

entityId             ObjectId, required, indexed
    → References the specific document ID (no Mongoose ref — polymorphic)

ratings: {
    overall          Number, required, min: 1, max: 5
        → Mandatory overall rating

    // Category ratings — different per entity type (all optional, used based on entityType)
    // College categories:
    academics        Number, min: 1, max: 5
    faculty          Number, min: 1, max: 5
    infrastructure   Number, min: 1, max: 5
    placements       Number, min: 1, max: 5
    campusLife       Number, min: 1, max: 5
    valueForMoney    Number, min: 1, max: 5

    // School categories:
    teachers         Number, min: 1, max: 5
    safety           Number, min: 1, max: 5
    extracurricular  Number, min: 1, max: 5

    // Coaching categories:
    teaching         Number, min: 1, max: 5
    studyMaterial    Number, min: 1, max: 5
    results          Number, min: 1, max: 5

    // Library categories:
    collection       Number, min: 1, max: 5
    ambiance         Number, min: 1, max: 5
    staff            Number, min: 1, max: 5
    accessibility    Number, min: 1, max: 5
}

review: {
    title            String     → "Great college with amazing placements"
    content          String, required  → Full review text (min 50 chars)
    pros             [String]   → ["Excellent faculty", "Good campus"]
    cons             [String]   → ["Hostel food could be better"]
}

author: {
    name             String, required
    email            String, required   → For verification, NOT displayed publicly
    role             String    → "Student", "Alumni", "Parent", "Faculty", "Visitor"
    course           String    → "B.Tech CSE" (for colleges)
    batch            String    → "2020-2024"
    verified         Boolean, default: false
}

helpful: {
    count            Number, default: 0   → "X people found this helpful"
    users            [String]             → Track who marked helpful (by session/IP)
}

status: {
    isApproved       Boolean, default: false   → Admin must approve before showing
    isReported       Boolean, default: false
    reportReason     String
}

timestamps: true
Indexes:
    compound(entityType, entityId)         → Fast lookup per entity
    'status.isApproved'                    → Filter approved reviews
    'ratings.overall'                      → Sort by rating
    createdAt                              → Sort by newest
```

### How Reviews Work Across Entities

```
1. User visits /college/iit-delhi → frontend fetches: GET /api/reviews/college/{collegeId}
2. ReviewsSection component reads entityConfig.ratingCategories
3. For College: shows Academics, Faculty, Infrastructure, Placements, Campus Life, Value for Money
4. For School: shows Academics, Teachers, Safety, Infrastructure, Extracurricular
5. For Coaching: shows Teaching, Study Material, Results, Facilities, Value for Money
6. For Library: shows Collection, Ambiance, Facilities, Staff, Accessibility
7. Each category gets its own star bar in the rating breakdown
8. User submits review → POST /api/reviews/college/{collegeId}
9. Review goes to "Pending" status → Admin approves from Admin Panel
10. After approval, review appears on the public page
```

---

## Admin — `backend/src/models/Admin.js` ✅ Exists

```
name                 String, required
email                String, required, unique
password             String, required (bcrypt hashed)
role                 String, enum: [superadmin, admin, editor]
isActive             Boolean, default: true
timestamps: true
```

---

## City — `backend/src/models/City.js` ✅ Exists

```
name                 String, required
slug                 String, required, unique, lowercase
stateId              ObjectId → State, required
isActive             Boolean, default: true
timestamps: true
```

---

## State — `backend/src/models/State.js` ✅ Exists

```
name                 String, required
slug                 String, required, unique, lowercase
code                 String    → "DL", "UP", "MH"
isActive             Boolean, default: true
timestamps: true
```

---

## Exam — `backend/src/models/Exam.js` 🆕 (Phase 4 / Future)

> For exam-specific pages like "JEE Main 2025" — links to colleges + coaching.

```
name                 String, required      → "JEE Main"
slug                 String, required, unique
fullName             String               → "Joint Entrance Examination Main"
conductedBy          String               → "NTA (National Testing Agency)"
level                String, enum: [National, State, University, Institute]
frequency            String               → "Twice a year (January & April)"
mode                 String               → "Computer Based Test (CBT)"

forStreams            [String]             → ["Engineering", "Architecture"]
eligibility          String               → "10+2 with Physics, Chemistry, Math"
ageLimit             String               → "No age limit"

examPattern: {
    duration         String               → "3 Hours"
    totalMarks       Number               → 300
    sections         [String]             → ["Physics", "Chemistry", "Mathematics"]
    questionType     String               → "MCQ + Numerical"
    negativMarking   String               → "-1 for incorrect MCQ"
}

importantDates: [{
    event            String               → "Registration Start"
    date             Date
    year             Number
}]

officialWebsite      String               → "https://jeemain.nta.nic.in"
description          String
seo: { title, description, keywords }
isActive             Boolean, default: true
timestamps: true
```
