import mongoose from 'mongoose';

const ChatSessionSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    index: true 
  },
  // We store the conversation as a simple array of objects
  messages: [{
    role: { type: String, enum: ['user', 'model'], required: true }, // 'model' matches Gemini's terminology
    text: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
  }],
  isCrisisAlert: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.models.ChatSession || mongoose.model('ChatSession', ChatSessionSchema);