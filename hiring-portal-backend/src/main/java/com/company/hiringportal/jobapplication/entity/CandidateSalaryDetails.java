package com.company.hiringportal.jobapplication.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

/**
 * Entity to store salary requirement information collected by admin from candidates.
 * Uses relationship with JobApplication to avoid duplicating candidate information.
 */
@Entity
@Table(name = "candidate_salary_details",
        indexes = {
                @Index(name = "idx_application_id", columnList = "application_id"),
                @Index(name = "idx_asked_by_admin", columnList = "asked_by_admin_id"),
                @Index(name = "idx_created_at", columnList = "created_at")
        })
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CandidateSalaryDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Reference to the job application.
     * Candidate information is accessed through this relationship.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "application_id", nullable = false, foreignKey = @ForeignKey(name = "fk_salary_details_application"))
    private JobApplication jobApplication;

    /**
     * Salary requirement in a single field format.
     * Examples: "$50/hour", "$8000/month", "$100k/year"
     */
    @Column(name = "salary_requirement", nullable = false, length = 100)
    private String salaryRequirement;

    /**
     * ID of the admin user who collected this salary information.
     */
    @Column(name = "asked_by_admin_id", nullable = false)
    private Long askedByAdminId;

    /**
     * Interview date scheduled with the candidate.
     */
    @Column(name = "interview_date")
    private LocalDateTime interviewDate;

    /**
     * Interview time slot (e.g., "11:00 AM - 02:00 PM").
     */
    @Column(name = "interview_time_slot", length = 50)
    private String interviewTimeSlot;

    /**
     * Timestamp when the salary information was recorded.
     * Automatically set on creation.
     */
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
