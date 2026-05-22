package com.ygdc.modules.submission.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@TableName("submissions")
public class Submission {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Long userId;
    private String title;
    private Long categoryId;
    private String abstractText;
    private String keywords;
    private String spatialCoverage;
    private LocalDate temporalStart;
    private LocalDate temporalEnd;
    private String contactName;
    private String contactEmail;
    private String status;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
}
