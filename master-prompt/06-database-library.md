# 06 — Database Schema: Library

## Library Model — `backend/src/models/Library.js` 🆕

> For public/private/digital libraries. Focuses on membership plans, collection details, timing, and reading facilities.

### Complete Field Definition

#### Identity
```
name                 String, required, trim, indexed
    → "Dehradun Public Library"

slug                 String, required, unique, lowercase, trim
    → "dehradun-public-library"

type                 String, indexed
    enum: [Public, Private, University, Digital, Community, Government, Children, Research]
    → Primary classification

foundedYear          Number      → 1956
totalBooks           Number      → 150000
totalMembers         Number      → 8500
totalBranches        Number      → 1

managedBy            String      → "Dehradun Municipal Corporation"
affiliations         [String]    → ["Raja Rammohun Roy Library Foundation", "State Library Association"]
```

#### Location References
```
cityId               ObjectId → City, required, indexed
stateId              ObjectId → State, required, indexed

contact: {
    phone            String
    email            String
    website          String
    address          String
    socialMedia: { facebook, twitter, instagram }
}

location: {
    latitude         Number
    longitude        Number
    googleMapLink    String
    pincode          String
}
```

#### Timing (Critical for libraries — users need to know when to visit)
```
timing: {
    openDays: [String]
        → ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    closedDays: [String]
        → ["Sunday", "National Holidays"]
    openTime         String      → "8:00 AM"
    closeTime        String      → "9:00 PM"
    holidays         [String]    → ["Republic Day", "Independence Day", "Gandhi Jayanti"]
    specialTimings   String      → "Extended hours during exam season (8AM-11PM)"
}
```

#### Membership Plans (Key feature — like pricing tiers)
```
membershipPlans: [{
    name             String     → "Student Monthly"
    fee              Number     → 200
    duration         String     → "1 Month"
    depositAmount    Number     → 500 (refundable)
    booksAllowed     Number     → 3
    renewalFee       Number     → 150
    eligibility      String     → "Students with valid ID card"

    benefits: [String]
        → ["Borrow up to 3 books", "Access to reading room", "WiFi access",
           "Study room booking", "Newspaper/Magazine access"]

    isPopular        Boolean    → false
}]
    → Frontend shows as pricing comparison cards
    → Types: Student, Professional, Family, Senior Citizen, Annual, Lifetime
```

#### Collection Details
```
collection: {
    totalBooks       Number     → 150000
    totalEBooks      Number     → 25000
    totalJournals    Number     → 500
    totalMagazines   Number     → 120
    totalNewspapers  Number     → 25

    genres: [String]
        → ["Fiction", "Non-Fiction", "Science", "Technology", "History",
           "Literature", "Philosophy", "Self-Help", "Children", "Comics",
           "Medical", "Law", "Engineering", "UPSC", "Competitive Exams",
           "Regional Languages"]

    languages: [String]
        → ["English", "Hindi", "Sanskrit", "Urdu"]

    hasEBooks        Boolean    → true
    hasJournals      Boolean    → true
    hasNewspapers    Boolean    → true
    hasMagazines     Boolean    → true
    hasResearchPapers Boolean   → false
    hasAudioBooks    Boolean    → false
    hasRareCollection Boolean   → true
    rareCollectionDetails String → "Rare manuscripts from 18th century Garhwal kingdom"

    catalogSystem    String     → "Online OPAC (Open Public Access Catalog)"
    onlinePortal     String     → URL to search catalog online
}
```

#### Facilities
```
facilities: {
    readingRoom      Boolean    → true
    acRoom           Boolean    → true
    wifi             Boolean    → true
    digitalAccess    Boolean    → true  (computer terminals)
    studyRooms       Boolean    → true
    groupStudyRooms  Boolean    → true
    printingService  Boolean    → true
    photocopying     Boolean    → true
    scanning         Boolean    → true
    lockers          Boolean    → true
    cafeteria        Boolean    → false
    parking          Boolean    → true
    wheelchairAccess Boolean    → true
    powerOutlets     Boolean    → true  (for laptops)
    silentZone       Boolean    → true
    childrenSection  Boolean    → true
    referenceSection Boolean    → true
    periodicalSection Boolean   → true
    binderyService   Boolean    → false
    bookBank         Boolean    → true  (lend textbooks to needy students)
}
    → Frontend renders as icon grid with ✅/❌
```

#### Programs & Events (Libraries often host events)
```
programs: {
    regularPrograms: [String]
        → ["Book Discussion Circle", "Children's Story Hour", "Author Meet", "Reading Marathon"]
    competitions: [String]
        → ["Essay Writing Competition", "Quiz Competition", "Debate"]
    workshops: [String]
        → ["Speed Reading Workshop", "Creative Writing", "Digital Literacy"]
}
```

#### Common Fields
```
media: {
    logo             String
    coverImage       String
    gallery: [{ url, caption, category }]
        → category: "building", "reading-room", "collection", "events"
}

rating: { overall: Number (0-5), totalReviews: Number }
seo: { title, description, keywords: [String] }
status: { isActive, isFeatured, isVerified }
faqs: [{ question, answer }]
description          String
highlights           [String]  → ["1.5 Lakh+ Books", "Free WiFi", "Open 6 Days", "AC Reading Room"]

timestamps: true
```

### Indexes
```javascript
librarySchema.index({ name: 'text', description: 'text' });
librarySchema.index({ type: 1 });
librarySchema.index({ cityId: 1, stateId: 1 });
librarySchema.index({ 'rating.overall': -1 });
librarySchema.index({ slug: 1 }, { unique: true });
librarySchema.index({ 'status.isActive': 1 });
```
