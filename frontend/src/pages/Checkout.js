import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";
function Checkout() {

  const [paymentMethod, setPaymentMethod] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const handlePayment = () => {

    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    if (
      !window.confirm(
        `Confirm payment using ${paymentMethod}?`
      )
    ) {
      return;
    }

    fetch("http://localhost:8080/api/orders", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => res.text())
      .then((msg) => {
        alert("Payment Successful ✅");
        alert(msg);

        navigate("/orders");
      });

  };
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  useEffect(() => {

    fetch("http://localhost:8080/api/cart", {
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(data => {

        setCartItems(data);

        const totalAmount = data.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );

        setTotal(totalAmount);

      });

  }, [token]);

  return (
    <div className="checkout-container">

      {/* LEFT SIDE */}
      <div className="payment-section">

        <h1>💳 Checkout</h1>

        <h3>Select Payment Method</h3>

        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="COD"
            checked={paymentMethod === "COD"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <div>
            <strong>💵 Cash on Delivery</strong>
            <p>Pay after your order is delivered</p>
          </div>
        </label>

        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="UPI"
            checked={paymentMethod === "UPI"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <div>
            <strong>📱 UPI Payment</strong>
            <p>Google Pay • PhonePe • Paytm</p>
          </div>
        </label>

        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="CARD"
            checked={paymentMethod === "CARD"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <div>
            <strong>💳 Credit / Debit Card</strong>
            <p>Visa • Mastercard • RuPay</p>
          </div>
        </label>

      </div>

      {/* RIGHT SIDE */}
      <div className="summary-section">

        <h2>Order Summary</h2>

        <div className="summary-row">
        <span>Subtotal</span>
            <span>₹ {total.toLocaleString("en-IN")}</span>
          <span>Items</span>
         <span>{cartItems.length}</span>
        </div>

        <div className="summary-row">
          <span>Delivery</span>
          <span style={{ color: "green" }}>FREE</span>
        </div>

        <hr />

        <div className="summary-row total">
          <span>Total</span>
           <span>₹ {total.toLocaleString("en-IN")}</span>
        </div>

        <button
          className="pay-btn"
          onClick={handlePayment}
        >
          💳 Proceed to Pay
        </button>

      </div>

    </div>
  );

}

export default Checkout;