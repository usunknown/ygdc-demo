package com.ygdc.modules.file.service.impl;

import com.ygdc.common.exception.BusinessException;
import com.ygdc.modules.file.service.FileService;
import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnBean;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Slf4j
@Service
public class FileServiceImpl implements FileService {

    private final MinioClient minioClient;

    @Value("${minio.bucket:ygdc}")
    private String bucket;

    @Value("${minio.enabled:false}")
    private boolean minioEnabled;

    @Value("${file.upload-dir:./uploads}")
    private String uploadDir;

    /**
     * MinioClient may not be available (no MinIO running).
     * Spring autowires this by injecting null if the bean is missing.
     */
    public FileServiceImpl(@org.springframework.beans.factory.annotation.Autowired(required = false) MinioClient minioClient) {
        this.minioClient = minioClient;
    }

    @Override
    public String upload(MultipartFile file) {
        String objectName = "submissions/" + UUID.randomUUID() + "_" + file.getOriginalFilename();

        if (minioEnabled && minioClient != null) {
            return uploadToMinio(file, objectName);
        }
        return uploadToLocal(file, objectName);
    }

    private String uploadToMinio(MultipartFile file, String objectName) {
        try {
            minioClient.putObject(PutObjectArgs.builder()
                    .bucket(bucket)
                    .object(objectName)
                    .stream(file.getInputStream(), file.getSize(), -1)
                    .contentType(file.getContentType())
                    .build());
            log.info("File uploaded to MinIO: {}", objectName);
            return objectName;
        } catch (Exception e) {
            log.error("MinIO upload failed, falling back to local", e);
            return uploadToLocal(file, objectName);
        }
    }

    private String uploadToLocal(MultipartFile file, String objectName) {
        try {
            Path dir = Path.of(uploadDir, "submissions");
            Files.createDirectories(dir);
            Path target = dir.resolve(UUID.randomUUID() + "_" + file.getOriginalFilename());
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
            log.info("File saved locally: {}", target);
            return "local:" + target.toString();
        } catch (IOException e) {
            log.error("Local file save failed", e);
            throw new BusinessException("文件上传失败");
        }
    }

    @Override
    public String getUrl(String path) {
        if (path.startsWith("local:")) {
            return "/api/files/" + path.substring(6);
        }
        return "/api/files/" + path;
    }
}
