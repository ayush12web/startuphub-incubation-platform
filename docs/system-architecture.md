# StartupHub – System Architecture

## 1. Architecture Overview

StartupHub is a three-tier web application:

1. **Presentation layer:** React, JavaScript, and Vite frontend.
2. **Application layer:** Node.js and Express.js REST API.
3. **Data and identity layer:** Supabase Auth, PostgreSQL, Row Level Security, and (for application documents) Supabase Storage.

The frontend sends JSON requests to the Express API. The backend validates requests, verifies Supabase access tokens, applies role/business rules, and uses the authenticated user's JWT for Supabase database and Storage requests.

## 2. Architecture Diagram

```text
[Student / Mentor / Admin]
           |
           v
[React + JavaScript + Vite]
           | HTTPS / REST / JSON + Supabase access token
           v
[Node.js + Express.js API]
           |
           +--> Authentication middleware (Supabase Auth getUser)
           |
           +--> Role checks (has_role RPC)
           |
           +--> Controllers and service layer
           |
           v
[Supabase client using user's JWT]
           |
           +--> Supabase PostgreSQL + RLS
           |
           +--> Supabase Storage (private application-documents bucket; setup pending)
```

## 3. Responsibilities

### Frontend

- Render role-specific dashboards and forms.
- Collect and display profile, startup, application, evaluation, and notification data.
- Send requests to the backend and display API responses.

### Backend

- Expose REST endpoints through Express routers.
- Verify Supabase access tokens.
- Check roles through the database `has_role(_role)` function.
- Validate request values and apply business rules.
- Use the user's JWT for Supabase queries so RLS applies.
- Return consistent JSON responses and handle errors.

### Supabase

- Supabase Auth manages authentication identities and sessions.
- PostgreSQL stores application data and enforces constraints and RLS.
- Storage is intended for private application documents; bucket and Storage policies still need database/project setup.

## 4. Security Boundaries

- Keep the Supabase URL and anon/publishable key in backend environment configuration; never expose a service-role key to clients.
- Verify access tokens with Supabase Auth.
- Use the authenticated user's JWT for data access so RLS is not bypassed.
- Validate request input and uploaded file signatures as well as declared MIME type.
- Keep application documents private and issue short-lived signed URLs only after metadata access is allowed by RLS.
- Use HTTPS and appropriate production CORS origins.

## 5. Current Integration Dependencies

The backend code expects database-side support for the auth profile/role trigger, an atomic application-status RPC, and the private `application-documents` Storage bucket with policies. These items are not present in the supplied schema/RLS text and must be completed before end-to-end integration testing.
