package com.company.hiringportal.jobapplication.mapper;

import com.company.hiringportal.jobapplication.dto.JobApplicationDto;
import com.company.hiringportal.jobapplication.dto.JobApplicationRequest;
import com.company.hiringportal.jobapplication.entity.JobApplication;
import org.mapstruct.*;

import java.util.List;

/**
 * MapStruct mapper for JobApplication entity and DTOs.
 * Automatically generates implementation at compile time.
 */
@Mapper(componentModel = "spring")
public interface JobApplicationMapper {

    /**
     * Map JobApplicationRequest DTO to JobApplication entity.
     * Resume file path is set separately in service.
     */
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "mobileNumber", ignore = true)
    @Mapping(target = "resumeFilePath", ignore = true) // Set in service after file upload
    @Mapping(target = "applicationStatus", ignore = true) // Default in entity
    @Mapping(target = "appliedAt", ignore = true) // Auto-generated
    JobApplication toEntity(JobApplicationRequest request);

    /**
     * Map JobApplication entity to JobApplicationDto.
     */
    @Mapping(target = "applicationStatus", expression = "java(entity.getApplicationStatus() != null ? entity.getApplicationStatus().name() : \"SUBMITTED\")")
    JobApplicationDto toDto(JobApplication entity);

    /**
     * Map list of entities to list of DTOs.
     */
    List<JobApplicationDto> toDtoList(List<JobApplication> entities);

    /**
     * Update existing JobApplication entity from request.
     */
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "mobileNumber", ignore = true)
    @Mapping(target = "resumeFilePath", ignore = true)
    @Mapping(target = "applicationStatus", ignore = true)
    @Mapping(target = "appliedAt", ignore = true)
    void updateEntityFromRequest(JobApplicationRequest request, @MappingTarget JobApplication entity);
}

