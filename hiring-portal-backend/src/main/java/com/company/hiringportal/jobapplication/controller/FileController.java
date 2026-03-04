package com.company.hiringportal.jobapplication.controller;

import com.company.hiringportal.jobapplication.config.FileStorageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.InputStreamResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.nio.file.Path;

@Slf4j
@RestController
@RequestMapping("/uploads")
@RequiredArgsConstructor
@Tag(name = "File Management", description = "File download and viewing APIs")
public class FileController {

    private final FileStorageService fileStorageService;

    /**
     * Test endpoint to check file existence
     */
    @GetMapping("/test/{fileName:.+}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Test if file exists (Admin only)")
    public ResponseEntity<String> testFile(@PathVariable String fileName) {
        try {
            Path filePath = fileStorageService.getFileStorageLocation().resolve(fileName).normalize();
            File file = filePath.toFile();
            
            String response = String.format(
                "File: %s\nFull Path: %s\nExists: %s\nCan Read: %s\nSize: %d bytes\nIs File: %s",
                fileName,
                filePath.toAbsolutePath(),
                file.exists(),
                file.canRead(),
                file.length(),
                file.isFile()
            );
            
            log.info("[FileController] Test file result:\n{}", response);
            return ResponseEntity.ok(response);
        } catch (Exception ex) {
            log.error("[FileController] Error testing file: {}", fileName, ex);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error: " + ex.getMessage());
        }
    }

    @GetMapping("/view/{fileName:.+}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "View uploaded file inline in browser (Admin only)")
    public ResponseEntity<Resource> viewFile(@PathVariable String fileName) {
        try {
            log.info("[FileController] ========================================");
            log.info("[FileController] Request to VIEW file: {}", fileName);
            
            // Get file path
            Path filePath = fileStorageService.getFileStorageLocation().resolve(fileName).normalize();
            log.info("[FileController] Full file path: {}", filePath.toAbsolutePath());
            
            // Check if file exists
            File file = filePath.toFile();
            if (!file.exists()) {
                log.error("[FileController] File not found at path: {}", filePath.toAbsolutePath());
                return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
            }
            
            log.info("[FileController] File exists: {}, Size: {} bytes", file.exists(), file.length());
            
            // Determine content type
            String contentType = determineContentType(fileName);
            log.info("[FileController] Content type: {}", contentType);
            
            // Create input stream resource
            InputStreamResource resource = new InputStreamResource(new FileInputStream(file));
            
            log.info("[FileController] Successfully serving file for VIEW: {}", fileName);
            log.info("[FileController] ========================================");
            
            // Return file with INLINE disposition for viewing in browser
            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .contentLength(file.length())
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + fileName + "\"")
                    .header(HttpHeaders.CACHE_CONTROL, "no-cache, no-store, must-revalidate")
                    .header(HttpHeaders.PRAGMA, "no-cache")
                    .header(HttpHeaders.EXPIRES, "0")
                    .body(resource);
                    
        } catch (FileNotFoundException ex) {
            log.error("[FileController] File not found: {}", fileName, ex);
            log.error("[FileController] ========================================");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception ex) {
            log.error("[FileController] Error serving file: {}", fileName, ex);
            log.error("[FileController] ========================================");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/download/{fileName:.+}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Download uploaded file as attachment (Admin only)")
    public ResponseEntity<Resource> downloadFile(@PathVariable String fileName) {
        try {
            log.info("[FileController] ========================================");
            log.info("[FileController] Request to DOWNLOAD file: {}", fileName);
            
            // Get file path
            Path filePath = fileStorageService.getFileStorageLocation().resolve(fileName).normalize();
            log.info("[FileController] Full file path: {}", filePath.toAbsolutePath());
            
            // Check if file exists
            File file = filePath.toFile();
            if (!file.exists()) {
                log.error("[FileController] File not found at path: {}", filePath.toAbsolutePath());
                return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
            }
            
            log.info("[FileController] File exists: {}, Size: {} bytes", file.exists(), file.length());
            
            // Determine content type
            String contentType = determineContentType(fileName);
            log.info("[FileController] Content type: {}", contentType);
            
            // Create input stream resource
            InputStreamResource resource = new InputStreamResource(new FileInputStream(file));
            
            log.info("[FileController] Successfully serving file for DOWNLOAD: {}", fileName);
            log.info("[FileController] ========================================");
            
            // Return file with ATTACHMENT disposition to force download
            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .contentLength(file.length())
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + fileName + "\"")
                    .header(HttpHeaders.CACHE_CONTROL, "no-cache, no-store, must-revalidate")
                    .header(HttpHeaders.PRAGMA, "no-cache")
                    .header(HttpHeaders.EXPIRES, "0")
                    .body(resource);
                    
        } catch (FileNotFoundException ex) {
            log.error("[FileController] File not found: {}", fileName, ex);
            log.error("[FileController] ========================================");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception ex) {
            log.error("[FileController] Error serving file: {}", fileName, ex);
            log.error("[FileController] ========================================");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Helper method to determine content type based on file extension
     */
    private String determineContentType(String fileName) {
        String lowerCaseFileName = fileName.toLowerCase();
        if (lowerCaseFileName.endsWith(".pdf")) {
            return "application/pdf";
        } else if (lowerCaseFileName.endsWith(".doc")) {
            return "application/msword";
        } else if (lowerCaseFileName.endsWith(".docx")) {
            return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
        } else {
            return "application/octet-stream";
        }
    }
}
