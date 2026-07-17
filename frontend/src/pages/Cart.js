import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {

  const [items, setItems] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // 🚀 LOAD CART
  useEffect(() => {
    if (!token) {
      alert("Please login first ❌");
      navigate("/");
      return;
    }

    fetch("http://localhost:8080/api/cart", {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then(res => res.json())
      .then(data => {
        console.log("CART:", data);
        setItems(data);
      })
      .catch(() => alert("Failed to load cart ❌"));

  }, [navigate, token]);

  // ❌ REMOVE ITEM
  const removeItem = (id) => {
    fetch(`http://localhost:8080/api/cart/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + token,
      },
    }).then(() => {
      setItems(items.filter(item => item.id !== id));
    });
  };

  // 🧾 PLACE ORDER
  const placeOrder = () => {
    fetch("http://localhost:8080/api/orders", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then(res => res.text())
      .then(msg => {
        alert(msg);
        setItems([]);
      });
  };

  // 🚪 LOGOUT
  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  // 💰 TOTAL
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

      <h2 className="cart-title">🛒 Your Cart</h2>

      {items.length === 0 ? (
        <p className="empty">Cart is empty</p>
      ) : (
        <div className="cart-layout">

          {/* LEFT SIDE */}
          <div className="cart-left">

            {items.map(item => (
              <div className="cart-card" key={item.id}>

                {/* ✅ CORRECT IMAGE (same as product page) */}
                <img
                  src={`http://localhost:8080/images/${item.product.image}`}
                  alt={item.product.name}
                  className="cart-img"
                />

                <div className="cart-info">
                  <h3>{item.product.name}</h3>
                  {/* 🔥 ADD HERE */}
                   <p style={{ fontSize: "13px", color: "green" }}>
                     In Stock
                   </p>

                  <p className="product-price">₹{item.product.price}</p>
                  <p style={{ fontSize: "13px", color: "gray" }}>
                    Inclusive of all taxes
                  </p>
                  <p style={{ fontSize: "13px", fontWeight: "bold" }}>
                    Total: ₹{item.product.price * item.quantity}
                  </p>
                   {/* 🔥 ADD HERE */}
                    <p style={{ fontSize: "13px", color: "gray" }}>
                      Delivery by Tomorrow
                    </p>

                    <p className="rating">
                      ⭐ <span>4.3</span> (120 reviews)
                    </p>

                  <p>Quantity: {item.quantity}</p>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove ❌
                  </button>
                </div>

              </div>
            ))}

          </div>

          {/* RIGHT SIDE */}
          <div className="cart-right">

            <h3>Price Details</h3>

            <hr />   {/* 🔥 ADD HERE */}

            <p style={{ color: "green", fontSize: "14px" }}>
              Free Delivery
            </p>

            <p>Total Items: {items.length}</p>

            <hr />   {/* 🔥 ADD HERE */}

            <h2>Total: ₹{total}</h2>

            <hr />   {/* 🔥 ADD HERE */}

            <button
              className="order-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout 💳
            </button>

            <button onClick={() => navigate("/orders")}>
              View Orders 📦
            </button>

            <button className="logout-btn" onClick={logout}>
              Logout 🚪
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;