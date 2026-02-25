package com.company.hiringportal.authentication.service;

import com.company.hiringportal.authentication.dto.UserDto;
import com.company.hiringportal.authentication.entity.User;
import com.company.hiringportal.authentication.repository.UserRepository;
import com.company.hiringportal.common.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    /**
     * Get all users from MySQL database
     * MySQL Query executed: SELECT * FROM users
     */
    public List<UserDto> getAllUsers() {
        log.info("[UserService] Executing MySQL Query: SELECT * FROM users");
        List<User> users = userRepository.findAll();
        log.info("[UserService] Query returned {} rows from users table", users.size());

        // Log each user for debugging
        users.forEach(user -> log.debug("[UserService] User found: id={}, email={}, role={}",
            user.getId(), user.getEmail(), user.getRole()));

        return users.stream()
                .map(UserDto::fromEntity)
                .collect(Collectors.toList());
    }

    /**
     * Get user by ID from MySQL database
     * MySQL Query executed: SELECT * FROM users WHERE id = ?
     */
    public UserDto getUserById(Long id) {
        log.info("[UserService] Executing MySQL Query: SELECT * FROM users WHERE id = {}", id);
        User user = userRepository.findById(id)
                .orElseThrow(() -> {
                    log.error("[UserService] User not found with id: {}", id);
                    return new ResourceNotFoundException("User not found with id: " + id);
                });
        log.info("[UserService] Found user: email={}", user.getEmail());
        return UserDto.fromEntity(user);
    }
}

