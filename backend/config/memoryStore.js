// Resilient In-Memory Data Store for OL Ready
// Ensures backend operates seamlessly offline, locally, or on serverless/free tiers without MongoDB setup.

const subjects = [
  { _id: '64a000000000000000000001', name: 'සිංහල', code: 'SINHALA', description: 'සිංහල භාෂාව හා සාහිත්‍යය', isActive: true },
  { _id: '64a000000000000000000002', name: 'ඉංග්‍රීසි', code: 'ENGLISH', description: 'English Language and Literature', isActive: true },
  { _id: '64a000000000000000000003', name: 'ගණිතය', code: 'MATHS', description: 'සාමාන්‍ය පෙළ ගණිතය', isActive: true },
  { _id: '64a000000000000000000004', name: 'විද්‍යාව', code: 'SCIENCE', description: 'සාමාන්‍ය පෙළ විද්‍යා විෂයයන්', isActive: true },
  { _id: '64a000000000000000000005', name: 'බුද්ධ ධර්ම', code: 'BUDDHISM', description: 'බුද්ධ ධර්මය හා බෞද්ධ සංස්කෘතිය', isActive: true },
  { _id: '64a000000000000000000006', name: 'ඉතිහාසය', code: 'HISTORY', description: 'ශ්‍රී ලංකා හා ලෝක ඉතිහාසය', isActive: true },
]

const papers = []
let paperCounter = 1

subjects.forEach((subject) => {
  for (let year = 2022; year <= 2023; year++) {
    const hexId = `64b0000000000000000000${String(paperCounter).padStart(2, '0')}`
    papers.push({
      _id: hexId,
      id: hexId,
      subject: { ...subject },
      year,
      month: year === 2023 ? 'ජනවාරි' : 'අගෝස්තු',
      paperNumber: 1,
      totalMarks: 100,
      durationMinutes: 180,
      category: 'past_paper',
      title: `${year} ${subject.name} පසුගිය විභාග ප්‍රශ්න පත්‍රය`,
    })
    paperCounter++
  }
})

