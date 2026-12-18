# LearnQuest

## Browser-only demonstration

Run `npm install --prefix client` followed by `npm run dev`. No database or backend is required. Demo accounts are `student@learnquest.demo`, `teacher@learnquest.demo`, and `admin@learnquest.demo`, each with password `demo1234`. Sample data and changes live in this browser's localStorage. Clearing browser data removes changes. Authentication, permissions and quiz scoring are client-side demonstrations and are not secure for real users. The existing server is retained as historical code and is not used by the demo.

The instructions below describe the earlier server-backed architecture and are not required to run the demo.

LearnQuest is a mobile-first gamified learning platform for students, teachers, and schools. Phase 1 provides the working foundation: React interface, Express API, MongoDB connection, secure cookie authentication, student registration/login, role-protected dashboards, and an accessible public landing experience.

## Start locally

1. Copy `server/.env.example` to `server/.env` and replace `JWT_SECRET`.
2. Start MongoDB locally, or set `MONGODB_URI` to your development database.
3. Run `npm install`, `npm install --prefix server`, and `npm install --prefix client`.
4. Run `npm run dev`. The client is at `http://localhost:5173`, API at `http://localhost:4000`.

Run `npm test` for automated tests once added. See [docs/setup-and-deployment.md](docs/setup-and-deployment.md) for environment details.
