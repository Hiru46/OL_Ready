import { Container, Grid, Card, CardContent, Typography, Box, Button, LinearProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import AssignmentIcon from '@mui/icons-material/Assignment'
import SchoolIcon from '@mui/icons-material/School'

const mockUserStats = {
  totalTests: 15,
  totalScore: 1260,
  averagePercentage: 84,
  bestScore: 92,
  subjectPerformance: [
    { subject: 'සිංහල', tests: 3, average: 82, best: 90 },
    { subject: 'ඉංග්‍රීසි', tests: 3, average: 88, best: 95 },
    { subject: 'ගණිතය', tests: 2, average: 85, best: 91 },
    { subject: 'විද්‍යාව', tests: 3, average: 80, best: 88 },
    { subject: 'බුද්ධ ධර්ම', tests: 2, average: 83, best: 89 },
    { subject: 'ඉතිහාසය', tests: 2, average: 86, best: 93 },
  ],
  recentTests: [
    { id: 1, subject: 'සිංහල', date: '2024-04-15', score: 82, marks: 100 },
    { id: 2, subject: 'ඉංග්‍රීසි', date: '2024-04-14', score: 90, marks: 100 },
    { id: 3, subject: 'ගණිතය', date: '2024-04-13', score: 85, marks: 100 },
  ]
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState(mockUserStats)
  const [user, setUser] = useState({ name: 'සිසුයෙක්', email: 'student@olready.com' })

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <Container maxWidth="lg">
        {/* Welcome Section */}
        <Box className="mb-8">
          <Typography variant="h4" className="font-bold text-gray-900 mb-2">
            ඔයාට සාදරයි {user.name}! 👋
          </Typography>
          <Typography className="text-gray-600">
            ඔබගේ අධ්‍යයනයේ ප්‍රගතිය නිරීක්ෂණය කරන්න
          </Typography>
        </Box>

        {/* Key Statistics */}
        <Grid container spacing={4} className="mb-8">
          <Grid item xs={12} sm={6} md={3}>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent>
                <Box className="flex items-center justify-between">
                  <div>
                    <Typography className="text-gray-600 mb-1">සම්පූර්ණ පරීක්ෂණ</Typography>
                    <Typography variant="h4" className="font-bold text-primary">
                      {stats.totalTests}
                    </Typography>
                  </div>
                  <AssignmentIcon sx={{ fontSize: 40, color: '#1976D2', opacity: 0.3 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent>
                <Box className="flex items-center justify-between">
                  <div>
                    <Typography className="text-gray-600 mb-1">සාමාන්ය ප්‍රතිශතය</Typography>
                    <Typography variant="h4" className="font-bold text-success">
                      {stats.averagePercentage.toFixed(1)}%
                    </Typography>
                  </div>
                  <TrendingUpIcon sx={{ fontSize: 40, color: '#4CAF50', opacity: 0.3 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent>
                <Box className="flex items-center justify-between">
                  <div>
                    <Typography className="text-gray-600 mb-1">හොඳම ලකුණු</Typography>
                    <Typography variant="h4" className="font-bold text-warning">
                      {stats.bestScore}%
                    </Typography>
                  </div>
                  <SchoolIcon sx={{ fontSize: 40, color: '#FF9800', opacity: 0.3 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent>
                <Box className="flex items-center justify-between">
                  <div>
                    <Typography className="text-gray-600 mb-1">සම්පූර්ණ ලකුණු</Typography>
                    <Typography variant="h4" className="font-bold text-secondary">
                      {stats.totalScore}
                    </Typography>
                  </div>
                  <AssignmentIcon sx={{ fontSize: 40, color: '#DC004E', opacity: 0.3 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          {/* Subject Performance */}
          <Grid item xs={12} lg={8}>
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <Typography variant="h6" className="font-bold mb-6">
                  විෂයන් කර්මසාධනය
                </Typography>

                <div className="space-y-6">
                  {stats.subjectPerformance.map((subject, idx) => (
                    <Box key={idx}>
                      <div className="flex justify-between items-center mb-2">
                        <Typography className="font-semibold">
                          {subject.subject}
                        </Typography>
                        <Typography className="text-primary font-bold">
                          {subject.average}%
                        </Typography>
                      </div>
                      <LinearProgress
                        variant="determinate"
                        value={subject.average}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: '#e0e0e0',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 4,
                            backgroundColor: subject.average >= 80 ? '#4CAF50' : '#FF9800'
                          }
                        }}
                      />
                      <Typography variant="caption" className="text-gray-600 mt-1 block">
                        {subject.tests} පරීක්ෂණ | හොඳම: {subject.best}%
                      </Typography>
                    </Box>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Grid>

          {/* Quick Actions */}
          <Grid item xs={12} lg={4}>
            <Card className="shadow-lg h-full">
              <CardContent className="p-6">
                <Typography variant="h6" className="font-bold mb-6">
                  ඉක්මන් ක්‍රියා
                </Typography>

                <div className="space-y-3">
                  <Button
                    fullWidth
                    variant="contained"
                    className="gradient-primary text-white py-3"
                    onClick={() => navigate('/')}
                  >
                    නව පරීක්ෂණ සෙවීම
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    className="border-primary text-primary py-3"
                  >
                    ගිණුම සිටුවුම
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    className="border-gray-400 text-gray-700 py-3"
                  >
                    ගිණුම ඉවත් කරන්න
                  </Button>
                </div>

                {/* Progress Summary */}
                <Box className="mt-8 pt-6 border-t border-gray-200">
                  <Typography variant="body2" className="text-gray-600 mb-4">
                    ඔබගේ ඉක්මන් සාරාංශ
                  </Typography>
                  <div className="space-y-2">
                    <Typography variant="body2">
                      <strong>ඔබ කරන්නේ:</strong> 15 පරීක්ෂණ
                    </Typography>
                    <Typography variant="body2">
                      <strong>සාමාන්ය:</strong> 84%
                    </Typography>
                    <Typography variant="body2">
                      <strong>ඉතිරි:</strong> 15 විෂයන්වලින් 6
                    </Typography>
                  </div>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Recent Tests */}
        <Card className="mt-8 shadow-lg">
          <CardContent className="p-6">
            <Typography variant="h6" className="font-bold mb-6">
              මෑතකාලීන පරීක්ෂණ
            </Typography>

            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow className="bg-gray-100">
                    <TableCell className="font-bold">විෂයය</TableCell>
                    <TableCell className="font-bold">දිනය</TableCell>
                    <TableCell className="font-bold">ලකුණු</TableCell>
                    <TableCell className="font-bold">ප්‍රතිශතය</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {stats.recentTests.map((test) => (
                    <TableRow key={test.id} className="hover:bg-gray-50">
                      <TableCell className="font-semibold">{test.subject}</TableCell>
                      <TableCell>{new Date(test.date).toLocaleDateString('si-LK')}</TableCell>
                      <TableCell>{test.score}/{test.marks}</TableCell>
                      <TableCell>
                        <Typography
                          className={test.score >= 80 ? 'text-green-600' : 'text-orange-600'}
                          sx={{ fontWeight: 'bold' }}
                        >
                          {test.score}%
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {stats.recentTests.length > 0 && (
              <Box className="text-center mt-4">
                <Button
                  variant="text"
                  className="text-primary"
                  onClick={() => navigate('/dashboard')}
                >
                  සියලුම ප්‍රතිඵල දෝ ප්‍රකාශිතයක්
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>
      </Container>
    </div>
  )
}
