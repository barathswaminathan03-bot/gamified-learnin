import mongoose from 'mongoose';
const courseSchema = new mongoose.Schema({ title: { type: String, required: true }, description: { type: String, required: true }, category: { type: String, required: true, index: true }, difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true }, instructor: { type: String, required: true }, objectives: [String], chapters: [{ title: String, lessons: [{ title: String }] }], published: { type: Boolean, default: false, index: true } }, { timestamps: true });
export const Course = mongoose.model('Course', courseSchema);
