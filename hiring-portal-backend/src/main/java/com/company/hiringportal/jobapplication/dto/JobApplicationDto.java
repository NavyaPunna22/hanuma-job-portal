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
    private String firstName;
    private String lastName;
    private String email;
    private String contact;
    private String roleApplied;
    private String location;
    private String skillSet;
    private String yearsOfExperience; // Original stored experience (e.g., "2 Years 6 Months")
    private Integer currentExperienceYears; // Current experience in years only (no decimals)
    private String currentCtc;
    private String expectedCtc;
    private String readyToRelocate;
    private String aboutYourself;
    private String resumeFilePath;
    private String applicationStatus;
    private LocalDateTime appliedAt;
}

