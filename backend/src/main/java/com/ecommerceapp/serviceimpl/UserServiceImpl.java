package com.ecommerceapp.serviceimpl;

import com.ecommerceapp.dto.LoginRequest;
import com.ecommerceapp.dto.RegisterRequest;
import com.ecommerceapp.entity.User;
import com.ecommerceapp.repository.UserRepository;
import com.ecommerceapp.security.JwtUtil;
import com.ecommerceapp.service.UserService;
import com.ecommerceapp.entity.Role;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
@Service
public class UserServiceImpl implements UserService {
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    public String registerUser(RegisterRequest request) {

        // ✅ Check if email already exists
        if (userRepository.findByEmail(request.getEmail()) != null) {
            throw new RuntimeException("Email already exists");
        }

        // ✅ Create new user
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // ✅ Default role = USER (IMPORTANT)
        user.setRole(Role.USER);

        userRepository.save(user);

        return "User registered successfully";
    }

    @Override
    public String loginUser(LoginRequest request) {

        // ✅ Find user
        User user = userRepository.findByEmail(request.getEmail());

        if (user == null) {
            throw new RuntimeException("User not found");
        }

        // ✅ Correct password check using BCrypt
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        // ✅ Generate token
        return jwtUtil.generateToken(user.getEmail());
    }
    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }
}