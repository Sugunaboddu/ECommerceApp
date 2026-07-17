package com.ecommerceapp.controller;

import com.ecommerceapp.repository.OrderRepository;
import com.ecommerceapp.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping("/dashboard")
    public Map<String, Object> getDashboard() {

        Map<String, Object> data = new HashMap<>();

        data.put("products", productRepository.count());
        data.put("orders", orderRepository.count());

        Double revenue = orderRepository.getTotalRevenue();

        data.put("revenue", revenue == null ? 0 : revenue);

        return data;
    }

}