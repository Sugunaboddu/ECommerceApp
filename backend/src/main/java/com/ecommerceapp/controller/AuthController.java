package com.shoppingmall.controller;

import com.shoppingmall.dto.LoginRequest;
import com.shoppingmall.dto.RegisterRequest;
import com.shoppingmall.service.UserService;
import com.shoppingmall.util.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.HashMap;
import java.util.Map;
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ApiResponse register(@Valid @RequestBody RegisterRequest request){

        String message = userService.registerUser(request);

        return new ApiResponse(true, message, null);
    }

    @PostMapping("/login")
    public ApiResponse login(@Valid @RequestBody LoginRequest request){

        // ✅ Step 1: Generate token
        String token = userService.loginUser(request);

        // ✅ Step 2: Get user
        var user = userService.getUserByEmail(request.getEmail());

        // 🔥 Step 3: Create response
        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("role", user.getRole());

        return new ApiResponse(true, "Login successful", response);
    }
}