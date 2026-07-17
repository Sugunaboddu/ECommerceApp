package com.ecommerceapp.service;

import com.ecommerceapp.entity.Cart;
import java.util.List;

public interface CartService {

    // ➕ Add to cart
    String addToCart(Long productId, int quantity);

    // 👀 View cart
    List<Cart> viewCart();

    // ❌ Remove item
    String removeFromCart(Long cartId);
}