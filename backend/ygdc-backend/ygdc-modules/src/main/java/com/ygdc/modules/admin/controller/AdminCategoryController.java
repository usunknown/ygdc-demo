package com.ygdc.modules.admin.controller;

import com.ygdc.common.result.ApiResponse;
import com.ygdc.modules.dataproduct.entity.Category;
import com.ygdc.modules.dataproduct.mapper.CategoryMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/categories")
@RequiredArgsConstructor
public class AdminCategoryController {

    private final CategoryMapper mapper;

    @PostMapping
    public ApiResponse<Category> create(@RequestBody Category cat) {
        cat.setId(null);
        mapper.insert(cat);
        return ApiResponse.ok(cat);
    }

    @PutMapping("/{id}")
    public ApiResponse<Category> update(@PathVariable Long id, @RequestBody Category cat) {
        cat.setId(id);
        mapper.updateById(cat);
        return ApiResponse.ok(cat);
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        mapper.deleteById(id);
        return ApiResponse.ok();
    }
}
