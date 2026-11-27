import Question from '../models/Question.js'
import { isDBConnected } from '../config/database.js'
import { memoryStore } from '../config/memoryStore.js'

export const getQuestions = async (req, res) => {
  try {
    if (!isDBConnected()) {
      return res.json(memoryStore.getQuestions())
    }
    const questions = await Question.find().populate('paper')
    res.json(questions.length > 0 ? questions : memoryStore.getQuestions())
  } catch (error) {
    res.json(memoryStore.getQuestions())
  }
}

export const getQuestionById = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const question = memoryStore.getQuestionById(req.params.id)
      return question ? res.json(question) : res.status(404).json({ message: 'Question not found' })
    }
    const question = await Question.findById(req.params.id).populate('paper')
    if (!question) {
      const fallback = memoryStore.getQuestionById(req.params.id)
      return fallback ? res.json(fallback) : res.status(404).json({ message: 'Question not found' })
    }
    res.json(question)
  } catch (error) {
    const fallback = memoryStore.getQuestionById(req.params.id)
    if (fallback) return res.json(fallback)
    res.status(500).json({ message: error.message })
  }
}

export const getQuestionsByPaper = async (req, res) => {
  try {
    if (!isDBConnected()) {
      return res.json(memoryStore.getQuestionsByPaper(req.params.paperId))
    }
    const questions = await Question.find({ paper: req.params.paperId }).sort({
      questionNumber: 1,
      createdAt: 1,
    })
    res.json(questions.length > 0 ? questions : memoryStore.getQuestionsByPaper(req.params.paperId))
  } catch (error) {
    res.json(memoryStore.getQuestionsByPaper(req.params.paperId))
  }
}

export const createQuestion = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const question = memoryStore.createQuestion(req.body)
      return res.status(201).json(question)
    }
    const question = await Question.create(req.body)
    res.status(201).json(question)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const updateQuestion = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const question = memoryStore.getQuestionById(req.params.id)
      if (question) Object.assign(question, req.body)
      return res.json(question || { message: 'Updated' })
    }
    const question = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    res.json(question)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const deleteQuestion = async (req, res) => {
  try {
    if (isDBConnected()) {
      await Question.findByIdAndDelete(req.params.id)
    }
    res.json({ message: 'Question deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
