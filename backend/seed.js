import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Subject from './models/Subject.js'
import Paper from './models/Paper.js'
import Question from './models/Question.js'

dotenv.config()

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ol_ready')
    console.log('Connected to MongoDB')

    // Clear existing data
    await Subject.deleteMany({})
    await Paper.deleteMany({})
    await Question.deleteMany({})

    // Create subjects
    const subjects = await Subject.insertMany([
      { name: 'සිංහල', code: 'SINHALA', description: 'සිංහල භාෂාව' },
      { name: 'ඉංග්‍රීසි', code: 'ENGLISH', description: 'English Language' },
      { name: 'ගණිතය', code: 'MATHS', description: 'ගණිතය' },
      { name: 'විද්‍යාව', code: 'SCIENCE', description: 'විද්‍යා විෂයන්' },
      { name: 'බුද්ධ ධර්ම', code: 'BUDDHISM', description: 'බුද්ධ ධර්ම' },
      { name: 'ඉතිහාසය', code: 'HISTORY', description: 'ඉතිහාසය' },
    ])

    console.log(`Created ${subjects.length} subjects`)

    // Create sample papers
    const papers = []
    for (let subject of subjects) {
      for (let year = 2022; year <= 2023; year++) {
        const paper = await Paper.create({
          subject: subject._id,
          year,
          month: year === 2023 ? 'ජනවාරි' : 'අගෝස්තු',
          paperNumber: 1,
          totalMarks: 100,
          durationMinutes: 180,
          category: 'past_paper'
        })
        papers.push(paper)
      }
    }

    console.log(`Created ${papers.length} papers`)

    // Create realistic O-Level format questions by subject
    const questionsBySubject = {
      'සිංහල': [
        { text: '"ස්වභාවධර්ම" කලා ගණනට අයත් කර ඇතිවේ කුමන භාගට අයිනද?', options: ['කණ්ඩය', 'සිතුවම්', 'සංවෙදනයි'], correctAnswer: 'සිතුවම්', marks: 5, difficulty: 'medium' },
        { text: 'සිංහල ව්‍යාකරණයේ ගුණ නාම පදයට උදාහරණයක් වනුයේ:', options: ['තරු', 'දුටුවෙත්', 'දුටුවෙතුන්'], correctAnswer: 'තරු', marks: 5, difficulty: 'medium' },
        { text: 'වසුන්තර සරිතාවේ ප්‍රධාන චරිතය:', options: ['කුමාරයා', 'හිතන්න', 'ගුණමුල්තිත්තයි'], correctAnswer: 'කුමාරයා', marks: 5, difficulty: 'hard' },
        { text: '"කතෝපනිෂද්" සම්බන්ධයෙන් නිවැරදි වැඩිදුරටත්:', options: ['බෝධිසත්ව කතාවකි', 'උපනිෂද ගතිය', 'වේදයක්කි'], correctAnswer: 'උපනිෂද ගතිය', marks: 5, difficulty: 'hard' },
        { text: 'සිරි සුමංගල विලාසිනී කෙබඳු කෘතිය ද?', options: ['කතා සඩුවකි', 'ගther්ධකාවකි', 'නාටකයකි'], correctAnswer: 'ගther්ධකාවකි', marks: 5, difficulty: 'medium' },
      ],
      'ගණිතය': [
        { text: '2x² + 5x + 3 = 0 සමීකරණයේ මූල සොයන්න:', options: ['x = -1 හෝ x = -3/2', 'x = 1 හෝ x = -3/2', 'x = -1 හෝ x = 3/2'], correctAnswer: 'x = -1 හෝ x = -3/2', marks: 5, difficulty: 'medium' },
        { text: '√18 - √8 සරල කරන්න:', options: ['√10', '√2', '2√2 - √8'], correctAnswer: '√2', marks: 5, difficulty: 'easy' },
        { text: 'sin 30° + cos 60° ගණනය කරන්න:', options: ['1', '0', '√3/2'], correctAnswer: '1', marks: 5, difficulty: 'easy' },
        { text: '(x - 2)³ ප්‍රසාරණය කරන්න:', options: ['x³ - 6x² + 12x - 8', 'x³ - 8', 'x³ + 8'], correctAnswer: 'x³ - 6x² + 12x - 8', marks: 5, difficulty: 'medium' },
        { text: 'පරිමිතිය ABC ත්‍රිකෝණයේ AB = 5cm, BC = 12cm, CA = 13cm නම් ත්‍රිකෝණය කුලකයි?', options: ['සුළු කෝණු', 'සෙලවූ කෝණු', 'සෙමෙන් කෝණු'], correctAnswer: 'සෙලවූ කෝණු', marks: 5, difficulty: 'medium' },
      ],
      'විද්‍යාව': [
        { text: 'H₂O හි ගුණ පරිමාණ ස්කන්ධය:', options: ['16', '18', '20'], correctAnswer: '18', marks: 5, difficulty: 'easy' },
        { text: 'ශ්‍රවණ තරංගයේ කම්පන සංඛ්‍යාව:', options: ['20-20000 Hz', '10-10000 Hz', '40-40000 Hz'], correctAnswer: '20-20000 Hz', marks: 5, difficulty: 'easy' },
        { text: 'අඩු පටුවේ කර්ම ස්ථිතිය:', options: ['2, 8, 8, 2', '2, 8, 6', '2, 7, 8, 1'], correctAnswer: '2, 8, 8, 2', marks: 5, difficulty: 'medium' },
        { text: 'ඍජු ස්ථතිකයෙන් සිදුවන ක්‍රියා පිළිබඳ දෙවැනි නීතිය:', options: ['F = ma', 'F = m/a', 'F = a/m'], correctAnswer: 'F = ma', marks: 5, difficulty: 'easy' },
        { text: 'ශ්‍රවණ විශ්ලේෂණයේ අසම්පූර්ණ බැබිනිට්‍යු:', options: ['ස්වර්ණ ස්ථිතිය', 'ද්විමය ස්ථිතිය', 'සාම්ප්‍රදායික ස්ථිතිය'], correctAnswer: 'ස්වර්ණ ස්ථිතිය', marks: 5, difficulty: 'hard' },
      ],
      'බුද්ධ ධර්ම': [
        { text: 'ගෞතම බුද්ධ වහන්සේ ජනම් ගිය ස්ථානය:', options: ['ලුම්බිනී', 'බෝධිගයා', 'සාරනාත්'], correctAnswer: 'ලුම්බිනී', marks: 5, difficulty: 'easy' },
        { text: 'අරිය සත්‍ය සංඛ්‍යාව:', options: ['තුන්', 'හතර', 'පහ'], correctAnswer: 'හතර', marks: 5, difficulty: 'easy' },
        { text: 'පංචීල අර්ථය:', options: ['පූජනීයතා', 'ශීල නීති', 'ශිෂ්ය ශතක'], correctAnswer: 'ශීල නීති', marks: 5, difficulty: 'medium' },
        { text: 'සිදර්ථ සිරුමාණ කර්තු ස්ථිතිය:', options: ['පණ්ඩිතයි', 'සිරුමාණයි', 'සිදර්ථයි'], correctAnswer: 'సిරුමාણයි', marks: 5, difficulty: 'hard' },
        { text: 'බුද්ධ සතර අතිසිරීට:', options: ['ධර්ම', 'සඝ', 'බුද්ධ', 'අනුත්තර'], correctAnswer: 'අනුත්තර', marks: 5, difficulty: 'hard' },
      ],
      'ඉතිහාසය': [
        { text: '1815 වසරේ නිපොලියන් පරාජිත කරන ලද ස්ථානය:', options: ['වියෙනා', 'වතර්ලූ', 'ඔස්ට්‍රිලිට්ස්'], correctAnswer: 'වතර්ලූ', marks: 5, difficulty: 'medium' },
        { text: 'පුරාණ ඉතිහාසයේ එක්දොස කැරැල්ල:', options: ['ඉතාලිය', 'ග්‍රීසිය', 'ඊජිප්තුව'], correctAnswer: 'ශ්‍රී ලංකා', marks: 5, difficulty: 'hard' },
        { text: '1707 වසරේ එංගලන්තු සහ ස්කොට්ලන්තු එකස්කන්ධ කිරීම:', options: ['ග්රේට් බ්‍රිතාන්‍ය', 'යුරෝපය', 'ඉති මිතුරු'], correctAnswer: 'ග්රේට් බ්‍රිතාන්‍ය', marks: 5, difficulty: 'easy' },
        { text: 'ප්‍රංශ විප්ලවයේ ශුරුවම් කර ගිය වසර:', options: ['1789', '1799', '1890'], correctAnswer: '1789', marks: 5, difficulty: 'easy' },
        { text: 'ඉතිහාසයේ ගුරුතම යුධ සටන:', options: ['සොමე', 'ටැනൻබර්ග්', 'ටිබෙටස්'], correctAnswer: 'සොමे', marks: 5, difficulty: 'hard' },
      ],
      'ඉංග්‍රීසි': [
        { text: 'What is the past tense of "run"?', options: ['ran', 'runned', 'running'], correctAnswer: 'ran', marks: 5, difficulty: 'easy' },
        { text: 'Choose the correct sentence:', options: ['He go to school', 'He goes to school', 'He going to school'], correctAnswer: 'He goes to school', marks: 5, difficulty: 'easy' },
        { text: 'Which word is a noun?', options: ['quickly', 'beautiful', 'happiness'], correctAnswer: 'happiness', marks: 5, difficulty: 'medium' },
        { text: 'What is the opposite of "rich"?', options: ['poor', 'happy', 'strong'], correctAnswer: 'poor', marks: 5, difficulty: 'easy' },
        { text: '"To make a long story short" means:', options: ['to shorten a story', 'to summarize briefly', 'to tell slowly'], correctAnswer: 'to summarize briefly', marks: 5, difficulty: 'medium' },
      ],
    }

    let questionCount = 0
    for (let paper of papers) {
      const subject = subjects.find(s => s._id.equals(paper.subject))
      const subjectName = subject.name
      const subjectQuestions = questionsBySubject[subjectName] || []

      for (let i = 0; i < subjectQuestions.length; i++) {
        const q = subjectQuestions[i]
        await Question.create({
          paper: paper._id,
          questionNumber: i + 1,
          text: q.text,
          options: q.options,
          correctAnswer: q.correctAnswer,
          marks: q.marks * (i % 2 === 0 ? 1 : 2), // Vary marks
          difficulty: q.difficulty,
          questionType: 'multiple_choice'
        })
        questionCount++
      }
    }

    console.log(`Created ${questionCount} questions`)

    console.log('✅ Database seeded successfully')
    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()
