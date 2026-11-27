import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { connectDB, isDBConnected } from './config/database.js'
import { errorHandler } from './middleware/errorHandler.js'

// Import routes
import authRoutes from './routes/authRoutes.js'
import subjectRoutes from './routes/subjectRoutes.js'
import paperRoutes from './routes/paperRoutes.js'
import questionRoutes from './routes/questionRoutes.js'
import resultRoutes from './routes/resultRoutes.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

// Connect to database (non-blocking, gracefully handles offline/standalone)
connectDB()

// Middleware
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
)
app.use(
  cors({
    origin: (origin, callback) => callback(null, true), // Allow all origins for API & hosted preview
    credentials: true,
  })
)
app.use(morgan('dev'))
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ limit: '50mb', extended: true }))

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/subjects', subjectRoutes)
app.use('/api/papers', paperRoutes)
app.use('/api/questions', questionRoutes)
app.use('/api/results', resultRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'OL Ready API is running smoothly',
    database: isDBConnected() ? 'connected (MongoDB)' : 'in-memory (resilient fallback)',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  })
})

// Serve frontend static build if available (Unified Fullstack Mode)
const frontendDistPaths = [
  path.join(__dirname, '../frontend/dist'),
  path.join(__dirname, 'public'),
  path.join(process.cwd(), 'frontend/dist'),
  path.join(process.cwd(), 'dist'),
]

let staticPath = frontendDistPaths.find((p) => fs.existsSync(p))

if (staticPath) {
  console.log(`📦 Serving static frontend from: ${staticPath}`)
  app.use(express.static(staticPath))

  // SPA fallback: return index.html for non-API client routes
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next()
    }
    res.sendFile(path.join(staticPath, 'index.html'))
  })
}

// 404 Handler for API
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

// Error handling middleware
app.use(errorHandler)

const DEFAULT_PORT = parseInt(process.env.PORT, 10) || 5001

export const startServer = (port = DEFAULT_PORT) => {
  const server = app.listen(port, () => {
    console.log(`🚀 OL Ready Server running on http://localhost:${port}`)
    console.log(`📚 API Health: http://localhost:${port}/api/health`)
  })

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' || err.code === 'EACCES') {
      console.warn(`⚠️ Port ${port} is unavailable (${err.code}). Trying port ${port + 1}...`)
      startServer(port + 1)
    } else {
      console.error('Fatal server error:', err)
    }
  })

  return server
}

// Only auto-start when run directly (not when imported as serverless function)
if (process.env.NODE_ENV !== 'test' && !process.env.VERCEL) {
  startServer(DEFAULT_PORT)
}

export default app
