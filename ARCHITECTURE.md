# 🏗️ OL Ready Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client Browser                              │
│                    (React 18 + Vite App)                          │
└────────────────────────────────┬────────────────────────────────┘
                                 │ HTTP/REST
                                 │
┌────────────────────────────────▼────────────────────────────────┐
│                      Frontend Layer                                │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │  Pages: Home, Subject, Practice, Results, Dashboard     │    │
│  │  Components: Navbar, Footer, Cards, Tables              │    │
│  │  Services: API client (axios)                            │    │
│  │  State: Zustand store                                    │    │
│  │  Styling: Tailwind CSS + Material UI                     │    │
│  └──────────────────────────────────────────────────────────┘    │
└────────────────────────────────┬────────────────────────────────┘
                                 │ HTTP/REST + JSON
                                 │
┌────────────────────────────────▼────────────────────────────────┐
│                    API Gateway (CORS)                              │
└────────────────────────────────┬────────────────────────────────┘
                                 │
┌────────────────────────────────▼────────────────────────────────┐
│                    Backend Layer                                    │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │  Express.js Server (Node.js)                             │    │
│  │  Routes: /api/auth, /api/subjects, /api/papers, etc     │    │
│  │  Middleware: Authentication, Error handling              │    │
│  │  Controllers: Business logic                             │    │
│  │  Port: 5000                                              │    │
│  └──────────────────────────────────────────────────────────┘    │
└────────────────────────────────┬────────────────────────────────┘
                                 │ MongoDB Protocol
                                 │
┌────────────────────────────────▼────────────────────────────────┐
│                    Data Layer                                      │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │  MongoDB Database                                        │    │
│  │  Collections:                                             │    │
│  │    - Users                                                │    │
│  │    - Subjects                                             │    │
│  │    - Papers                                               │    │
│  │    - Questions                                            │    │
│  │    - Results                                              │    │
│  │  Indexes: On frequently queried fields                    │    │
│  └──────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────┘
```

## Component Structure

### Frontend Components

```
App/
├── Layout Components
│   ├── Navbar
│   ├── Footer
│   └── Sidebar (Future)
│
├── Page Components
│   ├── Home - Landing page with subject selection
│   ├── SubjectPage - List of papers by subject
│   ├── PracticePage - Take exam/test
│   ├── ResultsPage - View results and feedback
│   └── Dashboard - User statistics and progress
│
├── Common Components
│   ├── QuestionCard
│   ├── ScoreDisplay
│   ├── ProgressBar
│   └── LoadingSpinner
│
├── Services
│   └── api.js - All API calls
│
└── Store
    └── store.js - Zustand state management
```

### Backend Routes Structure

```
/api
├── /auth
│   ├── POST /register - Register user
│   ├── POST /login - Login user
│   ├── GET /profile - Get user profile
│   └── PUT /profile - Update profile
│
├── /subjects
│   ├── GET / - Get all subjects
│   ├── GET /:id - Get subject details
│   ├── POST / - Create subject (Admin)
│   ├── PUT /:id - Update subject (Admin)
│   └── DELETE /:id - Delete subject (Admin)
│
├── /papers
│   ├── GET / - Get all papers
│   ├── GET /:id - Get paper details
│   ├── GET /subject/:subjectId - Get papers by subject
│   ├── POST / - Create paper (Admin)
│   ├── PUT /:id - Update paper (Admin)
│   └── DELETE /:id - Delete paper (Admin)
│
├── /questions
│   ├── GET / - Get all questions
│   ├── GET /:id - Get question details
│   ├── GET /paper/:paperId - Get questions by paper
│   ├── POST / - Create question (Admin)
│   ├── PUT /:id - Update question (Admin)
│   └── DELETE /:id - Delete question (Admin)
│
└── /results
    ├── GET / - Get all results (Admin)
    ├── GET /:id - Get result details
    ├── GET /user/:userId - Get user's results
    ├── GET /stats/:userId - Get user statistics
    ├── POST / - Submit test result (Authenticated)
    ├── PUT /:id - Update result (Admin)
    └── DELETE /:id - Delete result (Admin)
