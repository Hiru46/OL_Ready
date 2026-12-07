import {
  Container,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  Typography,
  Box,
  Button,
  LinearProgress,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getSubjects, getAllPapers } from '../services/api'
import BookIcon from '@mui/icons-material/Book'
import SchoolIcon from '@mui/icons-material/School'
import { fallbackSubjects, enrichSubject } from '../data/subjectCatalog'
import { localPaperList } from '../data/localPapers'

export default function Home() {
  const navigate = useNavigate()
  const [subjects, setSubjects] = useState(fallbackSubjects)
  const [papers, setPapers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [subjectsRes, papersRes] = await Promise.all([getSubjects(), getAllPapers()])
        const apiSubjects = subjectsRes.data || []
        const apiPapers = papersRes.data || []

        const paperCountsBySubjectId = apiPapers.reduce((counts, paper) => {
          const subjectId =
            typeof paper.subject === 'object' ? paper.subject?._id : paper.subject

          if (subjectId) {
            counts[subjectId] = (counts[subjectId] || 0) + 1
          }

          return counts
        }, {})

        const localPaperCountsByCode = localPaperList.reduce((counts, paper) => {
          if (paper.subjectName === 'ගණිතය') {
            counts.MATHS = (counts.MATHS || 0) + 1
          }

          return counts
        }, {})

        setSubjects(
          apiSubjects.map((subject) => {
            const enrichedSubject = enrichSubject(subject)

            return {
              ...enrichedSubject,
              paperCount:
                (paperCountsBySubjectId[subject._id] || 0) +
                (localPaperCountsByCode[subject.code] || 0),
            }
          })
        )
        setPapers(apiPapers)
      } catch (error) {
        console.error('Error fetching data:', error)
        setSubjects(
          fallbackSubjects.map((subject) => ({
            ...subject,
            paperCount:
              subject.code === 'MATHS'
                ? localPaperList.length
                : subject.paperCount || 0,
          }))
        )
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const localPaperQuestionCount = localPaperList.reduce(
    (total, paper) =>
      total +
      paper.sections.reduce((sectionTotal, section) => sectionTotal + section.answers.length, 0),
    0
  )

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen py-12">
      <Container maxWidth="lg">
        <Box className="text-center mb-16 fade-in">
          <SchoolIcon sx={{ fontSize: 60, color: '#1976D2', marginBottom: 2 }} />
          <Typography
            variant="h3"
            className="font-bold text-gray-900 mb-4"
            sx={{ fontSize: { xs: '24px', md: '48px' } }}
          >
            OL Ready - O/L සූදානම් වීම
          </Typography>
          <Typography
            variant="h6"
            className="text-gray-600 max-w-2xl mx-auto mb-6"
            sx={{ fontSize: { xs: '14px', md: '18px' } }}
          >
            අතීත ප්‍රශ්නපත්‍ර, ස්කෑන් කළ පත්‍ර, සහ API ප්‍රශ්න භාවිතා කරමින්
            අධ්‍යයනය කරන්න
          </Typography>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              variant="contained"
              size="large"
              className="gradient-primary text-white"
              onClick={() => navigate('/past-papers')}
            >
              ප්‍රශ්නපත්‍ර බලන්න
            </Button>
            <Button
              variant="contained"
              size="large"
              sx={{ backgroundColor: '#7B1FA2', '&:hover': { backgroundColor: '#6A1B9A' }, color: 'white' }}
              onClick={() => navigate('/learn')}
            >
              📚 ඉගෙනීමේ ද්‍රව්‍ය (Short Notes)
            </Button>
            <Button
              variant="outlined"
              size="large"
              className="border-primary text-primary"
              onClick={() => navigate('/dashboard')}
            >
              ප්‍රගති සාරාංශය
            </Button>
          </div>
        </Box>

        <Grid container spacing={3} className="mb-16">
          <Grid item xs={12} sm={4}>
            <Card className="text-center shadow-lg">
              <CardContent>
                <Typography variant="h4" className="font-bold text-primary">
                  {subjects.length}
                </Typography>
                <Typography className="text-gray-600">විෂයයන්</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card className="text-center shadow-lg">
              <CardContent>
                <Typography variant="h4" className="font-bold text-primary">
                  {papers.length + localPaperList.length}
                </Typography>
                <Typography className="text-gray-600">ප්‍රශ්නපත්‍ර</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card className="text-center shadow-lg">
              <CardContent>
                <Typography variant="h4" className="font-bold text-primary">
                  {papers.reduce((sum, p) => sum + (p.questionCount || 0), 0) + localPaperQuestionCount}+
                </Typography>
                <Typography className="text-gray-600">ප්‍රශ්න සහ පිළිතුරු</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Typography
          variant="h4"
          className="font-bold text-gray-900 mb-8"
          sx={{ fontSize: { xs: '28px', md: '36px' } }}
        >
          විෂයයන් තෝරන්න
        </Typography>

        {loading && <LinearProgress className="mb-4" />}

        <Grid container spacing={4}>
          {subjects.map((subject) => (
            <Grid item xs={12} sm={6} md={4} key={subject.routeId}>
              <Card
                className="subject-card h-full shadow-lg hover:shadow-2xl"
                onClick={() => navigate(`/subject/${subject.routeId}`)}
              >
                <CardActionArea>
                  <Box
                    className={`bg-gradient-to-br ${subject.color} h-32 flex items-center justify-center`}
                  >
                    <Typography variant="h3">{subject.icon}</Typography>
                  </Box>
                  <CardContent>
                    <Typography variant="h6" className="font-bold text-gray-900 mb-2">
                      {subject.name}
                    </Typography>
                    <Typography variant="body2" className="text-gray-600 mb-4">
                      {subject.description}
                    </Typography>
                    <div className="flex items-center justify-between">
                      <Typography variant="caption" className="text-gray-500">
                        {(subject.paperCount || 0)} ප්‍රශ්නපත්‍ර
                      </Typography>
                      <BookIcon sx={{ color: '#1976D2' }} />
                    </div>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </div>
  )
}
