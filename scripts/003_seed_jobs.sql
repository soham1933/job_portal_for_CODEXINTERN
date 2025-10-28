-- Seed initial jobs data
INSERT INTO public.jobs (title, company, location, salary_min, salary_max, description, requirements) VALUES
('Senior React Developer', 'TechCorp', 'San Francisco, CA', 120000, 160000, 'Build scalable React applications with modern tooling', ARRAY['React', 'TypeScript', '5+ years experience']),
('Full Stack Engineer', 'StartupXYZ', 'New York, NY', 100000, 140000, 'Work on both frontend and backend systems', ARRAY['Node.js', 'React', 'MongoDB']),
('DevOps Engineer', 'CloudSystems', 'Remote', 110000, 150000, 'Manage cloud infrastructure and deployment pipelines', ARRAY['Kubernetes', 'Docker', 'AWS']),
('UI/UX Designer', 'DesignStudio', 'Los Angeles, CA', 80000, 120000, 'Create beautiful and intuitive user interfaces', ARRAY['Figma', 'Design Systems', 'User Research']),
('Backend Developer', 'DataFlow', 'Boston, MA', 105000, 145000, 'Build robust backend systems handling millions of requests', ARRAY['Python', 'PostgreSQL', 'System Design']),
('Machine Learning Engineer', 'AI Innovations', 'Seattle, WA', 130000, 180000, 'Develop cutting-edge ML models and algorithms', ARRAY['Python', 'TensorFlow', 'Statistics']),
('Frontend Developer', 'WebSolutions', 'Chicago, IL', 95000, 135000, 'Create responsive and accessible web interfaces', ARRAY['React', 'CSS', 'JavaScript']),
('Cloud Architect', 'InfraCloud', 'Austin, TX', 140000, 180000, 'Design and implement cloud solutions', ARRAY['AWS', 'Azure', 'Architecture Design']),
('Data Scientist', 'Analytics Pro', 'Denver, CO', 115000, 155000, 'Analyze complex datasets and build predictive models', ARRAY['Python', 'SQL', 'Machine Learning']),
('Mobile Developer', 'AppStudio', 'Miami, FL', 100000, 140000, 'Develop iOS and Android applications', ARRAY['React Native', 'Swift', 'Kotlin'])
ON CONFLICT DO NOTHING;
