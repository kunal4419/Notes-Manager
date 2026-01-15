# Full Stack Task Management Application

A modern, production-ready full-stack web application featuring authentication, task management, and a beautiful UI built with Next.js and Express.js.

## 🎯 Features

- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **Task Management**: Full CRUD operations on tasks with real-time search and filtering
- **Protected Routes**: Dashboard and user-specific features protected by authentication
- **Modern UI/UX**: Clean, responsive design built with Tailwind CSS and shadcn/ui
- **Form Validation**: Client-side and server-side validation with Zod and React Hook Form
- **RESTful API**: Well-structured backend API with Express.js and MongoDB
- **TypeScript**: Full type safety across frontend and backend

## 🧱 Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Forms**: React Hook Form + Zod validation
- **State Management**: React Context API + Server Components
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt
- **Validation**: express-validator
- **CORS**: Configured for frontend communication

## 📁 Project Structure

```
fullstack-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js    # Registration & login
│   │   │   ├── userController.js    # User profile management
│   │   │   └── taskController.js    # Task CRUD operations
│   │   ├── middleware/
│   │   │   ├── auth.js              # JWT authentication middleware
│   │   │   └── validation.js        # Request validation
│   │   ├── models/
│   │   │   ├── User.js              # User schema
│   │   │   └── Task.js              # Task schema
│   │   ├── routes/
│   │   │   ├── auth.js              # Auth routes
│   │   │   ├── user.js              # User routes
│   │   │   └── task.js              # Task routes
│   │   └── server.js                # Express server setup
│   ├── .env                         # Environment variables
│   ├── .env.example                 # Environment template
│   └── package.json
│
└── frontend/
    ├── app/
    │   ├── dashboard/
    │   │   └── page.tsx             # Protected dashboard
    │   ├── login/
    │   │   └── page.tsx             # Login page
    │   ├── register/
    │   │   └── page.tsx             # Registration page
    │   ├── globals.css              # Global styles
    │   ├── layout.tsx               # Root layout with AuthProvider
    │   └── page.tsx                 # Home page
    ├── components/
    │   └── ui/                      # shadcn/ui components
    │       ├── button.tsx
    │       ├── card.tsx
    │       ├── input.tsx
    │       └── label.tsx
    ├── contexts/
    │   └── AuthContext.tsx          # Authentication context
    ├── lib/
    │   ├── api.ts                   # API client
    │   └── utils.ts                 # Utility functions
    ├── .env.local                   # Frontend environment variables
    └── package.json
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (running locally or MongoDB Atlas account)
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
```bash
cd fullstack-app/backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
MONGODB_URI=mongodb://localhost:27017/fullstack-app
JWT_SECRET=your_secure_jwt_secret_key_change_this
JWT_EXPIRE=24h
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

4. Start MongoDB (if running locally):
```bash
# On Linux/Mac with systemd
sudo systemctl start mongodb

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

5. Start the backend server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd fullstack-app/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
# Create .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local
```

4. Start the development server:
```bash
npm run dev
```

Frontend will run on http://localhost:3000

## 📡 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: {
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: {
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### User Endpoints (Protected)

#### Get User Profile
```http
GET /api/user/profile
Authorization: Bearer <token>

Response: {
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Update User Profile
```http
PUT /api/user/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com"
}

Response: {
  "message": "Profile updated successfully",
  "user": {
    "id": "user_id",
    "name": "Jane Doe",
    "email": "jane@example.com"
  }
}
```

### Task Endpoints (Protected)

#### Get All Tasks
```http
GET /api/tasks?search=keyword&status=pending
Authorization: Bearer <token>

Response: {
  "tasks": [
    {
      "_id": "task_id",
      "userId": "user_id",
      "title": "Complete project",
      "description": "Finish the full-stack app",
      "status": "pending",
      "createdAt": "2026-01-14T10:00:00.000Z",
      "updatedAt": "2026-01-14T10:00:00.000Z"
    }
  ]
}
```

#### Create Task
```http
POST /api/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "New Task",
  "description": "Task description",
  "status": "pending"
}

