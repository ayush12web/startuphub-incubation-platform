-- Indexes for user roles
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id
ON public.user_roles(user_id);

CREATE INDEX IF NOT EXISTS idx_user_roles_role_id
ON public.user_roles(role_id);

-- Index for startups
CREATE INDEX IF NOT EXISTS idx_startups_created_by
ON public.startups(created_by);

-- Indexes for applications
CREATE INDEX IF NOT EXISTS idx_applications_student_id
ON public.applications(student_id);

CREATE INDEX IF NOT EXISTS idx_applications_startup_id
ON public.applications(startup_id);

-- Index for application documents
CREATE INDEX IF NOT EXISTS idx_application_documents_application_id
ON public.application_documents(application_id);

-- Index for application status history
CREATE INDEX IF NOT EXISTS idx_application_status_history_application_id
ON public.application_status_history(application_id);

-- Index for mentor assignments
CREATE INDEX IF NOT EXISTS idx_mentor_assignments_startup_id
ON public.mentor_assignments(startup_id);

-- Index for evaluations
CREATE INDEX IF NOT EXISTS idx_evaluations_application_id
ON public.evaluations(application_id);

-- Index for evaluation scores
CREATE INDEX IF NOT EXISTS idx_evaluation_scores_evaluation_id
ON public.evaluation_scores(evaluation_id);

-- Index for notifications
CREATE INDEX IF NOT EXISTS idx_notifications_user_id
ON public.notifications(user_id);