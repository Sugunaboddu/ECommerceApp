package com.ecommerceapp.controller;

import com.ecommerceapp.service.CartService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    // ✅ Constructor Injection (best practice)
    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // ➕ Add to cart
    @PostMapping("/add")
    public String addToCart(@RequestParam Long productId,
                            @RequestParam int quantity) {

        return cartService.addToCart(productId, quantity);
    }

    // 👀 View cart
    @GetMapping
    public Object viewCart() {
        return cartService.viewCart();
    }

    // ❌ Remove item
    @DeleteMapping("/{id}")
    public String remove(@PathVariable Long id) {
        return cartService.removeFromCart(id);
    }
}