# Database schema

Phase 1 has a `users` collection: identity (name/email), protected password hash, role, grade, and learning summary fields (XP, level, streak, last learning date), with timestamps and indexes on email and role. Later phases add courses, lessons, progress, quiz attempts, XP transactions, and role-owned school/class content. XP transactions will be uniquely constrained by user and rewarded activity to prevent duplicate awards.

Published `courses` contain category, difficulty, instructor name, objectives and a chapter/lesson outline. `enrollments` link a student to a course with a unique compound index to prevent duplicates.
