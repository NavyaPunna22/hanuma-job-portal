package com.company.hiringportal.jobapplication.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class JobApplicationRequest {

    @NotBlank(message = "Full name is required")
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[0-9]{10,15}$", message = "Phone number must be between 10 and 15 digits")
    private String phoneNumber;

    @NotBlank(message = "Role is required")
    private String roleApplied;

    @NotNull(message = "Years of experience is required")
    @Min(value = 0, message = "Years of experience cannot be negative")
    private Integer yearsOfExperience;

    @NotBlank(message = "Address is required")
    private String address;

    @NotBlank(message = "Current CTC is required")
    private String currentCtc;

    @NotBlank(message = "Expected CTC is required")
    private String expectedCtc;

    @NotBlank(message = "Notice period is required")
    private String noticePeriod;

    private String currentCompany;

    @NotNull(message = "You must accept consent before submitting")
    private Boolean consentAccepted;
}

