package com.ecommerceapp.service;

import com.ecommerceapp.dto.LoginRequest;
import com.ecommerceapp.dto.RegisterRequest;
import com.ecommerceapp.entity.User;


public interface UserService {

    String registerUser(RegisterRequest request);

    String loginUser(LoginRequest request);
    User getUserByEmail(String email);
}