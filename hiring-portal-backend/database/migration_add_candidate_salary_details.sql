-- Migration Script: Add Candidate Salary Details Table
-- Purpose: Store salary requirement information collected by admin from candidates
-- Date: 2026-03-05

USE hiring_portal;

-- Create Candidate Salary Details Table
CREATE TABLE IF NOT EXISTS candidate_salary_details (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    application_id BIGINT NOT NULL,
    salary_requirement VARCHAR(100) NOT NULL COMMENT 'Salary in format: $50/hour, $8000/month, $100k/year',
    asked_by_admin_id BIGINT NOT NULL COMMENT 'Admin user ID who collected this information',
    interview_date DATETIME NULL COMMENT 'Scheduled interview date and time',
    interview_time_slot VARCHAR(50) NULL COMMENT 'Interview time slot (e.g., 11:00 AM - 02:00 PM)',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_application_id (application_id),
    INDEX idx_asked_by_admin (asked_by_admin_id),
    INDEX idx_created_at (created_at),
    CONSTRAINT fk_salary_details_application 
        FOREIGN KEY (application_id) 
        REFERENCES job_applications(id) 
        ON DELETE CASCADE,
    CONSTRAINT fk_salary_details_admin 
        FOREIGN KEY (asked_by_admin_id) 
        REFERENCES users(id) 
        ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Verification Query (Optional)
-- SELECT COUNT(*) as table_exists 
-- FROM information_schema.TABLES 
-- WHERE TABLE_SCHEMA = 'hiring_portal' 
-- AND TABLE_NAME = 'candidate_salary_details';
