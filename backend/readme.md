# Just Education - Backend API

Backend API for Just Education platform built with Express.js and MongoDB.

## Features

- RESTful API for managing educational streams
- Admin authentication with JWT
- MongoDB database with Mongoose ODM
- Secure password hashing with bcrypt
- CORS enabled for frontend integration
- Error handling middleware
- Input validation

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/just-education
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

## Running the Server

### Development mode (with nodemon):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

## Seeding Database

To populate the database with initial stream data:
```bash
npm run seed
```

## API Endpoints

### Public Endpoints

- `GET /api/health` - Health check
- `GET /api/streams` - Get all active streams
- `GET /api/streams/:id` - Get single stream by ID

### Admin Endpoints (Protected)

**Authentication:**
- `POST /api/admin/register` - Register new admin
- `POST /api/admin/login` - Admin login
- `GET /api/admin/me` - Get current admin

**Stream Management:**
- `GET /api/admin/streams` - Get all streams (including inactive)
- `POST /api/admin/streams` - Create new stream
- `PUT /api/admin/streams/:id` - Update stream
- `DELETE /api/admin/streams/:id` - Delete stream

## API Usage Examples

### Register Admin
```bash
POST /api/admin/register
Content-Type: application/json

{
  "username": "admin",
  "email": "admin@example.com",
  "password": "password123",
  "role": "admin"
}
```

### Login
```bash
POST /api/admin/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123"
}
```

### Create Stream (requires auth token)
```bash
POST /api/admin/streams
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "id": "engineering",
  "name": "Engineering",
  "totalColleges": 357,
  "description": "Engineering colleges description",
  "color": "from-blue-600 to-cyan-600",
  "image": "https://example.com/image.png"
}
```

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── Stream.js
│   │   └── Admin.js
│   ├── controllers/
│   │   ├── streamController.js
│   │   └── adminController.js
│   ├── routes/
│   │   ├── streamRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   └── utils/
│       └── seedStreams.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Security

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- Helmet for security headers
- CORS configuration
- Input validation and sanitization

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/just-education |
| JWT_SECRET | JWT secret key | - |
| JWT_EXPIRE | JWT expiration time | 7d |
| CLIENT_URL | Frontend URL for CORS | http://localhost:5173 |

## Error Handling

All errors are handled by the global error handler middleware and return consistent JSON responses:

```json
{
  "success": false,
  "message": "Error message"
}
```

## License

ISC