import mongoose from 'mongoose'

const resultSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    paper: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Paper',
      required: true,
    },
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      required: true,
    },
    totalQuestions: Number,
    correctAnswers: Number,
    totalMarks: Number,
    obtainedMarks: Number,
    percentage: Number,
    duration: Number, // in seconds
    userResponses: {
      type: Map,
      of: String,
    },
    status: {
      type: String,
      enum: ['passed', 'failed'],
      default: 'failed',
    },
    attemptedAt: {
      type: Date,
      default: Date.now,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
)

export default mongoose.model('Result', resultSchema)
