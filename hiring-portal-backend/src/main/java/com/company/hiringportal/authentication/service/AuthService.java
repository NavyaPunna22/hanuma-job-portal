package com.company.hiringportal.authentication.service;

import com.company.hiringportal.authentication.dto.AuthResponse;
import com.company.hiringportal.authentication.dto.LoginRequest;
import com.company.hiringportal.authentication.dto.RegisterRequest;
import com.company.hiringportal.authentication.dto.UserDto;
import com.company.hiringportal.authentication.entity.User;
import com.company.hiringportal.authentication.mapper.UserMapper;
import com.company.hiringportal.authentication.repository.UserRepository;
import com.company.hiringportal.authentication.security.JwtUtil;
import com.company.hiringportal.common.exception.DuplicateResourceException;
import com.company.hiringportal.common.exception.ErrorCode;
import com.company.hiringportal.common.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Authentication Service Implementation.
 * Implements IAuthService interface.
 * All business logic for authentication lives here.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService implements IAuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UserMapper userMapper;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        log.info("[AuthService] Registering new user with email: {}", request.getEmail());

        // Validate unique constraints
        validateUniqueEmail(request.getEmail());
        validateUniqueMobileNumber(request.getMobileNumber());

        // Map DTO to Entity using MapStruct
        User user = userMapper.toEntity(request);

        // Set encoded password (not handled by mapper for security)
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        User savedUser = userRepository.save(user);
        log.info("[AuthService] User registered successfully with id: {}", savedUser.getId());

        // Authenticate and generate token
        String token = authenticateAndGenerateToken(request.getEmail(), request.getPassword());

        return new AuthResponse(token, userMapper.toDto(savedUser));
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        log.info("[AuthService] User login attempt with email: {}", request.getEmail());

        String token = authenticateAndGenerateToken(request.getEmail(), request.getPassword());

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException(ErrorCode.USER_NOT_FOUND, "User not found"));

        log.info("[AuthService] User logged in successfully: {}", user.getEmail());
        return new AuthResponse(token, userMapper.toDto(user));
    }

    @Override
    public List<UserDto> getAllUsers() {
        log.info("[AuthService] Fetching all users");
        return userRepository.findAll().stream()
                .map(userMapper::toDto)
                .collect(Collectors.toList());
    }


    private void validateUniqueEmail(String email) {
        if (userRepository.existsByEmail(email)) {
            throw new DuplicateResourceException(ErrorCode.EMAIL_ALREADY_EXISTS, "Email already exists");
        }
    }

    private void validateUniqueMobileNumber(String mobileNumber) {
        if (userRepository.existsByMobileNumber(mobileNumber)) {
            throw new DuplicateResourceException(ErrorCode.MOBILE_ALREADY_EXISTS, "Mobile number already exists");
        }
    }

    private String authenticateAndGenerateToken(String email, String password) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, password)
        );
        return jwtUtil.generateToken(authentication);
    }
}

