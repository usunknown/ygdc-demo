package com.ygdc.modules.file.service;

import org.springframework.web.multipart.MultipartFile;

public interface FileService {
    String upload(MultipartFile file);

    String getUrl(String path);
}
