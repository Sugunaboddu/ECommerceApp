package com.shoppingmall.repository;

import com.shoppingmall.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import com.shoppingmall.entity.User;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUserId(Long userId);
    List<Order> findByUser(User user);
}