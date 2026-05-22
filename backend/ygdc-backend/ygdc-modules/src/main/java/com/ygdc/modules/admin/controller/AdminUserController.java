package com.ygdc.modules.admin.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.ygdc.common.result.ApiResponse;
import com.ygdc.modules.system.entity.User;
import com.ygdc.modules.system.mapper.UserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
public class AdminUserController {

    private final UserMapper mapper;

    @GetMapping
    public ApiResponse<List<User>> list() {
        List<User> users = mapper.selectList(
                new LambdaQueryWrapper<User>()
                        .select(User::getId, User::getUsername, User::getEmail,
                                User::getInstitution, User::getRole, User::getEnabled,
                                User::getCreatedAt)
                        .orderByDesc(User::getCreatedAt));
        return ApiResponse.ok(users);
    }

    @PutMapping("/{id}")
    public ApiResponse<User> update(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        User user = mapper.selectById(id);
        if (user == null) return ApiResponse.fail(404, "用户不存在");
        if (body.containsKey("role")) user.setRole((String) body.get("role"));
        if (body.containsKey("enabled")) user.setEnabled((Boolean) body.get("enabled"));
        if (body.containsKey("institution")) user.setInstitution((String) body.get("institution"));
        mapper.updateById(user);
        return ApiResponse.ok(user);
    }
}
