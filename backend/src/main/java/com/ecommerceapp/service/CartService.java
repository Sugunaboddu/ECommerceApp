package com.shoppingmall.service;

import com.shoppingmall.entity.Cart;
import java.util.List;

public interface CartService {

    // ➕ Add to cart
    String addToCart(Long productId, int quantity);

    // 👀 View cart
    List<Cart> viewCart();

    // ❌ Remove item
    String removeFromCart(Long cartId);
}