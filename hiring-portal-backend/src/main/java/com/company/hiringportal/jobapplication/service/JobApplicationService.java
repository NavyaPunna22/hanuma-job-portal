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

@Slf4j
@Service
@RequiredArgsConstructor
public class JobApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final FileStorageService fileStorageService;

    @Transactional
    public JobApplicationDto createApplication(JobApplicationRequest request, MultipartFile resumeFile) {
        log.info("Creating job application for email: {}", request.getEmail());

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
        application.setResumeFilePath(resumeFilePath);

        JobApplication savedApplication = applicationRepository.save(application);
        log.info("Job application created successfully with id: {}", savedApplication.getId());

        return JobApplicationDto.fromEntity(savedApplication);
    }

    public Page<JobApplicationDto> getAllApplications(String roleApplied, Integer yearsOfExperience, Pageable pageable) {
        log.info("Fetching applications with filters - role: {}, experience: {}", roleApplied, yearsOfExperience);

        Page<JobApplication> applications = applicationRepository.findByFilters(roleApplied, yearsOfExperience, pageable);
        return applications.map(JobApplicationDto::fromEntity);
    }
}

