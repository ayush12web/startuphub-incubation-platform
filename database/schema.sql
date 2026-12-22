-- =========================================
-- STARTUPHUB DATABASE SCHEMA
-- =========================================

-- 1. Roles Table
CREATE TABLE IF NOT EXISTS public.roles (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Users Table
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. User Roles Table
CREATE TABLE IF NOT EXISTS public.user_roles (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    role_id BIGINT NOT NULL REFERENCES public.roles(id) ON DELETE CASCADE,
    assigned_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (user_id, role_id)
);

-- 4. Students Table
CREATE TABLE IF NOT EXISTS public.students (
    user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    institution_name VARCHAR(150),
    course VARCHAR(100),
    department VARCHAR(100),
    graduation_year SMALLINT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT valid_graduation_year
        CHECK (
            graduation_year IS NULL
            OR graduation_year BETWEEN 2000 AND 2100
        )
);
-- 5. Startups Table
CREATE TABLE IF NOT EXISTS public.startups (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    startup_name VARCHAR(150) NOT NULL,
    description TEXT,
    industry VARCHAR(100),
    stage VARCHAR(50),
    website VARCHAR(255),
    logo_url TEXT,
    created_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Mentors Table
CREATE TABLE IF NOT EXISTS public.mentors (
    user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    designation VARCHAR(100),
    organization VARCHAR(150),
    expertise TEXT,
    experience_years SMALLINT
        CHECK (experience_years IS NULL OR experience_years >= 0),
    bio TEXT,
    linkedin_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Admins Table
CREATE TABLE IF NOT EXISTS public.admins (
    user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    admin_level VARCHAR(50) DEFAULT 'standard',
    department VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Applications Table
CREATE TABLE IF NOT EXISTS public.applications (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    student_id UUID NOT NULL REFERENCES public.students(user_id) ON DELETE CASCADE,
    startup_id BIGINT NOT NULL REFERENCES public.startups(id) ON DELETE CASCADE,
    application_status VARCHAR(30) DEFAULT 'pending'
        CHECK (
            application_status IN (
                'pending',
                'under_review',
                'accepted',
                'rejected'
            )
        ),
    cover_letter TEXT,
    applied_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
-- 9. Application Documents Table
CREATE TABLE IF NOT EXISTS public.application_documents (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    application_id BIGINT NOT NULL
        REFERENCES public.applications(id) ON DELETE CASCADE,
    document_name VARCHAR(150) NOT NULL,
    document_url TEXT NOT NULL,
    document_type VARCHAR(50),
    uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Application Status History Table
CREATE TABLE IF NOT EXISTS public.application_status_history (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    application_id BIGINT NOT NULL
        REFERENCES public.applications(id) ON DELETE CASCADE,
    previous_status VARCHAR(30),
    new_status VARCHAR(30) NOT NULL,
    changed_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    remarks TEXT,
    changed_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT valid_new_status
        CHECK (new_status IN ('pending','under_review','accepted','rejected'))
);

-- 11. Mentor Assignments Table
CREATE TABLE IF NOT EXISTS public.mentor_assignments (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    mentor_id UUID NOT NULL
        REFERENCES public.mentors(user_id) ON DELETE CASCADE,
    startup_id BIGINT NOT NULL
        REFERENCES public.startups(id) ON DELETE CASCADE,
    assigned_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    assignment_status VARCHAR(30) DEFAULT 'active'
        CHECK (assignment_status IN ('active','completed','cancelled')),
    assigned_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (mentor_id, startup_id)
);

-- 12. Evaluations Table
CREATE TABLE IF NOT EXISTS public.evaluations (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    application_id BIGINT NOT NULL
        REFERENCES public.applications(id) ON DELETE CASCADE,
    evaluated_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    overall_score NUMERIC(5,2)
        CHECK (overall_score IS NULL OR overall_score BETWEEN 0 AND 100),
    feedback TEXT,
    recommendation VARCHAR(30)
        CHECK (recommendation IS NULL OR recommendation IN ('accept','reject','reconsider')),
    evaluated_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);
-- 13. Evaluation Criteria Table
CREATE TABLE IF NOT EXISTS public.evaluation_criteria (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    criterion_name VARCHAR(150) NOT NULL UNIQUE,
    description TEXT,
    max_score NUMERIC(5,2) NOT NULL DEFAULT 10
        CHECK (max_score > 0),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. Evaluation Scores Table
CREATE TABLE IF NOT EXISTS public.evaluation_scores (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    evaluation_id BIGINT NOT NULL
        REFERENCES public.evaluations(id) ON DELETE CASCADE,
    criterion_id BIGINT NOT NULL
        REFERENCES public.evaluation_criteria(id) ON DELETE CASCADE,
    score NUMERIC(5,2) NOT NULL CHECK (score >= 0),
    comments TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (evaluation_id, criterion_id)
);

-- 15. Notifications Table
CREATE TABLE IF NOT EXISTS public.notifications (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id UUID NOT NULL
        REFERENCES public.users(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    notification_type VARCHAR(50),
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. Startup Members Table
CREATE TABLE IF NOT EXISTS public.startup_members (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    startup_id BIGINT NOT NULL
        REFERENCES public.startups(id) ON DELETE CASCADE,
    user_id UUID NOT NULL
        REFERENCES public.users(id) ON DELETE CASCADE,
    member_role VARCHAR(50) DEFAULT 'member',
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (startup_id, user_id)
);
-- Validate evaluation scores against criterion maximum scores

CREATE OR REPLACE FUNCTION public.validate_evaluation_score()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    maximum_score NUMERIC(5,2);
BEGIN
    SELECT max_score
    INTO maximum_score
    FROM public.evaluation_criteria
    WHERE id = NEW.criterion_id;

    IF NEW.score > maximum_score THEN
        RAISE EXCEPTION 'Score cannot exceed the maximum score of %', maximum_score;
    END IF;

    RETURN NEW;
END;
$$;

CREATE TRIGGER check_evaluation_score_limit
BEFORE INSERT OR UPDATE ON public.evaluation_scores
FOR EACH ROW
EXECUTE FUNCTION public.validate_evaluation_score();