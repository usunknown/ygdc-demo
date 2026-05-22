package com.ygdc.modules.submission.service;

import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface SubmissionService {
    void submit(Long userId,
                String title,
                String category,
                String abstractText,
                String keywords,
                String spatialCoverage,
                String temporalStart,
                String temporalEnd,
                String contactName,
                String contactEmail,
                List<MultipartFile> files);
}
