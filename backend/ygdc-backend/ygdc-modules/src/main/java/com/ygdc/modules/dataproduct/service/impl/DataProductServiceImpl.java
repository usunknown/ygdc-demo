package com.ygdc.modules.dataproduct.service.impl;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.ygdc.modules.dataproduct.entity.Category;
import com.ygdc.modules.dataproduct.entity.DataProduct;
import com.ygdc.modules.dataproduct.mapper.CategoryMapper;
import com.ygdc.modules.dataproduct.mapper.DataProductMapper;
import com.ygdc.modules.dataproduct.service.DataProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DataProductServiceImpl implements DataProductService {

    private final DataProductMapper dataProductMapper;
    private final CategoryMapper categoryMapper;

    @Override
    public Page<DataProduct> getList(int page, int pageSize, String keyword, String category, String sortBy) {
        int offset = (page - 1) * pageSize;
        List<DataProduct> list = dataProductMapper.selectListWithCategory(keyword, category, sortBy, pageSize, offset);
        long total = dataProductMapper.countWithCategory(keyword, category);
        Page<DataProduct> p = new Page<>(page, pageSize);
        p.setRecords(list);
        p.setTotal(total);
        return p;
    }

    @Override
    public DataProduct getDetail(Long id) {
        return dataProductMapper.selectById(id);
    }

    @Override
    public List<Category> getCategories() {
        return categoryMapper.selectAllWithCount();
    }

    @Override
    public Page<DataProduct> search(String keyword, int page, int pageSize) {
        return getList(page, pageSize, keyword, null, null);
    }
}
