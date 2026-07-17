package com.ecommerceapp.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.*;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final CustomUserDetailsService userDetailsService;

    public JwtAuthenticationFilter(JwtUtil jwtUtil,
                                   CustomUserDetailsService userDetailsService) {
        this.jwtUtil = jwtUtil;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        String path = request.getServletPath();

        // ✅ Skip auth endpoints
        if (path.startsWith("/api/auth") || path.startsWith("/images")) {
            filterChain.doFilter(request, response);
            return;
        }
        // ✅ Get Authorization header
        String authHeader = request.getHeader("Authorization");

        // ❌ No token → continue without authentication
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        // ✅ Extract token
        String token = authHeader.substring(7);

        try {
            // ✅ Extract username
            String username = jwtUtil.extractUsername(token);

            // ✅ Validate only if not already authenticated
            if (username != null &&
                    SecurityContextHolder.getContext().getAuthentication() == null) {

                var userDetails = userDetailsService.loadUserByUsername(username);

                // 🔍 Debug (can remove later)
                System.out.println("TOKEN USER: " + username);
                System.out.println("DB USER: " + userDetails.getUsername());
                System.out.println("ROLES: " + userDetails.getAuthorities()); // ⭐ ADD HERE
                // 🔥 ADD THIS BLOCK HERE
                boolean isValid = jwtUtil.isTokenValid(token, userDetails);
                System.out.println("IS TOKEN VALID: " + isValid);

                // ✅ Validate token
                if (jwtUtil.isTokenValid(token, userDetails)) {

                    UsernamePasswordAuthenticationToken authToken =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities()
                            );

                    authToken.setDetails(
                            new WebAuthenticationDetailsSource().buildDetails(request)
                    );

                    SecurityContextHolder.getContext().setAuthentication(authToken);
                }
            }

        } catch (Exception e) {
            // ❌ Token invalid / expired
            System.out.println("JWT ERROR: " + e.getMessage());
        }

        // ✅ Continue filter chain
        filterChain.doFilter(request, response);
    }
}