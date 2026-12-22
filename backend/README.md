# StartupHub Backend

Node.js and Express.js REST API for the StartupHub Incubation Platform.

## Stack

- Node.js (ES modules)
- Express.js
- Supabase Auth, PostgreSQL, and Supabase JS client
- Multer for in-memory application document uploads

The backend uses the authenticated user's Supabase access token for database requests. This is required for the supplied PostgreSQL Row Level Security policies to apply. Do not replace the user-scoped client with a service-role client for normal API requests.

## Setup

1. Open a terminal in the `backend` directory.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env` and enter the Supabase project URL and anon key.
4. Set `FRONTEND_URL` to the frontend origin.
5. Start the API with `npm run dev` for development or `npm start` for production.

The local API listens on port `5001` by default. Health endpoint: `GET /api/health`.

## Environment Variables

| Variable | Purpose |
|---|---|
| `PORT` | Express server port (default `5001`) |
| `NODE_ENV` | Runtime environment |
| `FRONTEND_URL` | Allowed frontend CORS origin |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Supabase anon/publishable project key used by the server client |

Never commit `.env`, passwords, JWT secrets, or a Supabase service-role key.

## Required Database/Storage Setup

The backend source expects the supplied schema, RLS policies, and `has_role(_role)` function. The following additional dependencies are not defined in the SQL supplied for this review:

- Auth trigger that creates `public.users` and assigns the default student role.
- Atomic RPC for application status and status-history updates.
- Private Storage bucket `application-documents` and object policies matching the student/application path.

Until the status RPC exists, `PATCH /api/applications/:id/status` returns `503 Service Unavailable`. Document upload and signed URL endpoints require the Storage bucket and policies. Do not assume these integrations are ready until database setup is complete.

## Testing

No syntax checks, API requests, database queries, or integration tests were run as part of this source review. Run the project's test/integration phase only after the database dependencies are implemented and authorized.
