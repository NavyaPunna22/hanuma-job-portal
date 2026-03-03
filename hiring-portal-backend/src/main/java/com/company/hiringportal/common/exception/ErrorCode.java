package com.company.hiringportal.common.exception;

/**
 * Centralized error codes for the entire application.
 */
public enum ErrorCode {

    // Authentication errors (401)
    INVALID_CREDENTIALS("AUTH_001", "Invalid credentials"),
    TOKEN_EXPIRED("AUTH_002", "Token has expired"),
    TOKEN_INVALID("AUTH_003", "Invalid token"),

    // Authorization errors (403)
    ACCESS_DENIED("AUTH_004", "Access denied"),
    INSUFFICIENT_PERMISSIONS("AUTH_005", "Insufficient permissions"),

    // Validation errors (400)
    VALIDATION_FAILED("VAL_001", "Validation failed"),
    INVALID_INPUT("VAL_002", "Invalid input"),
    CONSENT_REQUIRED("VAL_003", "Consent is required"),
    RESUME_REQUIRED("VAL_004", "Resume file is required"),
    FILE_TOO_LARGE("VAL_005", "File size exceeds maximum limit"),

    // Resource errors (404)
    RESOURCE_NOT_FOUND("RES_001", "Resource not found"),
    USER_NOT_FOUND("RES_002", "User not found"),
    APPLICATION_NOT_FOUND("RES_003", "Application not found"),

    // Conflict errors (409)
    DUPLICATE_RESOURCE("CON_001", "Resource already exists"),
    EMAIL_ALREADY_EXISTS("CON_002", "Email already exists"),
    MOBILE_ALREADY_EXISTS("CON_003", "Mobile number already exists"),

    // Server errors (500)
    INTERNAL_ERROR("SRV_001", "An unexpected error occurred"),
    FILE_STORAGE_ERROR("SRV_002", "Failed to store file");

    private final String code;
    private final String defaultMessage;

    ErrorCode(String code, String defaultMessage) {
        this.code = code;
        this.defaultMessage = defaultMessage;
    }

    public String getCode() {
        return code;
    }

    public String getDefaultMessage() {
        return defaultMessage;
    }
}
