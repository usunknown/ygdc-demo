package com.ygdc.modules.dataproduct.controller;

import com.ygdc.common.result.ApiResponse;
import com.ygdc.modules.dataproduct.entity.Category;
import com.ygdc.modules.dataproduct.entity.DataProduct;
import com.ygdc.modules.dataproduct.service.DataProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
public class DataProductController {

    private final DataProductService dataProductService;

    @GetMapping("/api/data-products")
    public ApiResponse<Map<String, Object>> getList(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "12") int pageSize,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String category,
            @RequestParam(required = false, defaultValue = "latest") String sortBy) {
        var result = dataProductService.getList(page, pageSize, keyword, category, sortBy);
        return ApiResponse.ok(Map.of(
            "list", result.getRecords(),
            "total", result.getTotal(),
            "page", result.getCurrent(),
            "pageSize", result.getSize()
        ));
    }

    @GetMapping("/api/data-products/detail/{id}")
    public ApiResponse<DataProduct> getDetail(@PathVariable Long id) {
        return ApiResponse.ok(dataProductService.getDetail(id));
    }

    @GetMapping("/api/data-products/search")
    public ApiResponse<Map<String, Object>> search(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "12") int pageSize) {
        var result = dataProductService.search(keyword, page, pageSize);
        return ApiResponse.ok(Map.of(
            "list", result.getRecords(),
            "total", result.getTotal(),
            "page", result.getCurrent(),
            "pageSize", result.getSize()
        ));
    }

    @GetMapping("/api/categories")
    public ApiResponse<List<Category>> getCategories() {
        return ApiResponse.ok(dataProductService.getCategories());
    }
}
