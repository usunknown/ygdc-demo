package com.ygdc.modules.dataproduct.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@TableName("data_products")
public class DataProduct {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String title;
    private String abstractText;
    private Long categoryId;
    private String tags;
    private String author;
    private String doi;
    private LocalDate publishDate;
    private String fileSize;
    private String fileFormat;
    private Integer downloads;
    private String spatialCoverage;
    private String temporalCoverage;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;

    @TableField(exist = false)
    private String categoryName;
}
