import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/api";
import shoppingImage from "../assets/shopping.png";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const data = await loginUser(email, password);

      console.log("Login Response:", data);

      if (data.success) {

        // Save JWT Token
        localStorage.setItem("token", data.data.token);

        // Save User Role
        localStorage.setItem("role", data.data.role);

        console.log("Stored Role:", data.data.role);

        alert(data.message);

        // Redirect based on role
        if (data.data.role === "ADMIN") {
          console.log("Redirecting to Admin Products...");
          navigate("/admin/products");
        } else {
          console.log("Redirecting to User Products...");
          navigate("/products");
        }

      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error(error);
      alert(error.message || "Login Failed ❌");
    }
  };

  return (
    <div className="auth-container">

      {/* Left Panel */}
      <div className="left-panel">

        <img
          src={shoppingImage}
          alt="Shopping"
          className="shopping-image"
        />

        <h1>🛒 Cartify</h1>

        <h2>Shop Smart.</h2>

        <h2>Save More.</h2>

        <p>
          Discover amazing products,
          secure payments and fast delivery with Cartify.
        </p>

      </div>

      {/* Right Panel */}
      <div className="right-panel">

        <div className="auth-card">

          <h2>Welcome Back</h2>

          <p>Login to continue shopping.</p>

          <form onSubmit={handleLogin}>

            <input
              type="email"
              placeholder="📧 Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="🔒 Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">
              Login
            </button>

          </form>

          <div className="auth-footer">
            Don't have an account?
            <br />
            <Link to="/register">Register</Link>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;