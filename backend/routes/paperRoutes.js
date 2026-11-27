import express from 'express'
import {
  getPapers,
  getPaperById,
  getPapersBySubject,
  createPaper,
  updatePaper,
  deletePaper
} from '../controllers/paperController.js'

const router = express.Router()

router.get('/', getPapers)
router.get('/:id', getPaperById)
router.get('/subject/:subjectId', getPapersBySubject)
router.post('/', createPaper)
router.put('/:id', updatePaper)
router.delete('/:id', deletePaper)

export default router
