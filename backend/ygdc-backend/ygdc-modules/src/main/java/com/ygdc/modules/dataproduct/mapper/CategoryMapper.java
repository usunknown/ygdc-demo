package com.ygdc.modules.dataproduct.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.ygdc.modules.dataproduct.entity.Category;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface CategoryMapper extends BaseMapper<Category> {

    @Select("SELECT c.*, COALESCE(dp.cnt, 0) AS count FROM categories c " +
            "LEFT JOIN (SELECT category_id, COUNT(*) AS cnt FROM data_products GROUP BY category_id) dp " +
            "ON c.id = dp.category_id ORDER BY c.sort_order")
    java.util.List<Category> selectAllWithCount();
}
