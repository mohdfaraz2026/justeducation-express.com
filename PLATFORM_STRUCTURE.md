# 🎓 JustEducation — Complete Platform Structure

> A **JustDial-style education discovery platform** — like Shiksha × CollegeDekho × Careers360 — to help students find and compare Colleges, Universities, Schools, Coaching Centers, Libraries, and more.

---

## 📌 Entity Types (Institution Categories)

These are the **core entity types** (like "business categories" on JustDial) that the platform will showcase:

| # | Entity Type | Examples | Status |
|---|-------------|----------|--------|
| 1 | **Colleges** | IIT Delhi, BITS Pilani, VIT Vellore | ✅ Already Built |
| 2 | **Universities** | Delhi University, AKTU, Mumbai University | ✅ Partially Built |
| 3 | **Schools** | DPS, Kendriya Vidyalaya, Ryan International | 🔲 New |
| 4 | **Coaching Centers** | Allen, FIITJEE, Aakash, Unacademy Centers | 🔲 New |
| 5 | **Libraries** | Delhi Public Library, British Council Library | 🔲 New |
| 6 | **Study Abroad Consultants** | IDP, Edwise, Y-Axis | 🔲 New (future) |
| 7 | **Skill / Vocational Institutes** | NIIT, Aptech, ITI Centers | 🔲 New (future) |

---

## 🏗️ Platform Page Structure

### 1. Homepage

```
┌──────────────────────────────────────────────────────────┐
│  HERO SECTION                                            │
│  ┌────────────────────────────────────────────────────┐   │
│  │  Search Bar (auto-suggest)                         │   │
│  │  "Search Colleges, Schools, Coaching Centers..."   │   │
│  │  [Location Dropdown] [Category Dropdown] [Search]  │   │
│  └────────────────────────────────────────────────────┘   │
│                                                          │
│  EXPLORE BY CATEGORY (Icon cards)                        │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ │
│  │ 🎓   │ │ 🏫   │ │ 📚   │ │ 🏋️   │ │ 📖   │ │ ✈️   │ │
│  │College│ │Univ  │ │School│ │Coach │ │Library│ │Abroad│ │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ │
│                                                          │
│  EXPLORE BY STREAM (Already Exists)                      │
│  Engineering | Medical | Management | Law | Design ...   │
│                                                          │
│  TOP COLLEGES / UNIVERSITIES (Card carousel)             │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐       │
│  │  Card 1  │ │  Card 2  │ │  Card 3  │ │  Card 4  │    │
│  │  IIT-D   │ │  BITS    │ │  VIT     │ │  NIT-T   │    │
│  │  ⭐ 4.5  │ │  ⭐ 4.3  │ │  ⭐ 4.1  │ │  ⭐ 4.0  │    │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘       │
│                                                          │
│  TOP COACHING CENTERS (Card carousel)                    │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐       │
│  │  Allen   │ │  FIITJEE │ │  Aakash  │ │  Kota    │    │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘       │
│                                                          │
│  EXPLORE BY CITY                                         │
│  [Delhi] [Mumbai] [Pune] [Bangalore] [Hyderabad]         │
│                                                          │
│  EXPLORE BY EXAM                                         │
│  JEE Main | NEET | CAT | GATE | CLAT | NDA               │
│                                                          │
│  NEWS & ARTICLES                                         │
│  Latest education news, admission alerts, result dates   │
│                                                          │
│  FOOTER                                                  │
└──────────────────────────────────────────────────────────┘
```

---

### 2. Listing / Filter Page (Colleges, Schools, Coaching, etc.)

> This is the search results page — the heart of the platform (like `/engineering-colleges-in-pune`)

