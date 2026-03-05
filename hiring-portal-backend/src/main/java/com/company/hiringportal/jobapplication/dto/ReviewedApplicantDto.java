package com.company.hiringportal.jobapplication.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO for reviewed applicants with complete information.
 * Combines job application details with salary and interview details.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReviewedApplicantDto {
    private Long applicationId;
    private String firstName;
    private String lastName;
    private String email;
    private String contact;
    private String roleApplied;
    private String salaryRequirement;
    private LocalDateTime interviewDate;
    private String interviewTimeSlot;
    private LocalDateTime reviewedAt;
}
