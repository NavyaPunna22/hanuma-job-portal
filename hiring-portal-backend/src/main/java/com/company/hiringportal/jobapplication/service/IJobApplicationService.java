package com.company.hiringportal.jobapplication.service;

import com.company.hiringportal.jobapplication.dto.JobApplicationDto;
import com.company.hiringportal.jobapplication.dto.JobApplicationRequest;
import com.company.hiringportal.jobapplication.entity.JobApplication;
import org.springframework.data.domain.Page;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/**
 * Job Application Service Interface.
 * Defines the contract for job application operations.
 */
public interface IJobApplicationService {

    /**
     * Create a new job application.
     * @param request Application data
     * @param resumeFile Resume file
     * @return Created application DTO
     */
    JobApplicationDto createApplication(JobApplicationRequest request, MultipartFile resumeFile);

    /**
     * Get all applications (simple, no pagination).
     * @return List of all applications
     */
    List<JobApplicationDto> getAllApplicationsSimple();

    /**
     * Get all applications with filters and pagination.
     * @param roleApplied Filter by role
     * @param yearsOfExperience Filter by minimum experience
     * @param page Page number
     * @param size Page size
     * @param sortBy Sort field
     * @param sortDir Sort direction
     * @return Paginated applications
     */
    Page<JobApplicationDto> getAllApplications(String roleApplied, Integer yearsOfExperience,
                                                int page, int size, String sortBy, String sortDir);

    /**
     * Get application by ID.
     * @param id Application ID
     * @return Application DTO
     */
    JobApplicationDto getApplicationById(Long id);

    /**
     * Update application status.
     * @param id Application ID
     * @param status New status
     * @return Updated application DTO
     */
    JobApplicationDto updateApplicationStatus(Long id, JobApplication.ApplicationStatus status);
}

