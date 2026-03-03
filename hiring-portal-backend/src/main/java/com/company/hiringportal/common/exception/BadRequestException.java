package com.company.hiringportal.common.exception;

/**
 * Exception thrown for bad request errors (400).
 */
public class BadRequestException extends BaseException {

    public BadRequestException(String message) {
        super(ErrorCode.INVALID_INPUT, message);
    }

    public BadRequestException(ErrorCode errorCode) {
        super(errorCode);
    }

    public BadRequestException(ErrorCode errorCode, String message) {
        super(errorCode, message);
    }
}
