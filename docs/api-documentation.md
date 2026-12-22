# StartupHub – API Documentation

## 1. Overview

The backend exposes REST APIs using Node.js and Express.js. The frontend communicates with the API using JSON. Database access uses `@supabase/supabase-js` and the authenticated user's JWT; Supabase RLS remains active.

**Local base URL:** `http://localhost:5001/api`

Protected endpoints require:

```http
Authorization: Bearer <supabase_access_token>
```

## 2. Authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Register with full name, email, password, optional phone |
| POST | `/auth/login` | Public | Sign in and return Supabase user/session |
| POST | `/auth/logout` | Authenticated | Sign out the current session |
| GET | `/auth/me` | Authenticated | Verify the current access token and return the Supabase user |

Registration depends on the database auth trigger to create the public profile and default role. That trigger is not included in the supplied SQL excerpt.

## 3. Students

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/students/profile` | Student | Read own student profile and public user details |
| PUT | `/students/profile` | Student | Update institution, course, department, graduation year |
| GET | `/students/dashboard` | Student | Application counts and recent applications |

Graduation year must satisfy the database constraint (2000–2100).

## 4. Startups

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/startups` | Admin | Create a startup |
| GET | `/startups` | Authenticated | List startups visible under RLS |
| GET | `/startups/:id` | Authenticated | Read a startup |
| PUT | `/startups/:id` | Admin | Update a startup |
| DELETE | `/startups/:id` | Admin | Delete a startup |
| GET | `/startups/:id/members` | Authenticated, subject to RLS | Read visible startup memberships |
| POST | `/startups/:id/members` | Admin | Add a startup member |

## 5. Applications and Documents

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/applications` | Student | Submit an application |
| GET | `/applications` | Authenticated, subject to RLS | List applications visible to the user |
| GET | `/applications/my` | Student | List own applications |
| GET | `/applications/:id` | Authenticated, subject to RLS | Read an application |
| GET | `/applications/:id/documents` | Application owner (student) or Admin, subject to RLS | Read document metadata and signed URLs |
| POST | `/applications/:id/documents` | Student, subject to ownership RLS | Upload a PDF, DOC, DOCX, JPG, or PNG (5 MB maximum) |
| GET | `/applications/:id/history` | Authenticated, subject to RLS | Read accessible status history |
| PATCH | `/applications/:id/status` | Admin | Request an application status transition |

Document upload expects multipart form data with the file field named `document`. The backend stores the object in the private `application-documents` bucket and records its object path in `application_documents.document_url`. This endpoint requires the bucket and Storage policies to be configured; the supplied SQL does not include them.

The status endpoint is registered but deliberately returns HTTP 503 until the agreed atomic database RPC is installed. The backend must not update the application row and history row separately because that could leave inconsistent status history.

Allowed status values are `pending`, `under_review`, `accepted`, and `rejected`. The endpoint accepts target statuses `under_review`, `accepted`, or `rejected`; transition validation must be enforced by the database RPC.

## 6. Mentors

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/mentors` | Admin | Search and paginate mentors |
| GET | `/mentors/dashboard` | Mentor | Assignment totals and recent assignments |
| GET | `/mentors/startups` | Mentor | List actively assigned startups |
| GET | `/mentors/:id` | Self (mentor) or Admin | Read a mentor profile |
| PUT | `/mentors/:id` | Self (mentor) or Admin | Update a mentor profile |

## 7. Mentor Assignments

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/mentor-assignments` | Admin | Assign a mentor to a startup |
| GET | `/mentor-assignments` | Admin | List assignments |
| GET | `/mentor-assignments/mentor/:mentorId` | Same mentor or Admin | List assignments for a mentor |
| GET | `/mentor-assignments/:id` | Admin | Read an assignment |
| PATCH | `/mentor-assignments/:id/status` | Admin | Update assignment status |

Allowed assignment statuses: `active`, `completed`, `cancelled`. The database unique constraint permits one row per mentor/startup pair. The reactivation behavior for an existing cancelled/completed assignment remains a business-rule decision.

## 8. Evaluations

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/evaluations` | Authenticated, subject to RLS | List visible evaluations |
| GET | `/evaluations/:id` | Authenticated, subject to RLS | Read an evaluation |
| GET | `/evaluations/application/:applicationId` | Authenticated, subject to RLS | List evaluations for an application |
| POST | `/evaluations` | Mentor | Create an evaluation for an actively assigned startup application |
| PUT | `/evaluations/:id` | Admin | Update an evaluation |
| GET | `/evaluations/criteria` | Authenticated | List criteria |
| POST | `/evaluations/criteria` | Admin | Create a criterion |
| PUT | `/evaluations/criteria/:id` | Admin | Update a criterion |
| GET | `/evaluations/:id/scores` | Authenticated, subject to RLS | List visible scores |
| POST | `/evaluations/:id/scores` | Mentor | Add a score to an evaluation created by that mentor |

Overall scores must be between 0 and 100. Recommendations are `accept`, `reject`, or `reconsider`. Per-criterion scores are non-negative and must not exceed the criterion maximum; the supplied database trigger enforces the maximum.

## 9. Notifications

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/notifications` | Admin | Create a notification |
| GET | `/notifications` | Authenticated | List own notifications |
| GET | `/notifications/:id` | Authenticated | Read own notification |
| PATCH | `/notifications/read-all` | Authenticated | Mark own notifications as read |
| PATCH | `/notifications/:id/read` | Authenticated | Mark one own notification as read |

The supplied SQL grants authenticated users column-level update access only to `notifications.is_read`.

## 10. Admin and Reports

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/admin/users` | Admin | List users and their roles |
| GET | `/reports/dashboard` | Admin | Summary counts |
| GET | `/reports/applications` | Admin | Application status totals |
| GET | `/reports/startups` | Admin | Startup listing |
| GET | `/reports/evaluations` | Admin | Evaluation totals, average score, recommendations |

## 11. Known Integration Dependencies

- Supabase Auth trigger to create `public.users` and assign the default student role.
- Atomic PostgreSQL RPC for application status and history updates.
- Private Storage bucket `application-documents` and its object policies.

These dependencies are not included in the supplied schema/RLS text. Do not treat the corresponding features as fully operational until they are implemented and tested.

## 12. Testing Status

The uploaded backend source has been reviewed and updated, but this review did not run syntax checks, API tests, database queries, or end-to-end integration tests. Those belong to the separate testing phase after the database-side dependencies are ready and the user authorizes testing.
