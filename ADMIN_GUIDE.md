# 👨‍💼 OL Ready - Administrator Guide

## Admin Features

This guide is for administrators managing the OL Ready platform.

## 📋 Admin Tasks

### 1. User Management

#### View All Users

```javascript
// Via MongoDB Atlas or MongoDB Compass
db.users.find();
```

#### Deactivate User

```bash
curl -X PUT http://localhost:5000/api/users/<userId> \
  -H "Content-Type: application/json" \
  -d '{"isActive": false}'
```

#### Reset User Password (Future Feature)

```bash
# Send password reset email to user
```

### 2. Subject Management

#### Add New Subject

```bash
curl -X POST http://localhost:5000/api/subjects \
  -H "Content-Type: application/json" \
  -d '{
    "name": "සිංහල",
    "nameEn": "Sinhala",
    "description": "Sinhala Language",
    "code": "SINHALA",
    "isActive": true
  }'
```

#### List All Subjects

```bash
curl http://localhost:5000/api/subjects
```

#### Update Subject

```bash
curl -X PUT http://localhost:5000/api/subjects/<subjectId> \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Updated description"
  }'
```

### 3. Paper Management

#### Add Past Paper

**Step 1**: Create Paper

```bash
curl -X POST http://localhost:5000/api/papers \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "<subjectId>",
    "year": 2023,
    "month": "August",
    "paperNumber": 1,
    "totalMarks": 100,
    "durationMinutes": 180,
    "category": "past_paper"
  }'
```

Response will include the `paperId`.

**Step 2**: Add Questions to Paper

```bash
curl -X POST http://localhost:5000/api/questions \
  -H "Content-Type: application/json" \
  -d '{
    "paper": "<paperId>",
    "questionNumber": 1,
    "text": "Question text here",
    "questionType": "multiple_choice",
    "options": ["Option 1", "Option 2", "Option 3"],
    "correctAnswer": "Option 1",
    "marks": 5,
    "explanation": "Explanation of correct answer",
    "difficulty": "medium"
  }'
```

Repeat for each question in the paper.

#### Add Model Paper

Same as past paper, but with `"category": "model_paper"`

#### List Papers by Subject

```bash
curl http://localhost:5000/api/papers/subject/<subjectId>
```

### 4. Question Management

#### Add Single Question

```bash
curl -X POST http://localhost:5000/api/questions \
  -H "Content-Type: application/json" \
  -d '{
    "paper": "<paperId>",
    "questionNumber": 1,
    "text": "Your question here",
    "questionType": "multiple_choice",
    "options": ["A", "B", "C", "D"],
    "correctAnswer": "B",
    "marks": 5,
    "difficulty": "medium"
  }'
```

#### Get Questions from Paper

```bash
curl http://localhost:5000/api/questions/paper/<paperId>
```

#### Update Question

```bash
curl -X PUT http://localhost:5000/api/questions/<questionId> \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Updated question text",
    "correctAnswer": "C"
  }'
```

#### Delete Question

```bash
curl -X DELETE http://localhost:5000/api/questions/<questionId>
```

### 5. Result & Analytics

#### Get User Statistics

```bash
curl http://localhost:5000/api/results/stats/<userId>
```

**Response:**

```json
{
  "totalTests": 15,
  "averageScore": 84.5,
  "bestScore": 92,
  "totalMarks": 1260,
  "totalPassed": 14
}
```

#### Get All User Results

```bash
curl http://localhost:5000/api/results/user/<userId>
```

#### Get Specific Result

```bash
curl http://localhost:5000/api/results/<resultId>
```

#### Get Platform Statistics

```bash
# Create aggregation pipeline
db.results.aggregate([
  {
    $group: {
      _id: null,
      totalAttempts: { $sum: 1 },
      avgScore: { $avg: "$percentage" },
      totalUsers: { $push: "$user" }
    }
  }
])
```

### 6. Data Export

#### Export User Data

