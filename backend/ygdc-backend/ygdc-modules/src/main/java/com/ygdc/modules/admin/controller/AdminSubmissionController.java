package com.ygdc.modules.admin.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.ygdc.common.result.ApiResponse;
import com.ygdc.modules.submission.entity.Submission;
import com.ygdc.modules.submission.mapper.SubmissionMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/submissions")
@RequiredArgsConstructor
public class AdminSubmissionController {

    private final SubmissionMapper mapper;

    @GetMapping
    public ApiResponse<List<Submission>> list(@RequestParam(required = false) String status) {
        var qw = new LambdaQueryWrapper<Submission>();
        if (status != null && !status.isEmpty()) {
            qw.eq(Submission::getStatus, status);
        }
        qw.orderByDesc(Submission::getCreatedAt);
        return ApiResponse.ok(mapper.selectList(qw));
    }

    @PutMapping("/{id}/status")
    public ApiResponse<Submission> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        Submission sub = mapper.selectById(id);
        if (sub == null) return ApiResponse.fail(404, "提交不存在");
        sub.setStatus(body.get("status"));
        mapper.updateById(sub);
        return ApiResponse.ok(sub);
    }
}
