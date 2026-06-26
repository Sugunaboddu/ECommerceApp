package com.shoppingmall.controller;

import com.shoppingmall.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import com.shoppingmall.entity.Order;
import com.shoppingmall.repository.OrderRepository;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;
    @Autowired
    private OrderRepository orderRepository;

    // 📦 Place order
    @PostMapping
    public String placeOrder() {
        return orderService.placeOrder();
    }

    // 📜 View my orders
    @GetMapping
    public Object getOrders() {
        return orderService.getMyOrders();
    }
    @PutMapping("/{orderId}/status")
    public ResponseEntity<?> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam String status) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setStatus(status);
        orderRepository.save(order);

        return ResponseEntity.ok("Order status updated to " + status);
    }
}