const sampleQuestionsCatalog = {
  SINHALA: [
    { text: '"ස්වභාවධර්ම" කලා ගණනට අයත් කර ඇත්තේ කුමන භාගයට අයිතිද?', options: ['කණ්ඩය', 'සිතුවම්', 'සංවේදනයයි', 'කාව්‍යය'], correctAnswer: 'සිතුවම්', marks: 5, difficulty: 'medium' },
    { text: 'සිංහල ව්‍යාකරණයේ ගුණ නාම පදයට උදාහරණයක් වනුයේ:', options: ['තරු', 'සුදු', 'දුවයි', 'දුටුවෙතුන්'], correctAnswer: 'සුදු', marks: 5, difficulty: 'easy' },
    { text: 'වෙස්සන්තර ජාතක කාව්‍යයේ ප්‍රධාන චරිතය කුමක්ද?', options: ['වෙස්සන්තර රජු', 'ජූජක බමුණා', 'මද්‍රී දේවිය', 'සක්‍ර දෙවියන්'], correctAnswer: 'වෙස්සන්තර රජු', marks: 5, difficulty: 'easy' },
    { text: 'කතෝපනිෂද් සම්බන්ධයෙන් නිවැරදි ප්‍රකාශය තෝරන්න:', options: ['බෝධිසත්ව කතාවකි', 'උපනිෂද් දර්ශනය අඩංගු ග්‍රන්ථයකි', 'වේද මන්ත්‍ර සංග්‍රහයකි', 'ව්‍යාකරණ කෘතියකි'], correctAnswer: 'උපනිෂද් දර්ශනය අඩංගු ග්‍රන්ථයකි', marks: 5, difficulty: 'hard' },
    { text: 'සිරි සුමංගල විලාසිනී කෙබඳු කෘතියක්ද?', options: ['කථා සංග්‍රහයකි', 'දීඝ නිකාය අටුවාවකි', 'නාට්‍ය පිටපතකි', 'කාව්‍ය ග්‍රන්ථයකි'], correctAnswer: 'දීඝ නිකාය අටුවාවකි', marks: 5, difficulty: 'medium' },
  ],
  MATHS: [
    { text: '2x² + 5x + 3 = 0 සමීකරණයේ මූල සොයන්න:', options: ['x = -1 හෝ x = -3/2', 'x = 1 හෝ x = -3/2', 'x = -1 හෝ x = 3/2', 'x = 2 හෝ x = 3'], correctAnswer: 'x = -1 හෝ x = -3/2', marks: 5, difficulty: 'medium' },
    { text: '√18 - √8 සරල කරන්න:', options: ['√10', '√2', '2√2', '3√2'], correctAnswer: '√2', marks: 5, difficulty: 'easy' },
    { text: 'sin 30° + cos 60° හි අගය කීයද?', options: ['1/2', '1', '0', '√3/2'], correctAnswer: '1', marks: 5, difficulty: 'easy' },
    { text: '(x - 2)³ ප්‍රසාරණය කළ විට ලැබෙන ප්‍රකාශනය:', options: ['x³ - 6x² + 12x - 8', 'x³ - 8', 'x³ - 2x² + 4x - 8', 'x³ + 6x² + 12x + 8'], correctAnswer: 'x³ - 6x² + 12x - 8', marks: 5, difficulty: 'medium' },
    { text: 'AB = 5cm, BC = 12cm, CA = 13cm වන ABC ත්‍රිකෝණය කෙබඳු ත්‍රිකෝණයක්ද?', options: ['සෘජුකෝණී ත්‍රිකෝණයකි', 'සමපාද ත්‍රිකෝණයකි', 'සමද්වීපාද ත්‍රිකෝණයකි', 'මහාකෝණී ත්‍රිකෝණයකි'], correctAnswer: 'සෘජුකෝණී ත්‍රිකෝණයකි', marks: 5, difficulty: 'medium' },
  ],
  SCIENCE: [
    { text: 'H₂O ජල අණුවේ සාපේක්ෂ අණුක ස්කන්ධය කොපමණද?', options: ['16', '18', '20', '32'], correctAnswer: '18', marks: 5, difficulty: 'easy' },
    { text: 'මිනිසාට ඇසෙන ශ්‍රව්‍ය සංඛ්‍යාත පරාසය කුමක්ද?', options: ['20 Hz - 20,000 Hz', '10 Hz - 10,000 Hz', '50 Hz - 50,000 Hz', '100 Hz - 200,000 Hz'], correctAnswer: '20 Hz - 20,000 Hz', marks: 5, difficulty: 'easy' },
    { text: 'කැල්සියම් (Ca, පරමාණුක ක්‍රමාංකය 20) හි ඉලෙක්ට්‍රෝන වින්‍යාසය:', options: ['2, 8, 8, 2', '2, 8, 10', '2, 8, 8, 1', '2, 8, 6, 4'], correctAnswer: '2, 8, 8, 2', marks: 5, difficulty: 'medium' },
    { text: 'නිව්ටන්ගේ දෙවන චලිත නියමය ගණිතමය වශයෙන් ප්‍රකාශ කරන්නේ කෙසේද?', options: ['F = ma', 'F = m/a', 'F = mv', 'E = mc²'], correctAnswer: 'F = ma', marks: 5, difficulty: 'easy' },
    { text: 'ප්‍රභාසංස්ලේෂණයේදී ආලෝක ශක්තිය පරිවර්තනය වන්නේ කුමන ශක්තියකටද?', options: ['තාප ශක්තිය', 'රසායනික ශක්තිය', 'චාලක ශක්තිය', 'න්‍යෂ්ටික ශක්තිය'], correctAnswer: 'රසායනික ශක්තිය', marks: 5, difficulty: 'easy' },
  ],
  BUDDHISM: [
    { text: 'ගෞතම බුදුරජාණන් වහන්සේ උපත ලැබුවේ කුමන ස්ථානයේද?', options: ['ලුම්බිණි සල් උයන', 'බුද්ධගයා', 'බරණැස ඉසිපතනය', 'කුසිනාරා නුවර'], correctAnswer: 'ලුම්බිණි සල් උයන', marks: 5, difficulty: 'easy' },
    { text: 'චතුරාර්ය සත්‍ය ධර්මයේ පළමු සත්‍යය කුමක්ද?', options: ['දුක්ඛ සත්‍යය', 'සමුදය සත්‍යය', 'නිරෝධ සත්‍යය', 'මාර්ග සත්‍යය'], correctAnswer: 'දුක්ඛ සත්‍යය', marks: 5, difficulty: 'easy' },
    { text: 'පළමු ධර්ම සංගායනාව පවත්වන ලද්දේ කාගේ ප්‍රධානත්වයෙන්ද?', options: ['මහා කාශ්‍යප මහ රහතන් වහන්සේ', 'ආනන්ද හිමි', 'සැරියුත් හිමි', 'උපාලි හිමි'], correctAnswer: 'මහා කාශ්‍යප මහ රහතන් වහන්සේ', marks: 5, difficulty: 'medium' },
    { text: 'ත්‍රිපිටකය ග්‍රන්ථාරූඪ කරන ලද්දේ කුමන ස්ථානයේදීද?', options: ['මාතලේ අලුවිහාරය', 'අනුරාධපුර මහාවිහාරය', 'පොළොන්නරුව ගල්විහාරය', 'කැළණි රජමහා විහාරය'], correctAnswer: 'මාතලේ අලුවිහාරය', marks: 5, difficulty: 'medium' },
    { text: 'ආර්ය අෂ්ටාංගික මාර්ගයේ ප්‍රඥා ස්කන්ධයට අයත් අංග 2 මොනවාද?', options: ['සම්මා දිට්ඨි, සම්මා සංකප්ප', 'සම්මා වාචා, සම්මා කම්මන්ත', 'සම්මා ආජීව, සම්මා වායාම', 'සම්මා සති, සම්මා සමාධි'], correctAnswer: 'සම්මා දිට්ඨි, සම්මා සංකප්ප', marks: 5, difficulty: 'hard' },
  ],
  HISTORY: [
    { text: '1815 උඩරට ගිවිසුම අත්සන් කරන ලද්දේ කා අතරද?', options: ['උඩරට ප්‍රධානීන් සහ බ්‍රිතාන්‍ය ආණ්ඩුව', 'ලන්දේසීන් සහ සිංහල රජු', 'පෘතුගීසීන් සහ මායාදුන්නේ රජු', 'නිරිතදිග රජවරුන් අතර'], correctAnswer: 'උඩරට ප්‍රධානීන් සහ බ්‍රිතාන්‍ය ආණ්ඩුව', marks: 5, difficulty: 'easy' },
    { text: 'ලංකාවේ ප්‍රථම විධායක ජනාධිපතිවරයා කවුද?', options: ['ජේ. ආර්. ජයවර්ධන මැතිතුමා', 'විලියම් ගොපල්ලව මැතිතුමා', 'රණසිංහ ප්‍රේමදාස මැතිතුමා', 'ඩී. එස්. සේනානායක මැතිතුමා'], correctAnswer: 'ජේ. ආර්. ජයවර්ධන මැතිතුමා', marks: 5, difficulty: 'easy' },
    { text: 'පරාක්‍රම සමුද්‍රය කරවන ලද්දේ කවුරුන් විසින්ද?', options: ['මහා පරාක්‍රමබාහු රජු', 'ධාතුසේන රජු', 'දුටුගැමුණු රජු', 'විජයබාහු රජු'], correctAnswer: 'මහා පරාක්‍රමබාහු රජු', marks: 5, difficulty: 'easy' },
    { text: 'ප්‍රංශ විප්ලවය ආරම්භ වූ වර්ෂය කුමක්ද?', options: ['1789', '1776', '1804', '1815'], correctAnswer: '1789', marks: 5, difficulty: 'medium' },
    { text: 'සීගිරිය කාශ්‍යප රජු විසින් ඉදිකරන ලද්දේ කුමන සියවසේදීද?', options: ['ක්‍රි.ව. 5 වන සියවස', 'ක්‍රි.ව. 3 වන සියවස', 'ක්‍රි.ව. 7 වන සියවස', 'ක්‍රි.ව. 1 වන සියවස'], correctAnswer: 'ක්‍රි.ව. 5 වන සියවස', marks: 5, difficulty: 'medium' },
  ],
  ENGLISH: [
    { text: 'What is the past tense of "run"?', options: ['ran', 'runned', 'running', 'has run'], correctAnswer: 'ran', marks: 5, difficulty: 'easy' },
    { text: 'Choose the grammatically correct sentence:', options: ['He goes to school every day', 'He go to school every day', 'He going to school every day', 'He is go to school every day'], correctAnswer: 'He goes to school every day', marks: 5, difficulty: 'easy' },
    { text: 'Which word in the following list is an abstract noun?', options: ['happiness', 'quickly', 'beautiful', 'student'], correctAnswer: 'happiness', marks: 5, difficulty: 'medium' },
    { text: 'What is the opposite (antonym) of "ancient"?', options: ['modern', 'old', 'historic', 'prehistoric'], correctAnswer: 'modern', marks: 5, difficulty: 'easy' },
    { text: '"To make a long story short" is an idiom that means:', options: ['to summarize briefly', 'to tell a story slowly', 'to write a short poem', 'to read books quickly'], correctAnswer: 'to summarize briefly', marks: 5, difficulty: 'medium' },
  ],
}

const questions = []
let questionCounter = 1

papers.forEach((paper) => {
  const code = paper.subject.code
  const subjectList = sampleQuestionsCatalog[code] || sampleQuestionsCatalog.SINHALA

  subjectList.forEach((q, index) => {
    const qId = `64c0000000000000000000${String(questionCounter).padStart(2, '0')}`
    questions.push({
      _id: qId,
      id: qId,
      paper: paper._id,
      questionNumber: index + 1,
      text: q.text,
      options: q.options,
      correctAnswer: q.correctAnswer,
      marks: q.marks,
      difficulty: q.difficulty,
      questionType: 'multiple_choice',
      createdAt: new Date(),
    })
    questionCounter++
  })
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
      _id: `64c0000000000000000000${String(questions.length + 1).padStart(2, '0')}`,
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
