package com.ygdc.modules.system.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.ygdc.modules.system.entity.User;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface UserMapper extends BaseMapper<User> {
}
