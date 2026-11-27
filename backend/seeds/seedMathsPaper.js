import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Subject from '../models/Subject.js'
import Paper from '../models/Paper.js'
import Question from '../models/Question.js'
import {
  mathsPaper2022_2023_SectionI,
  mathsPaper2022_2023_SectionII,
} from './mathsPastPaper2022-2023.js'

dotenv.config()

const seedMathsPaper = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ol_ready')
    console.log('Connected to MongoDB')

    // Find or create Mathematics subject
    let mathsSubject = await Subject.findOne({ code: 'MATHS' })
    if (!mathsSubject) {
      mathsSubject = await Subject.create({
        name: 'ගණිතය',
        code: 'MATHS',
        description: 'ගණිතය - O-Level Mathematics',
      })
      console.log('Created Mathematics subject')
    }

    // Create Paper for 2022(2023) - Section I
    const paperI = await Paper.create({
      subject: mathsSubject._id,
      year: 2022,
      month: 'අගෝස්තු',
      paperNumber: 1,
      totalMarks: 100,
      durationMinutes: 120,
      category: 'past_paper',
    })
    console.log(`Created Mathematics Past Paper 2022(2023) - Section I`)

    // Create Paper for 2022(2023) - Section II
    const paperII = await Paper.create({
      subject: mathsSubject._id,
      year: 2023,
      month: 'ජනවාරි',
      paperNumber: 2,
      totalMarks: 100,
      durationMinutes: 120,
      category: 'past_paper',
    })
    console.log(`Created Mathematics Past Paper 2022(2023) - Section II`)

    // Add Section I questions
    const questionsI = mathsPaper2022_2023_SectionI.map((q) => ({
      ...q,
      paper: paperI._id,
    }))
    await Question.insertMany(questionsI)
    console.log(`Added ${questionsI.length} questions to Section I`)

    // Add Section II questions
    const questionsII = mathsPaper2022_2023_SectionII.map((q) => ({
      ...q,
      paper: paperII._id,
      questionNumber: (q.questionNumber || 0) + 100, // Offset numbering for Section II
    }))
    await Question.insertMany(questionsII)
    console.log(`Added ${questionsII.length} questions to Section II`)

    console.log('✅ Mathematics Past Paper 2022(2023) successfully seeded!')
    process.exit(0)
  } catch (error) {
    console.error('Error seeding database:', error.message)
    process.exit(1)
  }
}

seedMathsPaper()
