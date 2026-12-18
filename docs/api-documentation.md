# API documentation

All responses are JSON. Authentication uses the `learnquest_token` HttpOnly cookie.

- `POST /api/auth/register`: `{name,email,password,grade?}` creates a student and session.
- `POST /api/auth/login`: `{email,password}` starts a session.
- `POST /api/auth/logout`: removes the session cookie.
- `GET /api/auth/me`: current safe user object; requires login.
- `GET /api/dashboard/student|teacher|admin`: corresponding dashboard data; requires the matching role.
- `GET /api/courses`: published courses; supports `search`, `category`, `difficulty`, and `page` (12 per page).
- `GET /api/courses/:id`: published course details and curriculum outline.
- `GET /api/courses/:id/enrollment`: current student's enrollment status.
- `POST /api/courses/:id/enrollment`: idempotently enroll the authenticated student.
