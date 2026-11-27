import Paper from '../models/Paper.js'
import { isDBConnected } from '../config/database.js'
import { memoryStore } from '../config/memoryStore.js'

export const getPapers = async (req, res) => {
  try {
    if (!isDBConnected()) {
      return res.json(memoryStore.getPapers())
    }
    const papers = await Paper.find().populate('subject')
    res.json(papers.length > 0 ? papers : memoryStore.getPapers())
  } catch (error) {
    res.json(memoryStore.getPapers())
  }
}

export const getPaperById = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const paper = memoryStore.getPaperById(req.params.id)
      return paper ? res.json(paper) : res.status(404).json({ message: 'Paper not found' })
    }
    const paper = await Paper.findById(req.params.id).populate('subject')
    if (!paper) {
      const fallback = memoryStore.getPaperById(req.params.id)
      return fallback ? res.json(fallback) : res.status(404).json({ message: 'Paper not found' })
    }
    res.json(paper)
  } catch (error) {
    const fallback = memoryStore.getPaperById(req.params.id)
    if (fallback) return res.json(fallback)
    res.status(500).json({ message: error.message })
  }
}

export const getPapersBySubject = async (req, res) => {
  try {
    if (!isDBConnected()) {
      return res.json(memoryStore.getPapersBySubject(req.params.subjectId))
    }
    const papers = await Paper.find({ subject: req.params.subjectId }).populate('subject')
    res.json(papers.length > 0 ? papers : memoryStore.getPapersBySubject(req.params.subjectId))
  } catch (error) {
    res.json(memoryStore.getPapersBySubject(req.params.subjectId))
  }
}

export const createPaper = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const paper = memoryStore.createPaper(req.body)
      return res.status(201).json(paper)
    }
    const paper = await Paper.create(req.body)
    res.status(201).json(paper)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const updatePaper = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const paper = memoryStore.getPaperById(req.params.id)
      if (paper) Object.assign(paper, req.body)
      return res.json(paper || { message: 'Updated' })
    }
    const paper = await Paper.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    res.json(paper)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const deletePaper = async (req, res) => {
  try {
    if (isDBConnected()) {
      await Paper.findByIdAndDelete(req.params.id)
    }
    res.json({ message: 'Paper deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
