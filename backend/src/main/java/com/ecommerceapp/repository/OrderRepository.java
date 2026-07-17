package com.ecommerceapp.repository;

import com.ecommerceapp.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import com.ecommerceapp.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUserId(Long userId);
    List<Order> findByUser(User user);
    long count();

    @Query("SELECT SUM(o.totalAmount) FROM Order o")
    Double getTotalRevenue();

}