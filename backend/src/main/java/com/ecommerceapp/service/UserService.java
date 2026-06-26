package com.shoppingmall.service;

import com.shoppingmall.dto.LoginRequest;
import com.shoppingmall.dto.RegisterRequest;
import com.shoppingmall.entity.User;


public interface UserService {

    String registerUser(RegisterRequest request);

    String loginUser(LoginRequest request);
    User getUserByEmail(String email);
}