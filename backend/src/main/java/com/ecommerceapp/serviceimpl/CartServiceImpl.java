package com.ecommerceapp.serviceimpl;

import com.ecommerceapp.entity.Cart;
import com.ecommerceapp.entity.Product;
import com.ecommerceapp.entity.User;
import com.ecommerceapp.repository.CartRepository;
import com.ecommerceapp.repository.ProductRepository;
import com.ecommerceapp.repository.UserRepository;
import com.ecommerceapp.service.CartService;
import org.springframework.stereotype.Service;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;

@Service
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    // ✅ Constructor Injection (best practice)
    public CartServiceImpl(CartRepository cartRepository,
                           ProductRepository productRepository,
                           UserRepository userRepository) {
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // 🔐 Get logged-in user
    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();

        return userRepository.findByEmail(email);
    }

    // ➕ Add to Cart
    @Override
    public String addToCart(Long productId, int quantity) {

        User user = getCurrentUser();

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // 🔥 CHECK IF PRODUCT ALREADY IN CART
        Cart existing = cartRepository.findByUserAndProduct(user, product);

        if (existing != null) {
            // ✅ increase quantity
            existing.setQuantity(existing.getQuantity() + quantity);
            cartRepository.save(existing);
        } else {
            // ✅ create new item
            Cart cart = new Cart();
            cart.setUser(user);
            cart.setProduct(product);
            cart.setQuantity(quantity);
            cartRepository.save(cart);
        }

        return "Product added to cart";
    }

    // 👀 View Cart
    @Override
    public List<Cart> viewCart() {

        User user = getCurrentUser();

        return cartRepository.findByUserId(user.getId());
    }

    // ❌ Remove from Cart
    @Override
    public String removeFromCart(Long cartId) {

        cartRepository.deleteById(cartId);

        return "Item removed from cart";
    }
}