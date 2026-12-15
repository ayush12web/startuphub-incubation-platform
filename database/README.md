# StartupHub – Database Documentation

## Overview
This folder contains the SQL files required for the StartupHub Incubation Platform database, built using Supabase PostgreSQL.

## Files

| File | Purpose |
|---|---|
| schema.sql | Defines the 16 database tables, columns, primary keys and foreign keys. |
| indexes.sql | Creates indexes to improve database query performance. |
| seed.sql | Inserts initial roles and evaluation criteria. |
| rls_policies.sql | Documents Row Level Security settings, policies and role-checking function. |
| ER_DIAGRAM.md | Documents the database entity relationships. |

## Database Tables

The database currently contains 16 tables:

1. roles
2. users
3. user_roles
4. students
5. startups
6. mentors
7. admins
8. applications
9. application_documents
10. application_status_history
11. mentor_assignments
12. evaluations
13. evaluation_criteria
14. evaluation_scores
15. notifications
16. startup_members

## Technology

- Database: PostgreSQL
- Platform: Supabase
- Authentication: Supabase Auth
- Security: Row Level Security (RLS)

## Important Notes

- User authentication is handled by Supabase Auth.
- The `users` table references `auth.users`.
- RLS is enabled on all 16 public tables.
- All 16 tables have at least one RLS policy.
- Access is controlled through database policies and user roles.
- The SQL files document the database setup already performed in the Supabase project. Do not execute them again without reviewing the existing database first.

## Evaluation Score Validation

A database trigger named `check_evaluation_score_limit` validates that evaluation scores do not exceed the maximum score defined in `evaluation_criteria`.

It runs before INSERT and UPDATE operations on the `evaluation_scores` table.

## Database Verification – Sprint 3

The following database verification activities have been performed:

- Verified all 16 public tables have Row Level Security enabled.
- Checked that all 16 tables have at least one RLS policy.
- Reviewed RLS policy names, commands and conditions.
- Verified database indexes.
- Checked evaluation criteria and score-validation trigger.
- Verified notification table structure, foreign key and indexes.
- Created and verified a test mentor assignment.
- Verified admin role assignment and created the missing admin profile.
- Checked database constraints and functions.

Further detailed security review and backend integration testing remain pending.

## Current Project Status

**Sprint 1 – Database Design and Setup: COMPLETED**

The database schema, indexes, seed data, RLS policies and ER diagram documentation have been prepared and committed.

**Sprint 3 – Database Verification and Integration: IN PROGRESS**

Independent database verification activities are underway. Backend API integration and end-to-end testing depend on the backend implementation being available from the backend development team.