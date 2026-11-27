import Result from '../models/Result.js'
import { isDBConnected } from '../config/database.js'
import { memoryStore } from '../config/memoryStore.js'

export const getResults = async (req, res) => {
  try {
    if (!isDBConnected()) {
      return res.json(memoryStore.getResults())
    }
    const results = await Result.find()
      .populate('user')
      .populate('paper')
      .populate('subject')
    res.json(results)
  } catch (error) {
    res.json(memoryStore.getResults())
  }
}

export const getResultById = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const result = memoryStore.getResultById(req.params.id)
      return result ? res.json(result) : res.status(404).json({ message: 'Result not found' })
    }
    const result = await Result.findById(req.params.id)
      .populate('user')
      .populate('paper')
      .populate('subject')
    if (!result) {
      const fallback = memoryStore.getResultById(req.params.id)
      return fallback ? res.json(fallback) : res.status(404).json({ message: 'Result not found' })
    }
    res.json(result)
  } catch (error) {
    const fallback = memoryStore.getResultById(req.params.id)
    if (fallback) return res.json(fallback)
    res.status(500).json({ message: error.message })
  }
}

export const getUserResults = async (req, res) => {
  try {
    if (!isDBConnected()) {
      return res.json(memoryStore.getUserResults(req.params.userId))
    }
    const results = await Result.find({ user: req.params.userId })
      .populate('paper')
      .populate('subject')
      .sort({ attemptedAt: -1 })
    res.json(results)
  } catch (error) {
    res.json(memoryStore.getUserResults(req.params.userId))
  }
}

export const getUserStats = async (req, res) => {
  try {
    if (!isDBConnected()) {
      return res.json(memoryStore.getUserStats(req.params.userId))
    }
    const results = await Result.find({ user: req.params.userId })
    const stats = {
      totalTests: results.length,
      averageScore: results.length ? results.reduce((sum, r) => sum + r.percentage, 0) / results.length : 0,
      bestScore: results.length ? Math.max(...results.map(r => r.percentage)) : 0,
      totalMarks: results.reduce((sum, r) => sum + r.obtainedMarks, 0),
      totalPassed: results.filter(r => r.status === 'passed').length,
    }
    res.json(stats)
  } catch (error) {
    res.json(memoryStore.getUserStats(req.params.userId))
  }
}

export const createResult = async (req, res) => {
  try {
    const { paper, subject, totalQuestions, correctAnswers, totalMarks, userResponses } = req.body
    const obtainedMarks = totalQuestions ? (correctAnswers / totalQuestions) * totalMarks : 0
    const percentage = totalQuestions ? (correctAnswers / totalQuestions) * 100 : 0
    const status = percentage >= 80 ? 'passed' : 'failed'

    const payload = {
      user: req.userId || '64d000000000000000000001',
      userId: req.userId || '64d000000000000000000001',
      paper,
      subject,
      totalQuestions,
      correctAnswers,
      totalMarks,
      obtainedMarks,
      percentage,
      status,
      userResponses,
      duration: req.body.duration || 0,
    }

    if (!isDBConnected()) {
      const result = memoryStore.createResult(payload)
      return res.status(201).json(result)
    }

    const result = await Result.create(payload)
    res.status(201).json(result)
  } catch (error) {
    // If mongo fails, store in memory as fallback
    const result = memoryStore.createResult(req.body)
    res.status(201).json(result)
  }
}

export const updateResult = async (req, res) => {
  try {
    if (isDBConnected()) {
      const result = await Result.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      )
      return res.json(result)
    }
    res.json({ message: 'Result updated' })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const deleteResult = async (req, res) => {
  try {
    if (isDBConnected()) {
      await Result.findByIdAndDelete(req.params.id)
    }
    res.json({ message: 'Result deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
