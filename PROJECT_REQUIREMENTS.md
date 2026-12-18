# LEARNQUEST — PROJECT REQUIREMENTS
## Reconstructed and Enhanced Learning Management System

### 1. PROJECT BACKGROUND

LearnQuest is a Learning Management System originally developed during my second year of college.

The original project source code was lost. This project is being reconstructed and upgraded into a professional, functional and resume-ready application.

Primary objective:
Build a complete LMS featuring Student, Teacher and Admin portals, with a strong emphasis on the student learning experience.

The application must be suitable for live demonstrations during placement interviews.

---

### 2. PROJECT WORKSPACE

Workspace:
`E:\12.17 pro`

Existing project structure:

- AGENTS.md
- PROJECT_REQUIREMENTS.md
- client/
- server/
- docs/
- README.md

All project files must remain inside this workspace.

### 3. PHASE 1 — FOUNDATION COMPLETED

<escape>STATUS: COMPLETED — DO NOT REBUILD</escape>

The following foundation has already been implemented.

Frontend:
- React and Vite
- Tailwind CSS
- Application routing
- Landing page
- Authentication screens
- Protected routes
- Student dashboard foundation
- Teacher dashboard foundation
- Admin dashboard foundation

Backend:
- Node.js and Express
- MongoDB/Mongoose integration structure
- Registration and login
- Logout functionality
- JWT cookie-based sessions
- Zod validation
- Rate limiting
- Helmet security
- CORS configuration
- Server-side role authorization

Documentation:
- AGENTS.md
- README.md
- docs/

Previously verified:
- `npm test --prefix server` — Passed (1/1)
- `npm run build --prefix client` — Passed

Outstanding limitation:
MongoDB was not available in the original workspace environment, so end-to-end database connectivity and persistence were not verified.

Important:
- Do not recreate Phase 1.
- Do not replace existing implementations.
- Do not remove existing authentication.
- Do not unnecessarily modify the project architecture.
- Preserve all passing tests and existing functionality.
- Only fix Phase 1 defects if an actual defect is discovered.

---

### 4. TECHNOLOGY STACK

Use the existing stack:

Frontend:
- React
- Vite
- Tailwind CSS
- React Router
- Lucide React

Backend:
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- HTTP-only cookies
- Zod

Do not introduce unnecessary technologies or replace existing dependencies without justification.

---

### 5. DEVELOPMENT OBJECTIVE

Build three interconnected portals.

A. STUDENT PORTAL — HIGHEST PRIORITY

1. Student dashboard
- Personalized welcome section
- Enrolled courses
- Overall learning progress
- Recently accessed lessons
- Completed courses
- Learning statistics

2. Course discovery
- Browse available courses
- Search functionality
- Category filters
- Difficulty filters
- Course cards
- Instructor information

3. Course details
- Course description
- Learning objectives
- Curriculum
- Chapters and lessons
- Instructor profile
- Enrollment functionality

4. Learning interface
- Chapter navigation
- Lesson content
- Video or learning resources
- Previous and next lesson navigation
- Mark lesson as completed
- Resume from last accessed lesson

5. Quiz system
- Interactive MCQ questions
- Answer selection
- Quiz submission
- Score calculation
- Results and explanations
- Quiz history

6. Progress tracking
- Course completion percentage
- Completed lessons
- Quiz scores
- Learning history
- Resume learning

B. TEACHER PORTAL

1. Teacher dashboard
- Total courses
- Total students
- Course performance
- Recent activity

2. Course management
- Create courses
- Edit courses
- Delete courses
- Publish and unpublish courses

3. Curriculum management
- Create chapters
- Add lessons
- Edit lesson content
- Organize curriculum

4. Quiz management
- Create quizzes
- Add MCQ questions
- Configure correct answers
- Edit and delete quizzes

5. Student overview
- View enrolled students
- Monitor student progress
- Review quiz performance

C. ADMIN PORTAL

1. Admin dashboard
- Total users
- Total students
- Total teachers
- Total courses
- Platform activity

2. User management
- View users
- Search and filter
- Manage user status
- Role management with authorization

3. Course management
- View all courses
- Monitor published courses
- Manage inappropriate content

4. Analytics
- Enrollment statistics
- Course popularity
- User growth
- Learning activity

---

### 6. DESIGN REQUIREMENTS

Create a premium, modern EdTech platform.

Design principles:
- Professional SaaS appearance
- Clean typography
- Consistent spacing
- Attractive course cards
- Clear navigation
- Thoughtful color system
- Subtle animations
- Responsive layouts
- Consistent design language

