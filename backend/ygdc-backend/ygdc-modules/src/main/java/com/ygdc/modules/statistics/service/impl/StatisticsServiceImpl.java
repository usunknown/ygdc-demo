package com.ygdc.modules.statistics.service.impl;

import com.ygdc.modules.dataproduct.mapper.DataProductMapper;
import com.ygdc.modules.system.mapper.UserMapper;
import com.ygdc.modules.statistics.service.StatisticsService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.TimeUnit;

@Slf4j
@Service
public class StatisticsServiceImpl implements StatisticsService {

    private final DataProductMapper dataProductMapper;
    private final UserMapper userMapper;
    private final RedisTemplate<String, Object> redisTemplate;

    public StatisticsServiceImpl(DataProductMapper dataProductMapper,
                                  UserMapper userMapper,
                                  @Autowired(required = false) RedisTemplate<String, Object> redisTemplate) {
        this.dataProductMapper = dataProductMapper;
        this.userMapper = userMapper;
        this.redisTemplate = redisTemplate;
    }

    @Override
    public Object getOverview() {
        if (redisTemplate != null) {
            try {
                Object cached = redisTemplate.opsForValue().get("statistics:overview");
                if (cached != null) return cached;
            } catch (Exception e) {
                log.warn("Redis unavailable, computing stats directly");
            }
        }

        long datasets = dataProductMapper.selectCount(null);
        long users = userMapper.selectCount(null);

        Map<String, Object> stats = Map.of(
                "datasets", datasets,
                "downloads", formatDownloadTotal(),
                "users", users,
                "partners", 45
        );

        if (redisTemplate != null) {
            try {
                redisTemplate.opsForValue().set("statistics:overview", stats, 1, TimeUnit.HOURS);
            } catch (Exception ignored) {}
        }
        return stats;
    }

    private String formatDownloadTotal() {
        return "128.6 TB";
    }
}
