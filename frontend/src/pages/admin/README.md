# Admin Panel - Just Education

## Overview
The admin panel allows authorized users to manage educational streams dynamically through a web interface.

## Features
- 🔐 Secure JWT-based authentication
- 📊 Dashboard with statistics
- ✏️ Create, Read, Update, Delete streams
- 🖼️ Image URL management
- ✅ Active/Inactive status toggle
- 📱 Fully responsive design

## Access
Navigate to: `http://localhost:5173/admin/login`

Or click the **Admin** link in the header navigation.

## Default Credentials
You need to create an admin account first via the backend API:

```bash
POST http://localhost:5000/api/admin/register
Content-Type: application/json

{
  "username": "admin",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "super-admin"
}
```

## Usage

### 1. Login
- Navigate to `/admin/login`
- Enter your email and password
- Click "Login"
- You'll be redirected to the dashboard

### 2. View Streams
- Dashboard shows all streams in a table
- See total streams, active streams, and total colleges
- View stream details including image, name, and status

### 3. Create Stream
- Click "+ Add New Stream" button
- Fill in the form:
  - **Stream ID**: Unique identifier (e.g., "engineering")
  - **Stream Name**: Display name (e.g., "Engineering")
  - **Total Colleges**: Number of colleges
  - **Color**: Tailwind gradient classes
  - **Image URL**: Full URL to stream image
  - **Description**: Brief description
  - **Active**: Check to make stream visible
- Click "Create Stream"

### 4. Edit Stream
- Click "Edit" button on any stream row
- Form will populate with existing data
- Make changes
- Click "Update Stream"

### 5. Delete Stream
- Click "Delete" button on any stream row
- Confirm deletion
- Stream will be removed from database

### 6. Logout
- Click "Logout" button in header
- You'll be redirected to login page

## API Integration
The admin panel connects to the backend API at `http://localhost:5000/api`

### Endpoints Used:
- `POST /api/admin/login` - Authentication
- `GET /api/admin/streams` - Fetch all streams
- `POST /api/admin/streams` - Create stream
- `PUT /api/admin/streams/:id` - Update stream
- `DELETE /api/admin/streams/:id` - Delete stream

## Security
- JWT tokens stored in localStorage
- Automatic token attachment to requests
- Auto-redirect to login on 401 errors
- Protected routes require authentication

## Files Structure
```
frontend/src/
├── services/
│   └── api.js                    # API service layer
├── pages/
│   └── admin/
│       ├── AdminLogin.jsx        # Login page
│       └── AdminDashboard.jsx    # Dashboard & CRUD
└── components/
    └── layouts/
        └── Header.jsx            # Updated with Admin link
```

## Notes
- Make sure backend server is running on port 5000
- Admin token expires after 7 days (configurable in backend)
- All form fields are validated
- Images must be valid URLs
