package com.company.hiringportal.authentication.service;

import com.company.hiringportal.authentication.dto.AuthResponse;
import com.company.hiringportal.authentication.dto.LoginRequest;
import com.company.hiringportal.authentication.dto.RegisterRequest;
import com.company.hiringportal.authentication.dto.UserDto;

import java.util.List;

/**
 * Authentication Service Interface.
 * Defines the contract for authentication operations.
 */
public interface IAuthService {

    /**
     * Register a new user.
     * @param request Registration data
     * @return Authentication response with token and user data
     */
    AuthResponse register(RegisterRequest request);

    /**
     * Authenticate a user.
     * @param request Login credentials
     * @return Authentication response with token and user data
     */
    AuthResponse login(LoginRequest request);

    /**
     * Get all users (admin only).
     * @return List of all users
     */
    List<UserDto> getAllUsers();
}

