import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { isDBConnected } from '../config/database.js'
import { memoryStore } from '../config/memoryStore.js'

const JWT_SECRET = process.env.JWT_SECRET || 'ol_ready_jwt_fallback_secret_key_production_safe'

export const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ message: 'No token provided' })
    }

    const decoded = jwt.verify(token, JWT_SECRET)

    if (!isDBConnected()) {
      const user = memoryStore.findUserById(decoded.id) || { _id: decoded.id, name: 'Student', role: 'student' }
      req.user = user
      req.userId = user._id
      return next()
    }

    const user = await User.findById(decoded.id)

    if (!user) {
      return res.status(401).json({ message: 'User not found' })
    }

    req.user = user
    req.userId = user._id
    next()
  } catch (error) {
    res.status(401).json({ message: 'Invalid token', error: error.message })
  }
}

export const optionalAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) {
      return next()
    }
    const decoded = jwt.verify(token, JWT_SECRET)
    if (!isDBConnected()) {
      req.user = memoryStore.findUserById(decoded.id) || { _id: decoded.id, name: 'Student', role: 'student' }
      req.userId = req.user._id
      return next()
    }
    const user = await User.findById(decoded.id)
    if (user) {
      req.user = user
      req.userId = user._id
    }
    next()
  } catch (error) {
    next()
  }
}

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
      return res.status(403).json({ message: 'Unauthorized' })
    }
    next()
  }
}
