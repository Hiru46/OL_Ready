import {
  Container,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  Typography,
  Box,
  Button,
  Chip,
  LinearProgress,
  Paper,
} from '@mui/material'
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getPapersBySubject, getSubjects } from '../services/api'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import CalendarIcon from '@mui/icons-material/Event'
import { fallbackSubjects, subjectSlugToCode, enrichSubject } from '../data/subjectCatalog'
import { localPaperList } from '../data/localPapers'

const mockPapers = {
  sinhala: [
    { id: 1, year: 2023, month: 'ජනවාරි', type: 'පත්‍ර 1', questions: 45, marks: 100 },
    { id: 2, year: 2023, month: 'අගෝස්තු', type: 'පත්‍ර 1', questions: 45, marks: 100 },
    { id: 3, year: 2022, month: 'ඔක්තෝබර්', type: 'පත්‍ර 1', questions: 45, marks: 100 },
    { id: 4, year: 2022, month: 'ජනවාරි', type: 'පත්‍ර 2', questions: 50, marks: 100 },
  ],
  english: [
    { id: 5, year: 2023, month: 'January', type: 'Paper 1', questions: 40, marks: 100 },
    { id: 6, year: 2023, month: 'August', type: 'Paper 1', questions: 40, marks: 100 },
    { id: 7, year: 2022, month: 'October', type: 'Paper 2', questions: 35, marks: 100 },
  ],
  maths: [
    { id: 8, year: 2023, month: 'ජනවාරි', type: 'පත්‍ර 1', questions: 30, marks: 100 },
    { id: 9, year: 2023, month: 'අගෝස්තු', type: 'පත්‍ර 2', questions: 30, marks: 100 },
  ],
  science: [
    { id: 10, year: 2023, month: 'ජනවාරි', type: 'පත්‍ර 1', questions: 60, marks: 100 },
    { id: 11, year: 2023, month: 'අගෝස්තු', type: 'පත්‍ර 2', questions: 60, marks: 100 },
  ],
  buddhism: [
    { id: 12, year: 2023, month: 'ජනවාරි', type: 'පත්‍ර 1', questions: 50, marks: 100 },
  ],
  history: [
    { id: 13, year: 2023, month: 'ජනවාරි', type: 'පත්‍ර 1', questions: 45, marks: 100 },
  ],
}

const isObjectIdLike = (value) => /^[a-f0-9]{24}$/i.test(value)

const localPaperByCode = {
  MATHS: localPaperList.map((paper) => ({
    id: paper.id,
    year: paper.year,
    month: paper.paperCode,
    type: paper.titleSi,
    questions: paper.sections.reduce((total, section) => total + section.answers.length, 0),
    marks: paper.totalMarks,
    durationMinutes: paper.durationMinutes,
    isEmbeddedPaper: true,
  })),
}

