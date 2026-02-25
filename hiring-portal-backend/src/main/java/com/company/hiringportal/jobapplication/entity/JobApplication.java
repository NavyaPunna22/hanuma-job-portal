package com.company.hiringportal.jobapplication.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "job_applications",
        indexes = {
                @Index(name = "idx_role_applied", columnList = "role_applied"),
                @Index(name = "idx_application_status", columnList = "application_status")
        })
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String email;

    @Column(name = "mobile_number")
    private String mobileNumber;

    private String phoneNumber;

    @Column(nullable = false, name = "role_applied")
    private String roleApplied;

    @Column(nullable = false)
    private Integer yearsOfExperience;

    @Column(nullable = false)
    private String resumeFilePath;

    @Enumerated(EnumType.STRING)
    @Column(name = "application_status")
    private ApplicationStatus applicationStatus = ApplicationStatus.SUBMITTED;

    @CreatedDate
    @Column(name = "applied_at", nullable = false, updatable = false)
    private LocalDateTime appliedAt;

    public enum ApplicationStatus {
        SUBMITTED, REVIEWED, REJECTED, ACCEPTED
    }
}

