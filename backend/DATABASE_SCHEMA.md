# Database Schema Documentation

## College Schema

```javascript
{
  _id: ObjectId,
  name: String,                    // "IIT Delhi"
  slug: String,                    // "iit-delhi"
  
  // Location
  location: {
    address: String,
    city: String,                  // "New Delhi"
    state: String,                 // "Delhi"
    pincode: String,
    country: String,               // "India"
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  
  // Basic Info
  establishedYear: Number,         // 1961
  ownership: String,               // "Government" | "Private" | "Public-Private Partnership"
  affiliation: String,             // "Autonomous" | "State University" | "Deemed"
  
  // Stream (Primary)
  stream: ObjectId,                // Reference to Stream collection
  streamName: String,              // "engineering" (denormalized)
  
  // Programs/Courses Offered
  programs: [{
    courseId: ObjectId,            // Reference to Course
    courseName: String,            // "BE / B.Tech"
    specializations: [String],     // ["CSE", "ECE", "ME"]
    fees: {
      annual: Number,              // 200000
      total: Number,               // 800000
      currency: String             // "INR"
    },
    seats: Number,                 // 100
    duration: String,              // "4 years"
    eligibility: String,           // "JEE Advanced"
    intake: String                 // "Annual"
  }],
  
  // Approvals & Accreditations
  approvals: [String],             // ["AICTE", "UGC", "NAAC"]
  accreditations: [{
    body: String,                  // "NAAC"
    grade: String,                 // "A++"
    validUntil: Date
  }],
  
  // Rankings
  rankings: [{
    source: String,                // "NIRF", "India Today"
    rank: Number,
    year: Number,
    category: String               // "Engineering", "Overall"
  }],
  
  // Rating
  rating: Number,                  // 4.5 (out of 5)
  totalReviews: Number,            // 1250
  
  // Media
  logo: String,                    // URL
  images: [String],                // Array of URLs
  gallery: [{
    url: String,
    caption: String,
    type: String                   // "campus" | "infrastructure" | "hostel"
  }],
  
  // Contact
  contact: {
    phone: String,
    email: String,
    website: String,
    socialMedia: {
      facebook: String,
      twitter: String,
      linkedin: String,
      instagram: String
    }
  },
  
  // Facilities
  facilities: [String],            // ["Library", "Hostel", "Sports", "Labs"]
  
  // Placement
  placement: {
    percentage: Number,            // 95.5
    averagePackage: Number,        // 1200000
    highestPackage: Number,        // 4500000
    topRecruiters: [String],       // ["Google", "Microsoft"]
    year: Number                   // 2024
  },
  
  // Description
  description: String,             // Long text
  highlights: [String],            // Key features
  
  // SEO
  metaTitle: String,
  metaDescription: String,
  metaKeywords: [String],
  
  // Status
  isActive: Boolean,               // true
  isFeatured: Boolean,             // true (for homepage)
  isVerified: Boolean,             // true (admin verified)
  
  // Timestamps
  createdAt: Date,
  updatedAt: Date,
  createdBy: ObjectId,             // Admin user reference
  updatedBy: ObjectId
}
```

## Stream Schema

