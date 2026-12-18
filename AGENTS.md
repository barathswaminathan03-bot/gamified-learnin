# LearnQuest project instructions

## Current demo architecture (supersedes database requirements below)
- Run the React client without a database or server. Use clearly labelled sample data and browser localStorage for demo state.
- Local authentication and role checks are for demonstration only, not security. Do not claim production authentication or persistence.

## Scope and structure
- Work only in `E:\12.17 pro`. Preserve existing working modules and never delete unrelated files.
- Keep the React application in `client/`, Express API in `server/`, long-form documentation in `docs/`, and owned visual assets in `assets/`.
- Build actual persisted, role-authorized functionality; never replace backend behavior with fake frontend responses.

## Product and UX
- LearnQuest serves students, teachers, and administrators, with a rural-accessible, mobile-first experience.
- Use Navy `#17243A`, Ivory `#F8F6EF`, Green `#8BCB78`, Gold `#F5C65D`, and Blue `#8DAED0`. Use Manrope for headings and Inter for body copy.
- Favor clear hierarchy, readable type, lean pages, distinctive purposeful layouts, and accessible contrast. Avoid purple gradients, excessive glass effects, generic card walls, childish decoration, placeholders, and dead controls.
- Support English and Tamil through a translation dictionary and visible language selector. Design for slow or intermittent connections with clear loading, empty, offline, success, and error states.

## Engineering conventions
- Use JavaScript, React + Vite, Tailwind, React Router, TanStack Query, Recharts, and Lucide on the client. Use Node, Express, MongoDB/Mongoose, JWT HttpOnly cookies, and Zod validation on the server.
- Keep modules small and beginner-readable. Use REST endpoints, reusable UI primitives, centralized error handling, and environment configuration. Document non-obvious decisions.
- All dashboard values must come from APIs or clearly labelled seed data, not hard-coded claims.

## Security and data
- Hash passwords, validate input server-side, rate limit auth endpoints, use Helmet/CORS, secure cookies in production, and never commit credentials.
- Enforce role and ownership authorization on the server; frontend guards are convenience only.
- Calculate quiz scores, completion, XP, streaks, achievements, and leaderboards on the server. Prevent duplicate XP transactions.
- Collect the minimum student data. Never expose private contact data in a leaderboard. Audit sensitive admin changes.

## Delivery discipline
- Work in the six phases in `PROJECT_REQUIREMENTS.md`, testing each completed vertical slice. Do not report a feature as complete without implementation and verification.
- Keep README and docs current: architecture, database schema, API, plan, and setup/deployment.

