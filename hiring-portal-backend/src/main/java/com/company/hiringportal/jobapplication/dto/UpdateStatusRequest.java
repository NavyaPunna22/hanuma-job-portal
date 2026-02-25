package com.company.hiringportal.jobapplication.dto;

import com.company.hiringportal.jobapplication.entity.JobApplication.ApplicationStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UpdateStatusRequest {

    @NotNull(message = "Status is required")
    private ApplicationStatus status;
}