```bash
# Using MongoDB export
mongoexport --db ol_ready --collection users \
  --out users.json \
  --jsonArray
```

#### Export Results

```bash
mongoexport --db ol_ready --collection results \
  --out results.json \
  --jsonArray
```

### 7. Database Maintenance

#### Backup Database

```bash
# Local MongoDB
mongodump --db ol_ready --out ./backup

# MongoDB Atlas (from dashboard)
# Settings -> Backup -> Request On-Demand Backup
```

#### Restore Database

```bash
mongorestore --db ol_ready ./backup/ol_ready
```

#### Database Indexes

```bash
# Create index on frequently searched fields
db.results.createIndex({ "user": 1, "attemptedAt": -1 })
db.papers.createIndex({ "subject": 1, "year": -1 })
db.questions.createIndex({ "paper": 1 })
```

## 🔍 Monitoring

### Check Server Health

```bash
curl http://localhost:5000/api/health
```

### View Logs

**Backend Logs** (Terminal where backend is running):

```
GET /api/subjects 200 5.123 ms
POST /api/results 201 12.456 ms
```

### Monitor Database

**Using MongoDB Atlas Dashboard**:

1. Go to mongodb.com/cloud/atlas
2. Select your cluster
3. Check:
   - Metrics (CPU, Memory, Disk)
   - Connections
   - Operations
   - Query performance

## 🛠️ Troubleshooting for Admins

### Issue: Low Disk Space

```bash
# Check disk usage
df -h

# Clear old logs (if applicable)
rm -rf ./logs/*
```

### Issue: High API Response Time

**Solutions**:

1. Add database indexes
2. Optimize queries (add projections)
3. Implement caching
4. Scale database resources

### Issue: All Data Lost

```bash
# Restore from backup
mongorestore --db ol_ready ./backup/ol_ready
```

### Issue: High Memory Usage

1. Check active connections
2. Kill long-running queries
3. Restart backend server
4. Increase server RAM

## 📊 Sample Admin Dashboards Commands

### Total Statistics

```bash
# Count total users
db.users.countDocuments()

# Count total papers
db.papers.countDocuments()

# Count total attempts
db.results.countDocuments()

# Average score across platform
db.results.aggregate([
  { $group: { _id: null, avgScore: { $avg: "$percentage" } } }
])

# Best performer
db.results.aggregate([
  { $sort: { percentage: -1 } },
  { $limit: 1 },
  { $lookup: { from: "users", localField: "user", foreignField: "_id", as: "userData" } }
])

# Subject-wise performance
db.results.aggregate([
  { $lookup: { from: "subjects", localField: "subject", foreignField: "_id", as: "subjectData" } },
  { $group: { _id: "$subject", avgScore: { $avg: "$percentage" }, count: { $sum: 1 } } }
])
```

## 🔐 Admin Security Checklist

- [ ] Change JWT_SECRET to strong value
- [ ] Enable HTTPS in production
- [ ] Set up MongoDB authentication
- [ ] Restrict API endpoints to admin IPs (future)
- [ ] Enable database backup
- [ ] Set up error logging and monitoring
- [ ] Regular security audits
- [ ] Keep dependencies updated

## 🚀 Performance Optimization for Admins

### Optimize Database

```bash
# Analyze query performance
db.papers.find({ subject: ObjectId("...") }).explain("executionStats")

# Add indexes if needed
db.papers.createIndex({ "subject": 1 })
```

### Optimize API

```javascript
// Add pagination
const limit = 20;
const skip = (page - 1) * limit;
db.papers.find().skip(skip).limit(limit);
```

### Optimize Frontend Caching

Add caching headers in backend:

```javascript
app.use((req, res, next) => {
  res.set("Cache-Control", "public, max-age=3600");
  next();
});
```

## 📞 Admin Support

For issues contact:

- Technical Support: tech@olready.com
- Database Support: db-admin@olready.com

---

**Last Updated**: April 2024
**Version**: 1.0
