import {
  Alert,
  Box,
  Button,
  Chip,
  Collapse,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Paper,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import DownloadIcon from '@mui/icons-material/Download'
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf'
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined'
import TimerIcon from '@mui/icons-material/Timer'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined'
import FactCheckIcon from '@mui/icons-material/FactCheck'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import CloseIcon from '@mui/icons-material/Close'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PaperAnswerUploader from './PaperAnswerUploader'
import { getSolutionForQuestion, localPaperSolutions } from '../data/localPaperSolutions'
import {
  clearPaperAttachments,
  loadPaperAttachmentsMap,
  savePaperAttachmentsMap,
} from '../utils/attachmentStorage'

const formatTime = (seconds) => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60

  return `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
}

const normalizeAnswerText = (value) =>
  String(value || '')
    .trim()
    .replace(/,/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase()

const isQuestionAnswered = (answerId, answers, workingNotes, attachments) =>
  Boolean(
    answers[answerId]?.trim() ||
      workingNotes[answerId]?.trim() ||
      (attachments[answerId] && attachments[answerId].length > 0)
  )

const getSectionAnswerCount = (section, answers, workingNotes, attachments) =>
  section.answers.filter((answer) =>
    isQuestionAnswered(answer.id, answers, workingNotes, attachments)
  ).length

export default function LocalPaperPractice({ paper }) {
  const navigate = useNavigate()
  const storageKey = `ol-ready:${paper.id}:answers`
  const [activeSection, setActiveSection] = useState(paper.sections[0]?.id || '')
  const [answers, setAnswers] = useState({})
  const [workingNotes, setWorkingNotes] = useState({})
  const [attachments, setAttachments] = useState({})
  const [attachmentsLoaded, setAttachmentsLoaded] = useState(false)
  const [revealedSolutions, setRevealedSolutions] = useState({})
  const [showMarkingSchemeModal, setShowMarkingSchemeModal] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(paper.durationMinutes * 60)

  useEffect(() => {
    const savedState = localStorage.getItem(storageKey)
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState)
        setAnswers(parsedState.answers || {})
        setWorkingNotes(parsedState.workingNotes || {})
        setTimeRemaining(parsedState.timeRemaining ?? paper.durationMinutes * 60)
      } catch (error) {
        console.error('Unable to read saved paper answers:', error)
      }
    }

    let mounted = true
    loadPaperAttachmentsMap(paper.id).then((loadedMap) => {
      if (mounted) {
        setAttachments(loadedMap || {})
        setAttachmentsLoaded(true)
      }
    })
    return () => {
      mounted = false
    }
  }, [paper.durationMinutes, paper.id, storageKey])

  useEffect(() => {
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        answers,
        workingNotes,
        timeRemaining,
      })
    )
  }, [answers, storageKey, timeRemaining, workingNotes])

  useEffect(() => {
    if (!attachmentsLoaded) return
    savePaperAttachmentsMap(paper.id, attachments)
  }, [attachments, attachmentsLoaded, paper.id])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((current) => {
        if (current <= 0) {
          return 0
        }
        return current - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const currentSection =
    paper.sections.find((section) => section.id === activeSection) || paper.sections[0]

  const allAnswerItems = useMemo(
    () => paper.sections.flatMap((section) => section.answers),
    [paper.sections]
  )

  const totalAnswerCount = allAnswerItems.length

  const answeredCount = useMemo(
    () =>
      allAnswerItems.filter((item) =>
        isQuestionAnswered(item.id, answers, workingNotes, attachments)
      ).length,
    [allAnswerItems, answers, attachments, workingNotes]
  )

  const totalAttachmentCount = useMemo(
    () => Object.values(attachments).reduce((sum, list) => sum + (list?.length || 0), 0),
    [attachments]
  )

  const handleAnswerChange = (answerId, value) => {
    setAnswers((current) => ({
      ...current,
      [answerId]: value,
    }))
  }

  const handleWorkingChange = (answerId, value) => {
    setWorkingNotes((current) => ({
      ...current,
      [answerId]: value,
    }))
  }

  const handleAttachmentsChange = (answerId, nextList) => {
    setAttachments((current) => ({
      ...current,
      [answerId]: nextList,
    }))
  }

  const toggleRevealSolution = (answerId) => {
    setRevealedSolutions((current) => ({
      ...current,
      [answerId]: !current[answerId],
    }))
  }

  const handleDownload = () => {
    const answerText = paper.sections
      .filter((section) => section.answers.length > 0)
      .map((section) => {
        const rows = section.answers
          .map((answer) => {
            const typed = answers[answer.id]?.trim() || '-'
            const steps = workingNotes[answer.id]?.trim()
            const attCount = attachments[answer.id]?.length || 0
            const sol = getSolutionForQuestion(paper.id, answer.id)
            return [
              `ප්‍රශ්නය ${answer.label}: ${typed}`,
              steps ? `  විසඳුම් පියවර: ${steps}` : null,
              attCount ? `  උඩුගත කළ පිළිතුරු පත්‍ර පිටු: ${attCount}` : null,
              sol ? `  නිවැරදි පිළිතුර: ${sol.answer}` : null,
            ]
              .filter(Boolean)
              .join('\n')
          })
          .join('\n\n')

        return `${section.title}\n${rows}`
      })
      .join('\n\n')

    const fileContent = `${paper.titleSi}\n${paper.titleEn}\n\n${answerText}`
    const link = document.createElement('a')

    link.setAttribute(
      'href',
      `data:text/plain;charset=utf-8,${encodeURIComponent(fileContent)}`
    )
    link.setAttribute('download', `${paper.id}-answers.txt`)
    link.style.display = 'none'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleClearAnswers = async () => {
    const confirmed = window.confirm('සුරකින ලද පිළිතුරු සහ උඩුගත කළ පත්‍ර මකා දමන්නද?')
    if (!confirmed) return

    setAnswers({})
    setWorkingNotes({})
    setAttachments({})
    setRevealedSolutions({})
    setTimeRemaining(paper.durationMinutes * 60)
    localStorage.removeItem(storageKey)
    await clearPaperAttachments(paper.id)
  }

  const handleSubmitForReview = () => {
    const enrichedQuestions = allAnswerItems.map((item, idx) => {
      const sol = getSolutionForQuestion(paper.id, item.id)
      const userAnswer = answers[item.id] || ''
      const userNorm = normalizeAnswerText(userAnswer)
      const isAutoGradable = Boolean(sol?.autoGradable && sol?.acceptedAnswers?.length)

      let isCorrect = null
      if (isAutoGradable) {
        isCorrect = sol.acceptedAnswers.some(
          (candidate) => normalizeAnswerText(candidate) === userNorm
        )
      }

      return {
        id: item.id,
        questionNumber: `${item.sectionTitle ? `${item.sectionTitle} - ` : ''}${item.label}`,
        text: `${item.sectionTitle || ''} ප්‍රශ්නය ${item.label}`,
        questionType: isAutoGradable ? 'short_answer' : 'essay',
        marks: sol?.marks || 10,
        correctAnswer: sol?.answer || 'ලකුණු දීමේ පටිපාටිය බලන්න',
        explanation: sol?.steps || '',
        subAnswers: sol?.subAnswers || [],
        userAnswer,
        workingText: workingNotes[item.id] || '',
        attachments: attachments[item.id] || [],
        isManuallyReviewed: !isAutoGradable,
        isCorrect,
        sortOrder: idx + 1,
      }
    })

    const autoGradableQuestions = enrichedQuestions.filter((q) => !q.isManuallyReviewed)
    const manualReviewQuestions = enrichedQuestions.filter((q) => q.isManuallyReviewed)
    const correctAnswers = autoGradableQuestions.filter((q) => q.isCorrect).length
    const autoGradableMarks = autoGradableQuestions.reduce((sum, q) => sum + (q.marks || 0), 0)
    const manualReviewMarks = manualReviewQuestions.reduce((sum, q) => sum + (q.marks || 0), 0)
    const obtainedMarks = autoGradableQuestions.reduce(
      (sum, q) => sum + (q.isCorrect ? q.marks || 0 : 0),
      0
    )
    const scorePercentage = autoGradableMarks ? (obtainedMarks / autoGradableMarks) * 100 : 0

    navigate(`/results/result_${Date.now()}`, {
      state: {
        paperTitle: paper.titleSi,
        subjectName: paper.subjectName,
        totalQuestions: enrichedQuestions.length,
        gradableQuestionCount: autoGradableQuestions.length,
        manualReviewCount: manualReviewQuestions.length,
        correctAnswers,
        totalMarks: paper.totalMarks || autoGradableMarks + manualReviewMarks,
        autoGradableMarks,
        manualReviewMarks,
        obtainedMarks,
        scorePercentage,
        userResponses: answers,
        workingNotes,
        attachmentsByQuestion: attachments,
        questions: enrichedQuestions,
      },
    })
  }

  const paperSolutionMap = localPaperSolutions[paper.id] || {}

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <Container maxWidth="xl">
        <Box className="mb-6">
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/past-papers')}
            className="text-primary mb-4"
          >
            ආපසු
          </Button>

          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', lg: 'row' },
              justifyContent: 'space-between',
              gap: 3,
            }}
          >
            <Box>
              <Typography
                variant="h3"
                className="font-bold text-gray-900 mb-2"
                sx={{ fontSize: { xs: '28px', md: '38px' } }}
              >
                {paper.titleSi}
              </Typography>
              <Typography variant="h6" className="text-gray-600 mb-4">
                {paper.titleEn}
              </Typography>
              <Box className="flex flex-wrap gap-2">
                <Chip label={paper.paperCode} color="primary" variant="filled" />
                <Chip label={`${paper.durationMinutes} මිනිත්තු`} variant="outlined" />
                <Chip label={`පිළිතුරු ${answeredCount}/${totalAnswerCount}`} variant="outlined" />
                <Chip
                  label={`උඩුගත පත්‍ර පිටු: ${totalAttachmentCount}`}
                  color={totalAttachmentCount > 0 ? 'success' : 'default'}
                  variant="outlined"
                />
                <Chip label={`වසර ${paper.year}`} variant="outlined" />
              </Box>
            </Box>

            <Paper
              elevation={0}
              sx={{
                p: 3,
                minWidth: { xs: '100%', lg: 340 },
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Box className="flex items-center gap-2 mb-2">
                <TimerIcon color={timeRemaining <= 600 ? 'error' : 'primary'} />
                <Typography variant="h6" className="font-bold">
                  {formatTime(timeRemaining)}
                </Typography>
              </Box>
              <Typography variant="body2" className="text-gray-600 mb-4">
                පිළිතුරු හා කඩදාසි ඡායාරූප ස්වයංක්‍රීයව සුරකිනු ලැබේ.
              </Typography>
              <Box className="flex flex-wrap gap-2">
                <Button
                  component="a"
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  startIcon={<PictureAsPdfIcon />}
                  variant="outlined"
                  size="small"
                >
                  PDF බලන්න
                </Button>
                <Button
                  onClick={() => setShowMarkingSchemeModal(true)}
                  startIcon={<MenuBookIcon />}
                  variant="outlined"
                  color="secondary"
                  size="small"
                >
                  නිවැරදි පිළිතුරු සහ පියවර
                </Button>
                <Button
                  onClick={handleSubmitForReview}
                  startIcon={<FactCheckIcon />}
                  variant="contained"
                  color="success"
                  size="small"
                >
                  පරීක්ෂා කර ලකුණු බලන්න
                </Button>
              </Box>
            </Paper>
          </Box>
        </Box>

        {timeRemaining === 0 && (
          <Alert severity="warning" className="mb-6">
            වෙලාව අවසන්. ඔබගේ පිළිතුරු සහ උඩුගත කළ පත්‍ර තවමත් සුරක්ෂිතව තිබේ.
          </Alert>
        )}

        <Paper elevation={0} sx={{ p: 1, mb: 3, border: '1px solid', borderColor: 'divider' }}>
          <Tabs
            value={activeSection}
            onChange={(_, nextSection) => setActiveSection(nextSection)}
            variant="scrollable"
            scrollButtons="auto"
          >
            {paper.sections.map((section) => (
              <Tab
                key={section.id}
                value={section.id}
                label={`${section.title} (${getSectionAnswerCount(
                  section,
                  answers,
                  workingNotes,
                  attachments
                )}/${section.answers.length})`}
              />
            ))}
          </Tabs>
        </Paper>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.3fr) minmax(380px, 1fr)' },
            gap: 3,
          }}
        >
          {/* Left pane: Scanned Paper Pages */}
          <Box>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, md: 3 },
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="h5" className="font-bold text-gray-900 mb-1">
                {currentSection.title}
              </Typography>
              <Typography variant="body2" className="text-gray-600 mb-4">
                {currentSection.description}
              </Typography>

              <Box className="space-y-4">
                {currentSection.pages.map((page) => (
                  <Box
                    key={page.pageNumber}
                    sx={{
                      border: '1px solid',
                      borderColor: 'divider',
                      overflow: 'hidden',
                      backgroundColor: '#fff',
                    }}
                  >
                    <Box
                      sx={{
                        px: 2,
                        py: 1,
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        backgroundColor: '#f8fafc',
                      }}
                    >
                      <Typography variant="body2" className="font-semibold text-gray-700">
                        පිටුව {page.pageNumber}
                      </Typography>
                    </Box>
                    <Box
                      component="img"
                      src={page.imageUrl}
                      alt={`${paper.titleSi} පිටුව ${page.pageNumber}`}
                      loading="lazy"
                      sx={{
                        display: 'block',
                        width: '100%',
                        height: 'auto',
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </Paper>
          </Box>

          {/* Right pane: Answers, Paper Upload & Step-by-Step Solutions */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, md: 3 },
              border: '1px solid',
              borderColor: 'divider',
              alignSelf: 'start',
              position: { lg: 'sticky' },
              top: 16,
              maxHeight: { lg: 'calc(100vh - 32px)' },
              overflowY: { lg: 'auto' },
            }}
          >
            <Box className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <Typography variant="h5" className="font-bold text-gray-900">
                පිළිතුරු පත්‍රය
              </Typography>
              <Button
                size="small"
                variant="text"
                color="secondary"
                startIcon={<MenuBookIcon fontSize="small" />}
                onClick={() => setShowMarkingSchemeModal(true)}
              >
                ලකුණු දීමේ පටිපාටිය
              </Button>
            </Box>
            <Typography variant="body2" className="text-gray-600 mb-4">
              {currentSection.answers.length > 0
                ? 'අවසන් පිළිතුර ලියා, අවශ්‍ය පියවර සඳහා කඩදාසියේ ලියූ ඡායාරූපය අමුණන්න.'
                : 'මෙම ටැබ් එකේ උපදෙස් පමණක් ඇත.'}
            </Typography>

            {currentSection.answers.length === 0 ? (
              <Alert severity="info" className="mb-4">
                ඉහළින් ඇති පිටුව කියවා ඊළඟ කොටසට ගොස් පිළිතුරු ලියන්න.
              </Alert>
            ) : (
              <Box className="space-y-4">
                {currentSection.answers.map((answer) => {
                  const solution = getSolutionForQuestion(paper.id, answer.id)
                  const isRevealed = Boolean(revealedSolutions[answer.id])
                  const answered = isQuestionAnswered(
                    answer.id,
                    answers,
                    workingNotes,
                    attachments
                  )

                  return (
                    <Paper
                      key={answer.id}
                      variant="outlined"
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        borderColor: answered ? 'primary.main' : 'divider',
                        backgroundColor: '#fff',
                      }}
                    >
                      <Box className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                        <Box className="flex items-center gap-1.5">
                          <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                            ප්‍රශ්නය {answer.label}
                          </Typography>
                          {solution?.marks && (
                            <Chip
                              label={`${solution.marks} ලකුණු`}
                              size="small"
                              variant="outlined"
                              sx={{ height: 20, fontSize: '11px' }}
                            />
                          )}
                          {answered && <CheckCircleIcon color="success" sx={{ fontSize: 16 }} />}
                        </Box>

                        {solution && (
                          <Button
                            size="small"
                            color="warning"
                            variant={isRevealed ? 'contained' : 'text'}
                            startIcon={<LightbulbOutlinedIcon fontSize="small" />}
                            onClick={() => toggleRevealSolution(answer.id)}
                            sx={{ fontSize: '12px', py: 0.25 }}
                          >
                            {isRevealed ? 'පිළිතුර සඟවන්න' : 'නිවැරදි පිළිතුර සහ පියවර'}
                          </Button>
                        )}
                      </Box>

                      <TextField
                        label={`ප්‍රශ්නය ${answer.label} — අවසන් පිළිතුර`}
                        value={answers[answer.id] || ''}
                        onChange={(event) => handleAnswerChange(answer.id, event.target.value)}
                        fullWidth
                        multiline={answer.multiline}
                        minRows={answer.multiline ? Math.max(2, (answer.minRows || 3) - 1) : 1}
                        size="small"
                      />

                      <PaperAnswerUploader
                        questionLabel={`ප්‍ර. ${answer.label}`}
                        attachments={attachments[answer.id] || []}
                        onAttachmentsChange={(nextList) =>
                          handleAttachmentsChange(answer.id, nextList)
                        }
                        workingText={workingNotes[answer.id] || ''}
                        onWorkingTextChange={(text) => handleWorkingChange(answer.id, text)}
                        defaultExpandedWorking={answer.multiline}
                        compact
                      />

                      {solution && (
                        <Collapse in={isRevealed}>
                          <Alert
                            severity="success"
                            icon={<LightbulbOutlinedIcon />}
                            sx={{ mt: 1.5, borderRadius: 1.5 }}
                          >
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                              නිවැරදි පිළිතුර: {solution.answer}
                            </Typography>
                            <Typography
                              component="pre"
                              variant="body2"
                              sx={{
                                whiteSpace: 'pre-wrap',
                                fontFamily: '"Noto Sans Sinhala", monospace',
                                fontSize: '12.5px',
                                lineHeight: 1.65,
                                m: 0,
                                color: '#14532d',
                              }}
                            >
                              {solution.steps}
                            </Typography>
                          </Alert>
                        </Collapse>
                      )}
                    </Paper>
                  )
                })}
              </Box>
            )}

            <Box className="flex flex-wrap gap-2 mt-6">
              <Button startIcon={<SaveOutlinedIcon />} variant="outlined" disabled size="small">
                ස්වයංක්‍රීය සුරැකීම
              </Button>
              <Button
                onClick={handleSubmitForReview}
                startIcon={<FactCheckIcon />}
                variant="contained"
                color="success"
                size="small"
              >
                පරීක්ෂා කර ප්‍රතිඵල බලන්න
              </Button>
              <Button
                onClick={handleDownload}
                startIcon={<DownloadIcon />}
                variant="outlined"
                size="small"
              >
                පිළිතුරු බාගන්න
              </Button>
              <Button
                onClick={handleClearAnswers}
                startIcon={<DeleteOutlineIcon />}
                variant="outlined"
                color="error"
                size="small"
              >
                මකන්න
              </Button>
            </Box>
          </Paper>
        </Box>
      </Container>

      {/* Full Paper Marking Scheme Modal */}
      <Dialog
        open={showMarkingSchemeModal}
        onClose={() => setShowMarkingSchemeModal(false)}
        maxWidth="md"
        fullWidth
        scroll="paper"
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h6" fontWeight="bold">
              📋 {paper.titleSi} — නිවැරදි පිළිතුරු සහ විසඳුම් පියවර
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {paper.titleEn} (Marking Scheme & Step-by-Step Working)
            </Typography>
          </Box>
          <IconButton onClick={() => setShowMarkingSchemeModal(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          {Object.keys(paperSolutionMap).length === 0 ? (
            <Alert severity="info">මෙම පත්‍රය සඳහා පිළිතුරු දත්ත තවම ඇතුළත් කර නොමැත.</Alert>
          ) : (
            <Box className="space-y-4">
              {paper.sections
                .filter((section) => section.answers.length > 0)
                .map((section) => (
                  <Box key={section.id}>
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      color="primary"
                      sx={{ mb: 1.5, borderBottom: '2px solid', borderColor: 'primary.main', pb: 0.5 }}
                    >
                      {section.title} ({section.description})
                    </Typography>

                    <Box className="space-y-3">
                      {section.answers.map((answer) => {
                        const sol = getSolutionForQuestion(paper.id, answer.id)
                        if (!sol) return null
                        return (
                          <Paper
                            key={answer.id}
                            variant="outlined"
                            sx={{ p: 2, borderRadius: 2, backgroundColor: '#f8fafc' }}
                          >
                            <Box className="flex justify-between items-center gap-2 mb-1 flex-wrap">
                              <Typography variant="subtitle2" fontWeight="bold">
                                ප්‍රශ්නය {answer.label}
                              </Typography>
                              <Chip label={`${sol.marks} ලකුණු`} size="small" color="primary" />
                            </Box>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 'bold', color: '#15803d', mb: 1 }}
                            >
                              පිළිතුර: {sol.answer}
                            </Typography>
                            <Divider sx={{ my: 1 }} />
                            <Typography
                              component="pre"
                              variant="body2"
                              sx={{
                                whiteSpace: 'pre-wrap',
                                fontFamily: '"Noto Sans Sinhala", monospace',
                                fontSize: '12.5px',
                                lineHeight: 1.7,
                                color: '#1e293b',
                                m: 0,
                              }}
                            >
                              {sol.steps}
                            </Typography>
                          </Paper>
                        )
                      })}
                    </Box>
                  </Box>
                ))}
            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setShowMarkingSchemeModal(false)} variant="contained">
            වසන්න
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}
