package com.company.hiringportal.jobapplication.service;

import com.company.hiringportal.jobapplication.dto.CandidateSalaryDetailsDto;
import com.company.hiringportal.jobapplication.dto.CandidateSalaryDetailsRequest;
import com.company.hiringportal.jobapplication.dto.ReviewedApplicantDto;

import java.util.List;
import java.util.Optional;

/**
 * Service interface for managing candidate salary details.
 */
public interface ICandidateSalaryDetailsService {

    /**
     * Create or update salary details for a candidate.
     * @param request The salary details request
     * @return The created/updated salary details DTO
     */
    CandidateSalaryDetailsDto saveSalaryDetails(CandidateSalaryDetailsRequest request);

    /**
     * Get salary details by application ID.
     * @param applicationId The job application ID
     * @return Optional containing salary details if found
     */
    Optional<CandidateSalaryDetailsDto> getSalaryDetailsByApplicationId(Long applicationId);

    /**
     * Get all salary details collected by a specific admin.
     * @param adminId The admin user ID
     * @return List of salary details
     */
    List<CandidateSalaryDetailsDto> getSalaryDetailsByAdminId(Long adminId);

    /**
     * Delete salary details by ID.
     * @param id The salary details ID
     */
    void deleteSalaryDetails(Long id);

    /**
     * Get all reviewed applicants (candidates with salary details).
     * @return List of reviewed applicants
     */
    List<ReviewedApplicantDto> getAllReviewedApplicants();

    /**
     * Get reviewed applicants by job role.
     * @param roleTitle The job role title
     * @return List of reviewed applicants for the role
     */
    List<ReviewedApplicantDto> getReviewedApplicantsByRole(String roleTitle);
}
