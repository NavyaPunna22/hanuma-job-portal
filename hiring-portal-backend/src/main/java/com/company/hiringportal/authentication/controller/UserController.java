package com.company.hiringportal.authentication.controller;

import com.company.hiringportal.authentication.dto.UserDto;
import com.company.hiringportal.authentication.service.UserService;
import com.company.hiringportal.common.exception.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@Tag(name = "Users", description = "User Management APIs")
public class UserController {

    private final UserService userService;

    /**
     * GET /api/users - Fetch all users from MySQL users table
     * MySQL Query: SELECT * FROM users
     */
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get all users from database (Admin only)")
    public ResponseEntity<ApiResponse<List<UserDto>>> getAllUsers() {
        log.info("[UserController] GET /api/users - Fetching all users from MySQL database");
        List<UserDto> users = userService.getAllUsers();
        log.info("[UserController] Retrieved {} users from database", users.size());
        return ResponseEntity.ok(ApiResponse.success("Users retrieved successfully", users));
    }

    /**
     * GET /api/users/{id} - Fetch user by ID
     * MySQL Query: SELECT * FROM users WHERE id = ?
     */
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get user by ID (Admin only)")
    public ResponseEntity<ApiResponse<UserDto>> getUserById(@PathVariable Long id) {
        log.info("[UserController] GET /api/users/{} - Fetching user by ID from MySQL", id);
        UserDto user = userService.getUserById(id);
        log.info("[UserController] Retrieved user: {}", user.getEmail());
        return ResponseEntity.ok(ApiResponse.success("User retrieved successfully", user));
    }
}

