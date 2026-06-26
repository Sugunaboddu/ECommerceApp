package com.shoppingmall.service;

import com.shoppingmall.entity.Product;

import java.util.List;

public interface ProductService {

    Product addProduct(Product product);

    List<Product> getAllProducts();

    void deleteProduct(Long id);
    Product updateProduct(Long id, Product product);
}