-- MySQL Production Database Setup Script

-- Create Database
CREATE DATABASE IF NOT EXISTS hiring_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE hiring_portal;

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    mobile_number VARCHAR(15) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_mobile (mobile_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Job Applications Table
CREATE TABLE IF NOT EXISTS job_applications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    mobile_number VARCHAR(15) NOT NULL,
    phone_number VARCHAR(15),
    role_applied VARCHAR(100) NOT NULL,
    years_of_experience INT NOT NULL CHECK (years_of_experience >= 0),
    resume_file_path VARCHAR(500) NOT NULL,
    consent_email_communication BOOLEAN NOT NULL DEFAULT FALSE,
    consent_information_accuracy BOOLEAN NOT NULL DEFAULT FALSE,
    application_status VARCHAR(20) NOT NULL DEFAULT 'SUBMITTED',
    applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    user_id BIGINT NOT NULL,
    INDEX idx_role_applied (role_applied),
    INDEX idx_application_status (application_status),
    INDEX idx_user_id (user_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Default Admin User (password: admin123)
INSERT INTO users (full_name, email, mobile_number, password, role, created_at)
VALUES ('Admin User', 'admin@company.com', '9999999999', '$2a$10$N8rWO7kJ9wKx5h9ZGl5gXeyGgxG5xLKYYvLxQ5uZzS9pqYzKvQmFu', 'ADMIN', NOW())
ON DUPLICATE KEY UPDATE email=email;

-- Create additional indexes for performance
CREATE INDEX idx_applied_at ON job_applications(applied_at DESC);
CREATE INDEX idx_email_status ON job_applications(email, application_status);

