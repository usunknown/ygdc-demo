package com.ygdc.modules.submission.controller;

import com.ygdc.common.result.ApiResponse;
import com.ygdc.modules.submission.service.SubmissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/submissions")
@RequiredArgsConstructor
public class SubmissionController {

    private final SubmissionService submissionService;

    @PostMapping
    public ApiResponse<Void> submit(
            @RequestParam String title,
            @RequestParam String category,
            @RequestParam String abstractText,
            @RequestParam String keywords,
            @RequestParam(required = false, defaultValue = "") String spatialCoverage,
            @RequestParam(required = false, defaultValue = "") String temporalStart,
            @RequestParam(required = false, defaultValue = "") String temporalEnd,
            @RequestParam(required = false, defaultValue = "") String contactName,
            @RequestParam(required = false, defaultValue = "") String contactEmail,
            @RequestParam("files") List<MultipartFile> files,
            Authentication authentication) {
        Long userId = Long.valueOf(authentication.getPrincipal().toString());
        submissionService.submit(userId, title, category, abstractText, keywords,
                spatialCoverage, temporalStart, temporalEnd,
                contactName, contactEmail, files);
        return ApiResponse.ok();
    }
}
