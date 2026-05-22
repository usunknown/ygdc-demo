package com.ygdc.modules.statistics.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;

@Data
@TableName("climate_data")
public class ClimateData {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String stationName;
    private Integer year;
    private BigDecimal avgTemp;
    private BigDecimal totalPrecip;
    private java.math.BigDecimal lat;
    private java.math.BigDecimal lon;
    private Integer elevation;
}
