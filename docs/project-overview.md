# StartupHub – Project Overview

## 1. Introduction

StartupHub is a web-based incubation management platform designed to support the interaction between student founders, startup teams, administrators, and mentors. The platform aims to manage the startup incubation process from registration and application submission through screening, evaluation, approval, mentorship, and progress monitoring.

## 2. Problem Statement

Startup incubation activities can involve multiple people, documents, reviews, and stages. When these activities are managed through disconnected tools or manual processes, it can become difficult to track application status, coordinate evaluations, maintain records, and monitor startup progress.

StartupHub aims to bring these activities into one organized platform.

## 3. Objectives

- Provide a central platform for startup registration and applications.
- Allow students to submit information and track application progress.
- Help administrators review, screen, and manage applications.
- Allow mentors to guide assigned startups and record progress.
- Maintain structured records of applications, evaluations, and mentorship.
- Provide administrators with an overview of incubation activities.

## 4. User Roles

### Student / Startup Founder

- Register and sign in.
- Complete a personal profile.
- Browse startups available for applications.
- Submit applications and required documents.
- Track application status and feedback.
- View mentorship details and progress information when applicable.

### Administrator

- Access the administration dashboard.
- Manage user and startup records.
- Review submitted applications and documents.
- Manage applications and record evaluation decisions.
- Assign mentors to startups.
- View administrative reports.

### Mentor

- Access assigned startup information.
- Review assigned startup and application information permitted by RLS. The supplied policies do not grant mentors access to application documents.
- Provide evaluation feedback for actively assigned startup applications.

## 5. Main Functional Modules

1. Authentication and role management
2. Student profile management
3. Startup and team management
4. Application submission and tracking
5. Evaluation and decision management
6. Mentor assignment
7. Notifications
8. Administrative dashboard and reports

## 6. Application Status Lifecycle

The current database schema permits these application statuses:

```text
pending → under_review → accepted
                     └→ rejected
```

The agreed workflow does not include reopening accepted or rejected applications. The atomic database RPC that enforces transitions and records status history is still a required integration dependency.

## 7. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, JavaScript, Vite |
| Backend | Node.js, Express.js |
| Database | Supabase (PostgreSQL) |

The Express backend uses `@supabase/supabase-js` to access Supabase Auth, PostgreSQL, and (for private application documents) Supabase Storage. Requests use the authenticated user JWT so PostgreSQL Row Level Security remains active. Prisma and direct `pg` queries are not used by the current backend.

## 8. Project Scope

The implemented schema currently covers users, profiles, startups, memberships, applications, application documents/history, mentor assignments, evaluations, notifications, and evaluation criteria/scores. Screening workflows, mentorship sessions, milestones, and progress reports are not represented in the supplied schema and remain future scope.

## 9. Current Status

The project has a Figma-generated React frontend, an Express backend source tree, and a supplied Supabase schema/RLS design. The backend source has not completed its authorized integration testing phase. Auth profile/role trigger, atomic application-status RPC, and private Storage bucket policies remain database-side dependencies.
