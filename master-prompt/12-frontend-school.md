# 12 — Frontend: School Pages & Components

---

## School Detail Page — `SchoolDetails.jsx`

### Page Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ Breadcrumb: Home > Schools > CBSE > DPS Dehradun                │
├─────────────────────────────────────────────────────────────────┤
│ HERO HEADER (shared EntityHeroHeader — color: #059669 Green)    │
│ Gallery + Name + Board badge + Estd + Rating                    │
├─────────────────────────────────────────────────────────────────┤
│ [Overview] [Fees] [Admissions] [Facilities] [Results]           │
│ [Extra-Curricular] [Reviews] [Gallery] [FAQ]                    │
├────────────────────────────────────────┬────────────────────────┤
│ MAIN CONTENT                           │ SIDEBAR                │
│                                        │                        │
│ ─── OVERVIEW ─── (shared)              │ Quick Facts:           │
│ About + Highlights:                    │ Board: CBSE            │
│ Board, Medium, Gender, Classes,        │ Medium: English        │
│ Students, Teachers, Ratio              │ Gender: Co-Ed          │
│                                        │ Classes: Nursery-XII   │
│ ─── FEES ─── (school-specific) 🆕     │ Estd: 1988             │
│ Class-wise fee table:                  │                        │
│ ┌────────────┬────────┬───────┐       │ Contact:               │
│ │ Class      │ Annual │ Adm.  │       │ Phone, Email,          │
│ │ Nursery-KG │ ₹1.2L  │ ₹50K  │       │ Website, Map           │
│ │ I-V        │ ₹1.5L  │ ₹50K  │       │                        │
│ │ VI-VIII    │ ₹1.7L  │ ₹50K  │       │ Similar Schools:       │
│ │ IX-X       │ ₹1.8L  │ ₹50K  │       │ KV No.1                │
│ │ XI-XII     │ ₹2.0L  │ ₹50K  │       │ Ryan International     │
│ └────────────┴────────┴───────┘       │                        │
│ + Transport fee, Uniform, Books        │                        │
│                                        │                        │
│ ─── ADMISSIONS ─── (school) 🆕        │                        │
│ Process steps, Age requirements,       │                        │
│ Documents, Application dates,          │                        │
│ Entrance test info, Apply link         │                        │
│                                        │                        │
│ ─── FACILITIES ─── (school) 🆕        │                        │
│ Icon grid with ✅/❌ marks:            │                        │
│ ✅ Smart Class  ✅ Labs  ✅ Library    │                        │
│ ✅ Playground   ✅ Pool  ✅ Transport  │                        │
│ ✅ Robotics Lab ❌ AC Rooms ❌ Gym     │                        │
│                                        │                        │
│ ─── RESULTS ─── (school) 🆕           │                        │
│ Board Results:                         │                        │
│ Class X: 99.5% pass, Top: 98.4%       │                        │
│ Class XII: 98.8% pass, Top: 97.6%     │                        │
│ Toppers cards (name, marks, stream)    │                        │
│ Olympiad & Sports achievements         │                        │
│                                        │                        │
│ ─── EXTRA-CURRICULAR ─── (school) 🆕  │                        │
│ 🎭 Clubs: Science, Debate, MUN, Eco   │                        │
│ ⚽ Sports: Cricket, Football, Swim     │                        │
│ 🎨 Arts: Painting, Theater, Dance      │                        │
│ 📅 Events: Annual Day, Sports Day      │                        │
│                                        │                        │
│ ─── REVIEWS ─── (shared ReviewsSection)│                        │
│ Categories: Academics, Teachers,       │                        │
│ Safety, Infrastructure, Extracurricular│                        │
│                                        │                        │
│ ─── GALLERY + FAQ ─── (shared)         │                        │
└────────────────────────────────────────┴────────────────────────┘
```

---

## School-Specific Components

### `SchoolFees.jsx` 🆕
```
Displays class-wise fee table:
  - Table columns: Class Group | Annual Fee | Admission Fee | Transport | Uniform | Books
  - Highlight total cost per group
  - Scholarship available badge
  - Scholarship details expandable section
  - Fee comparison note: "25% lower than similar CBSE schools in Dehradun"
```

### `SchoolAdmission.jsx` 🆕
```
  - Process steps (numbered timeline)
  - Age requirements for each class
  - Required documents checklist
  - Application dates (From - To)
  - Entrance test: Yes/No + details if yes
  - Apply button → applicationLink
```

### `SchoolFacilities.jsx` 🆕
```
  - Grid of facility icons (4 columns desktop, 2 mobile)
  - Each: Icon + Label + ✅ Available / ❌ Not Available
  - Green checkmark for available, grayed out for not
  - Categories: Academic | Sports | Creative | Infrastructure | Safety
```

### `SchoolResults.jsx` 🆕
```
  - Board results cards: Class X (pass%, top%, year) | Class XII (pass%, top%, year)
  - Toppers section: cards with name, marks, stream, year
  - Achievements: Olympiads, Sports, Competitions
  - Year-wise trend if historical data available
```

### `SchoolExtraCurricular.jsx` 🆕
```
  - Categorized lists with icons:
    🎭 Clubs & Societies (tags)
    ⚽ Sports (tags)
    🎨 Arts & Culture (tags)
    📅 Annual Events (timeline/cards)
```

---

## School Listing Page — `SchoolListingPage.jsx`

```
Uses shared DynamicFilterSidebar with school-specific filters:
  - Board: CBSE, ICSE, State Board, IB
  - Medium: English, Hindi, Bilingual
  - Gender: Co-Ed, Boys, Girls
  - City, State
  - Ownership: Government, Private, Trust, Missionary
  - Fee Range slider
  - Rating

URL patterns:
  /schools                     → All schools
  /cbse-schools                → Board filtered
  /cbse-schools/dehradun       → Board + City
```

---

## School Entity Config — `schoolConfig.js`

```javascript
export const schoolConfig = {
    key: 'school',
    apiPath: '/schools',
    detailRoute: '/school',
    listingRoute: '/schools',
    label: 'School',
    pluralLabel: 'Schools',
    icon: '🏫',
    color: '#059669',  // Green

    ratingCategories: [
        { key: 'academics', label: 'Academics', icon: '📚' },
        { key: 'teachers', label: 'Teachers', icon: '👨‍🏫' },
        { key: 'safety', label: 'Safety', icon: '🛡️' },
        { key: 'infrastructure', label: 'Infrastructure', icon: '🏛️' },
        { key: 'extracurricular', label: 'Extracurricular', icon: '🎭' }
    ],

    filterConfig: [
        { key: 'board', label: 'Board', type: 'checkbox',
          options: ['CBSE', 'ICSE', 'State Board', 'IB', 'IGCSE', 'Cambridge'] },
        { key: 'medium', label: 'Medium', type: 'checkbox',
          options: ['English', 'Hindi', 'Bilingual'] },
        { key: 'gender', label: 'Gender', type: 'checkbox',
          options: ['Co-Ed', 'Boys', 'Girls'] },
        { key: 'cityId', label: 'City', type: 'select', apiSource: '/cities' },
        { key: 'stateId', label: 'State', type: 'select', apiSource: '/states' },
        { key: 'ownership', label: 'Ownership', type: 'checkbox',
          options: ['Government', 'Private', 'Trust', 'Missionary', 'Defense'] },
        { key: 'feesRange', label: 'Annual Fees', type: 'range', min: 0, max: 500000, step: 25000 },
        { key: 'rating', label: 'Min Rating', type: 'range', min: 0, max: 5, step: 0.5 }
    ],

    tabConfig: [
        { key: 'overview', label: 'Overview', icon: 'Info' },
        { key: 'fees', label: 'Fees', icon: 'IndianRupee' },
        { key: 'admissions', label: 'Admissions', icon: 'FileText' },
        { key: 'facilities', label: 'Facilities', icon: 'Building' },
        { key: 'results', label: 'Results', icon: 'Award' },
        { key: 'extracurricular', label: 'Extra-Curricular', icon: 'Trophy' },
        { key: 'reviews', label: 'Reviews', icon: 'Star' },
        { key: 'gallery', label: 'Gallery', icon: 'Image' },
        { key: 'faq', label: 'FAQ', icon: 'HelpCircle' }
    ],

    highlightFields: [
        { key: 'establishedYear', label: 'Founded' },
        { key: 'board', label: 'Board' },
        { key: 'medium', label: 'Medium' },
        { key: 'classRange', label: 'Classes', format: (v) => `${v.from} to ${v.to}` },
        { key: 'totalStudents', label: 'Students' },
        { key: 'studentTeacherRatio', label: 'Student:Teacher' }
    ],

    cardFields: ['board', 'medium', 'city', 'rating', 'feeStructure.0.annualFee', 'gender']
};
```
