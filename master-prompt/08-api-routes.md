# 08 — Complete API Routes Map

> Every single API endpoint the backend will serve, with HTTP method, path, query params, request body, and response shape.

---

## Existing Routes (✅ Keep & Enhance)

### Streams
```
GET    /api/streams                    → All active streams
       Response: { success, data: [{ name, slug, icon, description, color, totalColleges }] }

GET    /api/streams/:slug              → Single stream with its courses
       Response: { success, data: { stream, courses: [...] } }
```

### Courses
```
GET    /api/courses                    → All courses (optionally filtered)
       Query: ?streamId=xxx&level=undergraduate&isActive=true
       Response: { success, data: [...], pagination }

GET    /api/courses/:slug              → Single course detail
       Response: { success, data: { name, fullName, duration, eligibility, ... } }
```

### States & Cities
```
GET    /api/states                     → All states
GET    /api/cities                     → All cities
       Query: ?stateId=xxx            → Filter cities by state
```

### Upload
```
POST   /api/upload/college             → Upload college image (multer)
       Body: FormData with 'image' field
       Response: { success, data: { url: '/storage/colleges/filename.jpg' } }

POST   /api/upload/school              → 🆕 Upload school image
POST   /api/upload/coaching            → 🆕 Upload coaching image
POST   /api/upload/library             → 🆕 Upload library image
```

### Admin Auth
```
POST   /api/admin/login                → Admin JWT login
       Body: { email, password }
       Response: { success, data: { token, admin: { name, email, role } } }
```

### Health
```
GET    /api/health                     → Server health check
       Response: { status: 'ok', uptime, env }
```

---

## College Routes (✅ Enhance)

```
GET    /api/colleges
       Query Params:
           page=1              → Page number (default: 1)
           limit=20            → Items per page (default: 20)
           sort=rating.overall → Sort field (default: createdAt)
           order=desc          → Sort order: asc/desc
           search=keyword      → Text search in name, description
           streamId=xxx        → Filter by stream
           courseId=xxx         → Filter by course (via CollegeProgram)
           cityId=xxx          → Filter by city
           stateId=xxx         → Filter by state
           ownership=Government → Filter by ownership
           institutionType=College → Filter College vs University
           minFees=0           → Min fee range
           maxFees=500000      → Max fee range
           minRating=3         → Min overall rating
           approvals=AICTE,UGC → Filter by approvals (comma-separated)
           naacGrade=A++,A+    → Filter by NAAC grade
           hasHostel=true      → Filter by hostel availability
           isFeatured=true     → Featured only
       Response: { success, data: [...], pagination: { page, limit, total, totalPages } }

GET    /api/colleges/:slug
       → Full college detail with populated refs
       Response: {
           success, data: {
               college: { ...allFields, streamId: { name, slug }, cityId: { name }, stateId: { name } },
               programs: [{ courseId: { name, slug }, specializationIds: [...], fees, ... }],
               reviews: { stats: { avg, total, distribution }, recent: [...] },
               similarColleges: [{ name, slug, rating, city }]
           }
       }

POST   /api/colleges                   → Create (admin auth required)
       Headers: Authorization: Bearer <token>
       Body: { name, streamId, cityId, stateId, ownership, ... all fields }
       Response: { success, data: newCollege }

PUT    /api/colleges/:id               → Update (admin auth required)
       Headers: Authorization: Bearer <token>
       Body: { ...fieldsToUpdate }
       Response: { success, data: updatedCollege }

DELETE /api/colleges/:id               → Delete (admin auth required)
       Headers: Authorization: Bearer <token>
       Response: { success, message: 'College deleted' }
```

---

## School Routes 🆕

```
GET    /api/schools
       Query Params:
           page, limit, sort, order, search (standard)
           board=CBSE           → Filter by board
           medium=English       → Filter by medium
           gender=Co-Ed         → Filter by gender
           schoolType=Boarding  → Filter by type
           cityId=xxx           → Filter by city
           stateId=xxx          → Filter by state
           ownership=Private    → Filter by ownership
           minFees=0            → Min annual fee
           maxFees=300000       → Max annual fee
           minRating=3          → Min rating
           hasHostel=true       → Hostel available
           hasTransport=true    → Transport available
       Response: { success, data: [...], pagination }

GET    /api/schools/:slug          → Full detail
POST   /api/schools                → Create (admin auth)
PUT    /api/schools/:id            → Update (admin auth)
DELETE /api/schools/:id            → Delete (admin auth)
```

---

## Coaching Routes 🆕

