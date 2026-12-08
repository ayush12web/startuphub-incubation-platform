-- =========================================
-- STARTUPHUB ROW LEVEL SECURITY
-- =========================================

-- Function to check a user's role

CREATE OR REPLACE FUNCTION public.has_role(_role TEXT)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.user_roles ur
        JOIN public.roles r
            ON r.id = ur.role_id
        WHERE ur.user_id = auth.uid()
          AND r.role_name = _role
    );
$$;

REVOKE ALL ON FUNCTION public.has_role(TEXT) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.has_role(TEXT) TO authenticated;
-- =========================================
-- 1. ROLES TABLE
-- =========================================

ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view roles"
ON public.roles
FOR SELECT
TO authenticated
USING (true);


-- =========================================
-- 2. USERS TABLE
-- =========================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
ON public.users
FOR SELECT
TO authenticated
USING (id = (SELECT auth.uid()));

CREATE POLICY "Users can create own profile"
ON public.users
FOR INSERT
TO authenticated
WITH CHECK (id = (SELECT auth.uid()));

CREATE POLICY "Users can update own profile"
ON public.users
FOR UPDATE
TO authenticated
USING (id = (SELECT auth.uid()))
WITH CHECK (id = (SELECT auth.uid()));


-- =========================================
-- 3. STUDENTS TABLE
-- =========================================

ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can view own profile"
ON public.students
FOR SELECT
TO authenticated
USING (user_id = (SELECT auth.uid()));

CREATE POLICY "Students can create own profile"
ON public.students
FOR INSERT
TO authenticated
WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "Students can update own profile"
ON public.students
FOR UPDATE
TO authenticated
USING (user_id = (SELECT auth.uid()))
WITH CHECK (user_id = (SELECT auth.uid()));


-- =========================================
-- 4. MENTORS TABLE
-- =========================================

ALTER TABLE public.mentors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Mentors can view own profile"
ON public.mentors
FOR SELECT
TO authenticated
USING (user_id = (SELECT auth.uid()));

CREATE POLICY "Mentors can create own profile"
ON public.mentors
FOR INSERT
TO authenticated
WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "Mentors can update own profile"
ON public.mentors
FOR UPDATE
TO authenticated
USING (user_id = (SELECT auth.uid()))
WITH CHECK (user_id = (SELECT auth.uid()));


-- =========================================
-- 5. ADMINS TABLE
-- =========================================

ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view admin records"
ON public.admins
FOR SELECT
TO authenticated
USING (
    user_id = (SELECT auth.uid())
    OR public.has_role('admin')
);
-- =========================================
-- 6. STARTUPS TABLE
-- =========================================

ALTER TABLE public.startups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view startups"
ON public.startups
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Admins can manage startups"
ON public.startups
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));


-- =========================================
-- 7. USER ROLES TABLE
-- =========================================

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (
    user_id = (SELECT auth.uid())
    OR public.has_role('admin')
);


-- =========================================
-- 8. STARTUP MEMBERS TABLE
-- =========================================

ALTER TABLE public.startup_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own startup memberships"
ON public.startup_members
FOR SELECT
TO authenticated
USING (
    user_id = (SELECT auth.uid())
    OR public.has_role('admin')
);

CREATE POLICY "Admins can manage startup memberships"
ON public.startup_members
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));


-- =========================================
-- 9. APPLICATIONS TABLE
-- =========================================

ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can view own applications"
ON public.applications
FOR SELECT
TO authenticated
USING (
    student_id = (SELECT auth.uid())
    OR public.has_role('admin')
);

CREATE POLICY "Students can submit own applications"
ON public.applications
FOR INSERT
TO authenticated
WITH CHECK (
    student_id = (SELECT auth.uid())
    AND public.has_role('student')
);

CREATE POLICY "Admins can manage applications"
ON public.applications
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));

CREATE POLICY "Mentors can view assigned applications"
ON public.applications
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.mentor_assignments ma
        WHERE ma.startup_id = applications.startup_id
          AND ma.mentor_id = (SELECT auth.uid())
          AND ma.assignment_status = 'active'
    )
);


-- =========================================
-- 10. APPLICATION DOCUMENTS TABLE
-- =========================================

ALTER TABLE public.application_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can view own application documents"
ON public.application_documents
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.applications a
        WHERE a.id = application_documents.application_id
          AND a.student_id = (SELECT auth.uid())
    )
    OR public.has_role('admin')
);

CREATE POLICY "Admins can manage application documents"
ON public.application_documents
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));
-- =========================================
-- 11. APPLICATION STATUS HISTORY TABLE
-- =========================================

