package com.ygdc.modules.statistics.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.ygdc.modules.statistics.entity.ClimateData;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface ClimateDataMapper extends BaseMapper<ClimateData> {

    @Select("SELECT DISTINCT station_name FROM climate_data ORDER BY station_name")
    List<String> getStations();

    @Select("SELECT cd.* FROM climate_data cd WHERE cd.station_name = #{station} ORDER BY cd.year")
    List<ClimateData> getByStation(String station);
}
