package com.company.hiringportal.jobapplication.service;

import com.company.hiringportal.common.exception.ResourceNotFoundException;
import com.company.hiringportal.jobapplication.dto.CandidateSalaryDetailsDto;
import com.company.hiringportal.jobapplication.dto.CandidateSalaryDetailsRequest;
import com.company.hiringportal.jobapplication.dto.ReviewedApplicantDto;
import com.company.hiringportal.jobapplication.entity.CandidateSalaryDetails;
import com.company.hiringportal.jobapplication.entity.JobApplication;
import com.company.hiringportal.jobapplication.repository.CandidateSalaryDetailsRepository;
import com.company.hiringportal.jobapplication.repository.JobApplicationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.text.NumberFormat;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Service implementation for managing candidate salary details.
 * Converts separate salary amount and type into single formatted string.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class CandidateSalaryDetailsService implements ICandidateSalaryDetailsService {

    private final CandidateSalaryDetailsRepository salaryDetailsRepository;
    private final JobApplicationRepository jobApplicationRepository;

    @Override
    @Transactional
    public CandidateSalaryDetailsDto saveSalaryDetails(CandidateSalaryDetailsRequest request) {
        log.info("[Service] Saving salary details for application ID: {}", request.getApplicationId());

        // Validate that the job application exists
        JobApplication jobApplication = jobApplicationRepository.findById(request.getApplicationId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Job application not found with ID: " + request.getApplicationId()));

        // Check if salary details already exist for this application
        Optional<CandidateSalaryDetails> existingDetails = 
                salaryDetailsRepository.findByJobApplicationId(request.getApplicationId());

        CandidateSalaryDetails salaryDetails;
        if (existingDetails.isPresent()) {
            // Update existing record
            salaryDetails = existingDetails.get();
            log.info("[Service] Updating existing salary details for application ID: {}", request.getApplicationId());
        } else {
            // Create new record
            salaryDetails = new CandidateSalaryDetails();
            salaryDetails.setJobApplication(jobApplication);
            log.info("[Service] Creating new salary details for application ID: {}", request.getApplicationId());
        }

        // Format salary requirement as single string
        String formattedSalary = formatSalaryRequirement(request.getSalary(), request.getSalaryType());
        salaryDetails.setSalaryRequirement(formattedSalary);
        salaryDetails.setAskedByAdminId(request.getAskedByAdminId());
        salaryDetails.setInterviewDate(request.getInterviewDate());
        salaryDetails.setInterviewTimeSlot(request.getInterviewTimeSlot());

        CandidateSalaryDetails savedDetails = salaryDetailsRepository.save(salaryDetails);
        log.info("[Service] Successfully saved salary details with ID: {}", savedDetails.getId());

        return mapToDto(savedDetails);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<CandidateSalaryDetailsDto> getSalaryDetailsByApplicationId(Long applicationId) {
        log.info("[Service] Fetching salary details for application ID: {}", applicationId);
        return salaryDetailsRepository.findByJobApplicationId(applicationId)
                .map(this::mapToDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CandidateSalaryDetailsDto> getSalaryDetailsByAdminId(Long adminId) {
        log.info("[Service] Fetching salary details collected by admin ID: {}", adminId);
        return salaryDetailsRepository.findByAskedByAdminId(adminId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void deleteSalaryDetails(Long id) {
        log.info("[Service] Deleting salary details with ID: {}", id);
        if (!salaryDetailsRepository.existsById(id)) {
            throw new ResourceNotFoundException("Salary details not found with ID: " + id);
        }
        salaryDetailsRepository.deleteById(id);
        log.info("[Service] Successfully deleted salary details with ID: {}", id);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReviewedApplicantDto> getAllReviewedApplicants() {
        log.info("[Service] Fetching all reviewed applicants");
        List<CandidateSalaryDetails> allDetails = salaryDetailsRepository.findAll();
        return allDetails.stream()
                .map(this::mapToReviewedApplicantDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReviewedApplicantDto> getReviewedApplicantsByRole(String roleTitle) {
        log.info("[Service] Fetching reviewed applicants for role: {}", roleTitle);
        List<CandidateSalaryDetails> allDetails = salaryDetailsRepository.findAll();
        return allDetails.stream()
                .filter(detail -> detail.getJobApplication().getRoleApplied().equals(roleTitle))
                .map(this::mapToReviewedApplicantDto)
                .collect(Collectors.toList());
    }

    /**
     * Format salary amount and type into a single readable string.
     * Examples: "$50.00/hour", "$8,000.00/month", "$100,000.00/year"
     */
    private String formatSalaryRequirement(Double salary, String salaryType) {
        NumberFormat currencyFormat = NumberFormat.getCurrencyInstance(Locale.US);
        String formattedAmount = currencyFormat.format(salary);
        
        String suffix;
        switch (salaryType.toUpperCase()) {
            case "HOURLY":
                suffix = "/hour";
                break;
            case "MONTHLY":
                suffix = "/month";
                break;
            case "YEARLY":
                suffix = "/year";
                break;
            default:
                suffix = "";
        }
        
        return formattedAmount + suffix;
    }

    /**
     * Map entity to DTO.
     */
    private CandidateSalaryDetailsDto mapToDto(CandidateSalaryDetails entity) {
        CandidateSalaryDetailsDto dto = new CandidateSalaryDetailsDto();
        dto.setId(entity.getId());
        dto.setApplicationId(entity.getJobApplication().getId());
        dto.setSalaryRequirement(entity.getSalaryRequirement());
        dto.setAskedByAdminId(entity.getAskedByAdminId());
        dto.setInterviewDate(entity.getInterviewDate());
        dto.setInterviewTimeSlot(entity.getInterviewTimeSlot());
        dto.setCreatedAt(entity.getCreatedAt());
        return dto;
    }

    /**
     * Map entity to ReviewedApplicantDto.
     */
    private ReviewedApplicantDto mapToReviewedApplicantDto(CandidateSalaryDetails entity) {
        JobApplication application = entity.getJobApplication();
        ReviewedApplicantDto dto = new ReviewedApplicantDto();
        dto.setApplicationId(application.getId());
        dto.setFirstName(application.getFirstName());
        dto.setLastName(application.getLastName());
        dto.setEmail(application.getEmail());
        dto.setContact(application.getContact());
        dto.setRoleApplied(application.getRoleApplied());
        dto.setSalaryRequirement(entity.getSalaryRequirement());
        dto.setInterviewDate(entity.getInterviewDate());
        dto.setInterviewTimeSlot(entity.getInterviewTimeSlot());
        dto.setReviewedAt(entity.getCreatedAt());
        return dto;
    }
}