ALTER TABLE public.application_status_history
ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can view own application history"
ON public.application_status_history
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.applications a
        WHERE a.id = application_status_history.application_id
          AND a.student_id = (SELECT auth.uid())
    )
    OR public.has_role('admin')
);

CREATE POLICY "Admins can manage application history"
ON public.application_status_history
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));


-- =========================================
-- 12. MENTOR ASSIGNMENTS TABLE
-- =========================================

ALTER TABLE public.mentor_assignments
ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Mentors can view own assignments"
ON public.mentor_assignments
FOR SELECT
TO authenticated
USING (
    mentor_id = (SELECT auth.uid())
    OR public.has_role('admin')
);

CREATE POLICY "Admins can manage mentor assignments"
ON public.mentor_assignments
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));


-- =========================================
-- 13. EVALUATIONS TABLE
-- =========================================

ALTER TABLE public.evaluations
ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can view own evaluations"
ON public.evaluations
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.applications a
        WHERE a.id = evaluations.application_id
          AND a.student_id = (SELECT auth.uid())
    )
    OR public.has_role('admin')
);

CREATE POLICY "Mentors can view assigned evaluations"
ON public.evaluations
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.applications a
        JOIN public.mentor_assignments ma
          ON ma.startup_id = a.startup_id
        WHERE a.id = evaluations.application_id
          AND ma.mentor_id = (SELECT auth.uid())
          AND ma.assignment_status = 'active'
    )
);

CREATE POLICY "Mentors can create evaluations"
ON public.evaluations
FOR INSERT
TO authenticated
WITH CHECK (
    evaluated_by = (SELECT auth.uid())
    AND public.has_role('mentor')
);

CREATE POLICY "Admins can manage evaluations"
ON public.evaluations
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));
-- =========================================
-- 14. EVALUATION CRITERIA TABLE
-- =========================================

ALTER TABLE public.evaluation_criteria
ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view evaluation criteria"
ON public.evaluation_criteria
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Admins can manage evaluation criteria"
ON public.evaluation_criteria
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));


-- =========================================
-- 15. EVALUATION SCORES TABLE
-- =========================================

ALTER TABLE public.evaluation_scores
ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view accessible evaluation scores"
ON public.evaluation_scores
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.evaluations e
        WHERE e.id = evaluation_scores.evaluation_id
    )
);

CREATE POLICY "Mentors can add evaluation scores"
ON public.evaluation_scores
FOR INSERT
TO authenticated
WITH CHECK (
    EXISTS (
        SELECT 1
        FROM public.evaluations e
        WHERE e.id = evaluation_scores.evaluation_id
          AND e.evaluated_by = (SELECT auth.uid())
    )
    AND public.has_role('mentor')
);

CREATE POLICY "Admins can manage evaluation scores"
ON public.evaluation_scores
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));


-- =========================================
-- 16. NOTIFICATIONS TABLE
-- =========================================

ALTER TABLE public.notifications
ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications"
ON public.notifications
FOR SELECT
TO authenticated
USING (
    user_id = (SELECT auth.uid())
    OR public.has_role('admin')
);

CREATE POLICY "Users can update own notifications"
ON public.notifications
FOR UPDATE
TO authenticated
USING (
    user_id = (SELECT auth.uid())
    OR public.has_role('admin')
)
WITH CHECK (
    user_id = (SELECT auth.uid())
    OR public.has_role('admin')
);

CREATE POLICY "Admins can create notifications"
ON public.notifications
FOR INSERT
TO authenticated
WITH CHECK (public.has_role('admin'));


-- Allow authenticated users to update only the is_read column
REVOKE UPDATE ON public.notifications FROM authenticated;

GRANT UPDATE (is_read)
ON public.notifications
TO authenticated;
-- Admin access to all user profiles
CREATE POLICY "Admins can manage all users"
ON public.users
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));

-- Admin access to all student profiles
CREATE POLICY "Admins can manage all students"
ON public.students
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));

-- Admin access to all mentor profiles
CREATE POLICY "Admins can manage all mentors"
ON public.mentors
FOR ALL
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));
-- Students can upload documents to their own applications
CREATE POLICY "Students can upload own application documents"
ON public.application_documents
FOR INSERT
TO authenticated
WITH CHECK (
    EXISTS (
        SELECT 1
        FROM public.applications a
        WHERE a.id = application_documents.application_id
        AND a.student_id = auth.uid()
    )
    AND public.has_role('student')
);