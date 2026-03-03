package com.company.hiringportal.authentication.mapper;

import com.company.hiringportal.authentication.dto.RegisterRequest;
import com.company.hiringportal.authentication.dto.UserDto;
import com.company.hiringportal.authentication.entity.User;
import org.mapstruct.*;

/**
 * MapStruct mapper for User entity and DTOs.
 * Automatically generates implementation at compile time.
 */
@Mapper(componentModel = "spring")
public interface UserMapper {

    /**
     * Map RegisterRequest DTO to User entity.
     * Password encoding is handled in service layer.
     */
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "password", ignore = true) // Password encoded in service
    @Mapping(target = "role", expression = "java(com.company.hiringportal.authentication.entity.User.Role.USER)")
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    User toEntity(RegisterRequest request);

    /**
     * Map User entity to UserDto.
     */
    @Mapping(target = "role", expression = "java(user.getRole().name())")
    UserDto toDto(User user);

    /**
     * Update existing User entity from RegisterRequest.
     */
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "password", ignore = true)
    @Mapping(target = "role", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateEntityFromRequest(RegisterRequest request, @MappingTarget User user);
}

