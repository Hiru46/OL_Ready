# OL Ready - Quick Start Guide

## 🚀 Quick Start (5 minutes)

### Prerequisites

- Node.js v18+
- MongoDB (Local or create free account at mongodb.com/cloud/atlas)

### Step 1: Clone/Setup the Project

```bash
# Navigate to project directory
cd d:\Documents\My Works\Projects\OL_Ready
```

### Step 2: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (already created)
# Update MONGODB_URI if using MongoDB Atlas

# Apply seed data (optional - creates sample papers)
node seed.js

# Start development server
npm run dev
```

**Backend will run on**: http://localhost:5000

### Step 3: Frontend Setup (New Terminal)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend will run on**: http://localhost:3000

### Step 4: Access the Application

Open browser and go to: **http://localhost:3000**

## 📚 What's Included

### Features Implemented

✅ Beautiful Sinhala-first UI interface
✅ 6 Main Subjects (Sinhala, English, Maths, Science, Buddhism, History)
✅ Practice papers with 45+ sample questions per subject
✅ Timed tests (3 hours for O/L exam simulation)
✅ Real-time scoring and feedback
✅ Detailed performance dashboard
✅ User authentication & profiles
✅ Progress tracking
✅ Responsive mobile design
✅ Material Design UI

### Database Models

- User (Students)
- Subject (6 main subjects)
- Paper (Past + Model papers)
- Question (MCQ and written questions)
- Result (Test results and analytics)

### API Routes

- 15+ REST API endpoints
- JWT-based authentication
- Complete CRUD operations for subjects, papers, questions, and results

## 🎯 First Steps

1. **Browse Subjects** - Click on any subject card to see available papers
2. **Take a Practice Test** - Start a timed test from any paper
3. **Review Results** - See detailed feedback and performance metrics
4. **Track Progress** - Visit dashboard to see overall performance

## 📊 Sample Data

When you run `node seed.js`, it creates:

- 6 subjects
- 12+ papers (2-3 per subject from 2022-2023)
- 36+ sample questions
- Ready-to-use test papers

## 🔧 Configuration

### Update MongoDB Connection

Edit `backend/.env`:

```env
# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/ol_ready

# Or MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ol_ready
```

### Change JWT Secret

Edit `backend/.env`:

```env
JWT_SECRET=make_this_very_secure_in_production
```

## 🎨 Customization

### Add Your Logo

Replace logo in `frontend/src/components/Navbar.jsx`

### Change Colors

Edit `frontend/tailwind.config.js` for primary colors

### Modify Subject Names

Edit subject data in `frontend/src/pages/Home.jsx`

## 📱 Mobile Responsiveness

The platform is fully responsive:

- Desktop: Full featured experience
- Tablet: Optimized layout
- Mobile: Touch-friendly interface

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Frontend port 3000
lsof -i :3000
kill -9 <PID>

# Backend port 5000
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Error

```bash
# Check MongoDB is running
mongod

# Or use MongoDB Atlas connection string in .env
```

### CORS Issues

Ensure backend `.env` has correct CLIENT_URL:

```env
CLIENT_URL=http://localhost:3000
```

## 📚 Adding Real Past Papers

To add real O-Level past papers:

1. Download papers from:
   - Sri Lanka Ministry of Education website
   - Educational resource websites

2. Create papers via API:

```bash
curl -X POST http://localhost:5000/api/papers \
  -H "Content-Type: application/json" \
  -d '{
    "subject":"<objectId>",
    "year":2023,
    "month":"August",
    "paperNumber":1,
    "totalMarks":100
  }'
```

3. Add questions for each paper similarly

## 🚀 Deployment

### Frontend (Vercel)

```bash
cd frontend
npm run build
# Upload 'dist' folder to Vercel
```

### Backend (Heroku/Railway)

```bash
cd backend
# Add Procfile
# Deploy to Heroku or Railway
```

## 📞 Support

- Check README.md for full documentation
- Review API endpoints in backend/routes/\*.js
- Check frontend/src/services/api.js for API usage

## 🎓 Learning Resources

The platform demonstrates:

- MERN stack development
- JWT authentication
- RESTful API design
- React hooks and state management
- Material Design implementation
- MongoDB schema design
- Responsive web design

---

**Ready to help Sri Lankan students excel in O-Levels!** 🎓
