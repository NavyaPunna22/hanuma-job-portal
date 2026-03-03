package com.company.hiringportal.authentication.dto;

import com.company.hiringportal.authentication.entity.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO for User responses.
 * Mapping handled by MapStruct (UserMapper).
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDto {
    private Long id;
    private String fullName;
    private String email;
    private String mobileNumber;
    private String role;
    private LocalDateTime createdAt;

    /**
     * Convert User entity to UserDto.
     * Used by services that don't use MapStruct.
     */
    public static UserDto fromEntity(User user) {
        return new UserDto(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getMobileNumber(),
                user.getRole() != null ? user.getRole().name() : null,
                user.getCreatedAt()
        );
    }
}