```
┌──────────────────────────────────────────────────────────┐
│  BREADCRUMB: Home > Engineering Colleges > Pune          │
│                                                          │
│  HEADER: "Top Engineering Colleges in Pune 2026"         │
│  Results: 245 colleges found | Sort: [Relevance ▼]      │
│                                                          │
│  ┌──────────────┬───────────────────────────────────────┐ │
│  │   FILTERS    │       LISTING CARDS                   │ │
│  │   SIDEBAR    │                                       │ │
│  │              │  ┌─────────────────────────────────┐  │ │
│  │ ▸ Stream     │  │  College Card                    │  │ │
│  │ ▸ Course     │  │  ┌─────┐ IIT Delhi               │  │ │
│  │ ▸ City       │  │  │ IMG │ New Delhi | Estd 1961   │  │ │
│  │ ▸ State      │  │  └─────┘ ⭐ 4.5 (1250 reviews)  │  │ │
│  │ ▸ Ownership  │  │  Govt | NAAC A++ | NIRF #1       │  │ │
│  │   □ Govt     │  │                                   │  │ │
│  │   □ Private  │  │  Courses: B.Tech, M.Tech, PhD    │  │ │
│  │ ▸ Fees Range │  │  Fees: ₹2L - ₹8L per year       │  │ │
│  │ ▸ Rating     │  │                                   │  │ │
│  │ ▸ Exam       │  │  [Apply Now] [Compare] [Save]    │  │ │
│  │ ▸ Approved By│  │  Placement: Avg ₹12 LPA          │  │ │
│  │ ▸ NAAC Grade │  │  Top Recruiters: Google, MS...   │  │ │
│  │ ▸ Ranking    │  └─────────────────────────────────┘  │ │
│  │              │                                       │ │
│  │              │  ┌─────────────────────────────────┐  │ │
│  │              │  │  College Card 2                  │  │ │
│  │              │  │  ...                             │  │ │
│  │              │  └─────────────────────────────────┘  │ │
│  │              │                                       │ │
│  │              │  PAGINATION: < 1 2 3 ... 10 >        │ │
│  └──────────────┴───────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

**Filter Sidebar Options (per entity type):**

| Filter | Colleges | Schools | Coaching | Libraries |
|--------|----------|---------|----------|-----------|
| Stream / Subject | ✅ | — | ✅ | — |
| Course | ✅ | — | ✅ | — |
| City | ✅ | ✅ | ✅ | ✅ |
| State | ✅ | ✅ | ✅ | ✅ |
| Ownership | ✅ | ✅ | — | ✅ |
| Fees Range | ✅ | ✅ | ✅ | — |
| Rating | ✅ | ✅ | ✅ | ✅ |
| Board (CBSE/ICSE) | — | ✅ | — | — |
| Exam Prepared | — | — | ✅ | — |
| Approved By | ✅ | — | — | — |
| NAAC Grade | ✅ | — | — | — |
| Gender | ✅ | ✅ | — | — |
| Hostel Availability | ✅ | ✅ | ✅ | — |

---

### 3. Detail Page — College / University (Shiksha / CollegeDekho Style)

> The most information-rich page. This is how Shiksha & CollegeDekho display a college.

```
┌──────────────────────────────────────────────────────────────┐
│  BREADCRUMB: Home > Engineering > Delhi > IIT Delhi          │
│                                                              │
│  ┌── HERO / HEADER SECTION ─────────────────────────────────┐│
│  │                                                           ││
│  │  ┌─────────────────────┐  ┌──────┐ ┌──────┐ ┌──────┐    ││
│  │  │                     │  │      │ │      │ │      │    ││
│  │  │   MAIN GALLERY      │  │ IMG2 │ │ IMG3 │ │ IMG4 │    ││
│  │  │   IMAGE (large)     │  │      │ │      │ │      │    ││
│  │  │                     │  ├──────┤ ├──────┤ │ +12  │    ││
│  │  │                     │  │ IMG5 │ │ IMG6 │ │ more │    ││
│  │  └─────────────────────┘  └──────┘ └──────┘ └──────┘    ││
│  │                                                           ││
│  │  ┌─LOGO─┐  IIT DELHI  ✅ Verified                        ││
│  │  │      │  Indian Institute of Technology Delhi           ││
│  │  └──────┘  📍 New Delhi, Delhi | 🏛️ Estd 1961 | 🏫 Govt  ││
│  │                                                           ││
│  │  ⭐ 4.5/5 (1,250 reviews)  |  NIRF Rank #2             ││
│  │  NAAC A++ | UGC Approved | AICTE Approved                ││
│  │                                                           ││
│  │  Badges:  [Autonomous]  [Top 10 India]  [A++ Grade]     ││
│  │                                                           ││
│  │  [Apply Now]  [Download Brochure]  [Compare]  [Save]     ││
│  │  [📞 Contact]  [📧 Email]  [📍 Get Directions]           ││
│  └───────────────────────────────────────────────────────────┘│
│                                                              │
│  ┌── TAB NAVIGATION (sticky) ────────────────────────────────┐│
│  │ Overview | Courses & Fees | Admissions | Placements |     ││
│  │ Reviews | Hostel | Gallery | Scholarship | Cut-Off | FAQ  ││
│  └───────────────────────────────────────────────────────────┘│
│                                                              │
│  ┌── CONTENT AREA ─────────────────────┐ ┌── SIDEBAR ──────┐│
│  │                                      │ │                  ││
│  │  ══════════════════════════          │ │  QUICK FACTS     ││
│  │  📋 OVERVIEW                         │ │  Estd: 1961      ││
│  │  ══════════════════════════          │ │  Type: Govt       ││
│  │                                      │ │  Campus: 325 Ac  ││
│  │  About IIT Delhi                     │ │  NAAC: A++       ││
│  │  IIT Delhi is one of the premier...  │ │  Courses: 60+    ││
│  │                                      │ │  Faculty: 500+   ││
│  │  KEY HIGHLIGHTS                      │ │  Students: 8000+ ││
│  │  ┌─────────┬─────────┬──────────┐   │ │                  ││
│  │  │ Est.    │ NIRF    │ Avg Pkg  │   │ │  ──────────────  ││
│  │  │ 1961    │ #2      │ ₹16 LPA  │   │ │  CONTACT INFO    ││
│  │  ├─────────┼─────────┼──────────┤   │ │  📞 011-2659xxxx ││
│  │  │ Campus  │ Courses │ Accept   │   │ │  📧 info@iitd.in ││
│  │  │ 325 Ac  │ 60+     │ JEE Adv  │   │ │  🌐 iitd.ac.in  ││
│  │  └─────────┴─────────┴──────────┘   │ │                  ││
│  │                                      │ │  ──────────────  ││
│  │  APPROVALS & ACCREDITATIONS          │ │  FACILITIES      ││
│  │  [UGC] [AICTE] [NAAC A++] [NBA]    │ │  ✅ Library       ││
│  │                                      │ │  ✅ Hostel        ││
│  │  RANKINGS                            │ │  ✅ Sports        ││
│  │  ┌──────────────┬──────┬──────┐     │ │  ✅ Labs          ││
│  │  │ NIRF 2025    │ #2   │ Engn │     │ │  ✅ WiFi          ││
│  │  │ India Today  │ #3   │ Engn │     │ │  ✅ Cafeteria     ││
│  │  │ QS World     │ #150 │ Wrld │     │ │                  ││
│  │  └──────────────┴──────┴──────┘     │ │  ──────────────  ││
│  │                                      │ │  GALLERY         ││
│  │  ══════════════════════════          │ │  (mini grid)     ││
│  │  🎓 COURSES & FEES                   │ │                  ││
│  │  ══════════════════════════          │ │  ──────────────  ││
│  │                                      │ │  SIMILAR         ││
│  │  Category Tabs:                      │ │  COLLEGES        ││
│  │  [UG] [PG] [Diploma] [PhD]          │ │  ┌────────────┐ ││
│  │                                      │ │  │ IIT Bombay  │ ││
│  │  ┌──────────────────────────────┐   │ │  │ IIT Madras  │ ││
│  │  │ Course    │ Fees    │ Duration│   │ │  │ BITS Pilani │ ││
│  │  ├───────────┼─────────┼─────────┤   │ │  └────────────┘ ││
│  │  │ B.Tech    │ ₹2.2L/yr│ 4 years │   │ │                  ││
│  │  │  └ CSE    │ ₹2.2L/yr│ 4 years │   │ │  ──────────────  ││
│  │  │  └ ECE    │ ₹2.2L/yr│ 4 years │   │ │  ⬇️ BROCHURE    ││
│  │  │  └ ME     │ ₹2.2L/yr│ 4 years │   │ │  [Download PDF]  ││
│  │  ├───────────┼─────────┼─────────┤   │ │                  ││
│  │  │ M.Tech    │ ₹1.5L/yr│ 2 years │   │ └──────────────────┘│
│  │  │ MBA       │ ₹3L/yr  │ 2 years │   │                    │
│  │  │ PhD       │ Stipend │ 3-5 yrs │   │                    │
│  │  └──────────────────────────────┘   │                    │
│  │                                      │                    │
│  │  Eligibility: JEE Advanced           │                    │
│  │  Application: Through JoSAA          │                    │
│  │                                      │                    │
│  │  ══════════════════════════          │                    │
│  │  📝 ADMISSIONS                       │                    │
│  │  ══════════════════════════          │                    │
│  │                                      │                    │
│  │  Admission Process:                  │                    │
│  │  1. Qualify JEE Advanced             │                    │
│  │  2. Participate in JoSAA Counselling │                    │
│  │  3. Choose IIT Delhi in preferences  │                    │
│  │  4. Seat allotment & reporting       │                    │
│  │                                      │                    │
│  │  Important Dates 2026:               │                    │
│  │  ┌──────────────────┬────────────┐  │                    │
│  │  │ JEE Main Exam    │ Jan 2026   │  │                    │
│  │  │ JEE Adv Exam     │ May 2026   │  │                    │
│  │  │ Result           │ Jun 2026   │  │                    │
│  │  │ JoSAA Counselling│ Jun 2026   │  │                    │
│  │  └──────────────────┴────────────┘  │                    │
│  │                                      │                    │
│  │  Accepted Exams: JEE Advanced        │                    │
│  │  Eligibility Criteria:               │                    │
│  │  - 75% in 12th (65% for SC/ST)      │                    │
│  │  - Top 20 percentile in board exam  │                    │
│  │                                      │                    │
│  │  ══════════════════════════          │                    │
│  │  💼 PLACEMENTS                       │                    │
│  │  ══════════════════════════          │                    │
│  │                                      │                    │
│  │  Placement Stats (2025):             │                    │
│  │  ┌────────────┬────────────────────┐ │                    │
│  │  │ Placed %   │ 95.5%              │ │                    │
│  │  │ Avg Package│ ₹16.2 LPA          │ │                    │
│  │  │ Highest    │ ₹2.5 CPA           │ │                    │
│  │  │ Median     │ ₹14 LPA            │ │                    │
│  │  │ Offers Made│ 1,200+             │ │                    │
│  │  └────────────┴────────────────────┘ │                    │
│  │                                      │                    │
│  │  Top Recruiters:                     │                    │
│  │  [Google] [Microsoft] [Amazon]       │                    │
│  │  [Goldman] [McKinsey] [Uber]         │                    │
│  │                                      │                    │
│  │  Year-wise Placement Trend:          │                    │
│  │  📊 (Bar/Line Chart)                 │                    │
│  │                                      │                    │
│  │  ══════════════════════════          │                    │
│  │  🏠 HOSTEL & CAMPUS LIFE             │                    │
│  │  ══════════════════════════          │                    │
│  │                                      │                    │
│  │  Hostel Details:                     │                    │
│  │  - Total Hostels: 13                │                    │
│  │  - Boys: 10 | Girls: 3             │                    │
│  │  - Room Types: Single, Double, Triple│                    │
│  │  - Fees: ₹15,000 - ₹25,000/year    │                    │
│  │  - Mess: Veg & Non-Veg available    │                    │
│  │  - Facilities: WiFi, Laundry, etc.  │                    │
│  │                                      │                    │
│  │  ══════════════════════════          │                    │
│  │  🎓 SCHOLARSHIP                      │                    │
│  │  ══════════════════════════          │                    │
│  │                                      │                    │
│  │  Available Scholarships:             │                    │
│  │  ┌────────────────┬─────────┬──────┐│                    │
│  │  │ Scholarship    │ Amount  │ For  ││                    │
│  │  ├────────────────┼─────────┼──────┤│                    │
│  │  │ Merit Based    │ ₹50K/yr │ UG   ││                    │
│  │  │ SC/ST Waiver   │ Full fee│ All  ││                    │
│  │  │ Inspire        │ ₹80K/yr │ BSc  ││                    │
│  │  └────────────────┴─────────┴──────┘│                    │
│  │                                      │                    │
│  │  ══════════════════════════          │                    │
│  │  📊 CUT-OFF                          │                    │
│  │  ══════════════════════════          │                    │
│  │                                      │                    │
│  │  Year Tabs: [2025] [2024] [2023]    │                    │
│  │  Category Tabs: [General] [OBC] [SC]│                    │
│  │                                      │                    │
│  │  ┌──────────┬─────────┬───────────┐ │                    │
│  │  │ Course   │ OpRank  │ ClRank    │ │                    │
│  │  ├──────────┼─────────┼───────────┤ │                    │
│  │  │ CSE      │ 50      │ 120       │ │                    │
│  │  │ ECE      │ 350     │ 900       │ │                    │
│  │  │ ME       │ 1200    │ 3500      │ │                    │
│  │  └──────────┴─────────┴───────────┘ │                    │
│  │                                      │                    │
│  │  ══════════════════════════          │                    │
│  │  ⭐ REVIEWS & RATINGS                │                    │
│  │  ══════════════════════════          │                    │
│  │                                      │                    │
│  │  Overall: ⭐ 4.5/5 (1,250 reviews)  │                    │
│  │                                      │                    │
│  │  Category Ratings:                   │                    │
│  │  Academics       ████████░░  4.2     │                    │
│  │  Faculty         ████████░░  4.3     │                    │
│  │  Infrastructure  █████████░  4.7     │                    │
│  │  Placements      █████████░  4.6     │                    │
│  │  Campus Life     ████████░░  4.1     │                    │
│  │  Value for Money ████████░░  4.0     │                    │
│  │                                      │                    │
│  │  Filter Reviews:                     │                    │
│  │  [All] [Students] [Alumni] [Parents] │                    │
│  │  Sort: [Most Helpful] [Recent]       │                    │
│  │                                      │                    │
│  │  ┌──────────────────────────────┐   │                    │
│  │  │ Rahul Sharma | B.Tech CSE    │   │                    │
│  │  │ Batch: 2020-2024 | ⭐ 4.5   │   │                    │
│  │  │ "Amazing college with..."    │   │                    │
│  │  │ ✅ Pros: ...  ❌ Cons: ...   │   │                    │
│  │  │ 👍 45 found helpful          │   │                    │
│  │  └──────────────────────────────┘   │                    │
│  │                                      │                    │
│  │  [Write a Review]                    │                    │
│  │                                      │                    │
│  │  ══════════════════════════          │                    │
│  │  📸 GALLERY                           │                    │
│  │  ══════════════════════════          │                    │
│  │                                      │                    │
│  │  Tabs: [All] [Campus] [Infra]       │                    │
│  │        [Hostel] [Events] [Labs]     │                    │
│  │                                      │                    │
│  │  (Image grid with lightbox)          │                    │
│  │                                      │                    │
│  │  ══════════════════════════          │                    │
│  │  ❓ FAQ                               │                    │
│  │  ══════════════════════════          │                    │
│  │                                      │                    │
│  │  ▸ What is the admission process?    │                    │
│  │  ▸ What is the fee structure?        │                    │
│  │  ▸ What are the placement stats?     │                    │
│  │  ▸ Is hostel compulsory?             │                    │
│  │  ▸ What is the campus size?          │                    │
│  │                                      │                    │
│  └──────────────────────────────────────┘                    │
└──────────────────────────────────────────────────────────────┘
```

---

### 4. Detail Page — School

```
┌───────────────────────────────────────────────────┐
│  HERO: School Name, Logo, Gallery                 │
│  Board: CBSE | Medium: English | Estd: 1990       │
│  Gender: Co-Ed | Type: Private                    │
│  📍 Dehradun, Uttarakhand                         │
│                                                   │
│  TABS: Overview | Fees | Admissions | Facilities  │
│        | Reviews | Gallery | FAQ                  │
│                                                   │
│  SECTIONS:                                        │
│  ─────────────────────────────────────────        │
│  📋 OVERVIEW                                      │
│     About, Key highlights, Board, Medium,         │
│     Total students, Student-teacher ratio          │
│                                                   │
│  💰 FEES STRUCTURE                                │
│     ┌───────────┬──────────┬────────────┐        │
│     │ Class     │ Annual   │ Admission  │        │
│     ├───────────┼──────────┼────────────┤        │
│     │ Nursery   │ ₹80K     │ ₹50K       │        │
│     │ I - V     │ ₹1L      │ ₹50K       │        │
│     │ VI - VIII │ ₹1.2L    │ ₹50K       │        │
│     │ IX - X    │ ₹1.5L    │ ₹50K       │        │
│     │ XI - XII  │ ₹1.8L    │ ₹50K       │        │
│     └───────────┴──────────┴────────────┘        │
│                                                   │
│  📝 ADMISSIONS                                    │
│     Process, Age criteria, Documents required,    │
│     Important dates, Online application link      │
│                                                   │
│  🏋️ FACILITIES                                    │
│     Smart classrooms, Labs, Sports, Library,      │
│     Transport, Auditorium, Swimming pool          │
│                                                   │
│  🏆 ACHIEVEMENTS & RESULTS                        │
│     Board results (10th, 12th), Toppers,          │
│     Olympiad results, Sports achievements         │
│                                                   │
│  ⭐ REVIEWS                                       │
│     Parent reviews, Student reviews               │
│                                                   │
│  📸 GALLERY & 🎥 VIRTUAL TOUR                     │
│                                                   │
│  SIDEBAR: Quick Facts, Contact, Map, Similar      │
└───────────────────────────────────────────────────┘
```

---

### 5. Detail Page — Coaching Center

```
┌───────────────────────────────────────────────────┐
│  HERO: Name, Logo, Branches count                 │
│  Exam Focus: JEE | NEET | UPSC | CAT              │
│  📍 Kota, Rajasthan (+ 50 cities)                 │
│  ⭐ 4.2/5 (5000 reviews)                          │
│                                                   │
│  TABS: Overview | Courses & Fees | Results |      │
│        Faculty | Reviews | Branches | FAQ         │
│                                                   │
│  SECTIONS:                                        │
│  ─────────────────────────────────────────        │
│  📋 OVERVIEW                                      │
│     About, Founded, Total students,               │
│     Key achievements, Teaching methodology         │
│                                                   │
│  📚 COURSES & FEES                                │
│     ┌──────────────────┬────────┬─────────┐      │
│     │ Program          │ Fee    │ Duration │      │
│     ├──────────────────┼────────┼─────────┤      │
│     │ JEE 2-Year       │ ₹1.5L  │ 2 Years  │      │
│     │ JEE 1-Year       │ ₹1L    │ 1 Year   │      │
│     │ JEE Crash Course │ ₹50K   │ 3 Months │      │
│     │ NEET 2-Year      │ ₹1.4L  │ 2 Years  │      │
│     │ Online (Hybrid)  │ ₹80K   │ 1 Year   │      │
│     └──────────────────┴────────┴─────────┘      │
│                                                   │
│  🏆 RESULTS & ACHIEVEMENTS                        │
│     Top selections (IIT/AIIMS), Previous year     │
│     results, Toppers with photos & testimonials   │
│                                                   │
│  👨‍🏫 FACULTY                                      │
│     Top faculty profiles, Qualifications,         │
│     Experience, Teaching style                    │
│                                                   │
│  📍 BRANCHES                                      │
│     City-wise branch listing with address & map   │
│                                                   │
│  🕐 BATCH TIMINGS & SCHEDULE                      │
│     Morning batch, Evening batch, Weekend batch   │
│                                                   │
│  ⭐ REVIEWS                                       │
│     Student reviews, Parent reviews               │
│                                                   │
│  SIDEBAR: Quick Facts, Contact, Toppers,          │
│           Similar Coaching, Upcoming Batches       │
└───────────────────────────────────────────────────┘
```

---

### 6. Detail Page — Library

```
┌───────────────────────────────────────────────────┐
│  HERO: Library Name, Image                        │
│  Type: Public / Private / University / Digital     │
│  📍 Location | 🕐 Timing: 8AM - 10PM              │
│                                                   │
│  TABS: Overview | Membership | Facilities |       │
│        Collection | Reviews | Gallery             │
│                                                   │
│  SECTIONS:                                        │
│  ─────────────────────────────────────────        │
│  📋 OVERVIEW                                      │
│     About, History, Unique features               │
│                                                   │
│  💳 MEMBERSHIP PLANS                              │
│     ┌──────────┬──────────┬─────────────┐        │
│     │ Plan     │ Fee      │ Benefits    │        │
│     ├──────────┼──────────┼─────────────┤        │
│     │ Monthly  │ ₹500     │ 5 books     │        │
│     │ Yearly   │ ₹3000    │ Unlimited   │        │
│     │ Student  │ ₹200/m   │ 3 books     │        │
│     └──────────┴──────────┴─────────────┘        │
│                                                   │
│  🏋️ FACILITIES                                    │
│     Reading Room, AC, WiFi, Digital Access,       │
│     Study Rooms, E-Books, Newspaper, Magazines    │
│                                                   │
│  📚 COLLECTION                                    │
│     Total books, Genres, Rare collections,        │
│     E-resources, Journals, Research papers        │
│                                                   │
│  ⭐ REVIEWS                                       │
│  📸 GALLERY                                       │
│                                                   │
│  SIDEBAR: Quick Facts, Timing, Contact, Map       │
└───────────────────────────────────────────────────┘
```

---

## 🗄️ Data Architecture (What to Store for Each Entity)

### College / University Data Fields

| Section | Fields |
|---------|--------|
| **Basic Info** | name, slug, type (College/University), establishmentYear, ownership, affiliation, campusSize, totalStudents, totalFaculty |
| **Location** | address, city, state, pincode, country, latitude, longitude, googleMapLink |
| **Academics** | stream, approvals (AICTE, UGC, NBA), accreditations (NAAC grade, valid until), rankings (NIRF, QS, India Today with year), researchOutput |
| **Programs** | courseId, courseName, specializations[], duration, feeStructure (annual/total/semester), seats, eligibility, entranceExams[], applicationMode |
| **Admission** | process steps, importantDates[], eligibilityCriteria, applicationLink, counsellingDetails, documentsRequired |
| **Placements** | percentage, avgPackage, medianPackage, highestPackage, lowestPackage, topRecruiters[], sectorWiseData, yearWiseTrend[] |
| **Cut-Off** | yearWise[], categoryWise (General/OBC/SC/ST), courseWise, openingRank, closingRank |
| **Scholarship** | name, amount, eligibility, type (Merit/Need), duration, applicationProcess |
| **Hostel** | available (boolean), totalHostels, boysHostels, girlsHostels, roomTypes[], fees, messType, facilities[] |
| **Facilities** | library, sports[], labs[], wifi, cafeteria, medicalCenter, auditorium, gym, transport |
| **Media** | logo, coverImage, gallery[] (with captions & categories), videos[], virtualTourLink |
| **Contact** | phone, email, website, socialMedia (FB, Twitter, LinkedIn, Instagram, YouTube) |
| **Reviews** | categoryRatings (academics, faculty, infrastructure, placements, campusLife, valueForMoney), overallRating, totalReviews |
| **FAQ** | question, answer (array of FAQs) |
| **SEO** | metaTitle, metaDescription, keywords[] |
| **Status** | isActive, isFeatured, isVerified, isPremium |

---

### School Data Fields

| Section | Fields |
|---------|--------|
| **Basic Info** | name, slug, board (CBSE/ICSE/State/IB/IGCSE), medium (English/Hindi/Both), gender (Co-Ed/Boys/Girls), schoolType (Day/Boarding/Both), establishedYear, ownership |
| **Location** | Same as College |
| **Academics** | classRange (Nursery to XII), studentTeacherRatio, totalStudents, totalTeachers, curriculum highlights |
| **Fees** | classWiseFees[] (class, annualFee, admissionFee, transportFee), scholarshipAvailable |
| **Admission** | process, ageRequirement, classAvailability, documentsRequired, applicationDates, entranceTest (boolean) |
| **Facilities** | smartClassrooms, labs (science/computer), library, sports[], playground, swimmingPool, auditorium, transport, cafeteria, medicalRoom |
| **Results** | board10thResults (passRate, topPercentage), board12thResults, toppers[], olympiadResults |
| **Extra-Curricular** | clubs[], sports[], arts[], events[] |
| **Media** | logo, gallery[], virtualTour |
| **Contact** | Same as College |
| **Reviews** | parentReviews, studentReviews, categoryRatings (academics, teachers, safety, infrastructure, extracurricular) |

---

### Coaching Center Data Fields

| Section | Fields |
|---------|--------|
| **Basic Info** | name, slug, foundedYear, examFocus[] (JEE/NEET/UPSC/CAT/GATE/etc.), totalStudents, totalBranches, teachingMethodology |
| **Location** | headquarterAddress, branches[] (city, address, phone, mapLink) |
| **Courses** | programName, targetExam, duration, feeStructure, batchType (Regular/Weekend/Crash/Online), classMode (Offline/Online/Hybrid), batchTimings |
| **Faculty** | name, photo, qualification, experience, subject, achievements |
| **Results** | yearWise selection counts, toppers (name, rank, exam, photo, testimonial), overallSelectionRate |
| **Study Material** | included (boolean), type (printed/digital), testSeries (boolean), mockTests count |
| **Media** | logo, gallery[], testimonialVideos[] |
| **Contact** | Same as above |
| **Reviews** | categoryRatings (teaching, studyMaterial, results, facilities, valueForMoney) |

---

### Library Data Fields

| Section | Fields |
|---------|--------|
| **Basic Info** | name, slug, type (Public/Private/University/Digital), foundedYear, totalBooks, totalMembers |
| **Location** | address, city, state, mapLink |
| **Timing** | openDays[], openTime, closeTime, holidays |
| **Membership** | plans[] (planName, fee, duration, benefits, booksAllowed) |
| **Collection** | genres[], rareCollections, eBooks (boolean), journals, newspapers, magazines, researchPapers |
| **Facilities** | readingRoom, ac, wifi, digitalAccess, studyRooms, printingService, lockers |
| **Media** | gallery[] |
| **Contact** | phone, email, website |
| **Reviews** | categoryRatings (collection, ambiance, facilities, staff, accessibility) |

---

## 🧭 URL / Route Structure (SEO-Friendly)

```
HOME
├── /                                          → Homepage
│
COLLEGES
├── /colleges                                  → All Colleges
├── /engineering-colleges                      → Stream-based listing
├── /medical-colleges                          → Stream-based listing
├── /engineering-colleges/btech                → Stream + Course
├── /pune/engineering-colleges                 → City + Stream
├── /pune/engineering-colleges/btech           → City + Stream + Course
├── /college/:slug                             → College Detail Page
├── /compare?colleges=slug1,slug2,slug3        → Compare Page
│
UNIVERSITIES
├── /universities                              → All Universities
├── /universities/delhi                        → University by City
├── /university/:slug                          → University Detail Page
│
SCHOOLS
├── /schools                                   → All Schools
├── /cbse-schools                              → Board-based listing
├── /icse-schools                              → Board-based listing
├── /schools/dehradun                          → City-based listing
├── /cbse-schools/dehradun                     → Board + City
├── /school/:slug                              → School Detail Page
│
COACHING CENTERS
├── /coaching                                  → All Coaching Centers
├── /jee-coaching                              → Exam-based listing
├── /neet-coaching                             → Exam-based listing
├── /jee-coaching/kota                         → Exam + City
├── /coaching/delhi                            → City-based listing
├── /coaching/:slug                            → Coaching Detail Page
│
LIBRARIES
├── /libraries                                 → All Libraries
├── /libraries/delhi                           → City-based listing
├── /library/:slug                             → Library Detail Page
│
EXAMS
├── /exams                                     → All Exams info
├── /exam/:slug                                → Exam Detail Page
│
COMPARE
├── /compare                                   → Compare Tool
│
UTILITY
├── /filter                                    → Universal Filter Page
├── /search?q=...                              → Search Results
├── /about                                     → About Us
├── /contact                                   → Contact Us
```

---

## 🧩 Shared Component Architecture

Components that are **reusable across all entity types**:

| Component | Purpose |
|-----------|---------|
| `HeroHeader` | Gallery + Name + Badges + CTAs (per entity) |
| `TabNavigation` | Sticky tabs navigation |
| `OverviewSection` | About + Key Highlights table |
| `ReviewsSection` | Star ratings + category breakdown + reviews list |
| `GallerySection` | Image grid with lightbox + category tabs |
| `FAQSection` | Accordion-style FAQ |
| `ContactSidebar` | Phone, Email, Website, Map |
| `QuickFactsSidebar` | Quick info cards |
| `SimilarEntities` | Similar colleges/schools/coaching sidebar |
| `FilterSidebar` | Dynamic filters based on entity type |
| `ListingCard` | Entity card for listing pages |
| `CompareModule` | Side-by-side comparison |
| `SearchBar` | Auto-suggest search across all entities |
| `BreadcrumbNav` | Dynamic breadcrumbs |
| `StickyApplyBar` | Bottom bar with CTA on mobile |
| `ShareWidget` | Share via WhatsApp, FB, Twitter, Link |
| `BrochureDownload` | Download brochure modal |

---

## 📊 Compare Feature (Shiksha-Style)

```
┌────────────────────────────────────────────────────────┐
│  COMPARE COLLEGES (up to 4)                            │
│                                                        │
│  ┌───────────┬───────────┬───────────┬───────────┐    │
│  │  IIT Delhi│  IIT Bom  │  BITS     │  + Add    │    │
│  │  ⭐ 4.5   │  ⭐ 4.6   │  ⭐ 4.3   │  College  │    │
│  ├───────────┼───────────┼───────────┼───────────┤    │
│  │ Est. 1961 │ Est. 1958 │ Est. 1964 │           │    │
│  │ Govt      │ Govt      │ Deemed    │           │    │
│  │ NAAC A++  │ NAAC A++  │ NAAC A   │           │    │
│  │ NIRF #2   │ NIRF #1   │ NIRF #25  │           │    │
│  ├───────────┼───────────┼───────────┤           │    │
│  │ FEES      │           │           │           │    │
│  │ ₹2.2L/yr  │ ₹2L/yr   │ ₹5L/yr   │           │    │
│  ├───────────┼───────────┼───────────┤           │    │
│  │ PLACEMENT │           │           │           │    │
│  │ Avg ₹16L  │ Avg ₹18L  │ Avg ₹12L  │           │    │
│  │ High ₹2.5C│ High ₹3C  │ High ₹1C  │           │    │
│  ├───────────┼───────────┼───────────┤           │    │
│  │ REVIEWS   │           │           │           │    │
│  │ 1250      │ 1800      │ 900       │           │    │
│  └───────────┴───────────┴───────────┴───────────┘    │
└────────────────────────────────────────────────────────┘
```

---

## 🔍 Search System

```
Search Architecture:
┌──────────────────────────────────────────────┐
│  [🔍 Search colleges, schools, coaching...]  │
│                                              │
│  Auto-suggestions as user types:             │
│                                              │
│  COLLEGES                                    │
│  ├── IIT Delhi — Engineering, New Delhi      │
│  ├── IIT Bombay — Engineering, Mumbai        │
│                                              │
│  SCHOOLS                                     │
│  ├── DPS, Dehradun — CBSE, Dehradun          │
│                                              │
│  COACHING                                    │
│  ├── Allen Career Institute — JEE/NEET, Kota │
│                                              │
│  STREAMS                                     │
│  ├── Engineering Colleges                    │
│  ├── Medical Colleges                        │
│                                              │
│  CITIES                                      │
│  ├── Colleges in Pune                        │
│  ├── Schools in Delhi                        │
│                                              │
│  EXAMS                                       │
│  ├── JEE Main 2026                           │
│  ├── NEET 2026                               │
└──────────────────────────────────────────────┘
```

---

## 🗂️ Admin Panel Structure

```
ADMIN DASHBOARD
├── Dashboard (Overview stats)
│
├── Colleges Management
│   ├── List / Search / Filter
│   ├── Add New College
│   │   ├── Step 1: Basic Info (Name, Stream, City, Ownership)
│   │   ├── Step 2: Academic Details (Approvals, Rankings, NAAC)
│   │   ├── Step 3: Programs & Courses (with Fees)
│   │   ├── Step 4: Admission Details
│   │   ├── Step 5: Placement Data
│   │   ├── Step 6: Cut-Off Data
│   │   ├── Step 7: Hostel & Facilities
│   │   ├── Step 8: Scholarship Info
│   │   ├── Step 9: Media Gallery
│   │   ├── Step 10: Contact & Location
│   │   ├── Step 11: FAQ
│   │   └── Step 12: SEO Settings
│   ├── Edit College
│   ├── Bulk Import (Excel)
│   └── Manage Reviews
│
├── Universities Management (same as Colleges)
│
├── Schools Management
│   ├── Add New School
│   │   ├── Step 1: Basic Info (Name, Board, Medium, Gender)
│   │   ├── Step 2: Fee Structure (Class-wise)
│   │   ├── Step 3: Admission Details
│   │   ├── Step 4: Facilities
│   │   ├── Step 5: Results & Achievements
│   │   ├── Step 6: Extra-Curricular
│   │   ├── Step 7: Media Gallery
│   │   ├── Step 8: Contact & Location
│   │   └── Step 9: SEO Settings
│   └── Manage Reviews
│
├── Coaching Centers Management
│   ├── Add New Coaching Center
│   │   ├── Step 1: Basic Info (Name, Exam Focus)
│   │   ├── Step 2: Courses & Fees
│   │   ├── Step 3: Faculty Profiles
│   │   ├── Step 4: Results & Toppers
│   │   ├── Step 5: Branches
│   │   ├── Step 6: Media Gallery
│   │   ├── Step 7: Contact
│   │   └── Step 8: SEO Settings
│   └── Manage Reviews
│
├── Libraries Management
│   ├── Add New Library
│   │   ├── Step 1: Basic Info
│   │   ├── Step 2: Membership Plans
│   │   ├── Step 3: Collection Details
│   │   ├── Step 4: Facilities & Timing
│   │   ├── Step 5: Media Gallery
│   │   ├── Step 6: Contact & Location
│   │   └── Step 7: SEO Settings
│   └── Manage Reviews
│
├── Master Data
│   ├── Streams Management
│   ├── Courses Management
│   ├── Specializations Management
│   ├── Cities & States Management
│   ├── Exams Management
│   └── Filter Configuration
│
├── Content
│   ├── News & Articles
│   ├── Exam Notifications
│   └── Static Pages
│
├── Reviews Management
│   ├── Pending Approval
│   ├── Approved
│   ├── Reported / Spam
│   └── Respond to Reviews
│
├── Reports & Analytics
│   ├── Traffic by Entity Type
│   ├── Top Searched Colleges / Schools
│   ├── City-wise Stats
│   └── User Engagement
│
└── Settings
    ├── Users & Roles
    ├── SEO Defaults
    ├── Homepage Configuration
    └── Email Templates
