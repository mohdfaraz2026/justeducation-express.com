# Admin Filter Management System

## Filter Configuration Structure

### Filter Definition
```javascript
{
  filterId: "city",
  displayName: "City",
  type: "checkbox",
  options: [
    { value: "Pune", count: 150 },
    { value: "Mumbai", count: 200 },
    { value: "Bangalore", count: 180 }
  ],
  config: {
    showSearch: true,
    multiSelect: true,
    order: 2
  },
  visibility: {
    streams: ["engineering", "medical", "management"],
    pages: ["filter"]
  },
  isActive: true
}
```

## Available Filter Types

### 1. Checkbox Filter
**Used for**: City, Courses, Ownership, Approval  
**Multi-select**: Yes  
**UI**: Checkbox list with counts

```javascript
{
  filterId: "city",
  type: "checkbox",
  config: {
    showSearch: true,
    multiSelect: true,
    maxSelections: null
  }
}
```

### 2. Radio Filter
**Used for**: Rating  
**Multi-select**: No  
**UI**: Radio buttons (single selection)

```javascript
{
  filterId: "rating",
  type: "radio",
  options: [
    { value: "5 Star Rating" },
    { value: "4+ Star Rating" },
    { value: "3+ Star Rating" }
  ]
}
```

### 3. Select Dropdown
**Used for**: State, Specialisation  
**Multi-select**: No  
**UI**: Dropdown with search

```javascript
{
  filterId: "state",
  type: "select",
  config: {
    showSearch: true,
    placeholder: "Select State"
  }
}
```

### 4. Range Filter
**Used for**: Fees  
**Multi-select**: No  
**UI**: Range slider or checkbox ranges

```javascript
{
  filterId: "fees",
  type: "range",
  options: [
    { value: "0-50000", label: "Under ₹50k" },
    { value: "50000-100000", label: "₹50k - ₹1L" },
    { value: "100000-200000", label: "₹1L - ₹2L" },
    { value: "500000+", label: "Above ₹5L" }
  ]
}
```

## Filter Dependencies

### Stream → Course Filter
```javascript
// When stream = "engineering"
{
  filterId: "courses",
  options: [
    { 
      value: "BE / B.Tech",
      metadata: { streamId: "engineering" }
    },
    { 
      value: "M.Tech",
      metadata: { streamId: "engineering" }
    }
  ]
}
```

### Course → Specialisation Filter
```javascript
// When course = "BE / B.Tech"
{
  filterId: "specialisation",
  options: [
    { 
      value: "Computer Science Engineering",
      metadata: { courseId: "btech" }
    },
    { 
      value: "Information Technology",
      metadata: { courseId: "btech" }
    }
  ]
}
```

## Admin UI Components

### FilterForm Component
**Location**: `/admin/src/features/filters/components/FilterForm.jsx`

Fields:
- Filter ID (slug)
- Display Name
- Type (checkbox/radio/select/range)
- Options (dynamic array)
- Search enabled
- Multi-select enabled
- Display order
- Visibility rules
- Active status

### FilterList Component
**Location**: `/admin/src/features/filters/components/FilterList.jsx`

Features:
- View all filters
- Enable/disable filters
- Reorder filters (drag-drop)
- Edit filter configuration
- Add new options
- Delete filters

### OptionManager Component
**Location**: `/admin/src/features/filters/components/OptionManager.jsx`

Features:
- Add/remove options
- Edit option values
- Set metadata (stream/course association)
- Bulk import options
- Set display counts

## API Endpoints

### Get Active Filters
```
GET /api/filters/active
Response: All active filters with options
```

### Get Filter by ID
```
GET /api/filters/:filterId
Response: Single filter configuration
```

### Create Filter
```
POST /api/filters
Body: Filter configuration object
```

### Update Filter
```
PUT /api/filters/:filterId
Body: Updated filter configuration
```

### Add Filter Option
```
POST /api/filters/:filterId/options
Body: { value, label, metadata }
```

### Reorder Filters
```
PATCH /api/filters/reorder
Body: [{ filterId, order }]
```

### Toggle Filter Status
```
PATCH /api/filters/:filterId/toggle
Body: { isActive: true/false }
```

## Default Filters Configuration

### Primary Filters (Always Visible)
1. **Stream** - Hidden (from URL)
2. **City** - Checkbox, search enabled
3. **Courses** - Checkbox, stream-filtered
4. **State** - Select dropdown

### Secondary Filters
5. **Specialisation** - Select, course-filtered
6. **Ownership** - Checkbox
7. **Approval** - Checkbox
8. **Rating** - Radio
9. **Fees** - Range/Checkbox

## Filter Option Auto-Population

### From Database Query
```javascript
// Auto-populate city options
db.colleges.distinct("location.city")

// Auto-populate courses for stream
db.courses.find({ streamId: "engineering" })

// Auto-populate specializations
db.courses.findOne({ courseId: "btech" }).specializations
```

### With Counts
```javascript
// City with college counts
db.colleges.aggregate([
  { $group: { _id: "$location.city", count: { $sum: 1 } } }
])
```

## Validation Rules

```javascript
{
  filterId: {
    required: true,
    unique: true,
    pattern: /^[a-z-]+$/
  },
  displayName: {
    required: true,
    maxLength: 50
  },
  type: {
    required: true,
    enum: ["checkbox", "radio", "select", "range", "text"]
  },
  options: {
    type: Array,
    minLength: 1
  }
}
```

## Frontend Integration

### Filter State Management
```javascript
// Admin stores filter configs
const [filterConfigs, setFilterConfigs] = useState([])

// Fetch from API
useEffect(() => {
  fetch('/api/filters/active')
    .then(res => res.json())
    .then(data => setFilterConfigs(data))
}, [])
```

### Dynamic Form Rendering
```javascript
// Render based on filter type
{filterConfigs.map(filter => {
  switch(filter.type) {
    case 'checkbox':
      return <CheckboxFilter {...filter} />
    case 'radio':
      return <RadioFilter {...filter} />
    case 'select':
      return <SelectFilter {...filter} />
  }
})}
```
