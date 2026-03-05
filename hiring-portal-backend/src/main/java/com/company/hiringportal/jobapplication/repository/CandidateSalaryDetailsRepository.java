package com.company.hiringportal.jobapplication.repository;

import com.company.hiringportal.jobapplication.entity.CandidateSalaryDetails;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository interface for CandidateSalaryDetails entity.
 * Provides CRUD operations and custom query methods.
 */
@Repository
public interface CandidateSalaryDetailsRepository extends JpaRepository<CandidateSalaryDetails, Long> {

    /**
     * Find salary details by job application ID.
     * @param applicationId The job application ID
     * @return Optional containing salary details if found
     */
    Optional<CandidateSalaryDetails> findByJobApplicationId(Long applicationId);

    /**
     * Check if salary details exist for a specific application.
     * @param applicationId The job application ID
     * @return true if exists, false otherwise
     */
    boolean existsByJobApplicationId(Long applicationId);

    /**
     * Find all salary details collected by a specific admin.
     * @param adminId The admin user ID
     * @return List of salary details
     */
    List<CandidateSalaryDetails> findByAskedByAdminId(Long adminId);

    /**
     * Count salary details collected by a specific admin.
     * @param adminId The admin user ID
     * @return Count of records
     */
    @Query("SELECT COUNT(s) FROM CandidateSalaryDetails s WHERE s.askedByAdminId = :adminId")
    Long countByAdminId(@Param("adminId") Long adminId);
}