export default function SubjectPage() {
  const { subjectId } = useParams()
  const navigate = useNavigate()
  const [subject, setSubject] = useState(
    fallbackSubjects.find((item) => item.routeId === subjectId) || fallbackSubjects[0]
  )
  const [papers, setPapers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        setLoading(true)
        const subjectsResponse = await getSubjects()
        const availableSubjects = subjectsResponse.data || []

        const matchedSubject = isObjectIdLike(subjectId)
          ? availableSubjects.find((item) => item._id === subjectId)
          : availableSubjects.find((item) => item.code === subjectSlugToCode[subjectId])

        if (!matchedSubject) {
          const fallbackSubject =
            fallbackSubjects.find((item) => item.routeId === subjectId) || fallbackSubjects[0]
          setSubject(fallbackSubject)
          setPapers([
            ...(mockPapers[fallbackSubject.slug] || []),
            ...(localPaperByCode[fallbackSubject.code] || []),
          ])
          return
        }

        const enrichedSubject = enrichSubject(matchedSubject)
        setSubject(enrichedSubject)

        const response = await getPapersBySubject(matchedSubject._id)
        const apiPapers = (response.data || []).map((paper) => ({
          id: paper._id,
          year: paper.year,
          month: paper.month,
          type: `පත්‍ර ${paper.paperNumber || 1}`,
          questions: paper.questionCount || null,
          marks: paper.totalMarks,
          durationMinutes: paper.durationMinutes,
          isEmbeddedPaper: false,
        }))

        setPapers([...apiPapers, ...(localPaperByCode[matchedSubject.code] || [])])
      } catch (error) {
        console.error('Error fetching papers:', error)
        const fallbackSubject =
          fallbackSubjects.find((item) => item.routeId === subjectId) || fallbackSubjects[0]
        setSubject(fallbackSubject)
        setPapers([
          ...(mockPapers[fallbackSubject.slug] || []),
          ...(localPaperByCode[fallbackSubject.code] || []),
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchPapers()
  }, [subjectId])

  const sortedPapers = [...papers].sort((a, b) => {
    if (a.year !== b.year) {
      return b.year - a.year
    }

    return 0
  })

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <Container maxWidth="lg">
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
            {subject?.name || 'විෂයය'}
          </Typography>
          <Typography variant="h6" className="text-gray-600">
            අතීත ප්‍රශ්න සහ පුහුණු පත්‍ර
          </Typography>
        </Box>

        <Grid container spacing={3} className="mb-8">
          <Grid item xs={6} sm={3}>
            <Card className="text-center">
              <CardContent>
                <Typography variant="h4" className="font-bold text-primary">
                  {sortedPapers.length}
                </Typography>
                <Typography className="text-gray-600">පත්‍ර</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card className="text-center">
              <CardContent>
                <Typography variant="h4" className="font-bold text-primary">
                  {sortedPapers.reduce((sum, paper) => sum + (paper.questions || 0), 0)}
                </Typography>
                <Typography className="text-gray-600">ප්‍රශ්න</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {loading && <LinearProgress className="mb-8" />}

        {sortedPapers.length === 0 ? (
          <Paper className="p-8 text-center">
            <Typography variant="h6" color="textSecondary">
              මෙම විෂයට දැනට පත්‍ර නොමැත
            </Typography>
          </Paper>
        ) : (
          <div className="space-y-10">
            {Array.from(new Set(sortedPapers.map((paper) => paper.year)))
              .sort((a, b) => b - a)
              .map((year) => (
                <div key={year}>
                  <Typography
                    variant="h5"
                    className="font-bold text-gray-900 mb-4 flex items-center gap-2"
                  >
                    <CalendarIcon />
                    {year}
                  </Typography>

                  <Grid container spacing={3}>
                    {sortedPapers
                      .filter((paper) => paper.year === year)
                      .map((paper) => (
                        <Grid item xs={12} sm={6} md={4} key={paper.id}>
                          <Card
                            className="paper-card h-full cursor-pointer hover:border-primary transition-all"
                            onClick={() => navigate(`/practice/${paper.id}`)}
                          >
                            <CardActionArea>
                              <CardContent>
                                <div className="flex justify-between items-start mb-4">
                                  <div>
                                    <Typography variant="h6" className="font-bold">
                                      {paper.month || paper.type}
                                    </Typography>
                                    <Typography variant="body2" className="text-gray-600">
                                      {paper.type}
                                    </Typography>
                                  </div>
                                  <Chip
                                    label={`${paper.marks} ලකුණු`}
                                    color="primary"
                                    size="small"
                                  />
                                </div>

                                <div className="space-y-2 mb-4">
                                  {paper.questions ? (
                                    <Typography variant="body2" className="text-gray-600">
                                      <strong>ප්‍රශ්න:</strong> {paper.questions}
                                    </Typography>
                                  ) : (
                                    <Typography variant="body2" className="text-gray-600">
                                      <strong>ආකාරය:</strong>{' '}
                                      {paper.isEmbeddedPaper
                                        ? 'ස්කෑන් කළ පත්‍රය'
                                        : 'API පත්‍රය'}
                                    </Typography>
                                  )}
                                  <Typography variant="body2" className="text-gray-600">
                                    <strong>කාලය:</strong> {paper.durationMinutes || 180} මිනිත්තු
                                  </Typography>
                                </div>

                                <Button
                                  variant="contained"
                                  fullWidth
                                  className="gradient-primary text-white mt-4"
                                  onClick={(event) => {
                                    event.stopPropagation()
                                    navigate(`/practice/${paper.id}`)
                                  }}
                                >
                                  පිළිතුරු දෙන්න
                                </Button>
                              </CardContent>
                            </CardActionArea>
                          </Card>
                        </Grid>
                      ))}
                  </Grid>
                </div>
              ))}
          </div>
        )}
      </Container>
    </div>
  )
}
