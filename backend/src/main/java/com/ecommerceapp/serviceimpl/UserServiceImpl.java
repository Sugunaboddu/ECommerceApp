package com.shoppingmall.serviceimpl;

import com.shoppingmall.dto.LoginRequest;
import com.shoppingmall.dto.RegisterRequest;
import com.shoppingmall.entity.User;
import com.shoppingmall.repository.UserRepository;
import com.shoppingmall.security.JwtUtil;
import com.shoppingmall.service.UserService;
import com.shoppingmall.entity.Role;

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