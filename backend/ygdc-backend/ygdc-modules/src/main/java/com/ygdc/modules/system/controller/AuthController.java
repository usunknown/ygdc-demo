package com.ygdc.modules.system.controller;

import com.ygdc.common.result.ApiResponse;
import com.ygdc.modules.system.entity.User;
import com.ygdc.modules.system.service.AuthService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ApiResponse<Map<String, Object>> login(@Valid @RequestBody LoginRequest request) {
        String token = authService.login(request.getUsername(), request.getPassword());
        User user = authService.getByUsername(request.getUsername());
        Map<String, Object> result = Map.of(
                "token", token,
                "user", Map.of(
                        "id", String.valueOf(user.getId()),
                        "username", user.getUsername(),
                        "email", user.getEmail(),
                        "institution", user.getInstitution() != null ? user.getInstitution() : "",
                "role", user.getRole() != null ? user.getRole() : "USER"
                )
        );
        return ApiResponse.ok(result);
    }

    @PostMapping("/setup")
    public ApiResponse<Void> setup() {
        authService.setupDefaultUsers();
        return ApiResponse.ok();
    }

    @PostMapping("/register")
    public ApiResponse<Void> register(@Valid @RequestBody RegisterRequest request) {
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword());
        user.setEmail(request.getEmail());
        user.setInstitution(request.getInstitution());
        authService.register(user);
        return ApiResponse.ok();
    }
}

@Data
class LoginRequest {
    @NotBlank(message = "用户名不能为空")
    private String username;
    @NotBlank(message = "密码不能为空")
    private String password;
    private Boolean remember;
}

@Data
class RegisterRequest {
    @NotBlank(message = "用户名不能为空")
    private String username;
    @NotBlank(message = "邮箱不能为空")
    private String email;
    @NotBlank(message = "密码不能为空")
    private String password;
    @NotBlank(message = "确认密码不能为空")
    private String confirmPassword;
    private String institution;
}
