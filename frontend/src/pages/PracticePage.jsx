import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  LinearProgress,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from '@mui/material'
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import { getPaperById, getQuestionsByPaper } from '../services/api'
import TimerIcon from '@mui/icons-material/Timer'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { getLocalPaperById } from '../data/localPapers'
import LocalPaperPractice from '../components/LocalPaperPractice'

const legacyMockQuestions = {
  1: [
    {
      id: 1,
      text: '"ස්වභාවධර්ම" කලා ගණනට අයත් කර ඇත්තේ කුමන භාගට අයින්ද?',
      options: ['කණ්ඩය', 'සිතුවම්', 'සංවේදනයයි'],
      correctAnswer: 'සිතුවම්',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 2,
      text: 'සිංහල ව්‍යාකරණයේ ගුණ නාම පදයට උදාහරණයක් වනුයේ:',
      options: ['තරු', 'දුටුවෙත්', 'දුටුවෙතුන්'],
      correctAnswer: 'තරු',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 3,
      text: 'වසුන්තර සරිතාවේ ප්‍රධාන චරිතය:',
      options: ['කුමාරයා', 'හිතන්න', 'දූතයා'],
      correctAnswer: 'කුමාරයා',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 4,
      text: 'සිරි සුමංගල විලාසිනී කෙබඳු කෘතිය ද?',
      options: ['කතා සඩුවකි', 'කාව්‍යකෘතිය', 'නාටකයකි'],
      correctAnswer: 'කතා සඩුවකි',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 5,
      text: 'බෝධිසත්ව කතා ගණනවත්:',
      options: ['200', '500', '550'],
      correctAnswer: '550',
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
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 2,
      text: 'Choose the correct sentence:',
      options: ['He go to school', 'He goes to school', 'He going to school'],
      correctAnswer: 'He goes to school',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 3,
      text: 'Which word is a noun?',
      options: ['quickly', 'beautiful', 'happiness'],
      correctAnswer: 'happiness',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 4,
      text: 'What is the opposite of "rich"?',
      options: ['poor', 'happy', 'strong'],
      correctAnswer: 'poor',
      marks: 5,
      questionType: 'multiple_choice',
    },
    {
      id: 5,
      text: '"To make a long story short" means:',
      options: ['to shorten a story', 'to summarize briefly', 'to tell slowly'],
      correctAnswer: 'to summarize briefly',
      marks: 5,
      questionType: 'multiple_choice',
    },
  ],
}

const isObjectIdLike = (value) => /^[a-f0-9]{24}$/i.test(value)

const normalizeAnswer = (value) =>
  String(value || '')
    .trim()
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
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(180 * 60)
  const [showSubmitDialog, setShowSubmitDialog] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isLegacyPaper, setIsLegacyPaper] = useState(false)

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
        questions: enrichedQuestions,
      },
    })
  }, [isLegacyPaper, navigate, paper, questions, responses])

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
        setCurrentQuestionIndex(0)
        setShowSubmitDialog(false)
        setSubmitted(false)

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

  const handleAnswerChange = (value) => {
    if (!currentQuestionId) {
      return
    }

    setResponses((currentResponses) => ({
      ...currentResponses,
      [currentQuestionId]: value,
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
          value={userAnswer}
          onChange={(event) => handleAnswerChange(event.target.value)}
          placeholder="ඔබගේ පිළිතුර මෙහි ලියන්න"
          fullWidth
          multiline
          minRows={8}
        />
      )
    }

    return (
      <TextField
        value={userAnswer}
        onChange={(event) => handleAnswerChange(event.target.value)}
        placeholder="ඔබගේ පිළිතුර මෙහි ලියන්න"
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

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <Container maxWidth="lg">
        <Box className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-4 gap-4 flex-wrap">
            <Box>
              <Typography variant="h5" className="font-bold">
                {getDisplayTitle(paper, isLegacyPaper)}
              </Typography>
              <Typography variant="body2" className="text-gray-600">
                {paper?.durationMinutes || 180} මිනිත්තු
              </Typography>
            </Box>
            <Box className="flex items-center gap-2 text-lg font-bold">
              <TimerIcon className="text-red-500" />
              <Typography className={timeRemaining < 600 ? 'text-red-500' : 'text-gray-900'}>
                {formatTime(timeRemaining)}
              </Typography>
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

          <div className="flex gap-2 flex-wrap">
            {questions.map((question, index) => {
              const questionId = question._id || question.id

              return (
                <Button
                  key={questionId}
                  variant={currentQuestionIndex === index ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={
                    responses[questionId]
                      ? currentQuestionIndex === index
                        ? 'gradient-primary'
                        : 'border-green-500'
                      : ''
                  }
                >
                  {question.questionNumber || index + 1}
                  {responses[questionId] && <CheckCircleIcon fontSize="small" />}
                </Button>
              )
            })}
          </div>
        </Box>

        <Card className="question-card mb-8 shadow-lg">
          <CardContent className="p-8">
            <Typography variant="h6" className="font-bold text-gray-900 mb-4">
              {currentQuestion.questionNumber || currentQuestionIndex + 1}. {currentQuestion.text}
            </Typography>

            <Box className="flex gap-3 flex-wrap mb-6">
              <Typography variant="body2" className="text-gray-500">
                ({currentQuestion.marks || 0} ලකුණු)
              </Typography>
              <Typography variant="body2" className="text-gray-500">
                {currentQuestion.questionType === 'essay'
                  ? 'විස්තරාත්මක පිළිතුර'
                  : currentQuestion.questionType === 'short_answer'
                    ? 'කෙටි පිළිතුර'
                    : 'බහුවරණ'}
              </Typography>
            </Box>

            {currentQuestion.questionType === 'essay' && (
              <Alert severity="info" className="mb-4">
                මෙම ප්‍රශ්නය අතින් පරීක්ෂා කළ යුතු නිසා අවසානයේ ස්වයංක්‍රීය ලකුණු
                ගණනයට ඇතුළත් නොවේ.
              </Alert>
            )}

            {renderQuestionInput()}
          </CardContent>
        </Card>

        <Box className="flex gap-4 justify-between">
          <Button
            variant="outlined"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="px-8"
          >
            ← පෙර ප්‍රශ්නය
          </Button>

          <div className="space-x-4">
            {currentQuestionIndex === questions.length - 1 ? (
              <Button
                variant="contained"
                size="large"
                className="gradient-primary text-white px-8"
                onClick={() => setShowSubmitDialog(true)}
              >
                පරීක්ෂණය අවසන්
              </Button>
            ) : (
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
            <Typography className="mt-4">
              පිළිතුරු සුරකින ලද බැවින්, අවසන් කළ පසු ප්‍රතිඵල පිටුවට යවනු ලැබේ.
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
      </Container>
    </div>
  )
}
