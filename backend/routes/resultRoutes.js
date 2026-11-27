import express from 'express'
import {
  getResults,
  getResultById,
  getUserResults,
  getUserStats,
  createResult,
  updateResult,
  deleteResult
} from '../controllers/resultController.js'
import { optionalAuth } from '../middleware/auth.js'

const router = express.Router()

router.get('/', getResults)
router.get('/:id', getResultById)
router.get('/user/:userId', getUserResults)
router.get('/stats/:userId', getUserStats)
router.post('/', optionalAuth, createResult)
router.put('/:id', updateResult)
router.delete('/:id', deleteResult)

export default router
