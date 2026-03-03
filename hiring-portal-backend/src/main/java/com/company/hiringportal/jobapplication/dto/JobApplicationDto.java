package com.company.hiringportal.jobapplication.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO for Job Application responses.
 * Mapping handled by MapStruct (JobApplicationMapper).
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobApplicationDto {
    private Long id;
    private String fullName;
    private String email;
    private String mobileNumber;
    private String phoneNumber;
    private String roleApplied;
    private Integer yearsOfExperience;
    private String address;
    private String currentCtc;
    private String expectedCtc;
    private String noticePeriod;
    private String currentCompany;
    private Boolean consentAccepted;
    private String resumeFilePath;
    private String applicationStatus;
    private LocalDateTime appliedAt;
}

