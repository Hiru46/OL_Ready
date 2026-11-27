import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import SubjectPage from './pages/SubjectPage'
import PracticePage from './pages/PracticePage'
import ResultsPage from './pages/ResultsPage'
import Dashboard from './pages/Dashboard'
import PastPapersPage from './pages/PastPapersPage'
import LearningHub from './pages/LearningHub'
import SubjectLearningPage from './pages/SubjectLearningPage'
import './App.css'

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976D2',
    },
    secondary: {
      main: '#DC004E',
    },
    success: {
      main: '#4CAF50',
    },
  },
  typography: {
    fontFamily: '"Noto Sans Sinhala", sans-serif',
  },
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="flex flex-col min-h-screen bg-gray-50">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/subject/:subjectId" element={<SubjectPage />} />
              <Route path="/practice/:paperId" element={<PracticePage />} />
              <Route path="/results/:resultId" element={<ResultsPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/past-papers" element={<PastPapersPage />} />
              <Route path="/learn" element={<LearningHub />} />
              <Route path="/learn/:subjectCode" element={<SubjectLearningPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
