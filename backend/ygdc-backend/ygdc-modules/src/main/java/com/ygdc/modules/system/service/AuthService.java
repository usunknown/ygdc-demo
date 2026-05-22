package com.ygdc.modules.system.service;

import com.ygdc.modules.system.entity.User;

public interface AuthService {
    String login(String username, String password);

    void register(User user);

    User getByUsername(String username);

    void setupDefaultUsers();
}
