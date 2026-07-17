import { useEffect, useState } from "react";
import "./Orders.css";

function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:8080/api/orders", {
      headers: {
        "Authorization": "Bearer " + token
      }
    })
      .then(res => {
        if (!res.ok) {
          throw new Error("HTTP ERROR: " + res.status);
        }
        return res.json();
      })
      .then(data => {
        console.log("ORDERS:", data);
        setOrders(data);
      })
      .catch(err => {
        console.error("ERROR:", err);

        if (err.message.includes("403")) {
          alert("Session expired. Please login again");
          window.location.href = "/login";
        }
      });

  }, []);

  return (
    <div className="orders-container">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map(order => (

          <div className="order-card" key={order.id}>

            {/* LEFT */}
            <div className="order-left">

              <h3>Order #{order.id}</h3>

              <p className="order-date">
                {new Date(order.orderDate).toLocaleString()}
              </p>

              {/* ✅ ITEMS CONTAINER */}
              <div className="order-items">

                {order.items?.map(item => {

                  const price = item.product?.price || 0;
                  const qty = item.quantity || 0;
                  const itemTotal = price * qty;

                  return (
                    <div key={`${order.id}-${item.id}`} className="order-item-box">

                      {/* IMAGE */}
                      <img
                        src={`http://localhost:8080/images/${item.product?.image}`}
                        alt={item.product?.name}
                        className="order-img"
                      />

                      {/* DETAILS */}
                      <div className="item-details">
                        <p className="item-name">{item.product?.name}</p>
                        <p className="item-price">₹{price}</p>
                        <p className="item-qty">Qty: {qty}</p>
                        <p className="item-total">
                          Item Total: ₹{itemTotal}
                        </p>
                      </div>

                    </div>
                  );
                })}

              </div>

              {/* ORDER SUMMARY */}
              <div className="order-summary">
                <strong>Total Order Amount: ₹{order.totalAmount}</strong>
              </div>

            </div>

            {/* STATUS */}
            <div className="order-status">
              <span className={`status ${order.status?.toLowerCase()}`}>
                {order.status}
              </span>
            </div>

          </div>

        ))
      )}
    </div>
  );
}

export default Orders;