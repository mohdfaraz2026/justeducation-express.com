# 01 — Architecture: How Everything Interlinks

## The 3-Application System

```
┌──────────────────┐          ┌──────────────────┐          ┌──────────────────┐
│   FRONTEND       │          │   BACKEND API    │          │   MONGODB        │
│   React App      │  Axios   │   Express Server │ Mongoose │   Database       │
│   Port 5173      │ ───────▶ │   Port 5000      │ ───────▶ │   Port 27017     │
│                  │ ◀─────── │                  │ ◀─────── │                  │
│   Public website │   JSON   │   REST API       │   BSON   │   Collections    │
└──────────────────┘          └──────────────────┘          └──────────────────┘
                                      ▲
┌──────────────────┐                  │
│   ADMIN PANEL    │                  │ Same API endpoints
│   React App      │ ─────────────────┘ (with auth middleware)
│   Port 5174      │
│                  │
│   Dashboard CMS  │
└──────────────────┘
```

**Key Point**: Frontend and Admin are TWO separate React apps that hit the SAME backend API. The only difference is Admin sends a JWT token in headers for authenticated routes (create/update/delete).

---

## Data Flow — How a Feature Works End-to-End

### Example: "User views a college detail page"

```
1. User visits: /college/iit-delhi
2. React Router matches: <Route path="college/:slug" element={<CollegeDetails />} />
3. CollegeDetails.jsx mounts → calls useCollege(slug) hook
4. useCollege hook calls: collegeService.getBySlug('iit-delhi')
5. collegeService sends: GET http://localhost:5000/api/colleges/iit-delhi
6. Express router matches: router.get('/:slug', collegeController.getBySlug)
7. Controller queries: College.findOne({ slug }).populate('streamId cityId stateId')
8. Also fetches: CollegeProgram.find({ collegeId }).populate('courseId specializationIds')
9. Also fetches: Review.find({ entityType: 'College', entityId })
10. Returns JSON: { success: true, data: { college, programs, reviews } }
11. React renders: HeroHeader → TabNav → Overview → Courses → Admissions → Placements → Reviews → FAQ
```

### Example: "Admin creates a new school"

```
1. Admin navigates to: /schools/new
2. SchoolForm.jsx renders MultiStepForm with 9 steps
3. Admin fills each step (BasicInfo → Fees → Admission → Facilities → ...)
4. On submit: schoolService.create(formData) with JWT in headers
5. POST http://localhost:5000/api/schools (Authorization: Bearer <token>)
6. Express auth middleware verifies JWT
7. Controller validates + auto-generates slug + creates School document
8. Returns: { success: true, data: newSchool }
9. Admin redirected to /schools list
10. Frontend can now display the school at: /school/dps-dehradun
```

---

## Service Layer Pattern

Both Frontend and Admin use identical service layer structure:

```
// services/api.js — Shared Axios instance (one file)
import axios from 'axios';
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});
// Admin adds interceptor to attach JWT token automatically
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('adminToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});
export default api;
```

```
// services/collegeService.js — One service per entity
import api from './api';
export const collegeService = {
    getAll: (params) => api.get('/colleges', { params }),
    getBySlug: (slug) => api.get(`/colleges/${slug}`),
    create: (data) => api.post('/colleges', data),       // Admin only
    update: (id, data) => api.put(`/colleges/${id}`, data),  // Admin only
    delete: (id) => api.delete(`/colleges/${id}`)            // Admin only
};

// Same pattern for: schoolService, coachingService, libraryService, reviewService, searchService
```

---

## Entity Config System — How Shared Components Know What to Render

Instead of building separate components for each entity, we define a CONFIG per entity type and pass it to shared components:

