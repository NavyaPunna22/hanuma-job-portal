package com.company.hiringportal.jobapplication.service;

import org.springframework.web.multipart.MultipartFile;

/**
 * File Storage Service Interface.
 */
public interface IFileStorageService {

    /**
     * Store a file and return its path.
     */
    String storeFile(MultipartFile file);

    /**
     * Delete a file.
     */
    void deleteFile(String filePath);
}
