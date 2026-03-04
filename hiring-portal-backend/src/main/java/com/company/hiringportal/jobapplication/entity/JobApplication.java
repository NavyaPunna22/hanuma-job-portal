package com.company.hiringportal.jobapplication.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "job_applications",
        indexes = {
                @Index(name = "idx_email", columnList = "email"),
                @Index(name = "idx_application_status", columnList = "application_status"),
                @Index(name = "idx_years_experience", columnList = "years_of_experience")
        })
@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name", nullable = false)
    private String firstName;

    @Column(name = "last_name", nullable = false)
    private String lastName;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String contact;

    @Column(name = "role_applied", nullable = false)
    private String roleApplied;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String location;

    @Column(name = "skill_set", nullable = false, columnDefinition = "TEXT")
    private String skillSet;

    @Column(name = "years_of_experience", nullable = false, length = 50)
    private String yearsOfExperience;

    @Column(name = "current_experience_years", nullable = true)
    private Integer currentExperienceYears;

    @Column(name = "current_ctc", nullable = false)
    private String currentCtc;

    @Column(name = "expected_ctc", nullable = false)
    private String expectedCtc;

    @Column(name = "ready_to_relocate", nullable = false)
    private String readyToRelocate = "No";

    @Column(name = "about_yourself", nullable = false, columnDefinition = "TEXT")
    private String aboutYourself;

    @Column(nullable = false)
    private String resumeFilePath;

    @Enumerated(EnumType.STRING)
    @Column(name = "application_status")
    private ApplicationStatus applicationStatus = ApplicationStatus.SUBMITTED;

    @CreationTimestamp
    @Column(name = "applied_at", updatable = false)
    private LocalDateTime appliedAt;

    public enum ApplicationStatus {
        SUBMITTED, REVIEWED, REJECTED, ACCEPTED
    }
}

