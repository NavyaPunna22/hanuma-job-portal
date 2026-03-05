package com.company.hiringportal.jobapplication.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO for candidate salary details responses.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CandidateSalaryDetailsDto {
    private Long id;
    private Long applicationId;
    private String salaryRequirement;
    private Long askedByAdminId;
    private LocalDateTime interviewDate;
    private String interviewTimeSlot;
    private LocalDateTime createdAt;
}
