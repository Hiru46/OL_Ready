import {
  Container,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  Typography,
  Box,
  Chip,
  Paper,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import { subjects } from '../data/learningMaterials'
import { contentByCode } from '../data/learningMaterials'

function getCountdownDays() {
  const examDate = new Date('2025-12-01') // December O/L exam approximate date
  const today = new Date()
  const diff = Math.ceil((examDate - today) / (1000 * 60 * 60 * 24))
  return diff > 0 ? diff : 0
}

export default function LearningHub() {
  const navigate = useNavigate()
  const daysLeft = getCountdownDays()

  return (
    <div className="bg-gradient-to-b from-indigo-50 to-white min-h-screen py-10">
      <Container maxWidth="lg">
        {/* Countdown Banner */}
        <Paper
          elevation={4}
          className="mb-10 overflow-hidden"
          sx={{
            background: 'linear-gradient(135deg, #1976D2 0%, #6A1B9A 100%)',
            borderRadius: 3,
          }}
        >
          <Box className="text-center py-6 px-4 text-white">
            <Box className="flex items-center justify-center gap-3 mb-2">
              <AccessTimeIcon sx={{ fontSize: 36 }} />
              <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize: { xs: '20px', md: '32px' } }}>
                O/L විභාගය ළඟ ආ ගමන්!
              </Typography>
            </Box>
            <Typography variant="h2" sx={{ fontWeight: 'bold', fontSize: { xs: '48px', md: '72px' }, lineHeight: 1 }}>
              {daysLeft}
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9, fontSize: { xs: '14px', md: '18px' } }}>
              දවස් ඉතිරිව ඇත — දැන් ඉගෙනීම ආරම්භ කරන්න!
            </Typography>
          </Box>
        </Paper>

        {/* Header */}
        <Box className="text-center mb-10">
          <MenuBookIcon sx={{ fontSize: 56, color: '#1976D2', mb: 2 }} />
          <Typography
            variant="h3"
            className="font-bold text-gray-900 mb-3"
            sx={{ fontSize: { xs: '24px', md: '40px' } }}
          >
            ඉගෙනීමේ ද්‍රව්‍ය
          </Typography>
          <Typography
            variant="h6"
            className="text-gray-600 max-w-2xl mx-auto"
            sx={{ fontSize: { xs: '14px', md: '18px' } }}
          >
            O/L විභාගය සඳහා සියලු විෂයයන්ගේ ප්‍රධාන කරුණු, සූත්‍ර, කෙටි සටහන් සහ විභාග උපදෙස්
          </Typography>
        </Box>

        {/* Subject Grid */}
        <Grid container spacing={3}>
          {subjects.map((subject) => {
            const content = contentByCode[subject.code]
            const unitCount = content?.units?.length || 0
            return (
              <Grid item xs={12} sm={6} md={4} key={subject.code}>
                <Card
                  className="h-full shadow-lg hover:shadow-2xl transition-all duration-300"
                  sx={{ borderRadius: 3, transform: 'translateY(0)', '&:hover': { transform: 'translateY(-4px)' } }}
                >
                  <CardActionArea
                    onClick={() => navigate(`/learn/${subject.code}`)}
                    sx={{ height: '100%' }}
                  >
                    {/* Color header */}
                    <Box
                      sx={{
                        background: `linear-gradient(135deg, ${subject.color}, ${subject.color}99)`,
                        height: 100,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography variant="h2" sx={{ fontSize: 52 }}>
                        {subject.icon}
                      </Typography>
                    </Box>

                    <CardContent sx={{ pb: 2 }}>
                      <Typography
                        variant="h6"
                        className="font-bold text-gray-900 mb-1"
                        sx={{ fontSize: { xs: '16px', md: '18px' } }}
                      >
                        {subject.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        className="text-gray-500 mb-2"
                        sx={{ fontSize: '12px' }}
                      >
                        {subject.nameEn}
                      </Typography>
                      <Typography
                        variant="body2"
                        className="text-gray-600 mb-3"
                        sx={{ fontSize: '13px' }}
                      >
                        {subject.description}
                      </Typography>
                      <Chip
                        label={`${unitCount} ඒකක`}
                        size="small"
                        sx={{ backgroundColor: `${subject.color}22`, color: subject.color, fontWeight: 'bold' }}
                      />
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            )
          })}
        </Grid>

        {/* Footer note */}
        <Box className="text-center mt-12 text-gray-500">
          <Typography variant="body2">
            සියලු ද්‍රව්‍ය ශ්‍රී ලංකා O/L විෂය නිර්දේශය (Syllabus) අනුව සකස් කරන ලදී
          </Typography>
        </Box>
      </Container>
    </div>
  )
}
