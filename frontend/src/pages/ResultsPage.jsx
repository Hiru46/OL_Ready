import {
  Container,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  LinearProgress,
  Grid,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
} from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import CancelIcon from '@mui/icons-material/Cancel'
import DownloadIcon from '@mui/icons-material/Download'
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'

export default function ResultsPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state || {}

  const {
    paperTitle = 'ප්‍රතිඵල',
    totalQuestions = 0,
    gradableQuestionCount = totalQuestions,
    manualReviewCount = 0,
    correctAnswers = 0,
    totalMarks = 100,
    autoGradableMarks = totalMarks,
    manualReviewMarks = 0,
    obtainedMarks = 0,
    scorePercentage = 0,
    userResponses = {},
    questions = [],
  } = state

  const hasManualReview = manualReviewCount > 0
  const isPassed = !hasManualReview && scorePercentage >= 80

  const getQuestionId = (question) => question.id || question._id

  const getQuestionStatus = (question) => {
    if (question.isManuallyReviewed || question.questionType === 'essay') {
      return 'manual_review'
    }

    const userAnswer = userResponses[getQuestionId(question)] || ''
    const normalizedUserAnswer = String(userAnswer || '')
      .trim()
      .replace(/\s+/g, ' ')
      .toLowerCase()
    const normalizedCorrectAnswer = String(question.correctAnswer || '')
      .trim()
      .replace(/\s+/g, ' ')
      .toLowerCase()

    return normalizedUserAnswer === normalizedCorrectAnswer ? 'correct' : 'incorrect'
  }

  const handleDownload = () => {
    const lines = [
      paperTitle,
      '',
      `සම්පූර්ණ ප්‍රශ්න: ${totalQuestions}`,
      `ස්වයංක්‍රීයව පරීක්ෂා කළ ප්‍රශ්න: ${gradableQuestionCount}`,
      `අතින් පරීක්ෂා කළ යුතු ප්‍රශ්න: ${manualReviewCount}`,
      `නිවැරදි පිළිතුරු: ${correctAnswers}`,
      `ස්වයංක්‍රීය ලකුණු: ${obtainedMarks.toFixed(2)} / ${autoGradableMarks}`,
      `ප්‍රතිශතය: ${scorePercentage.toFixed(2)}%`,
    ]

    if (manualReviewCount > 0) {
      lines.push(`අතින් පරීක්ෂා කළ යුතු ලකුණු: ${manualReviewMarks}`)
    }

    lines.push('', 'විස්තරාත්මක පිළිතුරු')

    questions.forEach((question, index) => {
      const questionId = getQuestionId(question)
      lines.push(
        `ප්‍රශ්නය ${question.questionNumber || index + 1}: ${
          userResponses[questionId] || '-'
        }`
      )
    })

    const element = document.createElement('a')
    element.setAttribute(
      'href',
      `data:text/plain;charset=utf-8,${encodeURIComponent(lines.join('\n'))}`
    )
    element.setAttribute('download', 'Test_Result.txt')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  if (questions.length === 0 && totalQuestions === 0) {
    return (
      <div className="bg-gray-50 min-h-screen py-10">
        <Container maxWidth="md">
          <Alert severity="info" className="mb-4">
            පෙන්වීමට ප්‍රතිඵල දත්ත නොමැත.
          </Alert>
          <Button variant="contained" onClick={() => navigate('/')}>
            මුල් පිටුවට යන්න
          </Button>
        </Container>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <Container maxWidth="lg">
        <Card className="mb-8 shadow-lg">
          <CardContent className="p-8 text-center">
            {hasManualReview ? (
              <>
                <HelpOutlineIcon sx={{ fontSize: 80, color: '#FF9800', marginBottom: 2 }} />
                <Typography variant="h4" className="font-bold text-amber-600 mb-4">
                  ස්වයංක්‍රීය ලකුණු කිරීම සම්පූර්ණයි
                </Typography>
                <Typography variant="h6" className="text-gray-600 mb-2">
                  {paperTitle}
                </Typography>
                <Typography variant="body1" className="text-gray-600">
                  විස්තරාත්මක ප්‍රශ්න {manualReviewCount} ක් තවම අතින් පරීක්ෂා කළ යුතුය.
                </Typography>
              </>
            ) : isPassed ? (
              <>
                <CheckCircleIcon sx={{ fontSize: 80, color: '#4CAF50', marginBottom: 2 }} />
                <Typography variant="h4" className="font-bold text-green-600 mb-4">
                  සාර්ථකයි
                </Typography>
                <Typography variant="h6" className="text-gray-600 mb-4">
                  {paperTitle}
                </Typography>
              </>
            ) : (
              <>
                <CancelIcon sx={{ fontSize: 80, color: '#F44336', marginBottom: 2 }} />
                <Typography variant="h4" className="font-bold text-red-600 mb-4">
                  තව පුහුණුව අවශ්‍යයි
                </Typography>
                <Typography variant="h6" className="text-gray-600 mb-4">
                  {paperTitle}
                </Typography>
              </>
            )}
          </CardContent>
        </Card>

        {hasManualReview && (
          <Alert severity="warning" className="mb-8">
            මෙම ප්‍රතිඵලයේ ප්‍රතිශතය ගණනය කර ඇත්තේ ස්වයංක්‍රීයව පරීක්ෂා කළ හැකි
            ප්‍රශ්න මත පමණි.
          </Alert>
        )}

        <Grid container spacing={4} className="mb-8">
          <Grid item xs={12} sm={6} md={3}>
            <Card className="text-center shadow-md">
              <CardContent>
                <Typography variant="h3" className="font-bold text-primary mb-2">
                  {correctAnswers}/{gradableQuestionCount}
                </Typography>
                <Typography className="text-gray-600">නිවැරදි පිළිතුරු</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="text-center shadow-md">
              <CardContent>
                <Typography variant="h3" className="font-bold text-success mb-2">
                  {scorePercentage.toFixed(1)}%
                </Typography>
                <Typography className="text-gray-600">ස්වයංක්‍රීය ප්‍රතිශතය</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="text-center shadow-md">
              <CardContent>
                <Typography variant="h3" className="font-bold text-primary mb-2">
                  {obtainedMarks.toFixed(2)}/{autoGradableMarks}
                </Typography>
                <Typography className="text-gray-600">ස්වයංක්‍රීය ලකුණු</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="text-center shadow-md">
              <CardContent>
                <Typography variant="h3" className="font-bold text-amber-600 mb-2">
                  {manualReviewCount}
                </Typography>
                <Typography className="text-gray-600">අතින් පරීක්ෂා කළ යුතුයි</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card className="mb-8 shadow-md">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-2">
              <Typography className="font-bold">ස්වයංක්‍රීය ප්‍රගතිය</Typography>
              <Typography className="text-primary font-bold">
                {scorePercentage.toFixed(1)}%
              </Typography>
            </div>
            <LinearProgress
              variant="determinate"
              value={scorePercentage}
              sx={{
                height: 12,
                borderRadius: 6,
                backgroundColor: '#e0e0e0',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 6,
                  backgroundColor: hasManualReview
                    ? '#FF9800'
                    : isPassed
                      ? '#4CAF50'
                      : '#F44336',
                },
              }}
            />
            {manualReviewMarks > 0 && (
              <Typography variant="body2" className="text-gray-600 mt-3">
                අතින් පරීක්ෂා කළ යුතු ලකුණු: {manualReviewMarks} / {totalMarks}
              </Typography>
            )}
          </CardContent>
        </Card>

        <Card className="mb-8 shadow-md">
          <CardContent className="p-6">
            <Typography variant="h6" className="font-bold mb-6">
              පිළිතුරු විස්තර
            </Typography>

            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow className="bg-primary">
                    <TableCell className="text-white font-bold">ප්‍රශ්නය</TableCell>
                    <TableCell className="text-white font-bold">ඔබගේ පිළිතුර</TableCell>
                    <TableCell className="text-white font-bold">අපේක්ෂිත පිළිතුර</TableCell>
                    <TableCell className="text-white font-bold">තත්ත්වය</TableCell>
                    <TableCell className="text-white font-bold">ලකුණු</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {questions.map((question, index) => {
                    const questionId = getQuestionId(question)
                    const status = getQuestionStatus(question)

                    return (
                      <TableRow key={questionId} className="hover:bg-gray-50">
                        <TableCell>{question.questionNumber || index + 1}</TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {userResponses[questionId] || 'පිළිතුර ලබාදී නැත'}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography
                            variant="body2"
                            className={
                              status === 'manual_review'
                                ? 'text-amber-700 font-semibold'
                                : 'text-green-600 font-semibold'
                            }
                          >
                            {question.correctAnswer || '-'}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          {status === 'correct' ? (
                            <Chip
                              icon={<CheckCircleIcon />}
                              label="නිවැරදි"
                              color="success"
                              size="small"
                            />
                          ) : status === 'incorrect' ? (
                            <Chip
                              icon={<CancelIcon />}
                              label="වැරදි"
                              color="error"
                              size="small"
                            />
                          ) : (
                            <Chip
                              icon={<HelpOutlineIcon />}
                              label="අතින් පරීක්ෂා කරන්න"
                              color="warning"
                              size="small"
                            />
                          )}
                        </TableCell>
                        <TableCell>
                          <Typography
                            className={
                              status === 'correct'
                                ? 'text-green-600'
                                : status === 'incorrect'
                                  ? 'text-red-600'
                                  : 'text-amber-700'
                            }
                            variant="body2"
                            sx={{ fontWeight: 'bold' }}
                          >
                            {status === 'correct'
                              ? question.marks || 0
                              : status === 'incorrect'
                                ? 0
                                : `- / ${question.marks || 0}`}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        <Box className="flex gap-4 justify-center flex-wrap">
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            className="gradient-primary text-white"
            onClick={handleDownload}
          >
            ප්‍රතිඵලය බාගන්න
          </Button>
          <Button
            variant="outlined"
            className="border-primary text-primary"
            onClick={() => navigate('/')}
          >
            මුල් පිටුවට යන්න
          </Button>
          <Button
            variant="contained"
            className="bg-secondary text-white"
            onClick={() => navigate('/past-papers')}
          >
            තවත් පත්‍ර බලන්න
          </Button>
        </Box>
      </Container>
    </div>
  )
}
