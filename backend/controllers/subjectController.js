import Subject from '../models/Subject.js'
import { isDBConnected } from '../config/database.js'
import { memoryStore } from '../config/memoryStore.js'

export const getAllSubjects = async (req, res) => {
  try {
    if (!isDBConnected()) {
      return res.json(memoryStore.getSubjects())
    }
    const subjects = await Subject.find({ isActive: true })
    res.json(subjects.length > 0 ? subjects : memoryStore.getSubjects())
  } catch (error) {
    res.json(memoryStore.getSubjects())
  }
}

export const getSubjectById = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const subject = memoryStore.getSubjectById(req.params.id)
      return subject ? res.json(subject) : res.status(404).json({ message: 'Subject not found' })
    }
    const subject = await Subject.findById(req.params.id)
    if (!subject) {
      const fallback = memoryStore.getSubjectById(req.params.id)
      return fallback ? res.json(fallback) : res.status(404).json({ message: 'Subject not found' })
    }
    res.json(subject)
  } catch (error) {
    const fallback = memoryStore.getSubjectById(req.params.id)
    if (fallback) return res.json(fallback)
    res.status(500).json({ message: error.message })
  }
}

export const createSubject = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const newSubject = memoryStore.createSubject(req.body)
      return res.status(201).json(newSubject)
    }
    const subject = await Subject.create(req.body)
    res.status(201).json(subject)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const updateSubject = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const subject = memoryStore.getSubjectById(req.params.id)
      if (subject) Object.assign(subject, req.body)
      return res.json(subject || { message: 'Updated' })
    }
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    res.json(subject)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const deleteSubject = async (req, res) => {
  try {
    if (isDBConnected()) {
      await Subject.findByIdAndDelete(req.params.id)
    }
    res.json({ message: 'Subject deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
