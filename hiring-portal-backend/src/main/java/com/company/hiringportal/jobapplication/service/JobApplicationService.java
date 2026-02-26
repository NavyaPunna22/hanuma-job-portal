package com.company.hiringportal.jobapplication.service;

import com.company.hiringportal.common.exception.BadRequestException;
import com.company.hiringportal.common.exception.ResourceNotFoundException;
import com.company.hiringportal.jobapplication.config.FileStorageService;
import com.company.hiringportal.jobapplication.dto.JobApplicationDto;
import com.company.hiringportal.jobapplication.dto.JobApplicationRequest;
import com.company.hiringportal.jobapplication.entity.JobApplication;
import com.company.hiringportal.jobapplication.repository.JobApplicationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class JobApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final FileStorageService fileStorageService;

    @Transactional
    public JobApplicationDto createApplication(JobApplicationRequest request, MultipartFile resumeFile) {
        log.info("[JobApplicationService] Creating job application for email: {}", request.getEmail());

        // Validate resume file
        if (resumeFile == null || resumeFile.isEmpty()) {
            throw new BadRequestException("Resume file is required");
        }

        // Store resume file
        String resumeFilePath = fileStorageService.storeFile(resumeFile);

        // Create application
        JobApplication application = new JobApplication();
        application.setFullName(request.getFullName());
        application.setEmail(request.getEmail());
        application.setPhoneNumber(request.getPhoneNumber());
        application.setRoleApplied(request.getRoleApplied());
        application.setYearsOfExperience(request.getYearsOfExperience());
        application.setAddress(request.getAddress());
        application.setConsentAccepted(request.getConsentAccepted());
        application.setResumeFilePath(resumeFilePath);

        JobApplication savedApplication = applicationRepository.save(application);
        log.info("[JobApplicationService] Job application created successfully with id: {}", savedApplication.getId());

        return JobApplicationDto.fromEntity(savedApplication);
    }

    /**
     * Get all applications from MySQL database (no filters)
     * MySQL Query: SELECT * FROM job_applications
     */
    public List<JobApplicationDto> getAllApplicationsSimple() {
        log.info("[JobApplicationService] Executing MySQL Query: SELECT * FROM job_applications");
        List<JobApplication> applications = applicationRepository.findAll();
        log.info("[JobApplicationService] Query returned {} rows from job_applications table", applications.size());

        // Log each application for debugging
        applications.forEach(app -> log.debug("[JobApplicationService] Application found: id={}, name={}, role={}, exp={}",
            app.getId(), app.getFullName(), app.getRoleApplied(), app.getYearsOfExperience()));

        return applications.stream()
                .map(JobApplicationDto::fromEntity)
                .collect(Collectors.toList());
    }

    /**
     * Get all applications with filters from MySQL database
     * MySQL Query: SELECT * FROM job_applications WHERE role_applied = ? AND years_of_experience >= ?
     */
    public Page<JobApplicationDto> getAllApplications(String roleApplied, Integer yearsOfExperience, Pageable pageable) {
        log.info("[JobApplicationService] Executing MySQL Query: SELECT * FROM job_applications WHERE role_applied = '{}' AND years_of_experience >= {}",
            roleApplied, yearsOfExperience);

        Page<JobApplication> applications = applicationRepository.findByFilters(roleApplied, yearsOfExperience, pageable);
        log.info("[JobApplicationService] Query returned {} rows (page {} of {})",
            applications.getContent().size(), applications.getNumber(), applications.getTotalPages());

        return applications.map(JobApplicationDto::fromEntity);
    }

    /**
     * Get application by ID
     * MySQL Query: SELECT * FROM job_applications WHERE id = ?
     */
    public JobApplicationDto getApplicationById(Long id) {
        log.info("[JobApplicationService] Executing MySQL Query: SELECT * FROM job_applications WHERE id = {}", id);
        JobApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> {
                    log.error("[JobApplicationService] Application not found with id: {}", id);
                    return new ResourceNotFoundException("Application not found with id: " + id);
                });
        log.info("[JobApplicationService] Found application: name={}", application.getFullName());
        return JobApplicationDto.fromEntity(application);
    }

    /**
     * Update application status
     * MySQL Query: UPDATE job_applications SET application_status = ? WHERE id = ?
     */
    @Transactional
    public JobApplicationDto updateApplicationStatus(Long id, JobApplication.ApplicationStatus status) {
        log.info("[JobApplicationService] Executing MySQL Query: UPDATE job_applications SET application_status = '{}' WHERE id = {}", status, id);

        JobApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));

        application.setApplicationStatus(status);
        JobApplication updated = applicationRepository.save(application);
        log.info("[JobApplicationService] Application status updated successfully");

        return JobApplicationDto.fromEntity(updated);
    }
}

