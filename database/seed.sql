-- Initial user roles for StartupHub

INSERT INTO public.roles (role_name)
VALUES
    ('student'),
    ('mentor'),
    ('admin')
ON CONFLICT (role_name) DO NOTHING;
-- Initial evaluation criteria for StartupHub

INSERT INTO public.evaluation_criteria
    (criterion_name, description, max_score)
VALUES
    ('Problem Clarity', 'How clearly the startup identifies the problem.', 10),
    ('Innovation', 'Originality and uniqueness of the startup idea.', 10),
    ('Market Potential', 'Potential demand and target market.', 10),
    ('Feasibility', 'Practicality of implementing the idea.', 10),
    ('Team Capability', 'Skills and capabilities of the startup team.', 10),
    ('Scalability', 'Potential for future growth and expansion.', 10)
ON CONFLICT (criterion_name) DO NOTHING;