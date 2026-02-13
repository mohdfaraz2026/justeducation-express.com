# University/College Details Page Documentation

## Page Overview

**Route**: `/college/:slug`  
**Component**: `CollegeDetails.jsx`  
**Purpose**: Display comprehensive information about a specific college

## Page Sections

### 1. Hero Section
**Components**: `CollegeHeader.jsx`

Layout:
```
┌────────────────────────────────────────────────────┐
│  [Large Hero Image + Gallery (4 small images)]    │
├────────────────────────────────────────────────────┤
│  [Logo] College Name                    ⭐ 4.5     │
│  📍 Location | 🏛️ Ownership | 📅 Est. 1961        │
│  ✅ AICTE | UGC | NAAC A++                         │
│  [Apply Now] [Get Directions] [Save] [Share]      │
└────────────────────────────────────────────────────┘
```

Elements:
- Hero image gallery (1 large + 4 thumbnails)
- College logo (overlay)
- Name, rating, location
- Establishment year, ownership
- Approvals/accreditations (badges)
- Action buttons (Apply, Directions, Save, Share)

### 2. Navigation Tabs
**Component**: `CollegeTabs.jsx`

Tabs:
1. Overview
2. Courses & Fees
3. Admissions
4. Placements
5. Facilities
6. Reviews
7. Contact

### 3. Overview Tab

#### 3.1 Quick Stats
```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│  🎓 Courses  │  👥 Students │  📊 Ranking  │  💰 Avg Fees │
│      15      │    5,000     │  NIRF #10    │   ₹1.5L/yr   │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

#### 3.2 About Section
- Long description
- Key highlights (bullet points)
- Mission/Vision

#### 3.3 Rankings Section
```
🏆 Rankings
- NIRF 2024: Rank 10 (Engineering)
- India Today 2024: Rank 15
- Outlook 2024: Rank 12
```

### 4. Courses & Fees Tab

**Component**: `CoursesSection.jsx`

Layout:
```
┌────────────────────────────────────────────────────┐
│  Filter: All Streams ▼  |  All Courses ▼          │
├────────────────────────────────────────────────────┤
│  BE / B.Tech                              Expand ▼ │
│  Duration: 4 years | Seats: 500 | Fees: ₹1.5L/yr  │
│                                                    │
│  Specializations:                                 │
│  ✓ Computer Science Engineering                   │
│  ✓ Electronics & Communication                    │
│  ✓ Mechanical Engineering                         │
│  ✓ Civil Engineering                              │
│                                                    │
│  Eligibility: 10+2 with PCM, JEE Main             │
│  [Apply Now]                                      │
├────────────────────────────────────────────────────┤
│  M.Tech                                   Expand ▼ │
│  ...                                               │
└────────────────────────────────────────────────────┘
```

Data Displayed:
- Course name
- Duration
- Total seats
- Annual fees
- Specializations available
- Eligibility criteria
- Application button

### 5. Admissions Tab

**Component**: `AdmissionsSection.jsx`

Sections:
1. **Admission Process**
   - Step-by-step guide
   - Important dates
   - Required documents

2. **Eligibility Criteria**
   - Per course eligibility
   - Entrance exams accepted
   - Minimum marks required

3. **How to Apply**
   - Online/offline application
   - Application fee
   - Selection process

4. **Important Dates**
   ```
   Application Start: 15 Jan 2024
   Application End: 30 Apr 2024
   Entrance Exam: 15 May 2024
   Results: 15 Jun 2024
   ```

### 6. Placements Tab

**Component**: `PlacementsSection.jsx`

Layout:
```
┌────────────────────────────────────────────────────┐
│  📊 Placement Statistics (2023-24)                 │
├────────────────────────────────────────────────────┤
│  Placement Rate: 95.5%                            │
│  Highest Package: ₹45 LPA                         │
│  Average Package: ₹12 LPA                         │
│  Median Package: ₹8 LPA                           │
├────────────────────────────────────────────────────┤
│  🏢 Top Recruiters                                 │
│  [Google] [Microsoft] [Amazon] [TCS] [Infosys]   │
├────────────────────────────────────────────────────┤
│  📈 Placement Trends (Chart)                       │
│  Year-wise placement data                         │
└────────────────────────────────────────────────────┘
```

### 7. Facilities Tab

**Component**: `FacilitiesSection.jsx`

Grid Layout:
```
┌──────────────┬──────────────┬──────────────┐
│  📚 Library  │  🏨 Hostel   │  🏋️ Sports   │
│  50k books   │  Boys+Girls  │  Indoor+Out  │
├──────────────┼──────────────┼──────────────┤
│  🔬 Labs     │  🚌 Transport│  🏥 Medical   │
│  Well-equip  │  Bus service │  Health ctr  │
├──────────────┼──────────────┼──────────────┤
│  🍽️ Canteen  │  💻 WiFi     │  🎭 Auditorium│
│  Hygienic    │  24x7 campus │  500 capacity│
└──────────────┴──────────────┴──────────────┘
```

Each facility:
- Icon
- Name
- Description
- Images (modal/lightbox)

### 8. Reviews Tab

**Component**: `ReviewsSection.jsx`

#### 8.1 Rating Summary
```
┌────────────────────────────────────────────────────┐
│  Overall Rating: ⭐ 4.5 / 5  (1,250 reviews)       │
├────────────────────────────────────────────────────┤
│  Academics:       ⭐⭐⭐⭐☆ 4.2                       │
│  Faculty:         ⭐⭐⭐⭐⭐ 4.8                       │
│  Infrastructure:  ⭐⭐⭐⭐⭐ 4.7                       │
│  Placements:      ⭐⭐⭐⭐☆ 4.1                       │
│  Hostel:          ⭐⭐⭐⭐☆ 3.9                       │
└────────────────────────────────────────────────────┘
```

#### 8.2 Individual Reviews
```
┌────────────────────────────────────────────────────┐
│  ⭐⭐⭐⭐⭐ "Excellent College"                       │
│  By: Rahul Sharma | B.Tech CSE | Batch: 2020-24   │
│                                                    │
│  Great infrastructure and faculty. Placements     │
│  are good. Well-maintained campus.                │
│                                                    │
│  👍 Helpful (45)  |  📝 Report  |  💬 Reply        │
├────────────────────────────────────────────────────┤
│  ⭐⭐⭐⭐☆ "Good overall experience"                 │
│  ...                                               │
└────────────────────────────────────────────────────┘
```

Features:
- Star ratings
- Review text
- Student details (name, course, batch)
- Helpfulness counter
- Report/Reply options
- Filter by rating
- Sort by: Recent, Helpful, Rating

#### 8.3 Write Review
```
┌────────────────────────────────────────────────────┐
│  Write a Review                                   │
├────────────────────────────────────────────────────┤
│  Rate:                                            │
│  Overall:       ☆☆☆☆☆                             │
│  Academics:     ☆☆☆☆☆                             │
│  Faculty:       ☆☆☆☆☆                             │
│  Infrastructure:☆☆☆☆☆                             │
│                                                    │
│  Title: [___________________]                      │
│                                                    │
│  Review: [                                    ]    │
│          [                                    ]    │
│                                                    │
│  Your Details:                                    │
│  Name: [___________]  Email: [___________]        │
│  Course: [________]  Batch: [___________]         │
│                                                    │
│  [Submit Review]                                  │
└────────────────────────────────────────────────────┘
```

### 9. Contact Tab

**Component**: `ContactSection.jsx`

Layout:
```
┌──────────────────────┬─────────────────────────────┐
│  📞 Contact Details  │  🗺️ Map                     │
│                      │  [Google Maps Embed]        │
│  Phone:             │                             │
│  +91-20-12345678    │                             │
│                      │                             │
│  Email:             │                             │
│  info@college.edu   │                             │
│                      │                             │
│  Address:           │                             │
│  123 Main St,       │                             │
│  Pune, MH 411001    │                             │
│                      │                             │
│  Website:           │                             │
│  www.college.edu    │                             │
│                      │                             │
│  Social Media:      │                             │
│  [FB] [TW] [LI] [IG]│                             │
└──────────────────────┴─────────────────────────────┘
```

## Data Structure

### College Details API Response
```javascript
GET /api/colleges/:slug

