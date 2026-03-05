package com.company.hiringportal.jobapplication.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO for creating candidate salary details.
 * Separate fields for salary amount and type, which will be combined into single field in database.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CandidateSalaryDetailsRequest {

    @NotNull(message = "Application ID is required")
    private Long applicationId;

    @NotNull(message = "Salary amount is required")
    @Positive(message = "Salary must be a positive number")
    private Double salary;

    @NotBlank(message = "Salary type is required")
    private String salaryType; // HOURLY, MONTHLY, YEARLY

    @NotNull(message = "Admin ID is required")
    private Long askedByAdminId;

    private LocalDateTime interviewDate;

    private String interviewTimeSlot;
}
