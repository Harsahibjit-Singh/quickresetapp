import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  // ... existing fields (name, email, password, etc.) ...
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  emergencyContacts: [{ name: String, phone: String }],
  
  // ADD THESE TWO FIELDS:
  resetPasswordToken: String,
  resetPasswordExpire: Date,

  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User || mongoose.model('User', UserSchema);