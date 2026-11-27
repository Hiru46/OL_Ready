import mongoose from 'mongoose'

const questionSchema = new mongoose.Schema(
  {
    paper: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Paper',
      required: true,
    },
    questionNumber: Number,
    text: {
      type: String,
      required: true,
    },
    questionType: {
      type: String,
      enum: ['multiple_choice', 'short_answer', 'essay'],
      default: 'multiple_choice',
    },
    options: [String],
    correctAnswer: {
      type: String,
      required: true,
    },
    marks: {
      type: Number,
      default: 5,
    },
    explanation: String,
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
)

export default mongoose.model('Question', questionSchema)
