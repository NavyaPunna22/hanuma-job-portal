package com.company.hiringportal.jobapplication.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "job_applications",
        indexes = {
                @Index(name = "idx_role_applied", columnList = "role_applied")
        })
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

    @Column(nullable = false)
    private String phoneNumber;

    @Column(nullable = false, name = "role_applied")
    private String roleApplied;

    @Column(nullable = false)
    private Integer yearsOfExperience;

    @Column(nullable = false)
    private String resumeFilePath;
}

