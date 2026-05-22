package com.ygdc.modules.news.controller;

import com.ygdc.common.result.ApiResponse;
import com.ygdc.modules.news.entity.News;
import com.ygdc.modules.news.service.NewsService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/news")
@RequiredArgsConstructor
public class NewsController {

    private final NewsService newsService;

    @GetMapping
    public ApiResponse<Map<String, Object>> getList(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "12") int pageSize,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String keyword) {
        var result = newsService.getList(page, pageSize, category, keyword);
        return ApiResponse.ok(Map.of(
            "list", result.getRecords(),
            "total", result.getTotal(),
            "page", result.getCurrent(),
            "pageSize", result.getSize()
        ));
    }

    @GetMapping("/detail/{id}")
    public ApiResponse<News> getDetail(@PathVariable Long id) {
        return ApiResponse.ok(newsService.getDetail(id));
    }
}
