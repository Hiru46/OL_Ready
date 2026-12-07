import { useMemo, useState } from 'react'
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
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Collapse,
  TextField,
} from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import CancelIcon from '@mui/icons-material/Cancel'
import DownloadIcon from '@mui/icons-material/Download'
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'
import CloseIcon from '@mui/icons-material/Close'
import ZoomInIcon from '@mui/icons-material/ZoomIn'
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined'
import DescriptionIcon from '@mui/icons-material/Description'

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
    workingNotes = {},
    attachmentsByQuestion = {},
    questions = [],
  } = state

  const [showAllExplanations, setShowAllExplanations] = useState(true)
  const [previewAttachment, setPreviewAttachment] = useState(null)
  const [selfScores, setSelfScores] = useState({})

  const getQuestionId = (question) => question.id || question._id

  const getQuestionStatus = (question) => {
    if (question.isManuallyReviewed || question.questionType === 'essay') {
      return 'manual_review'
    }

    if (typeof question.isCorrect === 'boolean') {
      return question.isCorrect ? 'correct' : 'incorrect'
    }

    const userAnswer = userResponses[getQuestionId(question)] || question.userAnswer || ''
    const normalizedUserAnswer = String(userAnswer || '')
      .trim()
      .replace(/,/g, '')
      .replace(/\s+/g, ' ')
      .toLowerCase()
    const normalizedCorrectAnswer = String(question.correctAnswer || '')
      .trim()
      .replace(/,/g, '')
      .replace(/\s+/g, ' ')
      .toLowerCase()

    return normalizedUserAnswer === normalizedCorrectAnswer ? 'correct' : 'incorrect'
  }

  const selfReviewedObtained = useMemo(
    () =>
      Object.values(selfScores).reduce((sum, val) => {
        const n = parseFloat(val)
        return sum + (Number.isFinite(n) && n >= 0 ? n : 0)
      }, 0),
    [selfScores]
  )

  const combinedObtainedMarks = obtainedMarks + selfReviewedObtained
  const combinedPercentage = totalMarks ? (combinedObtainedMarks / totalMarks) * 100 : scorePercentage

  const hasManualReview = manualReviewCount > 0
  const hasEnteredSelfScores = Object.keys(selfScores).length > 0
  const displayedPercentage = hasManualReview && hasEnteredSelfScores ? combinedPercentage : scorePercentage
  const isPassed = (!hasManualReview || hasEnteredSelfScores) && displayedPercentage >= 75

  const handleSelfScoreChange = (questionId, maxMarks, rawValue) => {
    if (rawValue === '') {
      setSelfScores((prev) => {
        const copy = { ...prev }
        delete copy[questionId]
        return copy
      })
      return
    }
    const parsed = Math.max(0, Math.min(maxMarks, Number(rawValue) || 0))
    setSelfScores((prev) => ({ ...prev, [questionId]: parsed }))
  }

  const handleDownload = () => {
    const lines = [
      paperTitle,
      '',
      `සම්පූර්ණ ප්‍රශ්න: ${totalQuestions}`,
      `ස්වයංක්‍රීයව පරීක්ෂා කළ ප්‍රශ්න: ${gradableQuestionCount}`,
      `අතින් / පියවර පරීක්ෂා කළ යුතු ප්‍රශ්න: ${manualReviewCount}`,
      `නිවැරදි පිළිතුරු: ${correctAnswers}`,
      `ස්වයංක්‍රීය ලකුණු: ${obtainedMarks.toFixed(1)} / ${autoGradableMarks}`,
      hasEnteredSelfScores ? `මුළු ලකුණු (ස්වයං ලකුණු සමඟ): ${combinedObtainedMarks.toFixed(1)} / ${totalMarks}` : null,
      `ප්‍රතිශතය: ${displayedPercentage.toFixed(1)}%`,
      '',
      'විස්තරාත්මක පිළිතුරු සහ ලකුණු දීමේ පටිපාටිය:',
    ].filter((l) => l !== null)

    questions.forEach((question, index) => {
      const questionId = getQuestionId(question)
      const typedAns = userResponses[questionId] || question.userAnswer || '-'
      const steps = question.workingText || workingNotes[questionId] || ''
      const attList = question.attachments || attachmentsByQuestion[questionId] || []
      lines.push(
        `\nප්‍රශ්නය ${question.questionNumber || index + 1}:`,
        `  ඔබගේ පිළිතුර: ${typedAns}`,
        steps ? `  විසඳුම් පියවර: ${steps}` : null,
        attList.length ? `  උඩුගත කළ කඩදාසි පිටු: ${attList.length}` : null,
        `  නිවැරදි පිළිතුර: ${question.correctAnswer || '-'}`,
        question.explanation ? `  විසඳුම/පැහැදිලි කිරීම:\n${question.explanation}` : null
      )
    })

    const element = document.createElement('a')
    element.setAttribute(
      'href',
      `data:text/plain;charset=utf-8,${encodeURIComponent(lines.filter(Boolean).join('\n'))}`
    )
    element.setAttribute('download', 'OL_Ready_Result.txt')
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
      <Container maxWidth="xl">
        <Card className="mb-8 shadow-lg">
          <CardContent className="p-8 text-center">
            {hasManualReview && !hasEnteredSelfScores ? (
              <>
                <HelpOutlineIcon sx={{ fontSize: 80, color: '#FF9800', marginBottom: 2 }} />
                <Typography variant="h4" className="font-bold text-amber-600 mb-4">
                  ස්වයංක්‍රීය ලකුණු කිරීම සම්පූර්ණයි
                </Typography>
                <Typography variant="h6" className="text-gray-600 mb-2">
                  {paperTitle}
                </Typography>
                <Typography variant="body1" className="text-gray-600">
                  පියවර සහිත ප්‍රශ්න {manualReviewCount} ක් පහතින් ඇති නිවැරදි විසඳුම් පියවර සමඟ සසඳා ස්වයං ලකුණු ඇතුළත් කරන්න.
                </Typography>
              </>
            ) : isPassed ? (
              <>
                <CheckCircleIcon sx={{ fontSize: 80, color: '#4CAF50', marginBottom: 2 }} />
                <Typography variant="h4" className="font-bold text-green-600 mb-4">
                  සාර්ථකයි (A සාමාර්ථයට සූදානම්!)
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
          <Alert severity="info" className="mb-8">
            ඔබ කඩදාසියේ ලියා උඩුගත කළ පියවර හා පිළිතුරු පහත වගුවෙන් බලා, නිවැරදි ලකුණු දීමේ පටිපාටියට අනුව "ස්වයං ලකුණු" තීරුවේ ලකුණු සටහන් කර මුළු ලකුණු ගණනය කරගන්න.
          </Alert>
        )}

        <Grid container spacing={3} className="mb-8">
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
                  {displayedPercentage.toFixed(1)}%
                </Typography>
                <Typography className="text-gray-600">
                  {hasEnteredSelfScores ? 'මුළු ප්‍රතිශතය' : 'ස්වයංක්‍රීය ප්‍රතිශතය'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="text-center shadow-md">
              <CardContent>
                <Typography variant="h3" className="font-bold text-primary mb-2">
                  {hasEnteredSelfScores
                    ? `${combinedObtainedMarks.toFixed(1)}/${totalMarks}`
                    : `${obtainedMarks.toFixed(1)}/${autoGradableMarks}`}
                </Typography>
                <Typography className="text-gray-600">
                  {hasEnteredSelfScores ? 'මුළු ලකුණු' : 'ස්වයංක්‍රීය ලකුණු'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="text-center shadow-md">
              <CardContent>
                <Typography variant="h3" className="font-bold text-amber-600 mb-2">
                  {manualReviewCount}
                </Typography>
                <Typography className="text-gray-600">පියවර / ස්වයං පරීක්ෂාව</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card className="mb-8 shadow-md">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-2">
              <Typography className="font-bold">ප්‍රගතිය</Typography>
              <Typography className="text-primary font-bold">
                {displayedPercentage.toFixed(1)}%
              </Typography>
            </div>
            <LinearProgress
              variant="determinate"
              value={Math.min(100, displayedPercentage)}
              sx={{
                height: 12,
                borderRadius: 6,
                backgroundColor: '#e0e0e0',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 6,
                  backgroundColor:
                    hasManualReview && !hasEnteredSelfScores
                      ? '#FF9800'
                      : isPassed
                        ? '#4CAF50'
                        : '#F44336',
                },
              }}
            />
            {manualReviewMarks > 0 && (
              <Typography variant="body2" className="text-gray-600 mt-3">
                පියවර / විස්තරාත්මක ප්‍රශ්න ලකුණු: {selfReviewedObtained} / {manualReviewMarks} (මුළු පත්‍ර ලකුණු: {totalMarks})
              </Typography>
            )}
          </CardContent>
        </Card>

        <Card className="mb-8 shadow-md">
          <CardContent className="p-4 md:p-6">
            <Box className="flex justify-between items-center gap-3 flex-wrap mb-4">
              <Typography variant="h6" className="font-bold">
                පිළිතුරු, උඩුගත කළ කඩදාසි සහ විසඳුම් පියවර
              </Typography>
              <Button
                size="small"
                variant="outlined"
                color="secondary"
                startIcon={<LightbulbOutlinedIcon />}
                onClick={() => setShowAllExplanations((prev) => !prev)}
              >
                {showAllExplanations ? 'විසඳුම් පියවර සඟවන්න' : 'සියලු විසඳුම් පියවර පෙන්වන්න'}
              </Button>
            </Box>

            <TableContainer component={Paper} variant="outlined">
              <Table>
                <TableHead>
                  <TableRow className="bg-primary">
                    <TableCell className="text-white font-bold">ප්‍රශ්නය</TableCell>
                    <TableCell className="text-white font-bold">ඔබගේ පිළිතුර සහ පත්‍රය</TableCell>
                    <TableCell className="text-white font-bold">නිවැරදි පිළිතුර සහ පියවර</TableCell>
                    <TableCell className="text-white font-bold">තත්ත්වය</TableCell>
                    <TableCell className="text-white font-bold">ලකුණු</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {questions.map((question, index) => {
                    const questionId = getQuestionId(question)
                    const status = getQuestionStatus(question)
                    const typedAnswer = userResponses[questionId] || question.userAnswer || ''
                    const steps = question.workingText || workingNotes[questionId] || ''
                    const attList = question.attachments || attachmentsByQuestion[questionId] || []
                    const maxMarks = question.marks || 0

                    return (
                      <TableRow key={questionId} className="hover:bg-gray-50" sx={{ verticalAlign: 'top' }}>
                        <TableCell sx={{ minWidth: 110 }}>
                          <Typography variant="subtitle2" fontWeight="bold">
                            {question.questionNumber || index + 1}
                          </Typography>
                          {question.text && (
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                              {question.text}
                            </Typography>
                          )}
                        </TableCell>

                        <TableCell sx={{ minWidth: 220 }}>
                          <Typography variant="body2" fontWeight="medium">
                            {typedAnswer || 'පිළිතුරක් ලියා නැත'}
                          </Typography>

                          {steps && (
                            <Paper
                              variant="outlined"
                              sx={{ mt: 1, p: 1, backgroundColor: '#f8fafc' }}
                            >
                              <Typography variant="caption" fontWeight="bold" color="text.secondary">
                                ලියූ පියවර:
                              </Typography>
                              <Typography
                                variant="caption"
                                component="pre"
                                sx={{ whiteSpace: 'pre-wrap', display: 'block', fontFamily: 'inherit', m: 0 }}
                              >
                                {steps}
                              </Typography>
                            </Paper>
                          )}

                          {attList.length > 0 && (
                            <Box className="flex flex-wrap gap-1.5 mt-1.5">
                              {attList.map((att, attIdx) =>
                                att.isImage ? (
                                  <Box
                                    key={att.id || attIdx}
                                    onClick={() => setPreviewAttachment(att)}
                                    sx={{
                                      width: 64,
                                      height: 52,
                                      borderRadius: 1,
                                      overflow: 'hidden',
                                      border: '1px solid #94a3b8',
                                      cursor: 'pointer',
                                      position: 'relative',
                                    }}
                                  >
                                    <Box
                                      component="img"
                                      src={att.dataUrl}
                                      alt={att.name}
                                      sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                    <ZoomInIcon
                                      sx={{
                                        position: 'absolute',
                                        bottom: 2,
                                        right: 2,
                                        fontSize: 14,
                                        color: 'white',
                                        backgroundColor: 'rgba(0,0,0,0.6)',
                                        borderRadius: '3px',
                                      }}
                                    />
                                  </Box>
                                ) : (
                                  <Chip
                                    key={att.id || attIdx}
                                    icon={<DescriptionIcon />}
                                    label={att.name || `PDF ${attIdx + 1}`}
                                    size="small"
                                    component="a"
                                    href={att.dataUrl}
                                    download={att.name}
                                    clickable
                                  />
                                )
                              )}
                            </Box>
                          )}
                        </TableCell>

                        <TableCell sx={{ minWidth: 260 }}>
                          <Typography
                            variant="body2"
                            className="text-green-700 font-semibold"
                          >
                            {question.correctAnswer || '-'}
                          </Typography>

                          {question.explanation && (
                            <Collapse in={showAllExplanations}>
                              <Paper
                                variant="outlined"
                                sx={{
                                  mt: 1,
                                  p: 1.25,
                                  backgroundColor: '#f0fdf4',
                                  borderColor: '#bbf7d0',
                                }}
                              >
                                <Typography
                                  component="pre"
                                  variant="caption"
                                  sx={{
                                    whiteSpace: 'pre-wrap',
                                    fontFamily: '"Noto Sans Sinhala", monospace',
                                    color: '#14532d',
                                    lineHeight: 1.6,
                                    m: 0,
                                  }}
                                >
                                  {question.explanation}
                                </Typography>
                              </Paper>
                            </Collapse>
                          )}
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
                              label="ස්වයං පරීක්ෂාව"
                              color="warning"
                              size="small"
                            />
                          )}
                        </TableCell>

                        <TableCell sx={{ minWidth: 110 }}>
                          {status === 'manual_review' ? (
                            <Box>
                              <TextField
                                type="number"
                                size="small"
                                label="ස්වයං ලකුණු"
                                value={selfScores[questionId] ?? ''}
                                onChange={(e) =>
                                  handleSelfScoreChange(questionId, maxMarks, e.target.value)
                                }
                                inputProps={{ min: 0, max: maxMarks, step: 0.5 }}
                                sx={{ width: 95 }}
                              />
                              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                                උපරිම: {maxMarks}
                              </Typography>
                            </Box>
                          ) : (
                            <Typography
                              className={status === 'correct' ? 'text-green-600' : 'text-red-600'}
                              variant="body2"
                              sx={{ fontWeight: 'bold' }}
                            >
                              {status === 'correct' ? maxMarks : 0} / {maxMarks}
                            </Typography>
                          )}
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
            ප්‍රතිඵලය සහ විසඳුම් බාගන්න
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

      <Dialog
        open={Boolean(previewAttachment)}
        onClose={() => setPreviewAttachment(null)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle1" fontWeight="bold">
            {previewAttachment?.name || 'උඩුගත කළ පිළිතුරු පත්‍රය'}
          </Typography>
          <IconButton onClick={() => setPreviewAttachment(null)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ textAlign: 'center', backgroundColor: '#f1f5f9' }}>
          {previewAttachment?.isImage && (
            <Box
              component="img"
              src={previewAttachment.dataUrl}
              alt={previewAttachment.name}
              sx={{ maxWidth: '100%', maxHeight: '75vh', borderRadius: 1 }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
