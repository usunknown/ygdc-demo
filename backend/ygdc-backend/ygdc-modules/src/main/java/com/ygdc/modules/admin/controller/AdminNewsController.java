package com.ygdc.modules.admin.controller;

import com.ygdc.common.result.ApiResponse;
import com.ygdc.modules.news.entity.News;
import com.ygdc.modules.news.mapper.NewsMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/admin/news")
@RequiredArgsConstructor
public class AdminNewsController {

    private final NewsMapper mapper;

    @PostMapping
    public ApiResponse<News> create(@RequestBody News news) {
        news.setId(null);
        news.setCreatedAt(LocalDateTime.now());
        news.setUpdatedAt(LocalDateTime.now());
        mapper.insert(news);
        return ApiResponse.ok(news);
    }

    @PutMapping("/{id}")
    public ApiResponse<News> update(@PathVariable Long id, @RequestBody News news) {
        news.setId(id);
        news.setUpdatedAt(LocalDateTime.now());
        mapper.updateById(news);
        return ApiResponse.ok(news);
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        mapper.deleteById(id);
        return ApiResponse.ok();
    }
}
