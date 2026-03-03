package com.company.hiringportal.jobapplication.service;

import com.company.hiringportal.common.exception.BadRequestException;
import com.company.hiringportal.common.exception.ErrorCode;
import com.company.hiringportal.common.exception.ResourceNotFoundException;
import com.company.hiringportal.jobapplication.dto.JobApplicationDto;
import com.company.hiringportal.jobapplication.dto.JobApplicationRequest;
import com.company.hiringportal.jobapplication.entity.JobApplication;
import com.company.hiringportal.jobapplication.mapper.JobApplicationMapper;
import com.company.hiringportal.jobapplication.repository.JobApplicationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/**
 * Job Application Service Implementation.
 * Implements IJobApplicationService interface.
 * All business logic for job applications lives here.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class JobApplicationService implements IJobApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final IFileStorageService fileStorageService;
    private final JobApplicationMapper applicationMapper;

    @Override
    @Transactional
    public JobApplicationDto createApplication(JobApplicationRequest request, MultipartFile resumeFile) {
        log.info("[Service] Creating job application for email: {}", request.getEmail());

        // Business validations
        validateConsent(request.getConsentAccepted());
        validateResumeFile(resumeFile);

        // Store resume file
        String resumeFilePath = fileStorageService.storeFile(resumeFile);

        // Map DTO to Entity using MapStruct
        JobApplication application = applicationMapper.toEntity(request);

        // Set resume file path (not handled by mapper)
        application.setResumeFilePath(resumeFilePath);

        // Save and return
        JobApplication savedApplication = applicationRepository.save(application);
        log.info("[Service] Job application created successfully with id: {}", savedApplication.getId());

        return applicationMapper.toDto(savedApplication);
    }

    @Override
    public List<JobApplicationDto> getAllApplicationsSimple() {
        log.info("[Service] Fetching all applications");

        List<JobApplication> applications = applicationRepository.findAll();
        log.info("[Service] Found {} applications", applications.size());

        return applicationMapper.toDtoList(applications);
    }

    @Override
    public Page<JobApplicationDto> getAllApplications(String roleApplied, Integer yearsOfExperience,
                                                       int page, int size, String sortBy, String sortDir) {
        log.info("[Service] Fetching applications with filters - role={}, exp={}, page={}, size={}",
                roleApplied, yearsOfExperience, page, size);

        Pageable pageable = buildPageable(page, size, sortBy, sortDir);

        Page<JobApplication> applications = applicationRepository.findByFilters(roleApplied, yearsOfExperience, pageable);
        log.info("[Service] Found {} applications (page {} of {})",
                applications.getContent().size(), applications.getNumber(), applications.getTotalPages());

        return applications.map(applicationMapper::toDto);
    }

    @Override
    public JobApplicationDto getApplicationById(Long id) {
        log.info("[Service] Fetching application with id: {}", id);

        JobApplication application = findApplicationById(id);

        return applicationMapper.toDto(application);
    }

    @Override
    @Transactional
    public JobApplicationDto updateApplicationStatus(Long id, JobApplication.ApplicationStatus status) {
        log.info("[Service] Updating application {} status to {}", id, status);

        JobApplication application = findApplicationById(id);
        application.setApplicationStatus(status);

        JobApplication updated = applicationRepository.save(application);
        log.info("[Service] Application status updated successfully");

        return applicationMapper.toDto(updated);
    }

    // ==================== Private Helper Methods ====================

    private void validateConsent(Boolean consentAccepted) {
        if (!Boolean.TRUE.equals(consentAccepted)) {
            throw new BadRequestException(ErrorCode.CONSENT_REQUIRED, "You must accept consent before submitting");
        }
    }

    private void validateResumeFile(MultipartFile resumeFile) {
        if (resumeFile == null || resumeFile.isEmpty()) {
            throw new BadRequestException(ErrorCode.RESUME_REQUIRED, "Resume file is required");
        }
    }

    private JobApplication findApplicationById(Long id) {
        return applicationRepository.findById(id)
                .orElseThrow(() -> {
                    log.error("[Service] Application not found with id: {}", id);
                    return new ResourceNotFoundException(ErrorCode.APPLICATION_NOT_FOUND, "Application not found with id: " + id);
                });
    }

    private Pageable buildPageable(int page, int size, String sortBy, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase("ASC")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();
        return PageRequest.of(page, size, sort);
    }
}
