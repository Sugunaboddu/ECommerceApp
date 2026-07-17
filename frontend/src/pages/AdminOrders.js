import { useEffect, useState } from "react";
import "./AdminOrders.css";

function AdminOrders() {
const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    alert("Logged out successfully");
    window.location.href = "/";
  };

  const [orders, setOrders] = useState([]);

 useEffect(() => {
   const token = localStorage.getItem("token");

   console.log("TOKEN:", token); // 🔍 debug

   fetch("http://localhost:8080/api/orders", {
     headers: {
       "Authorization": "Bearer " + token
     }
   })
     .then(res => {
       // 🔥 HANDLE ERROR PROPERLY
       if (!res.ok) {
         throw new Error("HTTP ERROR: " + res.status);
       }
       return res.json();
     })
     .then(data => {
       console.log("ADMIN ORDERS:", data);
       setOrders(data);
     })
     .catch(err => {
       console.error("ERROR:", err);

       // 🔥 HANDLE 403
       if (err.message.includes("403")) {
         alert("Only admin can access this page");
         window.location.href = "/";
       }
     });

 }, []);

  // 🔥 FUNCTION TO UPDATE STATUS
  const updateStatus = (orderId, status) => {
    const token = localStorage.getItem("token");

    fetch(`http://localhost:8080/api/orders/${orderId}/status?status=${status}`, {
      method: "PUT",
      headers: {
        "Authorization": "Bearer " + token
      }
    })
      .then(res => res.text())
      .then(msg => {
        alert(msg);
        window.location.reload(); // refresh data
      });
  };

  return (
    <div className="admin-orders-container">
      <div className="admin-orders-header">
        <h1>📦 Order Management</h1>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout 🚪
        </button>
      </div>

      <div className="orders-grid">

      {orders.map(order => (

       <div
         key={order.id}
         className="order-card"
       >
          <h3>Order #{order.id}</h3>
          <p>Status: {order.status}</p>
          <p>
            <strong>Total:</strong> ₹ {order.totalAmount}
          </p>

          <p>
            <strong>Date:</strong> {order.orderDate}
          </p>

          {/* 🔥 BUTTONS */}
          <button
            className="btn-update"
            onClick={() => updateStatus(order.id, "SHIPPED")}
          >
            🚚 Ship
          </button>

          <button
            className="btn-delete"
            onClick={() => updateStatus(order.id, "DELIVERED")}
          >
            ✅ Deliver
          </button>

</div>

      ))}
       </div>
    </div>
  );
}

export default AdminOrders;