Avoid:
- Generic AI-generated website appearance
- Excessive gradients
- Excessive glassmorphism
- Random decorative elements
- Oversized headings
- Repetitive dashboard designs
- Dead buttons
- Empty placeholder sections

Each portal should have its own meaningful layout while sharing the same design system.

---

### 7. BACKEND IMPLEMENTATION PRIORITIES

This is a partially backed, demonstration-ready LMS.

Do not attempt to build unnecessary enterprise-level backend infrastructure.

Priority 1:
- Verify MongoDB Atlas connectivity.
- Verify existing authentication.
- Verify registration and login.
- Verify role-based authorization.

Priority 2:
- Course retrieval APIs
- Course enrollment
- Chapter and lesson APIs
- Quiz APIs
- Quiz evaluation

Priority 3:
- Lesson completion persistence
- Student progress persistence
- Dashboard statistics
- Learning history

Use actual APIs and database persistence wherever implemented.

For features intentionally implemented as demonstrations, clearly distinguish seeded or sample data from live database records.

---

### 8. DEMONSTRATION CONTENT

Include realistic educational sample content.

Minimum:
- 8 courses
- Multiple course categories
- Meaningful descriptions
- Chapters and lessons
- Sample quizzes
- MCQ questions
- Instructor profiles

Sample content must be clearly identified and must not be confused with real user-generated records.

---

### 9. FUNCTIONALITY

Every visible interactive element must work.

Examples:
- Navigation
- Search
- Filters
- Forms
- Modals
- Course enrollment
- Lesson navigation
- Quiz submission
- Dashboard interactions

If an action is not implemented, do not pretend it works.

---

### 10. SECURITY

Preserve the existing security foundation.

Requirements:
- Secure password hashing
- HTTP-only cookies
- JWT authentication
- Server-side role validation
- Zod validation
- Rate limiting
- Helmet
- Appropriate CORS
- Safe error handling

Never rely only on frontend role restrictions.

---

### 11. DEVELOPMENT PHASES

PHASE 1 — FOUNDATION
STATUS: COMPLETED.

Do not rebuild.

PHASE 1.1 — DATABASE VERIFICATION
- Configure server/.env using server/.env.example.
- Verify MongoDB Atlas connection.
- Verify authentication and persistence.
- Fix only genuine blockers.

PHASE 2 — STUDENT EXPERIENCE
- Course discovery
- Course details
- Enrollment
- Learning interface
- Quizzes
- Progress tracking

PHASE 3 — TEACHER EXPERIENCE
- Teacher dashboard
- Course management
- Curriculum management
- Quiz management
- Student overview

PHASE 4 — ADMIN EXPERIENCE
- User management
- Course management
- Platform analytics

PHASE 5 — INTEGRATION AND TESTING
- Connect all implemented frontend features to their respective APIs.
- Test complete user journeys.
- Verify database persistence where applicable.
- Test role restrictions.
- Fix responsive and functional issues.

PHASE 6 — DEPLOYMENT AND PRESENTATION
- Production build
- Deployment
- GitHub repository
- README
- Architecture documentation
- Screenshots
- Interview preparation

---

### 12. STRICT CODEX IMPLEMENTATION RULES

1. Read AGENTS.md and PROJECT_REQUIREMENTS.md.
2. Phase 1 is already completed.
3. Never restart the project from scratch.
4. Never overwrite working files unnecessarily.
5. Inspect existing modules before extending them.
6. Implement incrementally.
7. Preserve existing routes and APIs.
8. Reuse components where appropriate.
9. Do not introduce mock functionality in place of existing real functionality.
10. Keep the frontend and backend synchronized.
11. Run tests after major changes.
12. Report completed features and remaining limitations honestly.

### 13. RESUME AND INTERVIEW OBJECTIVE

LearnQuest must be suitable for a technical interview demonstration.

Prepare:
- Professional README
- System architecture
- Database schema
- API documentation
- Setup instructions
- Screenshots
- Deployment instructions

I must be able to explain the technologies, architecture, features and implementation decisions.

---

### 14. IMMEDIATE NEXT TASK

Phase 1 is completed.

Do not perform another Phase 1 audit or rebuild.

First:
1. Read the requirements.
2. Preserve the current implementation.
3. Verify the existing MongoDB configuration without exposing secrets.
4. Identify whether database connectivity is working.
5. Fix only necessary connectivity issues.
6. Report the results.

Then proceed to Phase 2: Student Experience.

Start with course discovery, course details and enrollment.

Do not implement all phases in one operation.

FINAL GOAL:

A professional, responsive and interconnected Learning Management System with Student, Teacher and Admin portals, prioritizing a complete student learning experience and a practical, working backend.