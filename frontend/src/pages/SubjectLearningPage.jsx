import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Alert,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import LightbulbIcon from '@mui/icons-material/Lightbulb'
import FunctionsIcon from '@mui/icons-material/Functions'
import NotesIcon from '@mui/icons-material/Notes'
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates'
import { getSubjectContent, getSubjectMeta } from '../data/learningMaterials'

export default function SubjectLearningPage() {
  const { subjectCode } = useParams()
  const navigate = useNavigate()

  const content = getSubjectContent(subjectCode)
  const meta = getSubjectMeta(subjectCode)
  const [selectedUnit, setSelectedUnit] = useState(0)

  if (!content || !meta) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h5" color="error">
          විෂය සොයා ගත නොහැකිය
        </Typography>
        <Button onClick={() => navigate('/learn')} sx={{ mt: 2 }}>
          ආපසු යන්න
        </Button>
      </Container>
    )
  }

  const unit = content.units[selectedUnit]

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen py-6">
      <Container maxWidth="xl">
        {/* Header */}
        <Box className="mb-6">
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/learn')}
            sx={{ mb: 2, color: 'text.secondary' }}
          >
            ඉගෙනීමේ ද්‍රව්‍ය වෙත
          </Button>

          <Paper
            elevation={3}
            sx={{
              background: `linear-gradient(135deg, ${meta.color}, ${meta.color}bb)`,
              borderRadius: 3,
              p: { xs: 2, md: 3 },
            }}
          >
            <Box className="flex items-center gap-4 text-white">
              <Typography variant="h2" sx={{ fontSize: { xs: 40, md: 56 } }}>
                {meta.icon}
              </Typography>
              <Box>
                <Typography
                  variant="h4"
                  sx={{ fontWeight: 'bold', fontSize: { xs: '20px', md: '32px' }, color: 'white' }}
                >
                  {meta.name}
                </Typography>
                <Typography sx={{ opacity: 0.9, fontSize: { xs: '13px', md: '16px' }, color: 'white' }}>
                  {meta.nameEn} — {meta.description}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>

        <Grid container spacing={3}>
          {/* Left sidebar — unit list */}
          <Grid item xs={12} md={3}>
            <Paper elevation={2} sx={{ borderRadius: 3, overflow: 'hidden', position: 'sticky', top: 80 }}>
              <Box sx={{ p: 2, backgroundColor: '#f5f5f5', borderBottom: '1px solid #e0e0e0' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#333' }}>
                  📚 ඒකක ({content.units.length})
                </Typography>
              </Box>
              <List dense disablePadding>
                {content.units.map((u, idx) => (
                  <ListItem
                    key={u.id}
                    button
                    onClick={() => setSelectedUnit(idx)}
                    selected={idx === selectedUnit}
                    sx={{
                      py: 1.5,
                      px: 2,
                      borderBottom: '1px solid #f0f0f0',
                      backgroundColor: idx === selectedUnit ? `${meta.color}18` : 'transparent',
                      borderLeft: idx === selectedUnit ? `4px solid ${meta.color}` : '4px solid transparent',
                      '&:hover': { backgroundColor: `${meta.color}10` },
                    }}
                  >
                    <ListItemText
                      primary={
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: idx === selectedUnit ? 'bold' : 'normal',
                            color: idx === selectedUnit ? meta.color : '#555',
                            fontSize: '13px',
                            lineHeight: 1.4,
                          }}
                        >
                          {u.icon} {u.title}
                        </Typography>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* Main content area */}
          <Grid item xs={12} md={9}>
            {/* Unit title */}
            <Box className="mb-4">
              <Typography
                variant="h5"
                sx={{ fontWeight: 'bold', color: meta.color, fontSize: { xs: '18px', md: '24px' } }}
              >
                {unit.icon} {unit.title}
              </Typography>
              <Divider sx={{ mt: 1 }} />
            </Box>

            {/* Key Points */}
            <Card elevation={2} sx={{ mb: 3, borderRadius: 3, borderLeft: `4px solid #2196F3` }}>
              <CardContent>
                <Box className="flex items-center gap-2 mb-3">
                  <CheckCircleOutlineIcon sx={{ color: '#2196F3' }} />
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1565C0' }}>
                    ප්‍රධාන කරුණු (Key Points)
                  </Typography>
                  <Chip label={`${unit.keyPoints.length}`} size="small" color="primary" />
                </Box>
                <List dense disablePadding>
                  {unit.keyPoints.map((point, i) => (
                    <ListItem key={i} sx={{ py: 0.5, px: 0, alignItems: 'flex-start' }}>
                      <ListItemIcon sx={{ minWidth: 32, mt: 0.4 }}>
                        <Box
                          sx={{
                            width: 22,
                            height: 22,
                            borderRadius: '50%',
                            backgroundColor: '#E3F2FD',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#1976D2',
                          }}
                        >
                          {i + 1}
                        </Box>
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body2" sx={{ fontSize: '14px', lineHeight: 1.6, color: '#333' }}>
                            {point}
                          </Typography>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>

            {/* Formulas */}
            {unit.formulas && unit.formulas.length > 0 && (
              <Card elevation={2} sx={{ mb: 3, borderRadius: 3, borderLeft: `4px solid #9C27B0` }}>
                <CardContent>
                  <Box className="flex items-center gap-2 mb-3">
                    <FunctionsIcon sx={{ color: '#9C27B0' }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#6A1B9A' }}>
                      සූත්‍ර (Formulas)
                    </Typography>
                    <Chip label={`${unit.formulas.length}`} size="small" sx={{ backgroundColor: '#F3E5F5', color: '#6A1B9A' }} />
                  </Box>
                  <Grid container spacing={2}>
                    {unit.formulas.map((f, i) => (
                      <Grid item xs={12} sm={6} key={i}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2,
                            backgroundColor: '#F3E5F5',
                            borderRadius: 2,
                            border: '1px solid #CE93D8',
                          }}
                        >
                          <Typography
                            variant="caption"
                            sx={{ color: '#6A1B9A', fontWeight: 'bold', display: 'block', mb: 0.5 }}
                          >
                            {f.label}
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{ fontFamily: 'monospace', fontWeight: 'bold', color: '#4A148C', fontSize: '15px' }}
                          >
                            {f.formula}
                          </Typography>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            )}

            {/* Short Notes */}
            {unit.shortNotes && (
              <Card elevation={2} sx={{ mb: 3, borderRadius: 3, borderLeft: `4px solid #4CAF50` }}>
                <CardContent>
                  <Box className="flex items-center gap-2 mb-3">
                    <NotesIcon sx={{ color: '#4CAF50' }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                      කෙටි සටහන් (Short Notes)
                    </Typography>
                  </Box>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      backgroundColor: '#F1F8E9',
                      borderRadius: 2,
                      border: '1px solid #C8E6C9',
                    }}
                  >
                    <Typography
                      component="pre"
                      sx={{
                        whiteSpace: 'pre-wrap',
                        fontFamily: '"Noto Sans Sinhala", monospace',
                        fontSize: '13px',
                        lineHeight: 1.8,
                        color: '#1B5E20',
                        m: 0,
                      }}
                    >
                      {unit.shortNotes}
                    </Typography>
                  </Paper>
                </CardContent>
              </Card>
            )}

            {/* Exam Tips */}
            {unit.examTips && unit.examTips.length > 0 && (
              <Card elevation={2} sx={{ mb: 3, borderRadius: 3, borderLeft: `4px solid #FF9800` }}>
                <CardContent>
                  <Box className="flex items-center gap-2 mb-3">
                    <TipsAndUpdatesIcon sx={{ color: '#FF9800' }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#E65100' }}>
                      විභාග උපදෙස් (Exam Tips)
                    </Typography>
                  </Box>
                  {unit.examTips.map((tip, i) => (
                    <Alert
                      key={i}
                      icon={<LightbulbIcon />}
                      severity="warning"
                      sx={{ mb: 1.5, borderRadius: 2, fontSize: '14px' }}
                    >
                      {tip}
                    </Alert>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Navigation buttons between units */}
            <Box className="flex justify-between mt-4">
              <Button
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                disabled={selectedUnit === 0}
                onClick={() => setSelectedUnit((p) => p - 1)}
              >
                පෙර ඒකකය
              </Button>
              <Typography variant="body2" sx={{ color: 'text.secondary', alignSelf: 'center' }}>
                {selectedUnit + 1} / {content.units.length}
              </Typography>
              <Button
                variant="contained"
                endIcon={<ExpandMoreIcon sx={{ transform: 'rotate(-90deg)' }} />}
                disabled={selectedUnit === content.units.length - 1}
                onClick={() => setSelectedUnit((p) => p + 1)}
              >
                ඊළඟ ඒකකය
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </div>
  )
}
