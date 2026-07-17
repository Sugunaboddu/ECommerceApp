import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../services/api";
import "./Products.css";


function Products() {



  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // 🚀 Load Products
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first ❌");
      navigate("/");
      return;
    }

    fetch("http://localhost:8080/api/products", {
      method: "GET",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        console.log("STATUS:", res.status);
        return res.json();
      })
      .then((data) => {
        console.log("DATA:", data);
        setProducts(data);
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to load products ❌");
      });
  }, [navigate]);

  // 🛒 Add to Cart
  const handleAddToCart = async (productId) => {
    try {
      const data = await addToCart(productId);

      if (data) {
        alert("Product added to cart ✅");
      } else {
        alert("Failed to add ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Error adding to cart ❌");
    }
  };

  // 🎨 UI
  return (
    <div className="container">

      <h2>🛍 Products</h2>

      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        <div className="products-grid">
          {products.map((p) => (
            <div
              key={p.id}
              className="product-card"
              onClick={() => navigate(`/products/${p.id}`)}
              style={{ cursor: "pointer" }}
            >
              {/* 📸 Product Image */}
           <div className="image-box">
             <img
               src={`http://localhost:8080/images/${p.image}`}
               alt={p.name}
               className="product-image"
             />
           </div>
              <h3>{p.name}</h3>

              <p className="product-price">₹{p.price}</p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart(p.id);
                }}
              >
                Add to Cart 🛒
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Products;