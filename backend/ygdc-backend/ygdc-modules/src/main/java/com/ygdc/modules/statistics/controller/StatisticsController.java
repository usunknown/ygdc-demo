package com.ygdc.modules.statistics.controller;

import com.ygdc.common.result.ApiResponse;
import com.ygdc.modules.statistics.entity.ClimateData;
import com.ygdc.modules.statistics.mapper.ClimateDataMapper;
import com.ygdc.modules.statistics.service.StatisticsService;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
public class StatisticsController {

    private final StatisticsService statisticsService;
    private final ClimateDataMapper climateDataMapper;

    public StatisticsController(StatisticsService statisticsService, ClimateDataMapper climateDataMapper) {
        this.statisticsService = statisticsService;
        this.climateDataMapper = climateDataMapper;
    }

    @GetMapping("/api/statistics/overview")
    public ApiResponse<Object> getOverview() {
        return ApiResponse.ok(statisticsService.getOverview());
    }

    @GetMapping("/api/statistics/climate/stations")
    public ApiResponse<List<Map<String, Object>>> getStations() {
        List<String> names = climateDataMapper.getStations();
        List<ClimateData> all = climateDataMapper.getByStation(names.get(0));
        List<Map<String, Object>> stations = names.stream().map(name -> {
            List<ClimateData> data = climateDataMapper.getByStation(name);
            ClimateData first = data.get(0);
            Map<String, Object> m = new HashMap<>();
            m.put("name", name);
            m.put("lat", first.getLat());
            m.put("lon", first.getLon());
            m.put("elevation", first.getElevation());
            return m;
        }).toList();
        return ApiResponse.ok(stations);
    }

    @GetMapping("/api/statistics/climate")
    public ApiResponse<List<Map<String, Object>>> getClimate(
            @RequestParam(defaultValue = "昆明") String station) {
        List<ClimateData> data = climateDataMapper.getByStation(station);
        List<Map<String, Object>> result = data.stream().map(d -> {
            Map<String, Object> m = new HashMap<>();
            m.put("year", d.getYear());
            m.put("temp", d.getAvgTemp());
            m.put("precip", d.getTotalPrecip());
            return m;
        }).toList();
        return ApiResponse.ok(result);
    }
}
