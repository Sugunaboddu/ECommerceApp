package com.ecommerceapp.serviceimpl;

import com.ecommerceapp.entity.*;
import com.ecommerceapp.repository.*;
import com.ecommerceapp.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email);
    }

    @Override
    public String placeOrder() {

        User user = getCurrentUser();
        List<Cart> cartItems = cartRepository.findByUserId(user.getId());

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        Order order = new Order();
        order.setUser(user);
        // ✅ ADD THESE
        order.setOrderDate(java.time.LocalDateTime.now());
        order.setStatus("PLACED");

        List<OrderItem> orderItems = new ArrayList<>();
        double total = 0;

        for (Cart cart : cartItems) {
            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(cart.getProduct());
            item.setQuantity(cart.getQuantity());
            item.setPrice(cart.getProduct().getPrice());

            total += cart.getQuantity() * cart.getProduct().getPrice();

            orderItems.add(item);
        }

        order.setItems(orderItems);
        order.setTotalAmount(total);

        orderRepository.save(order);

        // 🧹 Clear cart after order
        cartRepository.deleteAll(cartItems);

        return "Order placed successfully";
    }

    public List<Order> getMyOrders() {

        String email = SecurityContextHolder.getContext().getAuthentication().getName();

        User user = userRepository.findByEmail(email);
        System.out.println("ROLE: " + user.getRole());

        // 🔥 CHECK ROLE
        if (user.getRole().equals("ROLE_ADMIN")) {
            return orderRepository.findAll(); // ✅ ADMIN → ALL ORDERS
        } else {
            return orderRepository.findByUser(user); // ✅ USER → OWN ORDERS
        }
    }
}