package com.shoppingmall.repository;

import com.shoppingmall.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import com.shoppingmall.entity.User;
import com.shoppingmall.entity.Product;

import java.util.List;

public interface CartRepository extends JpaRepository<Cart, Long> {

    List<Cart> findByUserId(Long userId);
    Cart findByUserAndProduct(User user, Product product);
}