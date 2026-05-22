package com.ygdc.modules.news.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.ygdc.modules.news.entity.News;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface NewsMapper extends BaseMapper<News> {

    @Select("<script>" +
            "SELECT * FROM news " +
            "<where>" +
            "  <if test='category != null and category != \"\"'>AND category = #{category}</if>" +
            "  <if test='keyword != null and keyword != \"\"'>AND title ILIKE CONCAT('%', #{keyword}, '%')</if>" +
            "</where>" +
            "ORDER BY publish_date DESC " +
            "LIMIT #{size} OFFSET #{offset}" +
            "</script>")
    List<News> selectListByFilter(@Param("category") String category,
                                   @Param("keyword") String keyword,
                                   @Param("size") int size,
                                   @Param("offset") int offset);

    @Select("<script>" +
            "SELECT COUNT(*) FROM news " +
            "<where>" +
            "  <if test='category != null and category != \"\"'>AND category = #{category}</if>" +
            "  <if test='keyword != null and keyword != \"\"'>AND title ILIKE CONCAT('%', #{keyword}, '%')</if>" +
            "</where>" +
            "</script>")
    long countByFilter(@Param("category") String category,
                       @Param("keyword") String keyword);
}
