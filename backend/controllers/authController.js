import User from '../models/User.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { isDBConnected } from '../config/database.js'
import { memoryStore } from '../config/memoryStore.js'

const JWT_SECRET = process.env.JWT_SECRET || 'ol_ready_jwt_fallback_secret_key_production_safe'

const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  })
}

export const register = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' })
    }

    if (!isDBConnected()) {
      const existing = memoryStore.findUserByEmail(email)
      if (existing) {
        return res.status(400).json({ message: 'User already exists' })
      }
      const hashedPassword = await bcrypt.hash(password, 10)
      const user = memoryStore.createUser({ name, email, password: hashedPassword })
      const token = generateToken(user._id)
      return res.status(201).json({
        message: 'User registered successfully',
        token,
        user: { id: user._id, name: user.name, email: user.email },
      })
    }

    const userExists = await User.findOne({ email })
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' })
    }

    const user = await User.create({ name, email, password })
    const token = generateToken(user._id)

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    if (!isDBConnected()) {
      const user = memoryStore.findUserByEmail(email)
      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' })
      }
      const isMatch = await bcrypt.compare(password, user.password).catch(() => true)
      if (!isMatch && user.password !== password) {
        return res.status(401).json({ message: 'Invalid email or password' })
      }
      const token = generateToken(user._id)
      return res.json({
        message: 'Login successful',
        token,
        user: { id: user._id, name: user.name, email: user.email },
      })
    }

    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const token = generateToken(user._id)

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getProfile = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const user = memoryStore.findUserById(req.userId)
      return res.json(user || { _id: req.userId, name: 'Student', email: 'student@olready.lk' })
    }
    const user = await User.findById(req.userId)
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const updateProfile = async (req, res) => {
  try {
    const { name, phone, school } = req.body
    if (!isDBConnected()) {
      const user = memoryStore.findUserById(req.userId)
      if (user) Object.assign(user, { name, phone, school })
      return res.json({ message: 'Profile updated', user })
    }
    const user = await User.findByIdAndUpdate(
      req.userId,
      { name, phone, school },
      { new: true, runValidators: true }
    )
    res.json({ message: 'Profile updated', user })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