```

---

## 📱 Mobile Responsive Considerations

| Feature | Mobile Adaptation |
|---------|-------------------|
| Gallery | Swipeable carousel |
| Tab Navigation | Horizontal scroll tabs |
| Filter Sidebar | Bottom sheet / Drawer |
| Compare | Horizontal scroll table |
| Sticky CTA | Bottom fixed bar (Apply Now / Call) |
| Search | Full-screen overlay |
| Review Form | Bottom sheet modal |

---

## 🔄 Feature Roadmap (Priority Order)

| Phase | Features | Priority |
|-------|----------|----------|
| **Phase 1** | Complete College detail page (add Admission, Placement, Cut-Off, Scholarship sections) | 🔴 High |
| **Phase 1** | Enhance existing data model with new fields (placements, cut-off, admission, scholarship) | 🔴 High |
| **Phase 1** | Compare feature (up to 4 colleges) | 🟡 Medium |
| **Phase 2** | Schools module (full CRUD + detail page) | 🔴 High |
| **Phase 2** | Coaching Centers module (full CRUD + detail page) | 🔴 High |
| **Phase 2** | Enhanced search with auto-suggest | 🟡 Medium |
| **Phase 3** | Libraries module | 🟡 Medium |
| **Phase 3** | Exams / Notifications section | 🟡 Medium |
| **Phase 3** | News & Articles CMS | 🟡 Medium |
| **Phase 4** | User accounts (save, compare, review) | 🟢 Low |
| **Phase 4** | Study Abroad Consultants | 🟢 Low |
| **Phase 4** | Skill / Vocational Institutes | 🟢 Low |
| **Phase 4** | Analytics dashboard | 🟢 Low |

---

> **This document is the structural blueprint only — no code, no implementation details.**
> **Next step**: Pick a phase and start building component by component.
