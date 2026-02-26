package com.company.hiringportal.jobapplication.dto;

import com.company.hiringportal.jobapplication.entity.JobApplication;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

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
    private Boolean consentAccepted;
    private String resumeFilePath;
    private String applicationStatus;
    private LocalDateTime appliedAt;

    public static JobApplicationDto fromEntity(JobApplication application) {
        JobApplicationDto dto = new JobApplicationDto();
        dto.setId(application.getId());
        dto.setFullName(application.getFullName());
        dto.setEmail(application.getEmail());
        dto.setMobileNumber(application.getMobileNumber());
        dto.setPhoneNumber(application.getPhoneNumber());
        dto.setRoleApplied(application.getRoleApplied());
        dto.setYearsOfExperience(application.getYearsOfExperience());
        dto.setAddress(application.getAddress());
        dto.setConsentAccepted(application.getConsentAccepted());
        dto.setResumeFilePath(application.getResumeFilePath());
        dto.setApplicationStatus(application.getApplicationStatus() != null ?
            application.getApplicationStatus().name() : "SUBMITTED");
        dto.setAppliedAt(application.getAppliedAt());
        return dto;
    }
}

