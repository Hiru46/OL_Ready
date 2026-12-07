// Resilient In-Memory Data Store for OL Ready
// Ensures backend operates seamlessly offline, locally, or on serverless/free tiers without MongoDB setup.
import { sinhala2022, sinhala2023 } from './questionBanks/sinhalaQuestions.js'
import { english2022, english2023 } from './questionBanks/englishQuestions.js'
import { maths2022, maths2023 } from './questionBanks/mathsQuestions.js'
import { science2022, science2023 } from './questionBanks/scienceQuestions.js'
import { buddhism2022, buddhism2023 } from './questionBanks/buddhismQuestions.js'
import { history2022, history2023 } from './questionBanks/historyQuestions.js'

const subjects = [
  { _id: '64a000000000000000000001', name: 'සිංහල', code: 'SINHALA', description: 'සිංහල භාෂාව හා සාහිත්‍යය', isActive: true },
  { _id: '64a000000000000000000002', name: 'ඉංග්‍රීසි', code: 'ENGLISH', description: 'English Language and Literature', isActive: true },
  { _id: '64a000000000000000000003', name: 'ගණිතය', code: 'MATHS', description: 'සාමාන්‍ය පෙළ ගණිතය', isActive: true },
  { _id: '64a000000000000000000004', name: 'විද්‍යාව', code: 'SCIENCE', description: 'සාමාන්‍ය පෙළ විද්‍යා විෂයයන්', isActive: true },
  { _id: '64a000000000000000000005', name: 'බුද්ධ ධර්ම', code: 'BUDDHISM', description: 'බුද්ධ ධර්මය හා බෞද්ධ සංස්කෘතිය', isActive: true },
  { _id: '64a000000000000000000006', name: 'ඉතිහාසය', code: 'HISTORY', description: 'ශ්‍රී ලංකා හා ලෝක ඉතිහාසය', isActive: true },
]

const questionBanksBySubjectAndYear = {
  SINHALA: { 2022: sinhala2022, 2023: sinhala2023 },
  ENGLISH: { 2022: english2022, 2023: english2023 },
  MATHS: { 2022: maths2022, 2023: maths2023 },
  SCIENCE: { 2022: science2022, 2023: science2023 },
  BUDDHISM: { 2022: buddhism2022, 2023: buddhism2023 },
  HISTORY: { 2022: history2022, 2023: history2023 },
}

const papers = []
const questions = []
let paperCounter = 1
let questionCounter = 1

subjects.forEach((subject) => {
  for (let year = 2022; year <= 2023; year++) {
    const hexId = `64b0000000000000000000${String(paperCounter).padStart(2, '0')}`
    const bank = questionBanksBySubjectAndYear[subject.code]?.[year] || []

    papers.push({
      _id: hexId,
      id: hexId,
      subject: { ...subject },
      year,
      month: year === 2023 ? 'ජනවාරි' : 'අගෝස්තු',
      paperNumber: 1,
      totalMarks: 100,
      durationMinutes: subject.code === 'MATHS' ? 120 : 60,
      category: 'past_paper',
      questionCount: bank.length,
      title: `${year} ${subject.name} පසුගිය විභාග ප්‍රශ්න පත්‍රය`,
    })

    bank.forEach((q, index) => {
      const qId = `64c000000000000000000${String(questionCounter).padStart(3, '0')}`
      questions.push({
        _id: qId,
        id: qId,
        paper: hexId,
        questionNumber: index + 1,
        text: q.text,
        options: q.options || [],
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || '',
        marks: q.marks || 2.5,
        difficulty: q.difficulty || 'medium',
        questionType: q.questionType || 'multiple_choice',
        createdAt: new Date(),
      })
      questionCounter++
    })

    paperCounter++
  }
})

const users = [
  {
    _id: '64d000000000000000000001',
    name: 'Demo Student',
    email: 'student@olready.lk',
    password: '$2a$10$YourHashedPasswordHere',
    role: 'student',
    createdAt: new Date(),
  },
]

const results = []

export const memoryStore = {
  getSubjects() {
    return [...subjects]
  },
  getSubjectById(id) {
    return subjects.find((s) => s._id === id || s.code === id) || null
  },
  createSubject(data) {
    const newSubject = {
      _id: `64a0000000000000000000${String(subjects.length + 1).padStart(2, '0')}`,
      ...data,
      isActive: true,
    }
    subjects.push(newSubject)
    return newSubject
  },

  getPapers() {
    return [...papers]
  },
  getPaperById(id) {
    return papers.find((p) => p._id === id || p.id === id) || null
  },
  getPapersBySubject(subjectId) {
    return papers.filter((p) => {
      const sId = typeof p.subject === 'object' ? p.subject._id : p.subject
      return sId === subjectId || p.subject?.code === subjectId
    })
  },
  createPaper(data) {
    const newPaper = {
      _id: `64b0000000000000000000${String(papers.length + 1).padStart(2, '0')}`,
      ...data,
    }
    papers.push(newPaper)
    return newPaper
  },

  getQuestions() {
    return [...questions]
  },
  getQuestionById(id) {
    return questions.find((q) => q._id === id || q.id === id) || null
  },
  getQuestionsByPaper(paperId) {
    return questions.filter((q) => q.paper === paperId)
  },
  createQuestion(data) {
    const newQ = {
      _id: `64c000000000000000000${String(questions.length + 1).padStart(3, '0')}`,
      ...data,
      createdAt: new Date(),
    }
    questions.push(newQ)
    return newQ
  },

  getResults() {
    return [...results]
  },
  getResultById(id) {
    return results.find((r) => r._id === id || r.id === id) || null
  },
  getUserResults(userId) {
    return results.filter((r) => r.user === userId || r.userId === userId)
  },
  getUserStats(userId) {
    const userRes = this.getUserResults(userId)
    return {
      totalTests: userRes.length,
      averageScore: userRes.length ? userRes.reduce((s, r) => s + (r.percentage || 0), 0) / userRes.length : 0,
      bestScore: userRes.length ? Math.max(...userRes.map((r) => r.percentage || 0)) : 0,
      totalMarks: userRes.reduce((s, r) => s + (r.obtainedMarks || 0), 0),
      totalPassed: userRes.filter((r) => r.status === 'passed').length,
    }
  },
  createResult(data) {
    const newResult = {
      _id: `64e0000000000000000000${String(results.length + 1).padStart(2, '0')}`,
      ...data,
      attemptedAt: new Date(),
    }
    results.push(newResult)
    return newResult
  },

  findUserByEmail(email) {
    return users.find((u) => u.email.toLowerCase() === (email || '').toLowerCase()) || null
  },
  findUserById(id) {
    return users.find((u) => u._id === id) || null
  },
  createUser(data) {
    const newUser = {
      _id: `64d0000000000000000000${String(users.length + 1).padStart(2, '0')}`,
      ...data,
      createdAt: new Date(),
    }
    users.push(newUser)
    return newUser
  },
}
