import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Collapse,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  IconButton,
  LinearProgress,
  Paper,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from '@mui/material'
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect, useCallback, useMemo } from 'react'
import { getPaperById, getQuestionsByPaper, submitPaperResult } from '../services/api'
import TimerIcon from '@mui/icons-material/Timer'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import CloseIcon from '@mui/icons-material/Close'
import { getLocalPaperById } from '../data/localPapers'
import LocalPaperPractice from '../components/LocalPaperPractice'
import PaperAnswerUploader from '../components/PaperAnswerUploader'
import { loadPaperAttachmentsMap, savePaperAttachmentsMap } from '../utils/attachmentStorage'

const legacyMockQuestions = {
  1: [
    {
      id: 1,
      text: '"ස්වභාවධර්ම" කලා ගණනට අයත් කර ඇත්තේ කුමන භාගයට අයිතිද?',
      options: ['කණ්ඩය', 'සිතුවම්', 'සංවේදනයයි'],
      correctAnswer: 'සිතුවම්',
      explanation: 'ස්වභාවධර්ම කලා ගණන සිතුවම් කලාවට අයත් වේ.',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 2,
      text: 'සිංහල ව්‍යාකරණයේ ගුණ නාම පදයට උදාහරණයක් වනුයේ:',
      options: ['තරු', 'සුදු', 'දුටුවෙතුන්'],
      correctAnswer: 'සුදු',
      explanation: 'නාම පදයක ගුණ හෝ වර්ණ දක්වන "සුදු" ගුණ නාම පදයකි.',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 3,
      text: 'වෙස්සන්තර ජාතකයේ ප්‍රධාන චරිතය:',
      options: ['වෙස්සන්තර රජු', 'හිතන්න', 'දූතයා'],
      correctAnswer: 'වෙස්සන්තර රජු',
      explanation: 'දාන පාරමිතාව පුරණ වෙස්සන්තර රජු ප්‍රධාන චරිතයයි.',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 4,
      text: 'සිරි සුමංගල විලාසිනී කෙබඳු කෘතියක්ද?',
      options: ['දීඝ නිකාය අටුවාවකි', 'කාව්‍යකෘතිය', 'නාටකයකි'],
      correctAnswer: 'දීඝ නිකාය අටුවාවකි',
      explanation: 'බුද්ධඝෝෂ හිමියන්ගේ දීඝ නිකාය අටුවාව සුමංගල විලාසිනී වේ.',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 5,
      text: 'පන්සිය පනස් ජාතක පොතේ බෝධිසත්ව කතා ගණන ආසන්න වශයෙන්:',
      options: ['200', '500', '550'],
      correctAnswer: '550',
      explanation: 'ජාතක කථා 547/550 ක් පන්සිය පනස් ජාතක පොතේ ඇතුළත්ය.',
      marks: 5,
      questionType: 'multiple_choice',
    },
  ],
  5: [
    {
      id: 1,
      text: 'What is the past tense of "run"?',
      options: ['ran', 'runned', 'running'],
      correctAnswer: 'ran',
      explanation: '"Run" is an irregular verb; its past tense is "ran".',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 2,
      text: 'Choose the correct sentence:',
      options: ['He go to school', 'He goes to school', 'He going to school'],
      correctAnswer: 'He goes to school',
      explanation: 'Third-person singular subject "He" takes "goes" in present simple.',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 3,
      text: 'Which word is a noun?',
      options: ['quickly', 'beautiful', 'happiness'],
      correctAnswer: 'happiness',
      explanation: '"Happiness" is an abstract noun.',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 4,
      text: 'What is the opposite of "rich"?',
      options: ['poor', 'happy', 'strong'],
      correctAnswer: 'poor',
      explanation: 'Antonym of rich is poor.',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 5,
      text: '"To make a long story short" means:',
      options: ['to shorten a story', 'to summarize briefly', 'to tell slowly'],
      correctAnswer: 'to summarize briefly',
      explanation: 'It means giving the main point briefly.',
      marks: 5,
      questionType: 'multiple_choice',
    },
  ],
}

const isObjectIdLike = (value) => /^[a-f0-9]{24}$/i.test(value)

