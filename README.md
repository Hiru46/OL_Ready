# OL Ready - ඔ/ව විභාගය සූදානම් වේදිකාව

OL Ready is a comprehensive web platform designed to help Sri Lankan O-Level students prepare for their final exams. The platform provides access to past papers, model papers, and practice tests across all 6 main subjects in the Sri Lankan curriculum.

![OL Ready Platform](https://img.shields.io/badge/OL%20Ready-v1.0-blue)
![React](https://img.shields.io/badge/React-18.2-blue)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-7.5-green)

## 📚 Features

### For Students

- **Multi-Subject Learning**: Cover all 6 main subjects
  - සිංහල (Sinhala)
  - ඉංග්‍රීසි (English)
  - ගණිතය (Mathematics)
  - විද්‍යාව (Science)
  - බුද්ධ ධර්ම (Buddhism)
  - ඉතිහාසය (History)

- **Practice & Assessment**
  - Past papers from 2022-2023
  - Model papers for preparation
  - Timed practice tests
  - Immediate feedback on responses

- **Progress Tracking**
  - Personalized dashboard
  - Performance analytics
  - Subject-wise progress
  - Score improvements tracking

- **User Interface**
  - Beautiful Sinhala language interface (except English subject)
  - Responsive design
  - Mobile-friendly
  - Material Design UI

## 🛠️ Technology Stack

### Frontend

- **React 18.2** - UI Library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Material-UI (MUI)** - Component library
- **React Router** - Navigation
- **Zustand** - State management
- **Axios** - HTTP client

### Backend

- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcryptjs** - Password hashing

## 📦 Project Structure

```
OL_Ready/
├── frontend/               # React + Vite application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── store/         # State management
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/               # Express.js API server
│   ├── models/           # MongoDB schemas
│   ├── controllers/       # Business logic
│   ├── routes/           # API endpoints
│   ├── middleware/       # Custom middleware
│   ├── config/           # Configuration
│   ├── server.js         # Main server file
│   ├── seed.js           # Seed data
│   ├── package.json
│   └── .env             # Environment variables
│
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v18+)
- MongoDB (Local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**

   ```bash
   cd backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create `.env` file** with the following:

   ```env
   MONGODB_URI=mongodb://localhost:27017/ol_ready
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   ```

4. **Option 1: Start with seed data**

   ```bash
   node seed.js
   npm start
   ```

   **Option 2: Start without seed (populate manually)**

   ```bash
   npm start
   ```

5. **Backend runs on**: `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**

   ```bash
   cd frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Frontend runs on**: `http://localhost:3000`

### MongoDB Setup

#### Local MongoDB

```bash
# Install MongoDB (Windows: From MongoDB.com)
# Mac: brew install mongodb-community
# Linux: Use package manager

# Start MongoDB
mongod
```

#### MongoDB Atlas (Cloud)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a database cluster
3. Replace `MONGODB_URI` with your connection string

## 📖 API Endpoints

### Authentication

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Subjects

- `GET /api/subjects` - Get all subjects
- `GET /api/subjects/:id` - Get subject by ID

### Papers

- `GET /api/papers` - Get all papers
- `GET /api/papers/:id` - Get paper by ID
- `GET /api/papers/subject/:subjectId` - Get papers by subject

### Questions

- `GET /api/questions` - Get all questions
- `GET /api/questions/:id` - Get question by ID
- `GET /api/questions/paper/:paperId` - Get questions by paper

### Results

- `GET /api/results` - Get all results
- `GET /api/results/:id` - Get result by ID
- `GET /api/results/user/:userId` - Get user results
- `GET /api/results/stats/:userId` - Get user statistics
- `POST /api/results` - Submit test result

## 🎯 Usage

### For Students

1. Navigate to home page
2. Select a subject
3. Choose a past paper or model paper
4. Take the timed test
5. View results and analysis
6. Track progress in dashboard

### For Administrators (Adding Papers)

Use API endpoints to:

1. Create subjects
2. Create papers
3. Add questions to papers

**Example using curl:**

```bash
# Add a subject
curl -X POST http://localhost:5000/api/subjects \
  -H "Content-Type: application/json" \
  -d '{"name":"සිංහල","code":"SINHALA","description":"Sinhala Language"}'

# Add a paper
curl -X POST http://localhost:5000/api/papers \
  -H "Content-Type: application/json" \
  -d '{"subject":"<subject_id>","year":2023,"month":"ජනවාරි"}'

# Add questions
curl -X POST http://localhost:5000/api/questions \
  -H "Content-Type: application/json" \
  -d '{"paper":"<paper_id>","text":"Question text","options":["Option 1","Option 2","Option 3"],"correctAnswer":"Option 1"}'
```

## 🎨 UI/UX Features

- **Attractive Design**
  - Modern gradient backgrounds
  - Smooth animations
  - Material Design components
  - Responsive layouts

- **User Experience**
  - Easy navigation
  - Progressive loading
  - Clear progress indicators
  - Detailed performance analytics

- **Accessibility**
  - Sinhala language support
  - High contrast colors
  - Mobile responsive
  - Keyboard navigation

## 📊 Screenshots

### Home Page

- Subject cards with descriptions
- Platform statistics
- Feature highlights

### Practice Mode

- Question display
- Timer countdown
- Progress tracking
- Question navigation

### Results Page

- Detailed score breakdown
- Answer review
- Performance analysis
- Download results

### Dashboard

- Overall statistics
- Subject performance
- Recent tests
- Quick actions

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- CORS protection
- Helmet security headers
- Input validation
- Error handling middleware

## 📝 Environment Variables

```env
# Database
MONGODB_URI=mongodb://localhost:27017/ol_ready

# Authentication
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development

# Client
CLIENT_URL=http://localhost:3000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💼 Author

Designed and developed for Sri Lankan O-Level students.

## 📞 Support

For issues or suggestions, please contact:

- Email: support@olready.com
- Website: www.olready.com

## 🎓 Educational Use

This platform is designed for educational purposes to help students prepare for their O-Level examinations.

## 🔄 Future Enhancements

- [ ] Admin panel for managing papers
- [ ] Video tutorials
- [ ] Live classes schedule
- [ ] Discussion forums
- [ ] Mobile app (React Native)
- [ ] AI-powered recommendations
- [ ] Email notifications
- [ ] Social sharing features
- [ ] Advanced analytics
- [ ] Export PDF reports

---

**Built with ❤️ for Sri Lankan students**
