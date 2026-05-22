package com.ygdc.modules.dataproduct.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.ygdc.modules.dataproduct.entity.DataProduct;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface DataProductMapper extends BaseMapper<DataProduct> {

    @Select("<script>" +
            "SELECT dp.*, c.name AS category_name FROM data_products dp " +
            "LEFT JOIN categories c ON dp.category_id = c.id " +
            "<where>" +
            "  <if test='keyword != null and keyword != \"\"'>" +
            "    AND (dp.title ILIKE CONCAT('%', #{keyword}, '%') " +
            "    OR dp.tags ILIKE CONCAT('%', #{keyword}, '%') " +
            "    OR dp.abstract_text ILIKE CONCAT('%', #{keyword}, '%'))" +
            "  </if>" +
            "  <if test='category != null and category != \"\"'>" +
            "    AND c.name = #{category}" +
            "  </if>" +
            "</where>" +
            "<choose>" +
            "  <when test='sortBy == \"downloads\"'>ORDER BY dp.downloads DESC</when>" +
            "  <otherwise>ORDER BY dp.publish_date DESC</otherwise>" +
            "</choose>" +
            "LIMIT #{size} OFFSET #{offset}" +
            "</script>")
    List<DataProduct> selectListWithCategory(@Param("keyword") String keyword,
                                              @Param("category") String category,
                                              @Param("sortBy") String sortBy,
                                              @Param("size") int size,
                                              @Param("offset") int offset);

    @Select("<script>" +
            "SELECT COUNT(*) FROM data_products dp " +
            "LEFT JOIN categories c ON dp.category_id = c.id " +
            "<where>" +
            "  <if test='keyword != null and keyword != \"\"'>" +
            "    AND (dp.title ILIKE CONCAT('%', #{keyword}, '%') " +
            "    OR dp.tags ILIKE CONCAT('%', #{keyword}, '%') " +
            "    OR dp.abstract_text ILIKE CONCAT('%', #{keyword}, '%'))" +
            "  </if>" +
            "  <if test='category != null and category != \"\"'>" +
            "    AND c.name = #{category}" +
            "  </if>" +
            "</where>" +
            "</script>")
    long countWithCategory(@Param("keyword") String keyword,
                           @Param("category") String category);
}