{
  success: true,
  data: {
    _id: "...",
    name: "IIT Delhi",
    slug: "iit-delhi",
    logo: "url",
    images: ["url1", "url2"],
    location: { city, state, address, coordinates },
    rating: 4.5,
    totalReviews: 1250,
    establishedYear: 1961,
    ownership: "Government",
    affiliation: "Autonomous",
    approvals: ["AICTE", "UGC"],
    
    programs: [{
      courseName: "BE / B.Tech",
      specializations: ["CSE", "ECE"],
      fees: { annual: 150000 },
      seats: 500,
      duration: "4 years",
      eligibility: "10+2 with PCM"
    }],
    
    facilities: ["Library", "Hostel", "Sports"],
    
    placement: {
      percentage: 95.5,
      averagePackage: 1200000,
      highestPackage: 4500000,
      topRecruiters: ["Google", "Microsoft"]
    },
    
    reviews: {
      overall: 4.5,
      breakdown: {
        academics: 4.2,
        faculty: 4.8,
        infrastructure: 4.7
      },
      recent: [/* review objects */]
    },
    
    contact: {
      phone, email, website, socialMedia
    }
  }
}
```

## SEO Optimization

### Dynamic Meta Tags
```html
<title>IIT Delhi - Engineering College in New Delhi | Admission, Courses, Fees</title>
<meta name="description" content="IIT Delhi - Top engineering college in New Delhi. NIRF Rank 1. Courses, fees, placements, admission details." />
<meta name="keywords" content="IIT Delhi, engineering college, New Delhi, admission, fees" />
```

### Structured Data (College)
```json
{
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  "name": "IIT Delhi",
  "address": {...},
  "geo": {...},
  "telephone": "+91-20-12345678",
  "url": "https://justeducation.com/college/iit-delhi",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.5",
    "reviewCount": "1250"
  }
}
```

## Interactive Features

### Apply Now Button
```javascript
onClick={() => {
  // Track event
  trackEvent('apply_clicked', { collegeId, courseName })
  
  // Open application modal/redirect
  openApplicationForm(college)
}}
```

### Save/Bookmark College
```javascript
const [saved, setSaved] = useState(false)

const handleSave = async () => {
  await saveCollege(collegeId)
  setSaved(true)
  showToast('College saved to your list')
}
```

### Share College
```javascript
const handleShare = () => {
  if (navigator.share) {
    navigator.share({
      title: college.name,
      text: college.description,
      url: window.location.href
    })
  } else {
    copyToClipboard(window.location.href)
    showToast('Link copied!')
  }
}
```

### Compare Colleges
```javascript
const handleCompare = () => {
  addToCompareList(college)
  navigate('/compare')
}
```

## Responsive Design

### Desktop (>1024px)
- Hero gallery: 1 large + 4 small images
- Two-column layout for some sections
- Sticky navigation tabs

### Mobile (<768px)
- Hero gallery: Swipeable carousel
- Single column layout
- Collapsible sections
- Bottom sticky "Apply Now" button
