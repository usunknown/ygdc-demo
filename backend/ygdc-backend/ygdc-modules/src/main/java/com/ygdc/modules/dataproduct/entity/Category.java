package com.ygdc.modules.dataproduct.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;

@Data
@TableName("categories")
public class Category {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String name;
    private String icon;
    private String description;

    @TableField(exist = false)
    private Integer count;

    private Integer sortOrder;
}
