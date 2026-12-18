import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
const userSchema = new mongoose.Schema({
  name: { type: String, trim: true, required: true, maxlength: 80 },
  email: { type: String, trim: true, lowercase: true, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student', index: true },
  grade: { type: String, trim: true, maxlength: 20 },
  xp: { type: Number, default: 0, min: 0 }, level: { type: Number, default: 1, min: 1 },
  streak: { type: Number, default: 0, min: 0 }, lastLearningDate: Date
}, { timestamps: true });
userSchema.methods.verifyPassword = function (password) { return bcrypt.compare(password, this.passwordHash); };
export const User = mongoose.model('User', userSchema);