```
// config/entityConfig.js
export const ENTITY_CONFIGS = {
    college: {
        key: 'college',
        apiPath: '/colleges',
        detailRoute: '/college',
        listingRoute: '/colleges',
        label: 'College',
        pluralLabel: 'Colleges',
        icon: '🎓',
        color: '#2563EB',
        ratingCategories: [
            { key: 'academics', label: 'Academics', icon: '📚' },
            { key: 'faculty', label: 'Faculty', icon: '👨‍🏫' },
            { key: 'infrastructure', label: 'Infrastructure', icon: '🏛️' },
            { key: 'placements', label: 'Placements', icon: '💼' },
            { key: 'campusLife', label: 'Campus Life', icon: '🎉' },
            { key: 'valueForMoney', label: 'Value for Money', icon: '💰' }
        ],
        filterConfig: [
            { key: 'streamId', label: 'Stream', type: 'select', apiSource: '/streams' },
            { key: 'courseId', label: 'Course', type: 'select', dependsOn: 'streamId', apiSource: '/courses' },
            { key: 'cityId', label: 'City', type: 'select', apiSource: '/cities' },
            { key: 'stateId', label: 'State', type: 'select', apiSource: '/states' },
            { key: 'ownership', label: 'Ownership', type: 'checkbox', options: ['Government', 'Private', 'Autonomous'] },
            { key: 'approvals', label: 'Approvals', type: 'checkbox', options: ['AICTE', 'UGC', 'NBA'] },
            { key: 'feesRange', label: 'Fees Range', type: 'range', min: 0, max: 2500000 },
            { key: 'rating', label: 'Min Rating', type: 'range', min: 0, max: 5, step: 0.5 }
        ],
        tabConfig: [
            { key: 'overview', label: 'Overview', icon: 'Info' },
            { key: 'courses', label: 'Courses & Fees', icon: 'BookOpen' },
            { key: 'admissions', label: 'Admissions', icon: 'FileText' },
            { key: 'placements', label: 'Placements', icon: 'Briefcase' },
            { key: 'cutoff', label: 'Cut-Off', icon: 'BarChart' },
            { key: 'scholarships', label: 'Scholarships', icon: 'Award' },
            { key: 'hostel', label: 'Hostel', icon: 'Home' },
            { key: 'reviews', label: 'Reviews', icon: 'Star' },
            { key: 'gallery', label: 'Gallery', icon: 'Image' },
            { key: 'faq', label: 'FAQ', icon: 'HelpCircle' }
        ],
        cardFields: ['ownership', 'city', 'rating', 'approvals', 'feesRange', 'placementPercent'],
        sidebarFields: ['phone', 'email', 'website', 'address', 'established', 'ownership', 'approvals']
    },
    school: { /* ... defined in 12-frontend-school.md */ },
    coaching: { /* ... defined in 13-frontend-coaching.md */ },
    library: { /* ... defined in 14-frontend-library.md */ }
};
```

**How components USE the config:**
- `<EntityHeroHeader entity={data} config={config} />` → Knows what badges/colors to show
- `<EntityTabNavigation config={config} />` → Renders the right tabs
- `<ReviewsSection config={config} />` → Shows correct rating categories
- `<DynamicFilterSidebar config={config} />` → Renders correct filters
- `<EntityListCard entity={item} config={config} />` → Shows correct card fields

---

## Upload/Storage Architecture

```
Backend file structure:
backend/storage/
├── colleges/       → College images (logo, gallery, cover)
├── schools/        → School images
├── coaching/       → Coaching center images
├── libraries/      → Library images
└── reviews/        → Review author photos (if any)

Upload endpoint:  POST /api/upload/{entityType}  (uses multer)
Access URL:       http://localhost:5000/storage/{entityType}/{filename}
CORS:             Configured to allow cross-origin access
```

---

## Standard API Response Contract

Every single API endpoint returns this shape:

```json
{
    "success": true,
    "message": "Colleges fetched successfully",
    "data": { ... },
    "pagination": {
        "page": 1,
        "limit": 20,
        "total": 245,
        "totalPages": 13
    }
}
```

Error responses:
```json
{
    "success": false,
    "message": "College not found",
    "error": "NOT_FOUND"
}
```

---

## Authentication Flow (Admin Only)

```
1. Admin visits /login → enters email + password
2. POST /api/admin/login → bcrypt.compare(password, hashed)
3. Returns: { token: JWT, admin: { name, email, role } }
4. Token stored in localStorage
5. Axios interceptor attaches token to ALL subsequent requests
6. Backend auth middleware verifies token on protected routes (POST/PUT/DELETE)
7. Frontend (public site) NEVER needs authentication — all GET routes are public
```
