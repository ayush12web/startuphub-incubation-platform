# StartupHub – Database Design

## 1. Database Overview

StartupHub uses **Supabase PostgreSQL**. The Express backend accesses application data through `@supabase/supabase-js` using the authenticated user's access token. Row Level Security (RLS) is the record-level access boundary. Prisma and direct `pg` queries are not used by the current backend.

The table and column names below reflect the schema supplied for the database-integration branch. The SQL schema and RLS policy files in that branch remain the source of truth.

## 2. Tables

| Table | Main purpose |
|---|---|
| `roles` | Role names such as student, mentor, and admin |
| `users` | Public profile linked to `auth.users` |
| `user_roles` | Many-to-many user-to-role assignments |
| `students` | Student profile fields |
| `mentors` | Mentor profile and expertise |
| `admins` | Admin-specific profile metadata |
| `startups` | Startup details and creator |
| `startup_members` | Users associated with startups |
| `applications` | Student applications to startups and current status |
| `application_documents` | Document metadata and private Storage object path |
| `application_status_history` | Audit history of status changes |
| `mentor_assignments` | Mentor-to-startup assignments |
| `evaluations` | Evaluation result, feedback, and recommendation |
| `evaluation_criteria` | Criteria and maximum scores |
| `evaluation_scores` | Per-criterion score for an evaluation |
| `notifications` | User notifications and read state |

## 3. Important Relationships

- `users.id` references `auth.users.id`.
- `students.user_id`, `mentors.user_id`, and `admins.user_id` reference `users.id`.
- `user_roles` joins `users` and `roles`.
- `startups.created_by` references `users.id`.
- `startup_members` joins `startups` and `users`.
- `applications.student_id` references `students.user_id`; `applications.startup_id` references `startups.id`.
- `application_documents` and `application_status_history` reference `applications.id`.
- `mentor_assignments.mentor_id` references `mentors.user_id`; `startup_id` references `startups.id`.
- `evaluations` references `applications.id` and `users.id` through `evaluated_by`.
- `evaluation_scores` references `evaluations.id` and `evaluation_criteria.id`.
- `notifications.user_id` references `users.id`.

## 4. Application Status Values

The `applications.application_status` constraint permits:

- `pending`
- `under_review`
- `accepted`
- `rejected`

The agreed workflow is `pending → under_review → accepted/rejected`. Accepted and rejected are terminal states unless a separately approved reopening process is designed. The backend status service is intentionally not connected until the atomic database RPC name, parameters, and implementation are available.

## 5. Mentor Assignment Values

`mentor_assignments.assignment_status` permits `active`, `completed`, and `cancelled`. The schema has a unique constraint on `(mentor_id, startup_id)`, so a second row for the same pair cannot be inserted. A reactivation workflow must update the existing row if that is the agreed business rule; the current backend does not silently invent that rule.

## 6. Evaluation Constraints

- `evaluations.overall_score` is nullable and constrained to 0–100.
- `evaluations.recommendation` is nullable and constrained to `accept`, `reject`, or `reconsider`.
- `evaluation_criteria.max_score` must be greater than zero.
- `evaluation_scores.score` must be non-negative and is checked by the supplied trigger against its criterion's `max_score`.
- One score per criterion per evaluation is enforced by a unique constraint.

## 7. RLS Summary

The supplied RLS policies are authoritative. In summary:

- Users, students, and mentors can read and update their own profile rows; admins can manage all user/student/mentor profiles.
- Authenticated users can read roles and startups.
- Users can read their own role assignments; admins can read all role assignments.
- Students can create and read their own applications; admins can manage applications; mentors can read applications for actively assigned startups.
- Students can read and insert documents for their own applications; admins can manage documents. The supplied table policies do not grant mentors document access.
- Students and admins can read application status history; admins can manage it.
- Mentors can read their own assignments; admins can manage assignments.
- Students/admins can read evaluations according to the supplied policies; mentors can read evaluations for actively assigned startups and insert evaluations with their own `evaluated_by` ID.
- Authenticated users can read evaluation criteria; admins manage criteria.
- Evaluation scores are readable when the related evaluation is visible; mentors can insert scores for evaluations they created; admins can manage scores.
- Users can read their own notifications and update only `is_read`; admins can create notifications and have the broader policy access defined in the SQL.

The backend must continue using the user's JWT for Supabase requests so RLS remains effective. Do not replace this with a service-role client for normal user requests.

## 8. Database-Side Dependencies Not Included in the Supplied SQL

The supplied schema/RLS text does not include:

1. The auth trigger that creates `public.users` and assigns the default student role after signup.
2. The atomic application-status RPC that updates `applications` and inserts `application_status_history` in one transaction.
3. The Supabase Storage bucket `application-documents` and its object-level policies.

These must be implemented and reviewed on the database side before the corresponding backend features can be considered operational. No function name, RPC arguments, bucket settings, or Storage policy should be guessed by the backend.
