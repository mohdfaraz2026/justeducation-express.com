# 03 — Database Schema: College & CollegeProgram

## College Model — `backend/src/models/College.js`

> This model is the MOST complex entity. It already exists but needs MAJOR enhancement. Add all fields listed below while keeping existing ones.

### Existing Fields (KEEP as-is)

```
name             String, required, trim, indexed
slug             String, required, unique, lowercase, trim
streamId         ObjectId → Stream, required, indexed
cityId           ObjectId → City, required, indexed
stateId          ObjectId → State, required, indexed
establishmentYear Number
ownership        String, enum: [Government, Private, Autonomous, Semi-Government]
contact          { phone, email, website, address }
media            { logo, coverImage, gallery: [String] }
rating           { overall: Number (0-5), totalReviews: Number }
description      String, maxlength: 2000
status           { isActive: Boolean, isFeatured: Boolean, isVerified: Boolean }
seo              { title: String, description: String, keywords: [String] }
timestamps       true

// Virtual relationship:
virtual('programs') → ref: CollegeProgram, localField: _id, foreignField: collegeId
```

### NEW Fields to ADD

#### Identity & Classification
```
institutionType      String, enum: [College, University], default: 'College', indexed
    → This distinguishes colleges from universities in ONE model
    → Universities = same schema, different type

affiliation          String
    → Examples: "Affiliated to AKTU", "Autonomous", "Deemed University", "Central University"

campus: {
    sizeInAcres      Number      → e.g., 600
    totalStudents    Number      → e.g., 12000
    totalFaculty     Number      → e.g., 650
    studentFacultyRatio String   → e.g., "18:1"
}
```

#### Approvals, Accreditations & Rankings
```
approvals            [String]
    → ["AICTE", "UGC", "NBA", "BCI", "COA", "PCI", "MCI", "NCTE"]
    → These are regulatory approvals

accreditations: [{
    body             String      → "NAAC", "NBA", "ABET"
    grade            String      → "A++", "A+", "A", "B++", "B+"
    validUntil       Date        → When the accreditation expires
}]

rankings: [{
    source           String      → "NIRF", "QS World", "Times", "India Today", "Outlook"
    rank             Number      → e.g., 5
    year             Number      → e.g., 2024
    category         String      → "Engineering", "Overall", "Management", "Pharmacy"
}]
```

#### Placement Data (Critical section — users care MOST about this)
```
placement: {
    percentage       Number      → e.g., 94.5
    averagePackage   Number      → in INR, e.g., 1200000  (12 LPA)
    medianPackage    Number      → in INR, e.g., 900000   (9 LPA)
    highestPackage   Number      → in INR, e.g., 20000000 (2 Cr)
    lowestPackage    Number      → in INR, e.g., 400000   (4 LPA)
    totalOffers      Number      → e.g., 1500
    year             Number      → e.g., 2024

    topRecruiters    [String]
        → ["Google", "Microsoft", "Amazon", "TCS", "Infosys", "Wipro", "Deloitte"]

    yearWiseTrend: [{
        year             Number
        avgPackage       Number
        highestPackage   Number
        placementPercent Number
    }]
        → Last 5 years data for trend charts
}
```

#### Admission Data
```
admission: {
    process          [String]    → ["Apply Online", "Appear for JEE Main", "JoSAA Counselling", "Report to College"]
    importantDates: [{
        event        String      → "Application Start", "Exam Date", "Counselling Round 1"
        date         Date
    }]
    acceptedExams    [String]    → ["JEE Main", "JEE Advanced", "GATE"]
    eligibilityCriteria String   → "10+2 with 75% in PCM"
    applicationLink  String      → "https://josaa.nic.in"
    counsellingDetails String
    documentsRequired [String]   → ["10th Marksheet", "12th Marksheet", "Aadhar Card", "Photos"]
}
```

#### Cut-Off Data (Year-wise, exam-wise, category-wise)
```
cutOff: [{
    year             Number      → 2024
    exam             String      → "JEE Advanced"
    course           String      → "B.Tech CSE"
    category         String      → "General", "OBC-NCL", "SC", "ST", "EWS", "PwD"
    openingRank      Number      → 125
    closingRank      Number      → 985
}]
    → This creates a filterable cut-off table
    → Frontend shows: Year filter → Exam tabs → Category columns → Course rows
```

#### Hostel & Accommodation
```
hostel: {
    available        Boolean     → true
    totalHostels     Number      → 15
    boysHostels      Number      → 10
    girlsHostels     Number      → 5
    roomTypes        [String]    → ["Single AC", "Single Non-AC", "Double", "Triple"]
    annualFees       Number      → 85000
    messType         String      → "Veg", "Non-Veg", "Both"
    messMonthlyFee   Number      → 4500
    facilities       [String]    → ["WiFi", "Laundry", "Gym", "Common Room", "Hot Water", "24/7 Security"]
}
```

