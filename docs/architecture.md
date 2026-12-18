# Architecture

The `client` is a Vite React single-page app. React Router controls public, authentication, and role routes; TanStack Query fetches server state. The `server` is an Express REST API. MongoDB/Mongoose is the persistence boundary. JWTs contain a user identifier and are held only in an HttpOnly cookie; authorization always resolves the current user on the server.

Foundation API endpoints: `GET /api/health`, `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, and role-restricted `GET /api/dashboard/{student,teacher,admin}`.
