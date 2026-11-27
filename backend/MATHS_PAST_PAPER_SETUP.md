# Mathematics Past Paper 2022(2023) - Integration Guide

## Overview
This guide explains how to integrate the extracted Mathematics O-Level past paper questions into your OL_Ready platform.

## Files Created

### 1. **backend/seeds/mathsPastPaper2022-2023.js**
Contains all extracted questions from the mathematics past paper (2022/2023):
- **Section I (Part A)**: 25 questions covering various mathematics topics
- **Section II (Part B)**: 5 comprehensive essay-type questions
- Questions include marks, difficulty levels, and expected answers

### 2. **backend/seeds/seedMathsPaper.js**
Migration script that:
- Connects to your MongoDB database
- Creates/finds the Mathematics subject
- Creates Paper records for Section I and Section II
- Inserts all questions linked to their respective papers
- Uses year 2022 for Section I and 2023 for Section II

## Installation & Usage

### Step 1: Ensure Database is Running
Make sure your MongoDB instance is running (local or Atlas connection).

### Step 2: Run the Seeding Script
```bash
cd backend
npm run seed:maths
```

You should see output like:
```
Connected to MongoDB
Created Mathematics subject
Created Mathematics Past Paper 2022(2023) - Section I
Created Mathematics Past Paper 2022(2023) - Section II
Added 25 questions to Section I
Added 5 questions to Section II
✅ Mathematics Past Paper 2022(2023) successfully seeded!
```

### Step 3: Verify Data
The questions should now be available in your database under:
- Collection: `papers`
- Collection: `questions`
- Linked by `paper._id`

## Question Data Structure

Each question includes:
```javascript
{
  questionNumber: Number,
  paper: ObjectId (reference to Paper),
  text: String (full question text),
  questionType: String ('multiple_choice', 'short_answer', 'essay'),
  correctAnswer: String (expected answer),
  marks: Number,
  difficulty: String ('easy', 'medium', 'hard'),
  options: [String] (for multiple choice only)
}
```

## Frontend Integration

### To Display Past Papers by Year

Update your `PracticePage.jsx` or create a new `PastPapersPage.jsx`:

```jsx
import { useState, useEffect } from 'react'
import api from '../services/api'

export default function PastPapersPage() {
  const [papers, setPapers] = useState([])
  const [selectedYear, setSelectedYear] = useState(2022)

  useEffect(() => {
    fetchPapersByYear(selectedYear)
  }, [selectedYear])

  const fetchPapersByYear = async (year) => {
    try {
      const response = await api.get(`/api/papers?year=${year}`)
      setPapers(response.data)
    } catch (error) {
      console.error('Error fetching papers:', error)
    }
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Past Papers</h1>
      
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Select Year:</label>
        <select 
          value={selectedYear} 
          onChange={(e) => setSelectedYear(e.target.value)}
          className="px-4 py-2 border rounded"
        >
          <option value={2022}>2022</option>
          <option value={2023}>2023</option>
        </select>
      </div>

      <div className="grid gap-4">
        {papers.map((paper) => (
          <div key={paper._id} className="border rounded p-4">
            <h3 className="text-lg font-semibold">{paper.subject?.name} - {paper.year}</h3>
            <p className="text-gray-600">Total Marks: {paper.totalMarks}</p>
            <p className="text-gray-600">Duration: {paper.durationMinutes} minutes</p>
            <button 
              onClick={() => navigateToPaper(paper._id)}
              className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
            >
              Practice Now
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
```

### API Endpoints to Create/Update

If you don't have these endpoints already, add them to `backend/routes/paperRoutes.js`:

```javascript
// Get papers by year
router.get('/year/:year', getPapersByYear)

// Get questions for a paper
router.get('/:paperId/questions', getQuestionsByPaper)
```

## Additional Notes

### Question Types
- **multiple_choice**: Has options array
- **short_answer**: Single correct answer expected
- **essay**: Comprehensive solution required (typically worth more marks)

### Difficulty Levels
- **easy**: Fundamental concepts (e.g., simple algebraic solutions)
- **medium**: Mixed concepts requiring some problem-solving
- **hard**: Complex multi-step problems (geometry proofs, compound interest, etc.)

### Marks Distribution
- Section I: Mostly 3-10 marks per question
- Section II: Essay-type questions worth 10 marks each

## Future Enhancements

1. **Add More Past Papers**: Create similar seed files for other years/subjects
2. **Track Progress**: Store user attempts and scores
3. **Solutions**: Add detailed step-by-step solutions
4. **Video Tutorials**: Link explanatory videos to specific questions
5. **Filtering**: Allow students to filter by difficulty, topic, or question type

## Troubleshooting

### Connection Error?
Ensure MongoDB URI is set in `.env`:
```
MONGODB_URI=mongodb://localhost:27017/ol_ready
```

### Script Not Found?
Make sure you're in the `backend` directory when running:
```bash
npm run seed:maths
```

### Duplicate Data?
The script will create new records each time. To clear duplicates:
```bash
# Optional: Clear before re-seeding
db.papers.deleteMany({ year: 2022, subject: <mathsSubjectId> })
db.questions.deleteMany({ paper: <paperId> })
```

## Questions or Issues?

Refer to the Question model structure in `backend/models/Question.js` for field references.
