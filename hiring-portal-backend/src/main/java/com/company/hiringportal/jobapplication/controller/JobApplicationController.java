package com.company.hiringportal.jobapplication.controller;

import com.company.hiringportal.common.exception.ApiResponse;
import com.company.hiringportal.jobapplication.dto.JobApplicationDto;
import com.company.hiringportal.jobapplication.dto.JobApplicationRequest;
import com.company.hiringportal.jobapplication.service.JobApplicationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
@Tag(name = "Job Applications", description = "Job Application APIs")
public class JobApplicationController {

    private final JobApplicationService applicationService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Submit job application (Authenticated users only)")
    public ResponseEntity<ApiResponse<JobApplicationDto>> createApplication(
            @Valid @RequestPart("application") JobApplicationRequest request,
            @RequestPart("resume") MultipartFile resume) {

        JobApplicationDto application = applicationService.createApplication(request, resume);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Application submitted successfully", application));
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get all applications with filters (Admin only)")
    public ResponseEntity<ApiResponse<Page<JobApplicationDto>>> getAllApplications(
            @RequestParam(required = false) String roleApplied,
            @RequestParam(required = false) Integer yearsOfExperience,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "DESC") String sortDir) {

        Sort sort = sortDir.equalsIgnoreCase("ASC") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<JobApplicationDto> applications = applicationService.getAllApplications(
                roleApplied, yearsOfExperience, pageable);

        return ResponseEntity.ok(ApiResponse.success("Applications retrieved successfully", applications));
    }
}

