package com.company.hiringportal.jobapplication.dto;

import com.company.hiringportal.jobapplication.entity.JobApplication;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobApplicationDto {
    private Long id;
    private String fullName;
    private String email;
    private String phoneNumber;
    private String roleApplied;
    private Integer yearsOfExperience;
    private String resumeFilePath;

    public static JobApplicationDto fromEntity(JobApplication application) {
        JobApplicationDto dto = new JobApplicationDto();
        dto.setId(application.getId());
        dto.setFullName(application.getFullName());
        dto.setEmail(application.getEmail());
        dto.setPhoneNumber(application.getPhoneNumber());
        dto.setRoleApplied(application.getRoleApplied());
        dto.setYearsOfExperience(application.getYearsOfExperience());
        dto.setResumeFilePath(application.getResumeFilePath());
        return dto;
    }
}

