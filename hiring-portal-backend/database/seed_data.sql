-- ========================================
-- Dummy Data for Job Applications Table
-- ========================================
-- This script inserts 30 sample job applications with:
-- - years_of_experience: Original experience in "X Years Y Months" format
-- - current_experience_years: Left as NULL (optional field)
-- - applied_at: Varied dates for realistic testing

INSERT INTO job_applications (
    first_name, last_name, email, contact, role_applied, location, skill_set, 
    years_of_experience, current_ctc, expected_ctc, ready_to_relocate, 
    about_yourself, resume_file_path, application_status, applied_at
) VALUES
-- Application 1: Applied 15 months ago
('Rahul', 'Sharma', 'rahul.sharma@email.com', '9876543210', 'Backend Developer', 'Mumbai', 
 'Java, Spring Boot, MySQL, REST APIs, Microservices', 
 '5 Years 2 Months', '8-10 Lakhs', '12-14 Lakhs', 'Yes', 
 'Passionate software developer with strong problem-solving skills and experience in building scalable applications.', 
 'resume_rahul_sharma.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 15 MONTH)),

-- Application 2: Applied 8 months ago
('Priya', 'Patel', 'priya.patel@email.com', '9876543211', 'Frontend Developer', 'Bangalore', 
 'React, JavaScript, TypeScript, HTML, CSS, Tailwind CSS', 
 '3 Years 6 Months', '6-8 Lakhs', '10-12 Lakhs', 'Yes', 
 'Detail-oriented frontend developer with expertise in modern development practices and agile methodologies.', 
 'resume_priya_patel.pdf', 'REVIEWED', DATE_SUB(NOW(), INTERVAL 8 MONTH)),

-- Application 3: Applied 22 months ago
('Amit', 'Kumar', 'amit.kumar@email.com', '9876543212', 'Full Stack Developer', 'Delhi', 
 'Python, Django, PostgreSQL, Redis, AWS', 
 '7 Years 0 Months', '12-14 Lakhs', '16-18 Lakhs', 'No', 
 'Results-driven engineer with a track record of delivering high-quality solutions on time.', 
 'resume_amit_kumar.pdf', 'ACCEPTED', DATE_SUB(NOW(), INTERVAL 22 MONTH)),

-- Application 4: Applied 6 months ago
('Sneha', 'Gupta', 'sneha.gupta@email.com', '9876543213', 'DevOps Engineer', 'Hyderabad', 
 'Node.js, Express, MongoDB, Docker, Kubernetes', 
 '4 Years 3 Months', '8-10 Lakhs', '12-14 Lakhs', 'Yes', 
 'Creative thinker with excellent communication skills and a collaborative approach to teamwork.', 
 'resume_sneha_gupta.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 6 MONTH)),

-- Application 5: Applied 18 months ago
('Vikram', 'Singh', 'vikram.singh@email.com', '9876543214', 'Frontend Developer', 'Pune', 
 'Angular, RxJS, NgRx, Material UI, Jest', 
 '6 Years 8 Months', '10-12 Lakhs', '14-16 Lakhs', 'Yes', 
 'Dedicated developer committed to continuous learning and staying updated with industry trends.', 
 'resume_vikram_singh.pdf', 'REVIEWED', DATE_SUB(NOW(), INTERVAL 18 MONTH)),

-- Application 6: Applied 12 months ago
('Anjali', 'Verma', 'anjali.verma@email.com', '9876543215', 'Backend Developer', 'Chennai', 
 'Java, Hibernate, Spring Security, JUnit, Maven', 
 '8 Years 4 Months', '14-16 Lakhs', '18-20 Lakhs', 'No', 
 'Enthusiastic professional with a strong foundation in software engineering principles and best practices.', 
 'resume_anjali_verma.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 12 MONTH)),

-- Application 7: Applied 3 months ago
('Rohit', 'Reddy', 'rohit.reddy@email.com', '9876543216', 'Full Stack Developer', 'Kolkata', 
 'React Native, Redux, Firebase, GraphQL', 
 '2 Years 1 Months', '4-6 Lakhs', '6-8 Lakhs', 'Yes', 
 'Self-motivated individual with experience in full software development lifecycle.', 
 'resume_rohit_reddy.pdf', 'REJECTED', DATE_SUB(NOW(), INTERVAL 3 MONTH)),

-- Application 8: Applied 24 months ago
('Neha', 'Joshi', 'neha.joshi@email.com', '9876543217', 'Frontend Developer', 'Ahmedabad', 
 'Vue.js, Vuex, Nuxt.js, SASS, Webpack', 
 '5 Years 11 Months', '8-10 Lakhs', '12-14 Lakhs', 'Yes', 
 'Adaptive team player with strong analytical skills and attention to detail.', 
 'resume_neha_joshi.pdf', 'ACCEPTED', DATE_SUB(NOW(), INTERVAL 24 MONTH)),

-- Application 9: Applied 30 months ago
('Suresh', 'Mehta', 'suresh.mehta@email.com', '9876543218', 'Backend Developer', 'Jaipur', 
 'C#, .NET Core, SQL Server, Azure, Entity Framework', 
 '9 Years 7 Months', '16-18 Lakhs', '20-22 Lakhs', 'No', 
 'Innovative developer with a passion for clean code and efficient design patterns.', 
 'resume_suresh_mehta.pdf', 'REVIEWED', DATE_SUB(NOW(), INTERVAL 30 MONTH)),

-- Application 10: Applied 5 months ago
('Kavita', 'Agarwal', 'kavita.agarwal@email.com', '9876543219', 'Full Stack Developer', 'Noida', 
 'PHP, Laravel, MySQL, Redis, jQuery', 
 '3 Years 9 Months', '6-8 Lakhs', '8-10 Lakhs', 'Yes', 
 'Goal-oriented engineer with experience in leading small development teams.', 
 'resume_kavita_agarwal.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 5 MONTH)),

-- Application 11: Applied 9 months ago
('Arjun', 'Nair', 'arjun.nair@email.com', '9876543220', 'QA Engineer', 'Kochi', 
 'Selenium, Java, TestNG, Jenkins, BDD', 
 '4 Years 5 Months', '7-9 Lakhs', '10-12 Lakhs', 'Yes', 
 'Detail-oriented QA engineer with expertise in automation testing and continuous integration.', 
 'resume_arjun_nair.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 9 MONTH)),

-- Application 12: Applied 7 months ago
('Divya', 'Krishnan', 'divya.krishnan@email.com', '9876543221', 'UI/UX Designer', 'Bangalore', 
 'Figma, Adobe XD, Sketch, Photoshop, HTML/CSS', 
 '2 Years 8 Months', '5-7 Lakhs', '8-10 Lakhs', 'Yes', 
 'Creative designer with a strong eye for aesthetics and user experience.', 
 'resume_divya_krishnan.pdf', 'REVIEWED', DATE_SUB(NOW(), INTERVAL 7 MONTH)),

-- Application 13: Applied 20 months ago
('Karthik', 'Rao', 'karthik.rao@email.com', '9876543222', 'Data Scientist', 'Hyderabad', 
 'Python, TensorFlow, Pandas, NumPy, Machine Learning', 
 '6 Years 0 Months', '15-17 Lakhs', '20-22 Lakhs', 'No', 
 'Data-driven professional with experience in building predictive models and analytics solutions.', 
 'resume_karthik_rao.pdf', 'ACCEPTED', DATE_SUB(NOW(), INTERVAL 20 MONTH)),

-- Application 14: Applied 11 months ago
('Meera', 'Iyer', 'meera.iyer@email.com', '9876543223', 'Backend Developer', 'Chennai', 
 'Go, gRPC, PostgreSQL, Redis, Microservices', 
 '5 Years 4 Months', '10-12 Lakhs', '14-16 Lakhs', 'Yes', 
 'Performance-focused engineer with expertise in high-throughput distributed systems.', 
 'resume_meera_iyer.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 11 MONTH)),

-- Application 15: Applied 16 months ago
('Rajesh', 'Bose', 'rajesh.bose@email.com', '9876543224', 'DevOps Engineer', 'Kolkata', 
 'AWS, Terraform, Kubernetes, Docker, CI/CD', 
 '7 Years 6 Months', '14-16 Lakhs', '18-20 Lakhs', 'No', 
 'Infrastructure expert with strong automation and cloud architecture skills.', 
 'resume_rajesh_bose.pdf', 'REVIEWED', DATE_SUB(NOW(), INTERVAL 16 MONTH)),

-- Application 16: Applied 4 months ago
('Pooja', 'Desai', 'pooja.desai@email.com', '9876543225', 'Business Analyst', 'Mumbai', 
 'SQL, Excel, Power BI, JIRA, Agile', 
 '3 Years 1 Months', '6-8 Lakhs', '9-11 Lakhs', 'Yes', 
 'Analytical thinker with strong business acumen and stakeholder management skills.', 
 'resume_pooja_desai.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 4 MONTH)),

-- Application 17: Applied 28 months ago
('Sanjay', 'Kulkarni', 'sanjay.kulkarni@email.com', '9876543226', 'Product Manager', 'Pune', 
 'Product Strategy, Roadmapping, User Research, Analytics', 
 '8 Years 9 Months', '18-20 Lakhs', '24-26 Lakhs', 'Yes', 
 'Strategic product leader with experience in taking products from 0 to 1.', 
 'resume_sanjay_kulkarni.pdf', 'ACCEPTED', DATE_SUB(NOW(), INTERVAL 28 MONTH)),

-- Application 18: Applied 13 months ago
('Ananya', 'Pillai', 'ananya.pillai@email.com', '9876543227', 'Frontend Developer', 'Kochi', 
 'React, TypeScript, Redux, Next.js, Styled Components', 
 '4 Years 7 Months', '9-11 Lakhs', '13-15 Lakhs', 'Yes', 
 'Passionate frontend developer with focus on performance and accessibility.', 
 'resume_ananya_pillai.pdf', 'REVIEWED', DATE_SUB(NOW(), INTERVAL 13 MONTH)),

-- Application 19: Applied 10 months ago
('Manoj', 'Tiwari', 'manoj.tiwari@email.com', '9876543228', 'Full Stack Developer', 'Delhi', 
 'MERN Stack, GraphQL, PostgreSQL, AWS', 
 '6 Years 3 Months', '12-14 Lakhs', '16-18 Lakhs', 'No', 
 'Versatile developer with end-to-end application development experience.', 
 'resume_manoj_tiwari.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 10 MONTH)),

-- Application 20: Applied 14 months ago
('Deepa', 'Menon', 'deepa.menon@email.com', '9876543229', 'QA Engineer', 'Bangalore', 
 'Cypress, JavaScript, API Testing, Performance Testing', 
 '5 Years 5 Months', '8-10 Lakhs', '11-13 Lakhs', 'Yes', 
 'Quality-focused engineer with expertise in test automation frameworks.', 
 'resume_deepa_menon.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 14 MONTH)),

-- Application 21: Applied 19 months ago
('Ravi', 'Pandey', 'ravi.pandey@email.com', '9876543230', 'Backend Developer', 'Noida', 
 'Spring Boot, Kafka, MongoDB, Redis, Microservices', 
 '7 Years 10 Months', '14-16 Lakhs', '19-21 Lakhs', 'Yes', 
 'Backend specialist with expertise in event-driven architectures.', 
 'resume_ravi_pandey.pdf', 'REVIEWED', DATE_SUB(NOW(), INTERVAL 19 MONTH)),

-- Application 22: Applied 17 months ago
('Shruti', 'Jain', 'shruti.jain@email.com', '9876543231', 'UI/UX Designer', 'Jaipur', 
 'Figma, Prototyping, User Research, Wireframing', 
 '3 Years 3 Months', '6-8 Lakhs', '9-11 Lakhs', 'Yes', 
 'User-centric designer with focus on creating intuitive interfaces.', 
 'resume_shruti_jain.pdf', 'ACCEPTED', DATE_SUB(NOW(), INTERVAL 17 MONTH)),

-- Application 23: Applied 21 months ago
('Aditya', 'Shah', 'aditya.shah@email.com', '9876543232', 'Data Scientist', 'Ahmedabad', 
 'Python, Scikit-learn, Deep Learning, NLP, MLOps', 
 '4 Years 11 Months', '12-14 Lakhs', '17-19 Lakhs', 'No', 
 'ML engineer with experience in deploying models to production at scale.', 
 'resume_aditya_shah.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 21 MONTH)),

-- Application 24: Applied 6 months ago
('Lakshmi', 'Reddy', 'lakshmi.reddy@email.com', '9876543233', 'Frontend Developer', 'Hyderabad', 
 'Vue.js, JavaScript, Pinia, Vite, TailwindCSS', 
 '2 Years 6 Months', '5-7 Lakhs', '8-10 Lakhs', 'Yes', 
 'Energetic developer passionate about modern web technologies.', 
 'resume_lakshmi_reddy.pdf', 'REVIEWED', DATE_SUB(NOW(), INTERVAL 6 MONTH)),

-- Application 25: Applied 25 months ago
('Gopal', 'Varma', 'gopal.varma@email.com', '9876543234', 'DevOps Engineer', 'Chennai', 
 'Jenkins, Docker, Kubernetes, GitLab CI, Monitoring', 
 '6 Years 6 Months', '11-13 Lakhs', '15-17 Lakhs', 'No', 
 'DevOps practitioner with strong CI/CD and monitoring expertise.', 
 'resume_gopal_varma.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 25 MONTH)),

-- Application 26: Applied 27 months ago
('Isha', 'Kapoor', 'isha.kapoor@email.com', '9876543235', 'Business Analyst', 'Mumbai', 
 'Requirements Analysis, Documentation, Stakeholder Management', 
 '5 Years 0 Months', '9-11 Lakhs', '13-15 Lakhs', 'Yes', 
 'Strategic analyst with experience in driving digital transformation initiatives.', 
 'resume_isha_kapoor.pdf', 'ACCEPTED', DATE_SUB(NOW(), INTERVAL 27 MONTH)),

-- Application 27: Applied 23 months ago
('Naveen', 'Kumar', 'naveen.kumar@email.com', '9876543236', 'Full Stack Developer', 'Bangalore', 
 'React, Node.js, Express, PostgreSQL, AWS Lambda', 
 '8 Years 2 Months', '16-18 Lakhs', '22-24 Lakhs', 'Yes', 
 'Senior developer with expertise in serverless architectures.', 
 'resume_naveen_kumar.pdf', 'REVIEWED', DATE_SUB(NOW(), INTERVAL 23 MONTH)),

-- Application 28: Applied 26 months ago
('Swati', 'Singh', 'swati.singh@email.com', '9876543237', 'Product Manager', 'Pune', 
 'Product Development, Agile, Market Research, Analytics', 
 '7 Years 1 Months', '15-17 Lakhs', '20-22 Lakhs', 'No', 
 'Product leader with track record of successful product launches.', 
 'resume_swati_singh.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 26 MONTH)),

-- Application 29: Applied 29 months ago
('Harish', 'Yadav', 'harish.yadav@email.com', '9876543238', 'Backend Developer', 'Delhi', 
 'Java, Spring Cloud, Kafka, Cassandra, Microservices', 
 '9 Years 3 Months', '18-20 Lakhs', '24-26 Lakhs', 'Yes', 
 'Senior engineer with deep expertise in distributed systems.', 
 'resume_harish_yadav.pdf', 'ACCEPTED', DATE_SUB(NOW(), INTERVAL 29 MONTH)),

-- Application 30: Applied 2 months ago
('Nisha', 'Chopra', 'nisha.chopra@email.com', '9876543239', 'QA Engineer', 'Noida', 
 'Test Automation, Performance Testing, Load Testing, JMeter', 
 '4 Years 9 Months', '8-10 Lakhs', '12-14 Lakhs', 'Yes', 
 'Testing expert with strong focus on quality and automation.', 
 'resume_nisha_chopra.pdf', 'SUBMITTED', DATE_SUB(NOW(), INTERVAL 2 MONTH));

-- ========================================
-- Verification Queries
-- ========================================
-- Run these to verify the data was inserted correctly:

-- Check total applications
-- SELECT COUNT(*) as total_applications FROM job_applications;

-- View all applications with experience details
-- SELECT first_name, last_name, email, role_applied, 
--        years_of_experience, current_experience_years, 
--        applied_at, application_status 
-- FROM job_applications 
-- ORDER BY id;

-- Note: current_experience_years will be NULL as it's not set during seeding
-- You can manually update it or let the application calculate it dynamically


-- ========================================
-- Dummy Data for Users Table
-- ========================================
-- This script inserts 3 admins and 30 regular users
-- Password for all users: "password123"
-- BCrypt Hash: $2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG

-- Insert 3 Admin Users
INSERT INTO users (full_name, email, mobile_number, password, role, created_at) VALUES
('Admin Kumar', 'admin.kumar@company.com', '9000000001', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'ADMIN', NOW()),
('Admin Sharma', 'admin.sharma@company.com', '9000000002', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'ADMIN', NOW()),
('Admin Patel', 'admin.patel@company.com', '9000000003', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'ADMIN', NOW())
ON DUPLICATE KEY UPDATE email=email;

-- Insert 30 Regular Users
INSERT INTO users (full_name, email, mobile_number, password, role, created_at) VALUES
('Aarav Mehta', 'aarav.mehta@email.com', '9100000001', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Diya Reddy', 'diya.reddy@email.com', '9100000002', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Arjun Nair', 'arjun.nair@email.com', '9100000003', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Ananya Iyer', 'ananya.iyer@email.com', '9100000004', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Vihaan Joshi', 'vihaan.joshi@email.com', '9100000005', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Ishaan Desai', 'ishaan.desai@email.com', '9100000006', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Aisha Khan', 'aisha.khan@email.com', '9100000007', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Reyansh Pillai', 'reyansh.pillai@email.com', '9100000008', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Saanvi Bhat', 'saanvi.bhat@email.com', '9100000009', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Advik Rao', 'advik.rao@email.com', '9100000010', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Navya Menon', 'navya.menon@email.com', '9100000011', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Kabir Agarwal', 'kabir.agarwal@email.com', '9100000012', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Myra Banerjee', 'myra.banerjee@email.com', '9100000013', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Ayaan Das', 'ayaan.das@email.com', '9100000014', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Sara Kapoor', 'sara.kapoor@email.com', '9100000015', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Vivaan Malhotra', 'vivaan.malhotra@email.com', '9100000016', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Aadhya Shetty', 'aadhya.shetty@email.com', '9100000017', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Krishna Pandey', 'krishna.pandey@email.com', '9100000018', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Riya Saxena', 'riya.saxena@email.com', '9100000019', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Atharv Mishra', 'atharv.mishra@email.com', '9100000020', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Kiara Thakur', 'kiara.thakur@email.com', '9100000021', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Shivansh Bhatt', 'shivansh.bhatt@email.com', '9100000022', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Anvi Kulkarni', 'anvi.kulkarni@email.com', '9100000023', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Dhruv Chopra', 'dhruv.chopra@email.com', '9100000024', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Pari Sinha', 'pari.sinha@email.com', '9100000025', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Shaurya Tiwari', 'shaurya.tiwari@email.com', '9100000026', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Ira Chatterjee', 'ira.chatterjee@email.com', '9100000027', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Arnav Bose', 'arnav.bose@email.com', '9100000028', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Mira Gill', 'mira.gill@email.com', '9100000029', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW()),
('Sai Dubey', 'sai.dubey@email.com', '9100000030', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIircpZ1XmJX9Hwk7aLMfJJjnfnFTqHG', 'USER', NOW())
ON DUPLICATE KEY UPDATE email=email;

-- Verification Queries
-- SELECT COUNT(*) FROM users WHERE role = 'ADMIN'; -- Should return 4 (3 new + 1 existing from schema.sql)
-- SELECT COUNT(*) FROM users WHERE role = 'USER';  -- Should return 30
-- SELECT full_name, email, role FROM users ORDER BY role, id;

