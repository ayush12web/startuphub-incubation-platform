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
- Access is controlled through database policies and user roles.
- The SQL files document the database setup already performed in the Supabase project. Do not execute them again without reviewing the existing database first.

## Current Status
Sprint 1 database setup is in progress. Schema, indexes, seed data and RLS documentation have been prepared. Further verification, security review and ER diagram preparation are pending.

Evaluation Score Validation:
A database trigger named check_evaluation_score_limit
validates that evaluation scores do not exceed the
maximum score defined in evaluation_criteria.
It runs before INSERT and UPDATE operations.