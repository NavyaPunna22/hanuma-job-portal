-- Migration Script: Add address and consent_accepted fields to job_applications table
-- Run this script on existing databases to add the new fields

USE job_portal;

-- Add address column if it doesn't exist
ALTER TABLE job_applications 
ADD COLUMN IF NOT EXISTS address TEXT NOT NULL DEFAULT '';

-- Add consent_accepted column if it doesn't exist
ALTER TABLE job_applications 
ADD COLUMN IF NOT EXISTS consent_accepted BOOLEAN NOT NULL DEFAULT FALSE;

-- Remove old consent columns if they exist
ALTER TABLE job_applications 
DROP COLUMN IF EXISTS consent_email_communication,
DROP COLUMN IF EXISTS consent_information_accuracy;

-- Remove user_id foreign key if it exists (applications no longer tied to user accounts)
ALTER TABLE job_applications 
DROP FOREIGN KEY IF EXISTS `job_applications_ibfk_1`;

ALTER TABLE job_applications 
DROP COLUMN IF EXISTS user_id;

-- Make mobile_number nullable (not all applications require it)
ALTER TABLE job_applications 
MODIFY COLUMN mobile_number VARCHAR(15) NULL;

-- Make phone_number required
ALTER TABLE job_applications 
MODIFY COLUMN phone_number VARCHAR(15) NOT NULL;

-- Verify changes
DESCRIBE job_applications;
