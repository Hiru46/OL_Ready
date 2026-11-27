import axios from 'axios'

// Use VITE_API_URL if configured, otherwise default to relative '/api' for proxy/production
const API_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : '/api'

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, (error) => {
  return Promise.reject(error)
})

// Subject APIs
export const getSubjects = () => api.get('/subjects')
export const getSubjectById = (id) => api.get(`/subjects/${id}`)

// Paper APIs
export const getPapersBySubject = (subjectId) => api.get(`/papers/subject/${subjectId}`)
export const getPaperById = (id) => api.get(`/papers/${id}`)
export const getAllPapers = () => api.get('/papers')

// Question APIs
export const getQuestionsByPaper = (paperId) => api.get(`/questions/paper/${paperId}`)
export const getQuestionById = (id) => api.get(`/questions/${id}`)

// Result APIs
export const submitPaperResult = (data) => api.post('/results', data)
export const getUserResults = (userId) => api.get(`/results/user/${userId}`)
export const getResultById = (id) => api.get(`/results/${id}`)
export const getUserStats = (userId) => api.get(`/results/stats/${userId}`)

// User APIs
export const login = (email, password) => api.post('/auth/login', { email, password })
export const register = (userData) => api.post('/auth/register', userData)
export const getUserProfile = () => api.get('/auth/profile')
export const updateUserProfile = (data) => api.put('/auth/profile', data)

export default api
