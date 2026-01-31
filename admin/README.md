# Just Education - Admin Panel

An independent React application for managing the Just Education platform. This admin panel allows authorized users to manage educational streams, colleges, courses, and other platform content.

## 🚀 Features

- 🔐 **Secure Authentication** - JWT-based login system
- 📊 **Dashboard** - Overview of streams and colleges with statistics
- 🎓 **Stream Management** - Create, edit, and delete educational streams
- 🏛️ **College Management** - Add, edit, and manage college information
- 📝 **Rich Text Editor** - WYSIWYG editor for college descriptions
- 🏠 **Hostel Management** - Manage hostel and accommodation details
- 📚 **Course Management** - Organize courses by categories with detailed information
- 📱 **Responsive Design** - Works seamlessly on all devices

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running on `http://localhost:5000`

## 🛠️ Installation

1. Navigate to the admin directory:
```bash
cd admin
```

2. Install dependencies:
```bash
npm install
```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```

The application will start on `http://localhost:5174`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🔑 Access

1. Navigate to `http://localhost:5174/admin/login`
2. Create an admin account via the backend API first:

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

3. Login with your credentials

## 📁 Project Structure

```
admin/
├── src/
│   ├── components/         # Reusable components
│   │   ├── CollegeCard.jsx
│   │   ├── CourseManager.jsx
│   │   ├── HostelManager.jsx
│   │   └── WysiwygEditor.jsx
│   ├── data/              # Static data
│   │   └── locations.js   # Indian states and cities
│   ├── pages/             # Page components
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminLogin.jsx
│   │   ├── EditCollege.jsx
│   │   ├── StreamManagement.jsx
│   │   └── ViewColleges.jsx
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
└── README.md              # This file
```

## 🔌 API Integration

The admin panel connects to the backend API at `http://localhost:5000/api`

### Endpoints Used:
- `POST /api/admin/login` - Authentication
- `GET /api/admin/streams` - Fetch all streams
- `POST /api/admin/streams` - Create stream
- `PUT /api/admin/streams/:id` - Update stream
- `DELETE /api/admin/streams/:id` - Delete stream
- `GET /api/admin/colleges` - Fetch all colleges
- `GET /api/admin/colleges/:id` - Fetch single college
- `POST /api/admin/colleges` - Create college
- `PUT /api/admin/colleges/:id` - Update college
- `DELETE /api/admin/colleges/:id` - Delete college

## 🎨 Tech Stack

- **React 19** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icons

## 🔒 Security

- JWT tokens stored in localStorage
- Automatic token attachment to requests
- Auto-redirect to login on 401 errors
- Protected routes require authentication

## 📝 License

Private - Just Education Platform

## 👥 Support

For issues or questions, contact the development team.
