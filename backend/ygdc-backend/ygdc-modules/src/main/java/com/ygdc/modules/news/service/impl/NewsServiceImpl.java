package com.ygdc.modules.news.service.impl;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.ygdc.modules.news.entity.News;
import com.ygdc.modules.news.mapper.NewsMapper;
import com.ygdc.modules.news.service.NewsService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NewsServiceImpl implements NewsService {

    private final NewsMapper newsMapper;

    @Override
    public Page<News> getList(int page, int pageSize, String category, String keyword) {
        int offset = (page - 1) * pageSize;
        List<News> list = newsMapper.selectListByFilter(category, keyword, pageSize, offset);
        long total = newsMapper.countByFilter(category, keyword);
        Page<News> p = new Page<>(page, pageSize);
        p.setRecords(list);
        p.setTotal(total);
        return p;
    }

    @Override
    public News getDetail(Long id) {
        return newsMapper.selectById(id);
    }
}
