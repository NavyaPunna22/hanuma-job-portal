package com.company.hiringportal.jobapplication.controller;

import com.company.hiringportal.common.exception.ApiResponse;
import com.company.hiringportal.jobapplication.dto.CandidateSalaryDetailsDto;
import com.company.hiringportal.jobapplication.dto.CandidateSalaryDetailsRequest;
import com.company.hiringportal.jobapplication.dto.ReviewedApplicantDto;
import com.company.hiringportal.jobapplication.service.ICandidateSalaryDetailsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for Candidate Salary Details endpoints.
 * Admin-only endpoints for managing salary requirements collected from candidates.
 */
@Slf4j
@RestController
@RequestMapping("/api/salary-details")
@RequiredArgsConstructor
@Tag(name = "Candidate Salary Details", description = "APIs for managing candidate salary requirements")
public class CandidateSalaryDetailsController {

    private final ICandidateSalaryDetailsService salaryDetailsService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Save salary details for a candidate (Admin only)")
    public ResponseEntity<ApiResponse<CandidateSalaryDetailsDto>> saveSalaryDetails(
            @Valid @RequestBody CandidateSalaryDetailsRequest request) {
        log.info("[Controller] POST /api/salary-details - applicationId={}", request.getApplicationId());
        CandidateSalaryDetailsDto dto = salaryDetailsService.saveSalaryDetails(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Salary details saved successfully", dto));
    }

    @GetMapping("/application/{applicationId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get salary details by application ID (Admin only)")
    public ResponseEntity<ApiResponse<CandidateSalaryDetailsDto>> getSalaryDetailsByApplicationId(
            @PathVariable Long applicationId) {
        log.info("[Controller] GET /api/salary-details/application/{}", applicationId);
        return salaryDetailsService.getSalaryDetailsByApplicationId(applicationId)
                .map(dto -> ResponseEntity.ok(ApiResponse.success("Salary details retrieved successfully", dto)))
                .orElse(ResponseEntity.ok(ApiResponse.success("No salary details found", null)));
    }

    @GetMapping("/admin/{adminId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get all salary details collected by specific admin (Admin only)")
    public ResponseEntity<ApiResponse<List<CandidateSalaryDetailsDto>>> getSalaryDetailsByAdminId(
            @PathVariable Long adminId) {
        log.info("[Controller] GET /api/salary-details/admin/{}", adminId);
        List<CandidateSalaryDetailsDto> details = salaryDetailsService.getSalaryDetailsByAdminId(adminId);
        return ResponseEntity.ok(ApiResponse.success("Salary details retrieved successfully", details));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete salary details (Admin only)")
    public ResponseEntity<ApiResponse<Void>> deleteSalaryDetails(@PathVariable Long id) {
        log.info("[Controller] DELETE /api/salary-details/{}", id);
        salaryDetailsService.deleteSalaryDetails(id);
        return ResponseEntity.ok(ApiResponse.success("Salary details deleted successfully", null));
    }

    @GetMapping("/reviewed")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get all reviewed applicants (Admin only)")
    public ResponseEntity<ApiResponse<List<ReviewedApplicantDto>>> getAllReviewedApplicants() {
        log.info("[Controller] GET /api/salary-details/reviewed");
        List<ReviewedApplicantDto> applicants = salaryDetailsService.getAllReviewedApplicants();
        return ResponseEntity.ok(ApiResponse.success("Reviewed applicants retrieved successfully", applicants));
    }

    @GetMapping("/reviewed/role/{roleTitle}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get reviewed applicants by job role (Admin only)")
    public ResponseEntity<ApiResponse<List<ReviewedApplicantDto>>> getReviewedApplicantsByRole(
            @PathVariable String roleTitle) {
        log.info("[Controller] GET /api/salary-details/reviewed/role/{}", roleTitle);
        List<ReviewedApplicantDto> applicants = salaryDetailsService.getReviewedApplicantsByRole(roleTitle);
        return ResponseEntity.ok(ApiResponse.success("Reviewed applicants retrieved successfully", applicants));
    }
}