const normalizeAnswer = (value) =>
  String(value || '')
    .trim()
    .replace(/,/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase()

const formatTime = (seconds) => {
  const hours = Math.floor(seconds / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  return `${hours.toString().padStart(2, '0')}:${mins
    .toString()
    .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

const getDisplayTitle = (paper, isLegacy) => {
  if (isLegacy) {
    return 'Practice Paper'
  }

  if (!paper) {
    return 'Practice'
  }

  return `${paper.subject?.name || 'Paper'} - ${paper.year}${paper.month ? ` (${paper.month})` : ''}`
}

export default function PracticePage() {
  const { paperId } = useParams()
  const navigate = useNavigate()
  const localPaper = getLocalPaperById(paperId)

  const [questions, setQuestions] = useState([])
  const [paper, setPaper] = useState(null)
  const [responses, setResponses] = useState({})
  const [workingNotes, setWorkingNotes] = useState({})
  const [attachments, setAttachments] = useState({})
  const [attachmentsLoaded, setAttachmentsLoaded] = useState(false)
  const [revealedQuestions, setRevealedQuestions] = useState({})
  const [showAnswerKeyModal, setShowAnswerKeyModal] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(180 * 60)
  const [showSubmitDialog, setShowSubmitDialog] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isLegacyPaper, setIsLegacyPaper] = useState(false)

  const isQuestionAnswered = useCallback(
    (questionId) =>
      Boolean(
        String(responses[questionId] || '').trim() ||
          String(workingNotes[questionId] || '').trim() ||
          (attachments[questionId] && attachments[questionId].length > 0)
      ),
    [attachments, responses, workingNotes]
  )

  const answeredCount = useMemo(
    () =>
      questions.filter((q) => isQuestionAnswered(q._id || q.id)).length,
    [isQuestionAnswered, questions]
  )

  const totalAttachmentCount = useMemo(
    () => Object.values(attachments).reduce((sum, list) => sum + (list?.length || 0), 0),
    [attachments]
  )

  const handleSubmit = useCallback(() => {
    setSubmitted(true)

    const enrichedQuestions = questions.map((question) => {
      const questionId = question._id || question.id
      const userAnswer = responses[questionId] || ''
      const isManuallyReviewed = question.questionType === 'essay'
      const isCorrect = isManuallyReviewed
        ? null
        : normalizeAnswer(userAnswer) === normalizeAnswer(question.correctAnswer)

      return {
        ...question,
        id: questionId,
        userAnswer,
        workingText: workingNotes[questionId] || '',
        attachments: attachments[questionId] || [],
        isCorrect,
        isManuallyReviewed,
      }
    })

    const autoGradableQuestions = enrichedQuestions.filter(
      (question) => !question.isManuallyReviewed
    )
    const manualReviewQuestions = enrichedQuestions.filter(
      (question) => question.isManuallyReviewed
    )
    const correctAnswers = autoGradableQuestions.filter((question) => question.isCorrect).length
    const autoGradableMarks = autoGradableQuestions.reduce(
      (total, question) => total + (question.marks || 0),
      0
    )
    const manualReviewMarks = manualReviewQuestions.reduce(
      (total, question) => total + (question.marks || 0),
      0
    )
    const obtainedMarks = autoGradableQuestions.reduce(
      (total, question) => total + (question.isCorrect ? question.marks || 0 : 0),
      0
    )
    const scorePercentage = autoGradableMarks
      ? (obtainedMarks / autoGradableMarks) * 100
      : 0

    // Save summary result to backend (non-blocking)
    if (!isLegacyPaper && paper?._id) {
      submitPaperResult({
        paper: paper._id,
        subject: typeof paper.subject === 'object' ? paper.subject?._id : paper.subject,
        totalQuestions: enrichedQuestions.length,
        correctAnswers,
        totalMarks: paper.totalMarks || 100,
        userResponses: responses,
        duration: Math.max(0, (paper.durationMinutes || 180) * 60 - timeRemaining),
      }).catch(() => {})
    }

    navigate(`/results/result_${Date.now()}`, {
      state: {
        paperTitle: getDisplayTitle(paper, isLegacyPaper),
        subjectName: paper?.subject?.name || '',
        totalQuestions: enrichedQuestions.length,
        gradableQuestionCount: autoGradableQuestions.length,
        manualReviewCount: manualReviewQuestions.length,
        correctAnswers,
        totalMarks:
          paper?.totalMarks ||
          enrichedQuestions.reduce((total, question) => total + (question.marks || 0), 0),
        autoGradableMarks,
        manualReviewMarks,
        obtainedMarks,
        scorePercentage,
        userResponses: responses,
        workingNotes,
        attachmentsByQuestion: attachments,
        questions: enrichedQuestions,
      },
    })
  }, [
    attachments,
    isLegacyPaper,
    navigate,
    paper,
    questions,
    responses,
    timeRemaining,
    workingNotes,
  ])

  useEffect(() => {
    if (localPaper) {
      return
    }

    let isMounted = true

    const loadPaper = async () => {
      try {
        setLoading(true)
        setError('')
        setResponses({})
        setWorkingNotes({})
        setRevealedQuestions({})
        setCurrentQuestionIndex(0)
        setShowSubmitDialog(false)
        setSubmitted(false)

        const savedNotes = localStorage.getItem(`ol-ready:${paperId}:notes`)
        if (savedNotes) {
          try {
            const parsed = JSON.parse(savedNotes)
            setResponses(parsed.responses || {})
            setWorkingNotes(parsed.workingNotes || {})
          } catch {
            // ignore corrupted storage
          }
        }

        const loadedAtt = await loadPaperAttachmentsMap(paperId)
        if (isMounted) {
          setAttachments(loadedAtt || {})
          setAttachmentsLoaded(true)
        }

        if (!isObjectIdLike(paperId) && legacyMockQuestions[paperId]) {
          if (!isMounted) {
            return
          }

          setIsLegacyPaper(true)
          setPaper({
            totalMarks: legacyMockQuestions[paperId].reduce(
              (total, question) => total + (question.marks || 0),
              0
            ),
            durationMinutes: 180,
            subject: { name: 'Legacy' },
          })
          setQuestions(legacyMockQuestions[paperId])
          setTimeRemaining(180 * 60)
          return
        }

        const [paperResponse, questionsResponse] = await Promise.all([
          getPaperById(paperId),
          getQuestionsByPaper(paperId),
        ])

        if (!isMounted) {
          return
        }

        const loadedPaper = paperResponse.data
        const loadedQuestions = (questionsResponse.data || [])
          .map((question, index) => ({
            ...question,
            id: question._id || question.id || `${paperId}-${index}`,
          }))
          .sort((a, b) => (a.questionNumber || 0) - (b.questionNumber || 0))

        setIsLegacyPaper(false)
        setPaper(loadedPaper)
        setQuestions(loadedQuestions)
        setTimeRemaining((loadedPaper?.durationMinutes || 180) * 60)
      } catch (loadError) {
        console.error('Error loading practice paper:', loadError)

        if (!isMounted) {
          return
        }

        if (legacyMockQuestions[paperId]) {
          setIsLegacyPaper(true)
          setPaper({
            totalMarks: legacyMockQuestions[paperId].reduce(
              (total, question) => total + (question.marks || 0),
              0
            ),
            durationMinutes: 180,
            subject: { name: 'Legacy' },
          })
          setQuestions(legacyMockQuestions[paperId])
          setTimeRemaining(180 * 60)
        } else {
          setError('ප්‍රශ්නපත්‍රය පූරණය කරගත නොහැකි විය.')
          setQuestions([])
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadPaper()

    return () => {
      isMounted = false
    }
  }, [localPaper, paperId])

  useEffect(() => {
    if (localPaper || loading) return
    localStorage.setItem(
      `ol-ready:${paperId}:notes`,
      JSON.stringify({ responses, workingNotes })
    )
  }, [loading, localPaper, paperId, responses, workingNotes])

  useEffect(() => {
    if (localPaper || !attachmentsLoaded) return
    savePaperAttachmentsMap(paperId, attachments)
  }, [attachments, attachmentsLoaded, localPaper, paperId])

  useEffect(() => {
    if (localPaper || loading || submitted || questions.length === 0) {
      return
    }

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          return 0
        }

        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [localPaper, loading, questions.length, submitted])

  useEffect(() => {
    if (localPaper || loading || submitted || questions.length === 0 || timeRemaining !== 0) {
      return
    }

    handleSubmit()
  }, [handleSubmit, localPaper, loading, questions.length, submitted, timeRemaining])

  if (localPaper) {
    return <LocalPaperPractice paper={localPaper} />
  }

  const currentQuestion = questions[currentQuestionIndex]
  const currentQuestionId = currentQuestion?._id || currentQuestion?.id
  const userAnswer = responses[currentQuestionId] || ''
  const isCurrentRevealed = Boolean(revealedQuestions[currentQuestionId])

  const handleAnswerChange = (value) => {
    if (!currentQuestionId) {
      return
    }

    setResponses((currentResponses) => ({
      ...currentResponses,
      [currentQuestionId]: value,
    }))
  }

  const handleWorkingChange = (value) => {
    if (!currentQuestionId) return
    setWorkingNotes((current) => ({
      ...current,
      [currentQuestionId]: value,
    }))
  }

  const handleAttachmentsChange = (nextList) => {
    if (!currentQuestionId) return
    setAttachments((current) => ({
      ...current,
      [currentQuestionId]: nextList,
    }))
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const renderQuestionInput = () => {
    if (!currentQuestion) {
      return null
    }

    if (currentQuestion.options?.length) {
      return (
        <RadioGroup value={userAnswer} onChange={(event) => handleAnswerChange(event.target.value)}>
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <FormControlLabel
                key={`${currentQuestionId}-${index}`}
                value={option}
                control={<Radio />}
                label={<Typography className="ml-2 text-gray-800">{option}</Typography>}
                className="w-full p-3 rounded-lg border border-gray-200 hover:border-primary transition-colors"
              />
            ))}
          </div>
        </RadioGroup>
      )
    }

    if (currentQuestion.questionType === 'essay') {
      return (
        <TextField
          label="අවසන් පිළිතුර / සාරාංශය"
          value={userAnswer}
          onChange={(event) => handleAnswerChange(event.target.value)}
          placeholder="ඔබගේ පිළිතුර මෙහි ලියන්න (නැතහොත් පහතින් කඩදාසියේ ලියූ පිළිතුර උඩුගත කරන්න)"
          fullWidth
          multiline
          minRows={5}
        />
      )
    }

    return (
      <TextField
        label="අවසන් පිළිතුර"
        value={userAnswer}
        onChange={(event) => handleAnswerChange(event.target.value)}
        placeholder="ඔබගේ අවසන් පිළිතුර මෙහි ලියන්න"
        fullWidth
      />
    )
  }

  if (loading) {
    return (
      <Container maxWidth="md" className="py-10">
        <div className="text-center">
          <CircularProgress className="mb-4" />
          <Typography>ප්‍රශ්නපත්‍රය පූරණය වෙමින් පවතී...</Typography>
        </div>
      </Container>
    )
  }

  if (error) {
    return (
      <Container maxWidth="md" className="py-10">
        <Alert severity="error" className="mb-4">
          {error}
        </Alert>
        <Box className="flex gap-3">
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/past-papers')}>
            අතීත පත්‍ර වෙත
          </Button>
          <Button variant="contained" onClick={() => navigate('/')}>
            මුල් පිටුව
          </Button>
        </Box>
      </Container>
    )
  }

  if (!currentQuestion) {
    return (
      <Container maxWidth="md" className="py-10">
        <div className="text-center">
          <Typography>මෙම ප්‍රශ්නපත්‍රයට දැනට ප්‍රශ්න නොමැත.</Typography>
        </div>
      </Container>
    )
  }

  const requiresStepsByType =
    currentQuestion.questionType === 'essay' ||
    currentQuestion.questionType === 'short_answer' ||
    paper?.subject?.code === 'MATHS'

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <Container maxWidth="lg">
        <Box className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-4 gap-4 flex-wrap">
            <Box>
              <Button
                size="small"
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/past-papers')}
                sx={{ mb: 1, p: 0 }}
              >
                අතීත පත්‍ර වෙත
              </Button>
              <Typography variant="h5" className="font-bold">
                {getDisplayTitle(paper, isLegacyPaper)}
              </Typography>
              <Box className="flex flex-wrap gap-2 mt-1">
                <Chip label={`${paper?.durationMinutes || 180} මිනිත්තු`} size="small" />
                <Chip label={`පිළිතුරු ${answeredCount}/${questions.length}`} size="small" color="primary" variant="outlined" />
                <Chip label={`උඩුගත පත්‍ර: ${totalAttachmentCount}`} size="small" variant="outlined" />
              </Box>
            </Box>

            <Box className="flex items-center gap-3 flex-wrap">
              <Button
                variant="outlined"
                color="secondary"
                size="small"
                startIcon={<MenuBookIcon />}
                onClick={() => setShowAnswerKeyModal(true)}
              >
                නිවැරදි පිළිතුරු සහ පියවර
              </Button>
              <Box className="flex items-center gap-2 text-lg font-bold">
                <TimerIcon className="text-red-500" />
                <Typography className={timeRemaining < 600 ? 'text-red-500' : 'text-gray-900'}>
                  {formatTime(timeRemaining)}
                </Typography>
              </Box>
            </Box>
          </div>

          <div className="mb-4">
            <Typography variant="body2" className="text-gray-600 mb-2">
              ප්‍රශ්නය {currentQuestionIndex + 1}/{questions.length}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={((currentQuestionIndex + 1) / questions.length) * 100}
            />
          </div>

          <div className="flex gap-1.5 flex-wrap">
            {questions.map((question, index) => {
              const questionId = question._id || question.id
              const answered = isQuestionAnswered(questionId)

              return (
                <Button
                  key={questionId}
                  variant={currentQuestionIndex === index ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => setCurrentQuestionIndex(index)}
                  sx={{ minWidth: 42, px: 1 }}
                  className={
                    answered
                      ? currentQuestionIndex === index
                        ? 'gradient-primary'
                        : 'border-green-500 text-green-700'
                      : ''
                  }
                >
                  {question.questionNumber || index + 1}
                  {answered && <CheckCircleIcon sx={{ fontSize: 13, ml: 0.4 }} />}
                </Button>
              )
            })}
          </div>
        </Box>

        <Card className="question-card mb-8 shadow-lg">
          <CardContent className="p-6 md:p-8">
            <Box className="flex justify-between items-start gap-3 flex-wrap mb-4">
              <Typography variant="h6" className="font-bold text-gray-900" sx={{ flex: 1 }}>
                {currentQuestion.questionNumber || currentQuestionIndex + 1}. {currentQuestion.text}
              </Typography>

              <Button
                size="small"
                color="warning"
                variant={isCurrentRevealed ? 'contained' : 'outlined'}
                startIcon={<LightbulbOutlinedIcon />}
                onClick={() =>
                  setRevealedQuestions((prev) => ({
                    ...prev,
                    [currentQuestionId]: !prev[currentQuestionId],
                  }))
                }
              >
                {isCurrentRevealed ? 'පිළිතුර සඟවන්න' : 'නිවැරදි පිළිතුර බලන්න'}
              </Button>
            </Box>

            <Box className="flex gap-2 flex-wrap mb-6">
              <Chip label={`${currentQuestion.marks || 0} ලකුණු`} size="small" color="primary" />
              <Chip
                label={
                  currentQuestion.questionType === 'essay'
                    ? 'විස්තරාත්මක පිළිතුර'
                    : currentQuestion.questionType === 'short_answer'
                      ? 'කෙටි පිළිතුර (පියවර සහිත)'
                      : 'බහුවරණ'
                }
                size="small"
                variant="outlined"
              />
            </Box>

            {currentQuestion.questionType === 'essay' && (
              <Alert severity="info" className="mb-4">
                මෙම ප්‍රශ්නය සඳහා පියවර කඩදාසියක ලියා පහතින් ඡායාරූපය උඩුගත කරන්න. අවසානයේ ලකුණු දීමේ පටිපාටිය සමඟ සසඳා ස්වයං ලකුණු ලබාදිය හැක.
              </Alert>
            )}

            {renderQuestionInput()}

            {/* Paper upload + steps working area for EVERY question */}
            <PaperAnswerUploader
              questionLabel={`ප්‍ර. ${currentQuestion.questionNumber || currentQuestionIndex + 1}`}
              attachments={attachments[currentQuestionId] || []}
              onAttachmentsChange={handleAttachmentsChange}
              workingText={workingNotes[currentQuestionId] || ''}
              onWorkingTextChange={handleWorkingChange}
              defaultExpandedWorking={requiresStepsByType}
            />

            <Collapse in={isCurrentRevealed}>
              <Alert
                severity="success"
                icon={<LightbulbOutlinedIcon />}
                sx={{ mt: 2.5, borderRadius: 2 }}
              >
                <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                  නිවැරදි පිළිතුර: {currentQuestion.correctAnswer}
                </Typography>
                {currentQuestion.explanation && (
                  <Typography
                    component="pre"
                    variant="body2"
                    sx={{
                      whiteSpace: 'pre-wrap',
                      fontFamily: '"Noto Sans Sinhala", monospace',
                      fontSize: '13px',
                      lineHeight: 1.65,
                      m: 0,
                      color: '#14532d',
                    }}
                  >
                    {currentQuestion.explanation}
                  </Typography>
                )}
              </Alert>
            </Collapse>
          </CardContent>
        </Card>

        <Box className="flex gap-4 justify-between flex-wrap">
          <Button
            variant="outlined"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="px-8"
          >
            ← පෙර ප්‍රශ්නය
          </Button>

          <div className="flex gap-3 flex-wrap">
            <Button
              variant="outlined"
              color="success"
              onClick={() => setShowSubmitDialog(true)}
            >
              පරීක්ෂණය අවසන් කර ලකුණු බලන්න
            </Button>

            {currentQuestionIndex < questions.length - 1 && (
              <Button
                variant="contained"
                onClick={handleNext}
                className="bg-primary text-white px-8"
              >
                ඊළඟ ප්‍රශ්නය →
              </Button>
            )}
          </div>
        </Box>

        <Dialog open={showSubmitDialog} onClose={() => setShowSubmitDialog(false)}>
          <DialogTitle>පරීක්ෂණය අවසන් කරන්නද?</DialogTitle>
          <DialogContent>
            <Typography className="mt-2">
              ඔබ ප්‍රශ්න {answeredCount}/{questions.length} කට පිළිතුරු සපයා ඇත (උඩුගත කළ පත්‍ර පිටු: {totalAttachmentCount}). අවසන් කළ පසු සියලු නිවැරදි පිළිතුරු සහ පැහැදිලි කිරීම් සමඟ ප්‍රතිඵල පිටුවට යවනු ලැබේ.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setShowSubmitDialog(false)}>අවලංගු</Button>
            <Button
              onClick={handleSubmit}
              variant="contained"
              className="gradient-primary text-white"
            >
              අවසන් කරන්න
            </Button>
          </DialogActions>
        </Dialog>

        {/* Complete Answer Key Modal */}
        <Dialog
          open={showAnswerKeyModal}
          onClose={() => setShowAnswerKeyModal(false)}
          maxWidth="md"
          fullWidth
          scroll="paper"
        >
          <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h6" fontWeight="bold">
                📋 {getDisplayTitle(paper, isLegacyPaper)} — නිවැරදි පිළිතුරු සහ පියවර
              </Typography>
              <Typography variant="caption" color="text.secondary">
                ප්‍රශ්න {questions.length} සඳහා සම්පූර්ණ පිළිතුරු මාලාව
              </Typography>
            </Box>
            <IconButton onClick={() => setShowAnswerKeyModal(false)}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers>
            <Box className="space-y-3">
              {questions.map((q, idx) => (
                <Paper
                  key={q._id || q.id}
                  variant="outlined"
                  sx={{ p: 2, borderRadius: 2, backgroundColor: '#f8fafc' }}
                >
                  <Box className="flex justify-between items-start gap-2 mb-1">
                    <Typography variant="subtitle2" fontWeight="bold">
                      {q.questionNumber || idx + 1}. {q.text}
                    </Typography>
                    <Chip label={`${q.marks || 0} ලකුණු`} size="small" color="primary" />
                  </Box>
                  <Typography variant="body2" sx={{ color: '#15803d', fontWeight: 'bold', mb: 0.5 }}>
                    නිවැරදි පිළිතුර: {q.correctAnswer}
                  </Typography>
                  {q.explanation && (
                    <>
                      <Divider sx={{ my: 0.75 }} />
                      <Typography
                        component="pre"
                        variant="body2"
                        sx={{
                          whiteSpace: 'pre-wrap',
                          fontFamily: '"Noto Sans Sinhala", monospace',
                          fontSize: '12.5px',
                          color: '#334155',
                          m: 0,
                        }}
                      >
                        {q.explanation}
                      </Typography>
                    </>
                  )}
                </Paper>
              ))}
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setShowAnswerKeyModal(false)} variant="contained">
              වසන්න
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </div>
  )
}
