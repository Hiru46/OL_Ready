import mongoose from 'mongoose'

const paperSchema = new mongoose.Schema(
  {
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    month: String,
    paperNumber: {
      type: Number,
      default: 1,
    },
    totalMarks: {
      type: Number,
      default: 100,
    },
    durationMinutes: {
      type: Number,
      default: 180,
    },
    category: {
      type: String,
      enum: ['past_paper', 'model_paper'],
      default: 'past_paper',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
)

export default mongoose.model('Paper', paperSchema)
