package com.company.hiringportal.jobapplication.config;

import com.company.hiringportal.common.exception.BadRequestException;
import com.company.hiringportal.common.exception.ErrorCode;
import com.company.hiringportal.jobapplication.service.IFileStorageService;
import lombok.Getter;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;

/**
 * File Storage Service Implementation.
 * Handles file upload and storage operations.
 */
@Slf4j
@Service
@Getter
public class FileStorageService implements IFileStorageService {

    private final Path fileStorageLocation;
    private final List<String> allowedExtensions;
    private final long maxFileSize;

    public FileStorageService(
            @Value("${file.upload-dir}") String uploadDir,
            @Value("${file.allowed-extensions:pdf,doc,docx}") String allowedExtensionsConfig,
            @Value("${file.max-size:5242880}") long maxFileSize) {

        this.fileStorageLocation = Paths.get(uploadDir).toAbsolutePath().normalize();
        this.allowedExtensions = Arrays.asList(allowedExtensionsConfig.split(","));
        this.maxFileSize = maxFileSize;

        try {
            Files.createDirectories(this.fileStorageLocation);
            log.info("[FileStorage] Upload directory initialized: {}", this.fileStorageLocation);
        } catch (Exception ex) {
            throw new RuntimeException("Could not create upload directory", ex);
        }
    }

    @Override
    public String storeFile(MultipartFile file) {
        validateFile(file);

        String originalFilename = file.getOriginalFilename();
        String fileExtension = getFileExtension(originalFilename);
        String newFilename = UUID.randomUUID().toString() + "." + fileExtension;

        try {
            Path targetLocation = this.fileStorageLocation.resolve(newFilename);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
            log.info("[FileStorage] File stored successfully: {}", newFilename);
            return newFilename;
        } catch (IOException ex) {
            log.error("[FileStorage] Failed to store file: {}", ex.getMessage());
            throw new BadRequestException(ErrorCode.FILE_STORAGE_ERROR, "Could not store file. Please try again!");
        }
    }

    @Override
    public void deleteFile(String filePath) {
        try {
            Path targetLocation = this.fileStorageLocation.resolve(filePath);
            Files.deleteIfExists(targetLocation);
            log.info("[FileStorage] File deleted: {}", filePath);
        } catch (IOException ex) {
            log.error("[FileStorage] Failed to delete file: {}", ex.getMessage());
        }
    }

    private void validateFile(MultipartFile file) {
        if (file.isEmpty()) {
            throw new BadRequestException(ErrorCode.RESUME_REQUIRED, "File is empty");
        }

        if (file.getSize() > maxFileSize) {
            throw new BadRequestException(ErrorCode.FILE_TOO_LARGE,
                    "File size exceeds maximum limit of " + (maxFileSize / 1024 / 1024) + "MB");
        }

        String filename = file.getOriginalFilename();
        String extension = getFileExtension(filename);

        if (!allowedExtensions.contains(extension.toLowerCase())) {
            throw new BadRequestException(ErrorCode.INVALID_INPUT,
                    "Only " + String.join(", ", allowedExtensions).toUpperCase() + " files are allowed");
        }
    }

    private String getFileExtension(String filename) {
        if (filename == null || !filename.contains(".")) {
            throw new BadRequestException(ErrorCode.INVALID_INPUT, "Invalid file name");
        }
        return filename.substring(filename.lastIndexOf(".") + 1);
    }
}

