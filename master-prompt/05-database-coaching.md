# 05 — Database Schema: Coaching Center

## CoachingCenter Model — `backend/src/models/CoachingCenter.js` 🆕

> For coaching/tutoring institutes (Allen, FIITJEE, Aakash, Unacademy Centers). Focuses on exam preparation, faculty profiles, branch network, and selection results.

### Complete Field Definition

#### Identity
```
name                 String, required, trim, indexed
    → "Allen Career Institute, Kota"

slug                 String, required, unique, lowercase, trim
    → "allen-career-institute-kota"

foundedYear          Number      → 1988
totalStudents        Number      → 200000
totalBranches        Number      → 45

teachingMethodology  String
    → "Classroom-based intensive coaching with regular testing and doubt sessions"
```

#### Exam Focus (PRIMARY classifier — like "board" for schools)
```
examFocus            [String], indexed
    → ["JEE Main", "JEE Advanced", "NEET UG", "NEET PG", "UPSC", "CAT", "GATE",
       "CLAT", "NDA", "SSC", "Banking", "Class 6-10 Foundation", "Olympiads"]
    → A coaching center can target MULTIPLE exams
    → Frontend uses this for filters: "JEE Coaching in Delhi"
```

#### Location (Headquarters)
```
cityId               ObjectId → City, required, indexed
stateId              ObjectId → State, required, indexed

contact: {
    phone            String     → "+91-744-2757575"
    email            String     → "info@allen.ac.in"
    website          String     → "https://www.allen.ac.in"
    address          String     → "Sankalp Tower, Kota, Rajasthan"
    socialMedia: { facebook, twitter, instagram, youtube, linkedin }
}

location: {
    latitude         Number
    longitude        Number
    googleMapLink    String
    pincode          String
}
```

#### Branch Network (Multi-city coaching centers)
```
branches: [{
    name             String     → "Allen Delhi Center"
    city             String     → "New Delhi"
    state            String     → "Delhi"
    address          String     → "Sector 14, Dwarka"
    phone            String     → "+91-11-41234567"
    mapLink          String
    isMainBranch     Boolean    → false
    isActive         Boolean    → true
}]
    → Coaching centers like Allen, FIITJEE have 20-50 branches
    → Frontend shows branch list with map pins
```

#### Programs / Courses Offered (CRITICAL — different from college courses)
```
programs: [{
    name             String     → "JEE Main + Advanced 2-Year Classroom Program"
    targetExam       String     → "JEE Main + Advanced"
    duration         String     → "2 Years"
    fee              Number     → 350000
    batchType        String     → enum: [Regular, Weekend, Crash Course, Dropper, Foundation]
    classMode        String     → enum: [Offline, Online, Hybrid]
    eligibility      String     → "Class 10 passed / appearing in Class 11"
    startDate        String     → "April 2025"

    batchTimings: [String]
        → ["Morning 7AM - 10AM", "Evening 4PM - 7PM"]

    features: [String]
        → ["Video Lectures", "Study Material", "Test Series", "Doubt Sessions",
           "Online Dashboard", "Personal Mentor"]

    isActive         Boolean    → true
}]
    → Each coaching has multiple programs for different exams/durations
    → Frontend shows as program comparison cards
```

#### Faculty Profiles (Trust signal — students choose based on faculty)
```
faculty: [{
    name             String     → "Dr. Rajesh Kumar"
    photo            String     → URL to faculty photo
    qualification    String     → "PhD IIT Delhi, 20+ years experience"
    experience       String     → "20+ Years"
    subject          String     → "Physics"
    achievements: [String]
        → ["Produced 500+ IIT selections", "Author of HC Verma-style books"]

    specialization   String     → "Mechanics & Optics"
}]
    → Display as profile cards with photo + credentials
```

#### Selection Results (THE most important section for coaching centers)
```
results: {
    overallSelectionRate Number  → 45 (percentage)

    yearWise: [{
        year             Number → 2024
        exam             String → "JEE Advanced"
        totalSelections  Number → 12500
        top100Count      Number → 45
        top1000Count     Number → 280

        toppers: [{
            name         String → "Aman Gupta"
            rank         Number → 3
            photo        String → URL
            testimonial  String → "Allen's structured approach and regular tests..."
            marksObtained String → "315/360"
        }]
    }]
}
    → Frontend shows year-wise results with topper cards + testimonials
    → This is the #1 deciding factor for parents/students
```

#### Study Material
```
studyMaterial: {
    included         Boolean    → true
    type             String     → "Printed", "Digital", "Both"
    testSeries       Boolean    → true
    testSeriesCount  Number     → 120
    mockTestsCount   Number     → 24
    dppCount         Number     → 500  (Daily Practice Problems)
    onlinePlatform   Boolean    → true
    onlinePlatformName String   → "Allen Digital"
}
```

#### Common Fields
```
media: {
    logo             String
    coverImage       String
    gallery: [{ url, caption, category }]
        → category: "center", "classrooms", "results", "events"
    testimonialVideos: [{ url, title, studentName }]
}

rating: { overall: Number (0-5), totalReviews: Number }
seo: { title, description, keywords: [String] }
status: { isActive, isFeatured, isVerified }
faqs: [{ question, answer }]
highlights: [String]  → ["45% Selection Rate", "200K+ Students", "45 Centers", "Top 100 Rankers"]
description: String

timestamps: true
```

### Indexes
```javascript
coachingSchema.index({ name: 'text', description: 'text' });
coachingSchema.index({ examFocus: 1 });
coachingSchema.index({ cityId: 1, stateId: 1 });
coachingSchema.index({ 'rating.overall': -1 });
coachingSchema.index({ slug: 1 }, { unique: true });
coachingSchema.index({ 'status.isActive': 1 });
```

### How Coaching Differs from College

| Aspect | College | Coaching Center |
|--------|---------|----------------|
| Courses | Degree programs (B.Tech, MBA) | Exam prep programs (JEE, NEET) |
| Duration | 2-5 years | 6 months - 2 years |
| Location | Single campus | Multiple branches |
| Results | Placement % + packages | Selection count + toppers |
| Faculty | Total count | Individual profiles with photos |
| Fees | Per program via CollegeProgram | Embedded in programs array |