```
GET    /api/coaching
       Query Params:
           page, limit, sort, order, search (standard)
           examFocus=JEE,NEET   → Filter by target exams (comma-separated)
           classMode=Offline    → Filter: Offline/Online/Hybrid
           cityId=xxx
           stateId=xxx
           minFees=0
           maxFees=500000
           minRating=3
       Response: { success, data: [...], pagination }

GET    /api/coaching/:slug         → Full detail
POST   /api/coaching               → Create (admin auth)
PUT    /api/coaching/:id           → Update (admin auth)
DELETE /api/coaching/:id           → Delete (admin auth)
```

---

## Library Routes 🆕

```
GET    /api/libraries
       Query Params:
           page, limit, sort, order, search (standard)
           type=Public           → Filter by library type
           cityId=xxx
           stateId=xxx
           minRating=3
           hasWifi=true
           hasStudyRoom=true
       Response: { success, data: [...], pagination }

GET    /api/libraries/:slug        → Full detail
POST   /api/libraries              → Create (admin auth)
PUT    /api/libraries/:id          → Update (admin auth)
DELETE /api/libraries/:id          → Delete (admin auth)
```

---

## Review Routes 🆕 (Polymorphic)

```
── PUBLIC ROUTES ──

GET    /api/reviews/:entityType/:entityId
       → Get approved reviews for any entity
       Params: entityType = college/school/coaching/library
       Query: page=1&limit=10&sort=createdAt&order=desc
       Response: {
           success, data: {
               stats: { average: 4.2, total: 156, distribution: { 5: 80, 4: 45, 3: 20, 2: 8, 1: 3 } },
               categoryAverages: { academics: 4.3, faculty: 4.1, ... },
               reviews: [{ author, ratings, review, helpful, createdAt }]
           },
           pagination
       }

POST   /api/reviews/:entityType/:entityId
       → Submit new review (public — no auth needed)
       Body: { ratings: { overall, academics, ... }, review: { title, content, pros, cons }, author: { name, email, role, course, batch } }
       Response: { success, message: 'Review submitted for approval' }

PUT    /api/reviews/:id/helpful
       → Mark review as helpful (increment count)
       Response: { success, data: { helpfulCount: 15 } }

── ADMIN ROUTES ──

GET    /api/admin/reviews/pending     → Pending reviews (admin auth)
GET    /api/admin/reviews/reported    → Reported reviews (admin auth)
PUT    /api/admin/reviews/:id/approve → Approve review (admin auth)
PUT    /api/admin/reviews/:id/reject  → Reject review (admin auth)
DELETE /api/admin/reviews/:id         → Delete review (admin auth)
```

---

## Search Routes 🆕

```
GET    /api/search/suggest
       Query: q=iit
       → Returns grouped suggestions (max 5 per type)
       Response: {
           success, data: {
               colleges: [{ name, slug, city }],
               schools: [{ name, slug, city }],
               coaching: [{ name, slug, city }],
               libraries: [{ name, slug, city }],
               streams: [{ name, slug }],
               courses: [{ name, slug }]
           }
       }

GET    /api/search
       Query: q=engineering&type=college&page=1&limit=20
       → Full search with pagination (type is optional — searches all if omitted)
       Response: { success, data: [...], pagination }
```

---

## Compare Routes 🆕

```
GET    /api/compare
       Query: type=college&ids=id1,id2,id3
       → Returns full data for up to 4 entities side-by-side
       Response: { success, data: [{ fullEntity1 }, { fullEntity2 }, { fullEntity3 }] }
```

---

## Homepage Routes 🆕

```
GET    /api/homepage/featured
       → Returns featured entities + stats for homepage
       Response: {
           success, data: {
               stats: { totalColleges, totalSchools, totalCoaching, totalLibraries, totalReviews },
               featuredColleges: [...top 6],
               featuredSchools: [...top 6],
               featuredCoaching: [...top 6],
               topStreams: [...],
               topCities: [...]
           }
       }
```

---

## Route Mounting in server.js

```javascript
// server.js — mount order
app.use('/api/streams', streamRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/colleges', collegeRoutes);
app.use('/api/schools', schoolRoutes);           // 🆕
app.use('/api/coaching', coachingRoutes);         // 🆕
app.use('/api/libraries', libraryRoutes);         // 🆕
app.use('/api/reviews', reviewRoutes);            // 🆕
app.use('/api/search', searchRoutes);             // 🆕
app.use('/api/compare', compareRoutes);           // 🆕
app.use('/api/homepage', homepageRoutes);         // 🆕
app.use('/api/states', stateRoutes);
app.use('/api/cities', cityRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/admin', adminRoutes);
```
