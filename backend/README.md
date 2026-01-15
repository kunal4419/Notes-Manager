# Backend API

Express.js backend with MongoDB, JWT authentication, and RESTful API.

## Quick Start

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your configuration

# Start development server
npm run dev

# Start production server
npm start
```

## Environment Variables

```env
MONGODB_URI=mongodb://localhost:27017/fullstack-app
JWT_SECRET=your_secure_secret_key
JWT_EXPIRE=24h
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### User (Protected)
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Tasks (Protected)
- `GET /api/tasks` - Get all tasks (supports search and status filter)
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Project Structure

```
src/
├── config/        # Database configuration
├── controllers/   # Request handlers
├── middleware/    # Auth and validation middleware
├── models/        # Mongoose schemas
├── routes/        # API routes
└── server.js      # App entry point
```

## Security Features

- JWT authentication
- bcrypt password hashing
- Input validation
- CORS protection
- Error handling middleware
