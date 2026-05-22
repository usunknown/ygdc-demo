package com.ygdc.modules.submission.service.impl;

import com.ygdc.modules.file.service.FileService;
import com.ygdc.modules.submission.entity.Submission;
import com.ygdc.modules.submission.mapper.SubmissionMapper;
import com.ygdc.modules.submission.service.SubmissionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class SubmissionServiceImpl implements SubmissionService {

    private final SubmissionMapper submissionMapper;
    private final FileService fileService;

    @Override
    @Transactional
    public void submit(Long userId,
                       String title,
                       String category,
                       String abstractText,
                       String keywords,
                       String spatialCoverage,
                       String temporalStart,
                       String temporalEnd,
                       String contactName,
                       String contactEmail,
                       List<MultipartFile> files) {
        Submission submission = new Submission();
        submission.setUserId(userId);
        submission.setTitle(title);
        // category name → resolve to id
        submission.setAbstractText(abstractText);
        submission.setKeywords(keywords);
        submission.setSpatialCoverage(spatialCoverage);
        submission.setTemporalStart(temporalStart != null && !temporalStart.isEmpty()
                ? java.time.LocalDate.parse(temporalStart) : null);
        submission.setTemporalEnd(temporalEnd != null && !temporalEnd.isEmpty()
                ? java.time.LocalDate.parse(temporalEnd) : null);
        submission.setContactName(contactName);
        submission.setContactEmail(contactEmail);
        submission.setStatus("PENDING");
        submissionMapper.insert(submission);

        for (MultipartFile file : files) {
            if (!file.isEmpty()) {
                String path = fileService.upload(file);
                log.info("Uploaded file {} -> {}", file.getOriginalFilename(), path);
            }
        }
    }
}
