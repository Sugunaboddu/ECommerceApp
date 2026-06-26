import { useEffect, useState } from "react";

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
    <div>
      <h2>Admin Panel - Orders</h2>

      {orders.map(order => (
        <div key={order.id} style={{
          border: "1px solid black",
          margin: "10px",
          padding: "10px"
        }}>
          <h3>Order ID: {order.id}</h3>
          <p>Status: {order.status}</p>

          {/* 🔥 BUTTONS */}
          <button onClick={() => updateStatus(order.id, "SHIPPED")}>
            Mark SHIPPED
          </button>

          <button onClick={() => updateStatus(order.id, "DELIVERED")}>
            Mark DELIVERED
          </button>

                <button onClick={handleLogout}>Logout 🚪</button>
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;