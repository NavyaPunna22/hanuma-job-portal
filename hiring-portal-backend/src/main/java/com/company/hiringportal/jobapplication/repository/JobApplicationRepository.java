package com.company.hiringportal.jobapplication.repository;

import com.company.hiringportal.jobapplication.entity.JobApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {

    boolean existsByEmail(String email);

    // Removed experience filter as it's now stored as formatted string "X years Y months"
}

