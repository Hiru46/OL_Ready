import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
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

const formatTime = (seconds) => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60

  return `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
}

const getSectionAnswerCount = (section, answers) =>
  section.answers.filter((answer) => answers[answer.id]?.trim()).length

export default function LocalPaperPractice({ paper }) {
  const navigate = useNavigate()
  const storageKey = `ol-ready:${paper.id}:answers`
  const [activeSection, setActiveSection] = useState(paper.sections[0]?.id || '')
  const [answers, setAnswers] = useState({})
  const [timeRemaining, setTimeRemaining] = useState(paper.durationMinutes * 60)

  useEffect(() => {
    const savedState = localStorage.getItem(storageKey)

    if (!savedState) {
      return
    }

    try {
      const parsedState = JSON.parse(savedState)
      setAnswers(parsedState.answers || {})
      setTimeRemaining(parsedState.timeRemaining ?? paper.durationMinutes * 60)
    } catch (error) {
      console.error('Unable to read saved paper answers:', error)
    }
  }, [paper.durationMinutes, storageKey])

  useEffect(() => {
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        answers,
        timeRemaining,
      })
    )
  }, [answers, storageKey, timeRemaining])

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

  const totalAnswerCount = useMemo(
    () =>
      paper.sections.reduce((total, section) => {
        return total + section.answers.length
      }, 0),
    [paper.sections]
  )

  const answeredCount = useMemo(() => {
    return Object.values(answers).filter((value) => value?.trim()).length
  }, [answers])

  const handleAnswerChange = (answerId, value) => {
    setAnswers((current) => ({
      ...current,
      [answerId]: value,
    }))
  }

  const handleDownload = () => {
    const answerText = paper.sections
      .filter((section) => section.answers.length > 0)
      .map((section) => {
        const rows = section.answers
          .map((answer) => `ප්‍රශ්නය ${answer.label}: ${answers[answer.id]?.trim() || '-'}`)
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

  const handleClearAnswers = () => {
    const confirmed = window.confirm('සුරකින ලද පිළිතුරු මකා දමන්නද?')

    if (!confirmed) {
      return
    }

    setAnswers({})
    setTimeRemaining(paper.durationMinutes * 60)
    localStorage.removeItem(storageKey)
  }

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
                <Chip label={`වසර ${paper.year}`} variant="outlined" />
              </Box>
            </Box>

            <Paper
              elevation={0}
              sx={{
                p: 3,
                minWidth: { xs: '100%', lg: 300 },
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
                පිළිතුරු ස්වයංක්‍රීයව සුරකිනු ලැබේ.
              </Typography>
              <Box className="flex flex-wrap gap-2">
                <Button
                  component="a"
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  startIcon={<PictureAsPdfIcon />}
                  variant="outlined"
                >
                  PDF බලන්න
                </Button>
                <Button
                  onClick={handleDownload}
                  startIcon={<DownloadIcon />}
                  variant="contained"
                >
                  පිළිතුරු බාගන්න
                </Button>
              </Box>
            </Paper>
          </Box>
        </Box>

        {timeRemaining === 0 && (
          <Alert severity="warning" className="mb-6">
            වෙලාව අවසන්. ඔබගේ පිළිතුරු තවමත් පරදගතව සුරක්ෂිතව තිබේ.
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
                label={`${section.title} (${getSectionAnswerCount(section, answers)}/${section.answers.length})`}
              />
            ))}
          </Tabs>
        </Paper>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.35fr) minmax(340px, 0.95fr)' },
            gap: 3,
          }}
        >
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

          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, md: 3 },
              border: '1px solid',
              borderColor: 'divider',
              alignSelf: 'start',
              position: { lg: 'sticky' },
              top: 24,
            }}
          >
            <Typography variant="h5" className="font-bold text-gray-900 mb-1">
              පිළිතුරු පත්‍රය
            </Typography>
            <Typography variant="body2" className="text-gray-600 mb-4">
              {currentSection.answers.length > 0
                ? 'මෙම කොටසට අදාළ පිළිතුරු මෙහි ලියන්න.'
                : 'මෙම ටැබ් එකේ උපදෙස් පමණක් ඇත.'}
            </Typography>

            {currentSection.answers.length === 0 ? (
              <Alert severity="info" className="mb-4">
                ඉහළින් ඇති පිටුව කියවා ඊළඟ කොටසට ගොස් පිළිතුරු ලියන්න.
              </Alert>
            ) : (
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: currentSection.answers.every((answer) => !answer.multiline)
                    ? { xs: '1fr', sm: '1fr 1fr' }
                    : '1fr',
                  gap: 2,
                }}
              >
                {currentSection.answers.map((answer) => (
                  <TextField
                    key={answer.id}
                    label={`ප්‍රශ්නය ${answer.label}`}
                    value={answers[answer.id] || ''}
                    onChange={(event) => handleAnswerChange(answer.id, event.target.value)}
                    fullWidth
                    multiline={answer.multiline}
                    minRows={answer.minRows}
                    size="small"
                  />
                ))}
              </Box>
            )}

            <Box className="flex flex-wrap gap-2 mt-6">
              <Button startIcon={<SaveOutlinedIcon />} variant="contained" disabled>
                ස්වයංක්‍රීය සුරැකීම
              </Button>
              <Button
                onClick={handleDownload}
                startIcon={<DownloadIcon />}
                variant="outlined"
              >
                පිළිතුරු බාගන්න
              </Button>
              <Button
                onClick={handleClearAnswers}
                startIcon={<DeleteOutlineIcon />}
                variant="outlined"
                color="error"
              >
                මකන්න
              </Button>
            </Box>
          </Paper>
        </Box>
      </Container>
    </div>
  )
}
