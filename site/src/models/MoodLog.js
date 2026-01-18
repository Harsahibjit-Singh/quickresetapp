import mongoose from 'mongoose';

const MoodLogSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    index: true 
  },
  emotion: { 
    type: String, 
    required: true,
    enum: ['overthinking', 'anxious', 'panic', 'heart_racing', 'angry', 'sad', 'empty']
  },
  severity: { type: Number, required: true }, // 1-10
  trigger: { type: String }, // Optional text
  
  // Fields to update AFTER the reset exercise
  wasResetHelpful: { type: Boolean, default: false },
  techniqueUsed: { type: String } // e.g., "box_breathing"
}, { timestamps: true });

export default mongoose.models.MoodLog || mongoose.model('MoodLog', MoodLogSchema);