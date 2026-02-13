# 04 — Database Schema: School

## School Model — `backend/src/models/School.js` 🆕

> For schools (CBSE, ICSE, State Board, IB, Cambridge). Fundamentally different from College — focuses on board results, class-wise fees, facilities checkboxes, and extracurricular activities.

### Complete Field Definition

#### Identity & Classification
```
name                 String, required, trim, indexed
    → "Delhi Public School, Dehradun"

slug                 String, required, unique, lowercase, trim
    → "dps-dehradun" (auto-generated from name)

board                String, required, indexed
    enum: [CBSE, ICSE, State Board, IB, IGCSE, Cambridge, Multiple]
    → Primary board of the school

medium               String
    enum: [English, Hindi, Bilingual, Regional]
    → Medium of instruction

gender               String
    enum: [Co-Ed, Boys, Girls]
    → Student gender policy

schoolType           String
    enum: [Day School, Boarding, Day-cum-Boarding]
    → Day school vs residential

classRange: {
    from             String      → "Nursery", "LKG", "I"
    to               String      → "XII", "X", "VIII"
}
    → What classes this school offers

establishedYear      Number      → 1988
ownership            String, enum: [Government, Private, Trust, Missionary, Defense, Central]
```

#### Location References
```
cityId               ObjectId → City, required, indexed
stateId              ObjectId → State, required, indexed
```

#### Contact & Location
```
contact: {
    phone            String
    email            String
    website          String
    address          String
    socialMedia: {
        facebook     String
        twitter      String
        instagram    String
        youtube      String
    }
}

location: {
    latitude         Number
    longitude        Number
    googleMapLink    String
    pincode          String
}
```

#### Academic Information
```
studentTeacherRatio  String      → "25:1"
totalStudents        Number      → 3500
totalTeachers        Number      → 180
curriculumHighlights [String]    → ["STEAM Education", "Coding from Grade 3", "Robotics Lab"]
affiliationNumber    String      → CBSE affiliation number
```

#### Fee Structure (Class-wise — KEY differentiator for schools)
```
feeStructure: [{
    classGroup       String      → "Nursery-KG", "I-V", "VI-VIII", "IX-X", "XI-XII"
    annualFee        Number      → 125000
    admissionFee     Number      → 50000  (one-time)
    transportFee     Number      → 36000  (annual, optional)
    uniformFee       Number      → 5000   (one-time)
    booksFee         Number      → 8000   (annual)
}]

scholarshipAvailable Boolean     → true
scholarshipDetails   String      → "Merit-based scholarship for top 5 students per class"
```

#### Admission
```
admission: {
    process          [String]
        → ["Fill Online Form", "Submit Documents", "Interaction Round", "Admission Offer"]

    ageRequirements  String
        → "Nursery: 3+ years as of March 31 of the academic year"

    documentsRequired [String]
        → ["Birth Certificate", "Aadhar Card", "Transfer Certificate", "Report Card",
           "Address Proof", "Passport Photos", "Parent ID Proof"]

    applicationDates: {
        from         Date        → October 1
        to           Date        → January 31
    }

    hasEntranceTest  Boolean     → true
    entranceTestDetails String   → "Written test + personal interaction for Grade VI onwards"
    applicationLink  String      → URL to online admission form
    contactForAdmission String   → "admissions@dps-dehradun.com"
}
```

#### Facilities (Checkbox-style — frontend shows as grid of icons)
```
facilities: {
    smartClassrooms  Boolean     → true
    scienceLabs      Boolean     → true
    computerLab      Boolean     → true
    library          Boolean     → true
    playground       Boolean     → true
    swimmingPool     Boolean     → true
    auditorium       Boolean     → true
    transport        Boolean     → true
    cafeteria        Boolean     → true
    medicalRoom      Boolean     → true
    acClassrooms     Boolean     → false
    artRoom          Boolean     → true
    musicRoom        Boolean     → true
    danceRoom        Boolean     → true
    sportsComplex    Boolean     → true
    gymnasium        Boolean     → false
    roboticsLab      Boolean     → true
    languageLab      Boolean     → true
    mathsLab         Boolean     → true
    hostel           Boolean     → true
    wifi             Boolean     → true
    cctv             Boolean     → true
    ramps            Boolean     → true  (accessibility)
}
    → Frontend renders as icon grid with checkmarks ✅/❌
```

#### Results & Achievements
```
results: {
    board10th: {
        passRate         Number  → 99.5
        topPercentage    Number  → 98.4  (highest score)
        year             Number  → 2024
        totalAppeared    Number  → 180
    }
    board12th: {
        passRate         Number  → 98.8
        topPercentage    Number  → 97.6
        year             Number  → 2024
        totalAppeared    Number  → 150
    }

    toppers: [{
        name             String  → "Aarav Sharma"
        marks            String  → "98.4%"
        year             Number  → 2024
        exam             String  → "CBSE Class X"
        stream           String  → "Science" (for XII)
    }]

    competitiveResults   String  → "15 students selected in JEE Main 2024"
    olympiadResults      [String] → ["3 Gold in Math Olympiad", "2 Silver in Science Olympiad"]
    sportsAchievements   [String] → ["State Cricket Champions 2024", "National Badminton Runner-up"]
}
```

#### Extra-Curricular Activities
```
extraCurricular: {
    clubs            [String]    → ["Science Club", "Debate Society", "MUN", "Eco Club", "Photography"]
    sports           [String]    → ["Cricket", "Football", "Basketball", "Swimming", "Athletics", "Badminton"]
    arts             [String]    → ["Painting", "Theater", "Classical Dance", "Western Music", "Band"]
    annualEvents     [String]    → ["Annual Day", "Sports Day", "Science Fair", "Cultural Fest", "Alumni Meet"]
}
```

#### Common Fields (Same structure as College)
```
media: {
    logo             String
    coverImage       String
    gallery: [{
        url          String
        caption      String
        category     String      → "campus", "classrooms", "labs", "playground", "events", "sports"
    }]
    videos: [{
        url          String
        title        String
        type         String      → "campus-tour", "annual-day", "sports-day"
    }]
    virtualTourLink  String
}

rating: {
    overall          Number (0-5)
    totalReviews     Number
}

seo: {
    title            String
    description      String
    keywords         [String]
}

status: {
    isActive         Boolean, default: true
    isFeatured       Boolean, default: false
    isVerified       Boolean, default: false
}

faqs: [{
    question         String
    answer           String
}]

highlights           [String]    → ["CBSE Affiliated", "25-Acre Campus", "99% Board Results", "50+ Clubs"]
description          String

timestamps           true
```

### Indexes

```javascript
schoolSchema.index({ name: 'text', description: 'text' });
schoolSchema.index({ board: 1 });
schoolSchema.index({ cityId: 1, stateId: 1 });
schoolSchema.index({ gender: 1 });
schoolSchema.index({ ownership: 1 });
schoolSchema.index({ 'rating.overall': -1 });
schoolSchema.index({ slug: 1 }, { unique: true });
schoolSchema.index({ 'status.isActive': 1 });
```

### How School Differs from College

| Aspect | College | School |
|--------|---------|--------|
| Identifier | Stream, Courses, Specializations | Board, Medium, Class Range |
| Fees | Per-program (via CollegeProgram) | Per-class group (embedded) |
| Results | Placement % + packages | Board pass rate + toppers |
| Admission | Entrance exams + counselling | Age criteria + interaction |
| Facilities | General list | Detailed checkboxes |
| Extras | Placements, Cut-offs, Hostels | Clubs, Sports, Arts |