```javascript
{
  _id: ObjectId,
  streamId: String,                // "engineering" (unique slug)
  displayName: String,             // "Engineering"
  icon: String,                    // "⚙️" or URL
  description: String,
  popular: Boolean,                // true (show on homepage)
  order: Number,                   // Display order
  
  metadata: {
    totalColleges: Number,
    avgFees: Number,
    topCourses: [String]
  },
  
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Course Schema

```javascript
{
  _id: ObjectId,
  courseId: String,                // "btech" (unique slug)
  displayName: String,             // "BE / B.Tech"
  fullName: String,                // "Bachelor of Engineering / Bachelor of Technology"
  
  streamId: ObjectId,              // Reference to Stream
  streamName: String,              // "engineering" (denormalized)
  
  duration: String,                // "4 years"
  durationType: String,            // "undergraduate" | "postgraduate" | "diploma"
  
  eligibility: {
    qualification: String,         // "10+2"
    subjects: [String],            // ["Physics", "Chemistry", "Mathematics"]
    minPercentage: Number,         // 50
    entranceExams: [String]        // ["JEE Main", "JEE Advanced"]
  },
  
  fees: {
    minRange: Number,              // 50000
    maxRange: Number,              // 500000
    currency: String               // "INR"
  },
  
  specializations: [String],       // ["CSE", "IT", "ECE", "ME"]
  
  description: String,
  careerOptions: [String],
  
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Filter Schema

```javascript
{
  _id: ObjectId,
  filterId: String,                // "city" | "courses" | "ownership"
  displayName: String,             // "City"
  type: String,                    // "checkbox" | "radio" | "select" | "text"
  
  // Filter Options
  options: [{
    value: String,                 // "Pune"
    label: String,                 // "Pune" (optional, defaults to value)
    count: Number,                 // Number of colleges (optional)
    metadata: {
      streamId: String,            // For course filters
      streamName: String,
      courseId: String             // For specialization filters
    }
  }],
  
  // UI Configuration
  config: {
    showSearch: Boolean,           // Show search box
    multiSelect: Boolean,          // Allow multiple selections
    placeholder: String,
    order: Number                  // Display order in sidebar
  },
  
  // Visibility Rules
  visibility: {
    streams: [String],             // Show only for these streams
    pages: [String]                // "filter" | "home" | "details"
  },
  
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Review Schema

```javascript
{
  _id: ObjectId,
  collegeId: ObjectId,             // Reference to College
  userId: ObjectId,                // Reference to User (optional for anonymous)
  
  ratings: {
    overall: Number,               // 4.5 (out of 5)
    academics: Number,             // 4.0
    faculty: Number,               // 4.5
    infrastructure: Number,        // 5.0
    placements: Number,            // 4.0
    hostel: Number                 // 3.5
  },
  
  review: {
    title: String,
    content: String,
    pros: [String],
    cons: [String]
  },
  
  author: {
    name: String,
    email: String,
    course: String,
    batch: String,                 // "2020-2024"
    verified: Boolean              // Student verification
  },
  
  helpful: {
    count: Number,                 // Upvotes
    users: [ObjectId]              // Who found it helpful
  },
  
  isApproved: Boolean,             // Admin approval
  isReported: Boolean,
  
  createdAt: Date,
  updatedAt: Date
}
```

## User Schema

```javascript
{
  _id: ObjectId,
  email: String,                   // Unique
  password: String,                // Hashed
  role: String,                    // "admin" | "user"
  
  profile: {
    name: String,
    phone: String,
    avatar: String
  },
  
  preferences: {
    savedColleges: [ObjectId],     // Bookmarked colleges
    recentSearches: [{
      filters: Object,
      timestamp: Date
    }]
  },
  
  isActive: Boolean,
  emailVerified: Boolean,
  
  createdAt: Date,
  updatedAt: Date,
  lastLogin: Date
}
```

## Indexes

```javascript
// College Collection
db.colleges.createIndex({ "location.city": 1 })
db.colleges.createIndex({ "location.state": 1 })
db.colleges.createIndex({ streamName: 1 })
db.colleges.createIndex({ "programs.courseName": 1 })
db.colleges.createIndex({ rating: -1 })
db.colleges.createIndex({ slug: 1 }, { unique: true })
db.colleges.createIndex({ name: "text", description: "text" })

// Stream Collection
db.streams.createIndex({ streamId: 1 }, { unique: true })

// Course Collection
db.courses.createIndex({ courseId: 1 }, { unique: true })
db.courses.createIndex({ streamId: 1 })

// Filter Collection
db.filters.createIndex({ filterId: 1 }, { unique: true })

// Review Collection
db.reviews.createIndex({ collegeId: 1 })
db.reviews.createIndex({ userId: 1 })
```

## Validation Rules

```javascript
// College
- name: required, maxLength: 200
- location.city: required
- location.state: required
- stream: required (ObjectId reference)
- rating: min: 0, max: 5
- ownership: enum: ["Government", "Private", "Public-Private Partnership"]

// Course
- courseId: required, unique, lowercase
- streamId: required (ObjectId reference)

// Filter
- filterId: required, unique
- type: enum: ["checkbox", "radio", "select", "text"]

// Review
- collegeId: required (ObjectId reference)
- ratings.overall: required, min: 1, max: 5
```