#### Campus Facilities
```
facilities           [String]
    → ["Central Library", "Sports Complex", "Swimming Pool", "Computer Labs",
       "WiFi Campus", "Cafeteria", "Gymnasium", "Medical Center", "Auditorium",
       "Transport", "Bank/ATM", "Parking", "Guest House", "Shopping Center"]
```

#### Scholarships
```
scholarships: [{
    name             String      → "Merit-cum-Means Scholarship"
    amount           String      → "₹50,000 - ₹2,00,000 per year"
    eligibility      String      → "Family income < 8 LPA and 90%+ in 12th"
    type             String      → "Merit", "Need-Based", "Category-Based", "Sports"
    applicationProcess String    → "Apply through SAP portal before July 15"
}]
```

#### FAQ
```
faqs: [{
    question         String      → "What is the admission process?"
    answer           String      → "Apply through JoSAA after JEE Main..."
}]
```

#### Enhanced Contact (REPLACE existing contact)
```
contact: {
    phone            String      → "+91-11-26591999"
    email            String      → "admissions@iitd.ac.in"
    website          String      → "https://iitd.ac.in"
    address          String      → "Hauz Khas, New Delhi - 110016"
    socialMedia: {
        facebook     String      → "https://facebook.com/iitdelhi"
        twitter      String      → "https://twitter.com/iaboratoryitd"
        linkedin     String
        instagram    String
        youtube      String
    }
}
```

#### Enhanced Location (NEW sub-document)
```
location: {
    latitude         Number      → 28.5456
    longitude        Number      → 77.1926
    googleMapLink    String      → "https://maps.google.com/..."
    pincode          String      → "110016"
}
```

#### Enhanced Media (REPLACE existing media)
```
media: {
    logo             String      → URL to logo image
    coverImage       String      → URL to cover/banner image

    gallery: [{
        url          String      → Image URL
        caption      String      → "Main Building Front View"
        category     String      → "campus", "infrastructure", "hostel", "events", "labs", "sports"
    }]

    videos: [{
        url          String      → YouTube embed URL
        title        String      → "Campus Tour 2024"
        type         String      → "campus-tour", "placement", "student-life", "official"
    }]

    virtualTourLink  String      → URL to 360° virtual tour
    brochureUrl      String      → URL to downloadable PDF brochure
}
```

#### Miscellaneous
```
highlights           [String]
    → ["NIRF Rank #5", "94% Placement Rate", "600+ Acre Campus", "13000+ Students"]

status: {
    isActive         Boolean, default: true
    isFeatured       Boolean, default: false   → Shows in "Featured" sections
    isVerified       Boolean, default: false   → Blue verified badge
    isPremium        Boolean, default: false   → Premium listing (priority in search)
}
```

### Indexes

```javascript
collegeSchema.index({ name: 'text', description: 'text' });  // Full-text search
collegeSchema.index({ streamId: 1, cityId: 1 });             // Filter combo
collegeSchema.index({ 'rating.overall': -1 });                // Sort by rating
collegeSchema.index({ ownership: 1 });                        // Filter by type
collegeSchema.index({ institutionType: 1 });                   // College vs University
collegeSchema.index({ slug: 1 }, { unique: true });           // Slug lookup
collegeSchema.index({ 'status.isActive': 1, 'status.isFeatured': 1 }); // Featured query
```

---

## CollegeProgram Model — `backend/src/models/CollegeProgram.js` ✅ Complete

> Links a College to specific Courses + Specializations with fees and admission info.

```
collegeId            ObjectId → College, required
courseId              ObjectId → Course, required
specializationIds    [ObjectId → Specialization]

fees: {
    annual           Number      → e.g., 225000
    total            Number      → e.g., 900000
    currency         String, default: 'INR'
}

admission: {
    totalSeats       Number      → e.g., 120
    reservedSeats: {
        general      Number
        obc          Number
        sc           Number
        st           Number
        ews          Number
    }
    entranceExams    [String]    → ["JEE Main", "JEE Advanced"]
    eligibility      String     → "75% in 10+2 with PCM"
}

duration             String      → "4 Years"
medianSalary         Number      → 1200000

isActive             Boolean, default: true
timestamps           true

Indexes:
  compound-unique(collegeId, courseId)   → No duplicate programs
  courseId
  specializationIds
```

### How College and CollegeProgram Link

```
College (IIT Delhi)
  │
  ├── CollegeProgram: B.Tech CSE   → courseId → Course (B.Tech), specializationId → Specialization (CSE)
  ├── CollegeProgram: B.Tech ECE   → courseId → Course (B.Tech), specializationId → Specialization (ECE)
  ├── CollegeProgram: M.Tech AI    → courseId → Course (M.Tech), specializationId → Specialization (AI)
  └── CollegeProgram: MBA          → courseId → Course (MBA), no specialization

Query: College.findOne({ slug: 'iit-delhi' }).populate('programs')
  → Uses virtual relationship to auto-fetch all CollegePrograms
```
