package com.ygdc.modules.news.service;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.ygdc.modules.news.entity.News;

public interface NewsService {
    Page<News> getList(int page, int pageSize, String category, String keyword);

    News getDetail(Long id);
}
