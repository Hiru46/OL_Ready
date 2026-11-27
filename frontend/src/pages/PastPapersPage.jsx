import {
  Container,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Box,
  Button,
  Chip,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  CircularProgress,
  Paper,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getAllPapers, getQuestionsByPaper } from '../services/api'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import CalendarIcon from '@mui/icons-material/Event'
import BookIcon from '@mui/icons-material/Book'
import AssignmentIcon from '@mui/icons-material/Assignment'
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf'
import { localPaperList } from '../data/localPapers'

const subjectNames = {
  'ගණිතය': 'Mathematics - ගණිතය',
  'සිංහල': 'Sinhala - සිංහල',
  'ඉංග්‍රීසි': 'English - ඉංග්‍රීසි',
  'විද්‍යාව': 'Science - විද්‍යාව',
  'බුද්ධ ධර්ම': 'Buddhism - බුද්ධ ධර්ම',
  'ඉතිහාසය': 'History - ඉතිහාසය',
}

export default function PastPapersPage() {
  const navigate = useNavigate()
  const [papers, setPapers] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedPaper, setExpandedPaper] = useState(null)
  const [paperQuestions, setPaperQuestions] = useState({})
  const [questionsLoading, setQuestionsLoading] = useState({})
  const [selectedYear, setSelectedYear] = useState('all')

  useEffect(() => {
    fetchAllPapers()
  }, [])

  const fetchAllPapers = async () => {
    try {
      setLoading(true)
      const response = await getAllPapers()
      const sortedPapers = (response.data || []).sort((a, b) => {
        if (b.year !== a.year) return b.year - a.year
        return 0
      })
      setPapers(sortedPapers)
    } catch (error) {
      console.error('Error fetching papers:', error)
      setPapers([])
    } finally {
      setLoading(false)
    }
  }

  const handlePaperExpand = async (paperId) => {
    setExpandedPaper(expandedPaper === paperId ? null : paperId)

    // Fetch questions if not already loaded
    if (!paperQuestions[paperId] && expandedPaper !== paperId) {
      try {
        setQuestionsLoading((prev) => ({ ...prev, [paperId]: true }))
        const response = await getQuestionsByPaper(paperId)
        setPaperQuestions((prev) => ({
          ...prev,
          [paperId]: response.data || [],
        }))
      } catch (error) {
        console.error('Error fetching questions:', error)
        setPaperQuestions((prev) => ({
          ...prev,
          [paperId]: [],
        }))
      } finally {
        setQuestionsLoading((prev) => ({ ...prev, [paperId]: false }))
      }
    }
  }

  const getYears = () => {
    const years = [...new Set(papers.map((p) => p.year))]
    return years.sort((a, b) => b - a)
  }

  const filteredPapers =
    selectedYear === 'all' ? papers : papers.filter((p) => p.year === parseInt(selectedYear))

  // Group papers by subject and year
  const groupedBySubject = filteredPapers.reduce((acc, paper) => {
    const subjectName = paper.subject?.name || 'Unknown'
    if (!acc[subjectName]) {
      acc[subjectName] = []
    }
    acc[subjectName].push(paper)
    return acc
  }, {})

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return '#4CAF50'
      case 'medium':
        return '#FF9800'
      case 'hard':
        return '#F44336'
      default:
        return '#9E9E9E'
    }
  }

  const getDifficultyLabel = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'පහසු'
      case 'medium':
        return 'මධ්‍යම'
      case 'hard':
        return 'දුෂ්කර'
      default:
        return 'නොවන්නට'
    }
  }

  if (loading && localPaperList.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen py-10 flex items-center justify-center">
        <CircularProgress />
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <Container maxWidth="lg">
        {/* Header */}
        <Box className="mb-8">
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/')}
            className="text-primary mb-4"
          >
            ආපසු
          </Button>
          <Typography
            variant="h3"
            className="font-bold text-gray-900 mb-2"
            sx={{ fontSize: { xs: '28px', md: '40px' } }}
          >
            <BookIcon sx={{ mr: 2, verticalAlign: 'middle', fontSize: '40px' }} />
            අතීත පරීක්ෂා
          </Typography>
          <Typography variant="h6" className="text-gray-600">
            සියලු විෂයන් සහ වසරවල ප්‍රශ්නපත්‍ර බ්‍රවුස් කරන්න
          </Typography>
        </Box>

        {/* Year Filter */}
        <Box className="mb-6 flex gap-2 flex-wrap">
          <Button
            variant={selectedYear === 'all' ? 'contained' : 'outlined'}
            onClick={() => setSelectedYear('all')}
            className="rounded-full"
          >
            සියලුම වසරන්
          </Button>
          {getYears().map((year) => (
            <Button
              key={year}
              variant={selectedYear === year.toString() ? 'contained' : 'outlined'}
              onClick={() => setSelectedYear(year.toString())}
              className="rounded-full"
            >
              {year}
            </Button>
          ))}
        </Box>

        {localPaperList.length > 0 && (
          <Box className="mb-10">
            <Typography
              variant="h5"
              className="font-bold text-gray-800 mb-4 pb-2 border-b-2 border-primary"
            >
              සෘජුවම ඇතුළත් කළ ප්‍රශ්න පත්‍ර
            </Typography>

            <Grid container spacing={3}>
              {localPaperList.map((paper) => {
                const answerCount = paper.sections.reduce(
                  (total, section) => total + section.answers.length,
                  0
                )

                return (
                  <Grid item xs={12} md={6} key={paper.id}>
                    <Paper
                      className="p-6 h-full"
                      sx={{
                        border: '1px solid',
                        borderColor: 'divider',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                      }}
                    >
                      <Box className="flex items-start justify-between gap-3">
                        <Box>
                          <Typography variant="h6" className="font-bold text-gray-900">
                            {paper.titleSi}
                          </Typography>
                          <Typography variant="body2" className="text-gray-600">
                            {paper.titleEn}
                          </Typography>
                        </Box>
                        <Chip label={paper.paperCode} color="primary" variant="outlined" />
                      </Box>

                      <Box className="flex flex-wrap gap-2">
                        <Chip icon={<CalendarIcon />} label={`${paper.year}`} size="small" />
                        <Chip label={`${paper.durationMinutes} මිනිත්තු`} size="small" />
                        <Chip label={`පිළිතුරු ${answerCount}`} size="small" />
                      </Box>

                      <Typography variant="body2" className="text-gray-700 flex-grow">
                        {paper.summarySi}
                      </Typography>

                      <Box className="flex flex-wrap gap-2">
                        <Button
                          variant="contained"
                          onClick={() => navigate(`/practice/${paper.id}`)}
                        >
                          පිළිතුරු දෙන්න
                        </Button>
                        <Button
                          component="a"
                          href={paper.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          variant="outlined"
                          startIcon={<PictureAsPdfIcon />}
                        >
                          PDF බලන්න
                        </Button>
                      </Box>
                    </Paper>
                  </Grid>
                )
              })}
            </Grid>
          </Box>
        )}

        {/* Papers by Subject */}
        {loading ? (
          <Paper className="p-8 text-center">
            <CircularProgress size={28} className="mb-4" />
            <Typography variant="body1" color="textSecondary">
              ප්‍රශ්නපත්‍ර දත්ත පූරණය වෙමින් පවතී...
            </Typography>
          </Paper>
        ) : Object.keys(groupedBySubject).length === 0 ? (
          <Paper className="p-8 text-center">
            <Typography variant="h6" color="textSecondary">
              කිසිදු ප්‍රශ්නපත්‍ර නොමැත
            </Typography>
          </Paper>
        ) : (
          Object.entries(groupedBySubject).map(([subject, subjectPapers]) => (
            <Box key={subject} className="mb-8">
              <Typography
                variant="h5"
                className="font-bold text-gray-800 mb-4 pb-2 border-b-2 border-primary"
              >
                {subjectNames[subject] || subject}
              </Typography>

              <Grid container spacing={3}>
                {subjectPapers.map((paper) => (
                  <Grid item xs={12} key={paper._id}>
                    <Accordion
                      expanded={expandedPaper === paper._id}
                      onChange={() => handlePaperExpand(paper._id)}
                      className="border rounded-lg"
                    >
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        className="bg-gradient-to-r from-primary/5 to-primary/10 hover:bg-primary/15"
                      >
                        <Box className="flex items-center gap-4 w-full">
                          <AssignmentIcon className="text-primary" />
                          <Box className="flex-grow">
                            <Typography className="font-semibold text-gray-900">
                              {subject} - {paper.year} {paper.month && `(${paper.month})`}
                            </Typography>
                            <Typography variant="body2" className="text-gray-600">
                              ප්‍රශ්නපත්‍ර {paper.paperNumber} • ක්‍රීඩා: {paper.totalMarks} • කාලය:
                              {paper.durationMinutes} විනාඩි
                            </Typography>
                          </Box>
                          <Chip
                            icon={<CalendarIcon />}
                            label={`${paper.year}`}
                            variant="outlined"
                            size="small"
                          />
                        </Box>
                      </AccordionSummary>

                      <AccordionDetails className="bg-white">
                        {questionsLoading[paper._id] ? (
                          <Box className="flex justify-center py-4">
                            <CircularProgress size={30} />
                          </Box>
                        ) : paperQuestions[paper._id]?.length === 0 ? (
                          <Typography className="text-gray-500">
                            කිසිදු ප්‍රශ්නයක් නැත
                          </Typography>
                        ) : (
                          <Box className="space-y-4">
                            {paperQuestions[paper._id]?.map((question, index) => (
                              <Card key={question._id} className="bg-gray-50">
                                <CardContent>
                                  <Box className="flex gap-4 mb-3">
                                    <Box className="flex-shrink-0">
                                      <Chip
                                        label={`ප්‍ර. ${question.questionNumber}`}
                                        variant="outlined"
                                        size="small"
                                        className="font-semibold"
                                      />
                                    </Box>
                                    <Box className="flex gap-2">
                                      <Chip
                                        label={`${question.marks} ක්‍රීඩා`}
                                        size="small"
                                        variant="filled"
                                        color="primary"
                                      />
                                      <Chip
                                        label={getDifficultyLabel(question.difficulty)}
                                        size="small"
                                        sx={{
                                          backgroundColor: getDifficultyColor(
                                            question.difficulty
                                          ),
                                          color: 'white',
                                        }}
                                      />
                                    </Box>
                                  </Box>

                                  <Typography className="text-gray-900 mb-3 text-base">
                                    {question.text}
                                  </Typography>

                                  {question.options && question.options.length > 0 && (
                                    <Box className="bg-blue-50 p-3 rounded mb-3 space-y-2">
                                      <Typography className="font-semibold text-sm text-gray-700">
                                        විකල්ප:
                                      </Typography>
                                      {question.options.map((option, idx) => (
                                        <Typography key={idx} className="text-sm text-gray-700">
                                          {String.fromCharCode(65 + idx)}) {option}
                                        </Typography>
                                      ))}
                                    </Box>
                                  )}

                                  {question.correctAnswer && (
                                    <Box className="bg-green-50 p-3 rounded border border-green-200">
                                      <Typography className="font-semibold text-sm text-gray-700 mb-1">
                                        ඩිනුවෝ පිළිතුර:
                                      </Typography>
                                      <Typography className="text-sm text-gray-900">
                                        {question.correctAnswer}
                                      </Typography>
                                    </Box>
                                  )}

                                  {question.explanation && (
                                    <Box className="bg-amber-50 p-3 rounded mt-3 border border-amber-200">
                                      <Typography className="font-semibold text-sm text-gray-700 mb-1">
                                        පැහැදිලි කිරීම:
                                      </Typography>
                                      <Typography className="text-sm text-gray-900">
                                        {question.explanation}
                                      </Typography>
                                    </Box>
                                  )}
                                </CardContent>
                              </Card>
                            ))}

                            {/* Practice Button */}
                            <Button
                              variant="contained"
                              color="primary"
                              fullWidth
                              size="large"
                              onClick={() => navigate(`/practice/${paper._id}`)}
                              className="mt-4"
                            >
                              මෙම ප්‍රශ්නපත්‍රයට පිළිතුර දෙන්න
                            </Button>
                          </Box>
                        )}
                      </AccordionDetails>
                    </Accordion>
                  </Grid>
                ))}
              </Grid>
            </Box>
          ))
        )}
      </Container>
    </div>
  )
}