```

## Data Models

### User Schema

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  school: String,
  grade: String (O/L, A/L),
  avatar: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Subject Schema

```javascript
{
  _id: ObjectId,
  name: String (සිංහල, ඉංග්‍රීසි, etc),
  nameEn: String,
  description: String,
  code: String,
  icon: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Paper Schema

```javascript
{
  _id: ObjectId,
  subject: ObjectId (ref: Subject),
  year: Number (2022, 2023, etc),
  month: String,
  paperNumber: Number,
  totalMarks: Number (100),
  durationMinutes: Number (180),
  category: String (past_paper, model_paper),
  createdAt: Date,
  updatedAt: Date
}
```

### Question Schema

```javascript
{
  _id: ObjectId,
  paper: ObjectId (ref: Paper),
  questionNumber: Number,
  text: String,
  questionType: String (multiple_choice, short_answer),
  options: [String],
  correctAnswer: String,
  marks: Number (5, 10, 15),
  explanation: String,
  difficulty: String (easy, medium, hard),
  createdAt: Date,
  updatedAt: Date
}
```

### Result Schema

```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  paper: ObjectId (ref: Paper),
  subject: ObjectId (ref: Subject),
  totalQuestions: Number,
  correctAnswers: Number,
  totalMarks: Number,
  obtainedMarks: Number,
  percentage: Number,
  duration: Number (seconds),
  userResponses: Map<String, String>,
  status: String (passed, failed),
  attemptedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication Flow

```
1. User enters credentials
         │
         ▼
2. Frontend sends to /api/auth/login
         │
         ▼
3. Backend validates credentials
         │
         ▼
4. Backend generates JWT token
         │
         ▼
5. Token sent to frontend
         │
         ▼
6. Frontend stores token in localStorage
         │
         ▼
7. For subsequent requests:
   - Token included in Authorization header
   - Backend verifies token
   - Request proceeds or returns 401
```

## Test Attempt Flow

```
1. User selects paper
         │
         ▼
2. Frontend loads questions
         │
         ▼
3. Timer starts (3 hours)
         │
         ▼
4. User selects answers (stored locally)
         │
         ▼
5. User submits test
         │
         ▼
6. Frontend calculates score
         │
         ▼
7. Result submitted to backend
         │
         ▼
8. Backend stores result in database
         │
         ▼
9. Frontend displays results page
         │
         ▼
10. User views detailed feedback
```

## Security Considerations

### Frontend Security

- JWT token stored in localStorage
- HTTPS in production
- Input validation
- XSS protection with React

### Backend Security

- Password hashing with bcryptjs (10 rounds)
- JWT signature verification
- Rate limiting (implement)
- Input validation with express-validator
- Helmet.js for security headers
- CORS to specific origin only

### Database Security

- MongoDB authentication enabled
- Database user with limited permissions
- Connection string in environment variables
- No sensitive data in logs

## Performance Optimizations

### Frontend

- Code splitting with React lazy loading
- Image optimization
- CSS minification with Tailwind
- Webpack bundling with Vite

### Backend

- Database indexing on frequently queried fields
- Query optimization
- Response compression
- Caching headers

### Database

- Indexes on: userId, paperId, subjectId
- Aggregate pipelines for statistics
- Connection pooling

## Scalability Considerations

### For 1,000+ Students

- Add rate limiting
- Implement caching (Redis)
- Database replication
- Load balancing

### For 10,000+ Students

- Microservices architecture
- Separate read/write databases
- CDN for static assets
- Message queues for processing

### For 100,000+ Students

- Horizontal scaling
- Distributed database
- API gateway
- Monitoring and logging

## Deployment Architecture

```
┌─────────────────────────────────────────────────┐
│              CDN (Cloudflare)                   │
└────────────────────────────────────────────────┐
                                                  │
┌─────────────────────────────────────────────────▼──┐
│        React App (Vercel/Netlify)                   │
│        - Frontend hosting                           │
│        - Automatic deployments                      │
│        - Edge caching                               │
└───────────────────────────────────────────────────┐
                                                    │
┌──────────────────────────────────────────────────▼─┐
│        API Server (Railway/Heroku/AWS)              │
│        - Node.js backend                            │
│        - Environment variables                      │
│        - SSL/HTTPS                                  │
└───────────────────────────────────────────────────┐
                                                    │
┌──────────────────────────────────────────────────▼─┐
│    MongoDB (MongoDB Atlas)                         │
│    - Managed MongoDB service                       │
│    - Automatic backups                             │
│    - 99.9% uptime SLA                              │
└──────────────────────────────────────────────────┐
```

## API Response Format

All API responses follow this format:

```javascript
// Success (200-201)
{
  message: "Success message",
  data: { /* actual data */ }
}

// Error (4xx-5xx)
{
  message: "Error message",
  error: "Detailed error info",
  errors: [ /* validation errors */ ]
}
```

## Testing Strategy

### Unit Tests

- Components rendering
- Store functions
- API calls

### Integration Tests

- Authentication flow
- Create/Read/Update/Delete operations
- Error handling

### E2E Tests

- User registration
- Test attempt
- Result viewing

## Monitoring & Logging

### Frontend Logging

- Error boundaries
- Console errors
- Network requests

### Backend Logging

- Morgan: HTTP request logging
- Winston: Application logging
- Error stacks

### Database Monitoring

- MongoDB Atlas monitoring
- Query performance
- Connection metrics

---

This architecture ensures:
✅ Scalability
✅ Security  
✅ Performance
✅ Maintainability
✅ User Experience
