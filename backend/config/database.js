import mongoose from 'mongoose'
import Subject from '../models/Subject.js'
import Paper from '../models/Paper.js'
import Question from '../models/Question.js'
import { memoryStore } from './memoryStore.js'

let isConnected = false

export const isDBConnected = () => isConnected && mongoose.connection.readyState === 1

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ol_ready'

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500, // Short timeout prevents blocking server startup
    })
    isConnected = true
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`)

    // Auto-seed if database is empty
    try {
      const count = await Subject.countDocuments()
      if (count === 0) {
        console.log('🌱 Database is empty. Seeding initial data from memory store...')
        const subjects = memoryStore.getSubjects()
        await Subject.insertMany(subjects)
        const papers = memoryStore.getPapers().map((p) => ({
          ...p,
          subject: p.subject._id || p.subject,
        }))
        await Paper.insertMany(papers)
        const questions = memoryStore.getQuestions()
        await Question.insertMany(questions)
        console.log('✅ Initial database auto-seeding completed!')
      }
    } catch (seedErr) {
      console.warn('Auto-seed check notice:', seedErr.message)
    }

    return conn
  } catch (error) {
    isConnected = false
    console.warn(`⚠️ MongoDB not connected (${error.message}). Running with resilient in-memory database store.`)
    return null
  }
}
