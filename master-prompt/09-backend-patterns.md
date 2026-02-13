# 09 — Backend Patterns: Controller Factory, Middleware, Utils

> This file defines the REUSABLE backend patterns. Build these ONCE, then every entity controller is ~20 lines.

---

## 1. Base Controller Factory — `controllers/baseController.js`

**Purpose**: One factory function that generates complete CRUD operations for ANY Mongoose model.

```
createCRUD(Model, entityName, options) → Returns { getAll, getBySlug, getById, create, update, delete }

Parameters:
  - Model: Mongoose model (College, School, etc.)
  - entityName: String for messages ("College", "School")
  - options: {
      populateFields: ['streamId', 'cityId', 'stateId'],  // What to populate on getAll
      populateDetailFields: ['streamId', 'cityId', 'stateId'],  // What to populate on getBySlug
      searchFields: ['name', 'description'],  // Full-text search fields
      defaultSort: '-rating.overall',  // Default sort
      filterMap: {  // Maps query params to Mongoose query conditions
          'ownership': { field: 'ownership', type: 'exact' },
          'board': { field: 'board', type: 'exact' },
          'minRating': { field: 'rating.overall', type: 'gte' },
          'maxFees': { field: 'feeStructure.0.annualFee', type: 'lte' },
          'approvals': { field: 'approvals', type: 'in' },  // comma-separated → $in
      }
  }

getAll behavior:
  1. Extract page, limit, sort, order, search from req.query
  2. Build filter object from remaining query params using filterMap
  3. If search exists → add $text: { $search: searchTerm }
  4. Query: Model.find(filter).populate(populateFields).sort(sortObj).skip((page-1)*limit).limit(limit)
  5. Count: Model.countDocuments(filter)
  6. Return sendSuccess(res, data, pagination)

getBySlug behavior:
  1. Find by slug: Model.findOne({ slug: req.params.slug, 'status.isActive': true })
  2. Populate all detail fields
  3. Return sendSuccess(res, data)

create behavior:
  1. Auto-generate slug from req.body.name using slugify utility
  2. Create document: Model.create(req.body)
  3. Return sendSuccess(res, newDoc, 201)

update behavior:
  1. Find by ID: Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  2. Return sendSuccess(res, updatedDoc)

delete behavior:
  1. Find by ID: Model.findByIdAndDelete(req.params.id)  OR soft delete
  2. Return sendSuccess(res, null, 'Deleted')
```

### Entity Controller Example (School — extends factory)

```
// controllers/schoolController.js
const School = require('../models/School');
const { createCRUD } = require('./baseController');

const baseOps = createCRUD(School, 'School', {
    populateFields: ['cityId', 'stateId'],
    searchFields: ['name', 'description'],
    defaultSort: '-rating.overall',
    filterMap: {
        board: { field: 'board', type: 'exact' },
        medium: { field: 'medium', type: 'exact' },
        gender: { field: 'gender', type: 'exact' },
        ownership: { field: 'ownership', type: 'exact' },
        cityId: { field: 'cityId', type: 'exact' },
        stateId: { field: 'stateId', type: 'exact' },
        minRating: { field: 'rating.overall', type: 'gte' },
        hasHostel: { field: 'facilities.hostel', type: 'boolean' },
    }
});

// Override or add school-specific logic if needed
module.exports = { ...baseOps };
```

**Result**: Each entity controller is 15-25 lines, not 200+.

---

## 2. Route Pattern — `routes/{entity}Routes.js`

All route files follow the SAME structure:

```
const express = require('express');
const router = express.Router();
const controller = require('../controllers/{entity}Controller');
const { protect } = require('../middleware/auth');

// Public routes (no auth)
router.get('/', controller.getAll);
router.get('/:slug', controller.getBySlug);

// Protected routes (admin auth required)
router.post('/', protect, controller.create);
router.put('/:id', protect, controller.update);
router.delete('/:id', protect, controller.delete);

module.exports = router;
```

---

## 3. Response Helpers — `utils/response.js`

```
sendSuccess(res, data, message, statusCode, pagination)
  → { success: true, message, data, pagination }

sendError(res, statusCode, message, error)
  → { success: false, message, error }
```

Every controller uses these instead of raw `res.json()`.

---

## 4. Slug Utility — `utils/slug.js`

```
generateSlug(name)
  → "IIT Delhi" → "iit-delhi"
  → Converts to lowercase, replaces spaces/special chars with hyphens
  → Removes consecutive hyphens

ensureUniqueSlug(Model, slug)
  → If "iit-delhi" exists → returns "iit-delhi-2"
  → Checks database for existing slugs and appends number if duplicate
```

Called automatically in the `create` handler of baseController.

---

## 5. Query Builder — `utils/queryBuilder.js`

```
buildFilterQuery(queryParams, filterMap)
  → Takes req.query params and filterMap config
  → Returns Mongoose filter object

Example:
  Input: { board: 'CBSE', minRating: '4', approvals: 'AICTE,UGC' }
  Output: { board: 'CBSE', 'rating.overall': { $gte: 4 }, approvals: { $in: ['AICTE', 'UGC'] } }

Filter types:
  - 'exact': field === value
  - 'in': field $in [comma-separated values]
  - 'gte': field >= value
  - 'lte': field <= value
  - 'boolean': field === (value === 'true')
  - 'regex': field matches regex (for partial text search)
```

---

## 6. Auth Middleware — `middleware/auth.js`

```
protect(req, res, next)
  1. Extract token from: Authorization: Bearer <token>
  2. Verify: jwt.verify(token, JWT_SECRET)
  3. Find admin: Admin.findById(decoded.id)
  4. Attach: req.admin = admin
  5. Call next()
  6. If invalid → sendError(res, 401, 'Not authorized')
```

---

## 7. Error Handler — `middleware/errorHandler.js`

```
errorHandler(err, req, res, next)
  → Catches all unhandled errors
  → Mongoose validation error → 400 + formatted field errors
  → Mongoose duplicate key error → 400 + "already exists"
  → Mongoose cast error → 400 + "invalid ID"
  → JWT errors → 401
  → Everything else → 500 + generic message
```

---

## 8. Seeder Pattern — `seeders/{entity}Seeder.js`

Each seeder:
1. Connects to database
2. Clears existing data for that entity (optional)
3. Inserts 10+ realistic records with ALL fields populated
4. Logs results
5. Disconnects

```
Script:  node src/seeders/seedSchools.js
Add to package.json: "seed-schools": "node src/seeders/seedSchools.js"

Seeder data should include REALISTIC Indian institutions:
  - Colleges: IIT Delhi, IIT Bombay, BITS Pilani, VIT, SRM, DTU
  - Schools: DPS Dehradun, KV No.1, Ryan International, Modern School
  - Coaching: Allen Kota, FIITJEE Delhi, Aakash, Resonance, Unacademy
  - Libraries: Delhi Public Library, British Council, State Libraries
```

---

## 9. Validation Middleware — `middleware/validate.js`

```
Using express-validator:
  - validateCollege: [
      body('name').notEmpty().trim(),
      body('streamId').isMongoId(),
      body('cityId').isMongoId(),
      body('ownership').isIn(['Government', 'Private', 'Autonomous']),
      ...
  ]

Applied in routes:
  router.post('/', protect, validateCollege, controller.create);
```
