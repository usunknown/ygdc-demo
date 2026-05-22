package com.ygdc.modules.dataproduct.service;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.ygdc.modules.dataproduct.entity.Category;
import com.ygdc.modules.dataproduct.entity.DataProduct;

import java.util.List;

public interface DataProductService {
    Page<DataProduct> getList(int page, int pageSize, String keyword, String category, String sortBy);

    DataProduct getDetail(Long id);

    List<Category> getCategories();

    Page<DataProduct> search(String keyword, int page, int pageSize);
}
