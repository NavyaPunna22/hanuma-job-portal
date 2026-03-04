package com.company.hiringportal.jobapplication.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class JobApplicationRequest {

    @NotBlank(message = "First name is required")
    private String firstName;

    @NotBlank(message = "Last name is required")
    private String lastName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Contact number is required")
    @Pattern(regexp = "^[0-9]{10,15}$", message = "Contact number must be between 10 and 15 digits")
    private String contact;
    @NotBlank(message = "Role applying for is required")
    private String roleApplied;
    @NotBlank(message = "Location is required")
    private String location;

    @NotBlank(message = "Skill set is required")
    private String skillSet;

    @NotBlank(message = "Years of experience is required")
    private String yearsOfExperience;

    private Integer currentExperienceYears; // Optional field, can be null

    @NotBlank(message = "Current CTC is required")
    private String currentCtc;

    @NotBlank(message = "Expected CTC is required")
    private String expectedCtc;

    @NotBlank(message = "Ready to relocate preference is required")
    private String readyToRelocate;

    @NotBlank(message = "About yourself is required")
    private String aboutYourself;
}

