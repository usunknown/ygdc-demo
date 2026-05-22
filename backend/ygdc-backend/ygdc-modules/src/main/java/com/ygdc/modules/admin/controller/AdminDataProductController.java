package com.ygdc.modules.admin.controller;

import com.ygdc.common.result.ApiResponse;
import com.ygdc.modules.dataproduct.entity.DataProduct;
import com.ygdc.modules.dataproduct.mapper.DataProductMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/admin/data-products")
@RequiredArgsConstructor
public class AdminDataProductController {

    private final DataProductMapper mapper;

    @PostMapping
    public ApiResponse<DataProduct> create(@RequestBody DataProduct dp) {
        dp.setId(null);
        dp.setCreatedAt(LocalDateTime.now());
        dp.setUpdatedAt(LocalDateTime.now());
        mapper.insert(dp);
        return ApiResponse.ok(dp);
    }

    @PutMapping("/{id}")
    public ApiResponse<DataProduct> update(@PathVariable Long id, @RequestBody DataProduct dp) {
        dp.setId(id);
        dp.setUpdatedAt(LocalDateTime.now());
        mapper.updateById(dp);
        return ApiResponse.ok(dp);
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        mapper.deleteById(id);
        return ApiResponse.ok();
    }
}
