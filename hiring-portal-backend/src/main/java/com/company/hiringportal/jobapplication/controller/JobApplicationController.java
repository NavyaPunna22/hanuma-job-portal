package com.company.hiringportal.jobapplication.controller;

import com.company.hiringportal.common.exception.ApiResponse;
import com.company.hiringportal.jobapplication.dto.JobApplicationDto;
import com.company.hiringportal.jobapplication.dto.JobApplicationRequest;
import com.company.hiringportal.jobapplication.dto.UpdateStatusRequest;
import com.company.hiringportal.jobapplication.service.JobApplicationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
@Validated
@Tag(name = "Job Applications", description = "Job Application APIs")
public class JobApplicationController {

    private final JobApplicationService applicationService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Submit job application (Authenticated users only)")
    public ResponseEntity<ApiResponse<JobApplicationDto>> createApplication(
            @RequestParam("fullName") @NotBlank(message = "Full name is required") String fullName,
            @RequestParam("email") @NotBlank(message = "Email is required") @Email(message = "Invalid email format") String email,
            @RequestParam("phoneNumber") @NotBlank(message = "Phone number is required") @Pattern(regexp = "^[0-9]{10,15}$", message = "Phone number must be between 10 and 15 digits") String phoneNumber,
            @RequestParam("roleApplied") @NotBlank(message = "Role is required") String roleApplied,
            @RequestParam("yearsOfExperience") @NotNull(message = "Years of experience is required") @Min(value = 0, message = "Years of experience cannot be negative") Integer yearsOfExperience,
            @RequestParam("address") @NotBlank(message = "Address is required") String address,
            @RequestParam("consentAccepted") @NotNull(message = "You must accept consent before submitting") Boolean consentAccepted,
            @RequestPart("resume") MultipartFile resume) {
        
        log.info("[JobApplicationController] POST /api/applications - Creating new application");
        
        // Validate consent is explicitly true
        if (!Boolean.TRUE.equals(consentAccepted)) {
            throw new com.company.hiringportal.common.exception.BadRequestException("You must accept consent before submitting");
        }
        
        // Create request object from form data
        JobApplicationRequest request = new JobApplicationRequest();
        request.setFullName(fullName);
        request.setEmail(email);
        request.setPhoneNumber(phoneNumber);
        request.setRoleApplied(roleApplied);
        request.setYearsOfExperience(yearsOfExperience);
        request.setAddress(address);
        request.setConsentAccepted(consentAccepted);
        
        JobApplicationDto application = applicationService.createApplication(request, resume);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Application submitted successfully", application));
    }

    /**
     * GET /api/applications - Fetch all applications from MySQL job_applications table (simple)
     * MySQL Query: SELECT * FROM job_applications
     */
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get all applications from database (Admin only)")
    public ResponseEntity<ApiResponse<List<JobApplicationDto>>> getAllApplicationsSimple() {
        log.info("[JobApplicationController] GET /api/applications - Fetching all applications from MySQL database");
        List<JobApplicationDto> applications = applicationService.getAllApplicationsSimple();
        log.info("[JobApplicationController] Retrieved {} applications from database", applications.size());
        return ResponseEntity.ok(ApiResponse.success("Applications retrieved successfully", applications));
    }

    /**
     * GET /api/applications/admin - Fetch all applications with pagination/filters
     * MySQL Query: SELECT * FROM job_applications WHERE role_applied = ? AND years_of_experience >= ? LIMIT ? OFFSET ?
     */
    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get all applications with filters (Admin only)")
    public ResponseEntity<ApiResponse<Page<JobApplicationDto>>> getAllApplications(
            @RequestParam(required = false) String roleApplied,
            @RequestParam(required = false) Integer yearsOfExperience,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "100") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "DESC") String sortDir) {

        log.info("[JobApplicationController] GET /api/applications/admin - Fetching applications with filters");
        log.info("[JobApplicationController] Filters: roleApplied={}, yearsOfExperience={}, page={}, size={}",
            roleApplied, yearsOfExperience, page, size);

        Sort sort = sortDir.equalsIgnoreCase("ASC") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<JobApplicationDto> applications = applicationService.getAllApplications(
                roleApplied, yearsOfExperience, pageable);

        log.info("[JobApplicationController] Retrieved {} applications from database", applications.getTotalElements());
        return ResponseEntity.ok(ApiResponse.success("Applications retrieved successfully", applications));
    }

    /**
     * GET /api/applications/{id} - Fetch application by ID
     * MySQL Query: SELECT * FROM job_applications WHERE id = ?
     */
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get application by ID (Admin only)")
    public ResponseEntity<ApiResponse<JobApplicationDto>> getApplicationById(@PathVariable Long id) {
        log.info("[JobApplicationController] GET /api/applications/{} - Fetching application by ID", id);
        JobApplicationDto application = applicationService.getApplicationById(id);
        return ResponseEntity.ok(ApiResponse.success("Application retrieved successfully", application));
    }

    /**
     * PUT /api/applications/admin/{id}/status - Update application status
     * MySQL Query: UPDATE job_applications SET application_status = ? WHERE id = ?
     */
    @PutMapping("/admin/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update application status (Admin only)")
    public ResponseEntity<ApiResponse<JobApplicationDto>> updateApplicationStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStatusRequest request) {
        log.info("[JobApplicationController] PUT /api/applications/admin/{}/status - Updating status to {}", id, request.getStatus());
        JobApplicationDto application = applicationService.updateApplicationStatus(id, request.getStatus());
        return ResponseEntity.ok(ApiResponse.success("Application status updated successfully", application));
    }
}

