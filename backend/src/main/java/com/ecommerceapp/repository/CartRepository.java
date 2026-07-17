package com.ecommerceapp.repository;

import com.ecommerceapp.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import com.ecommerceapp.entity.User;
import com.ecommerceapp.entity.Product;

import java.util.List;

public interface CartRepository extends JpaRepository<Cart, Long> {

    List<Cart> findByUserId(Long userId);
    Cart findByUserAndProduct(User user, Product product);
}