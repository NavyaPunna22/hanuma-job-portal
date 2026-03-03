package com.company.hiringportal.jobapplication.controller;

import com.company.hiringportal.common.exception.ApiResponse;
import com.company.hiringportal.jobapplication.dto.JobApplicationDto;
import com.company.hiringportal.jobapplication.dto.JobApplicationRequest;
import com.company.hiringportal.jobapplication.dto.UpdateStatusRequest;
import com.company.hiringportal.jobapplication.service.IJobApplicationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/**
 * REST Controller for Job Application endpoints.
 * Controllers do exactly 3 things: receive request, call service, return response.
 * ZERO business logic, ZERO try/catch blocks.
 */
@Slf4j
@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
@Tag(name = "Job Applications", description = "Job Application APIs")
public class JobApplicationController {

    private final IJobApplicationService applicationService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Submit job application (Authenticated users only)")
    public ResponseEntity<ApiResponse<JobApplicationDto>> createApplication(
            @Valid @RequestPart("application") JobApplicationRequest request,
            @RequestPart(value = "resume", required = false) MultipartFile resume) {
        log.info("[Controller] POST /api/applications - email={}", request.getEmail());
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Application submitted successfully", applicationService.createApplication(request, resume)));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get all applications (Admin only)")
    public ResponseEntity<ApiResponse<List<JobApplicationDto>>> getAllApplicationsSimple() {
        log.info("[Controller] GET /api/applications");
        return ResponseEntity.ok(ApiResponse.success("Applications retrieved successfully", applicationService.getAllApplicationsSimple()));
    }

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
        log.info("[Controller] GET /api/applications/admin - role={}, exp={}", roleApplied, yearsOfExperience);
        return ResponseEntity.ok(ApiResponse.success("Applications retrieved successfully",
                applicationService.getAllApplications(roleApplied, yearsOfExperience, page, size, sortBy, sortDir)));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get application by ID (Admin only)")
    public ResponseEntity<ApiResponse<JobApplicationDto>> getApplicationById(@PathVariable Long id) {
        log.info("[Controller] GET /api/applications/{}", id);
        return ResponseEntity.ok(ApiResponse.success("Application retrieved successfully", applicationService.getApplicationById(id)));
    }

    @PutMapping("/admin/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update application status (Admin only)")
    public ResponseEntity<ApiResponse<JobApplicationDto>> updateApplicationStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStatusRequest request) {
        log.info("[Controller] PUT /api/applications/admin/{}/status - status={}", id, request.getStatus());
        return ResponseEntity.ok(ApiResponse.success("Application status updated successfully",
                applicationService.updateApplicationStatus(id, request.getStatus())));
    }
}