Response: {
  "message": "Task created successfully",
  "task": { ... }
}
```

#### Update Task
```http
PUT /api/tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Task",
  "description": "Updated description",
  "status": "completed"
}

Response: {
  "message": "Task updated successfully",
  "task": { ... }
}
```

#### Delete Task
```http
DELETE /api/tasks/:id
Authorization: Bearer <token>

Response: {
  "message": "Task deleted successfully"
}
```

## 🔐 Authentication Flow

1. **User Registration**:
   - User submits registration form with name, email, and password
   - Frontend validates input using Zod schema
   - Backend validates and checks for existing email
   - Password is hashed using bcrypt (10 salt rounds)
   - User is created in MongoDB
   - JWT token is generated and returned
   - Token is stored in localStorage
   - User is redirected to dashboard

2. **User Login**:
   - User submits login credentials
   - Backend verifies email and password
   - JWT token is generated and returned
   - Token is stored in localStorage
   - User is redirected to dashboard

3. **Protected Routes**:
   - Auth middleware checks for JWT token in Authorization header
   - Token is verified and decoded
   - User ID is attached to request object
   - Request proceeds to route handler

4. **Logout**:
   - Token is removed from localStorage
   - User is redirected to login page

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach, works on all screen sizes
- **Clean Interface**: Modern, minimalist design with consistent spacing
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages
- **Animations**: Smooth transitions using Framer Motion
- **Accessibility**: ARIA labels and keyboard navigation support
- **Dark Mode Ready**: CSS variables configured for dark mode support

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Client-side and server-side validation
- **CORS Configuration**: Restricted to frontend URL
- **Error Handling**: Generic error messages to prevent information leakage
- **Environment Variables**: Sensitive data stored in .env files

## 📈 Scalability Considerations

### Architecture
- **Modular Structure**: Separation of concerns (routes, controllers, models)
- **API Versioning**: Easy to add `/api/v2` routes
- **Stateless Backend**: JWT allows horizontal scaling
- **Database Indexing**: Email field indexed for fast lookups

### Future Enhancements
1. **Redis Caching**: Cache frequently accessed data
2. **Rate Limiting**: Prevent API abuse
3. **Refresh Tokens**: Implement token refresh mechanism
4. **Email Verification**: Add email confirmation
5. **Password Reset**: Forgot password functionality
6. **Role-Based Access**: Admin and user roles
7. **Task Categories**: Organize tasks by category
8. **Real-time Updates**: WebSocket integration
9. **File Uploads**: Attach files to tasks
10. **Analytics Dashboard**: Usage statistics and insights

### Deployment
- **Frontend**: Deploy to Vercel or Netlify
- **Backend**: Deploy to Railway, Render, or AWS
- **Database**: Use MongoDB Atlas for production
- **Environment**: Separate staging and production environments
- **CI/CD**: GitHub Actions for automated testing and deployment
- **Monitoring**: Error tracking with Sentry
- **Logging**: Structured logging with Winston

## 🧪 Testing

### Manual Testing Checklist
- [ ] User registration with valid data
- [ ] User registration with duplicate email
- [ ] User login with valid credentials
- [ ] User login with invalid credentials
- [ ] Protected route access without token
- [ ] Protected route access with valid token
- [ ] Create task
- [ ] Update task
- [ ] Delete task
- [ ] Search tasks
- [ ] Filter tasks by status
- [ ] Logout functionality

### Future Testing
- Unit tests with Jest
- Integration tests for API endpoints
- E2E tests with Playwright or Cypress
- Component tests with React Testing Library

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
sudo systemctl status mongodb

# View MongoDB logs
sudo journalctl -u mongodb
```

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>
```

### CORS Errors
- Ensure FRONTEND_URL in backend .env matches your frontend URL
- Check that backend is running on port 5000

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 👨‍💻 Author

Built as a demonstration of modern full-stack development practices.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- shadcn/ui for beautiful components
- MongoDB team for the database
- Express.js community

---

**Note**: This is a demonstration project showcasing best practices in full-stack development. For production use, ensure all security measures are properly configured and tested.
