package com.shoppingmall.entity;

import jakarta.persistence.*;
import java.util.List;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders") // 'order' is reserved keyword
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🔗 Order belongs to user
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private double totalAmount;

    // 🆕 Order Date
    private LocalDateTime orderDate;

    // 🆕 Order Status
    @Column(nullable = false)
    private String status;

    // 🔗 One order → many items
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
    @com.fasterxml.jackson.annotation.JsonManagedReference
    private List<OrderItem> items;

    // 🔹 Default constructor
    public Order() {
        this.orderDate = LocalDateTime.now(); // ✅ set here (best practice)
        this.status = "PLACED"; // ✅ default status
    }

    // 🔹 Parameterized constructor
    public Order(User user, double totalAmount, List<OrderItem> items) {
        this.user = user;
        this.totalAmount = totalAmount;
        this.items = items;
        this.orderDate = LocalDateTime.now();
        this.status = "PLACED";
    }

    // 🔹 Getters and Setters

    public Long getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public List<OrderItem> getItems() {
        return items;
    }

    public void setItems(List<OrderItem> items) {
        this.items = items;
    }

    public LocalDateTime getOrderDate() {
        return orderDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
    public void setOrderDate(LocalDateTime orderDate) {
        this.orderDate = orderDate;
    }
}