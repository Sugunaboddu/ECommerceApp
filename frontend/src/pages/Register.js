import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/api";
import shoppingImage from "../assets/shopping.png";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const data = await registerUser(user);

      if (data.success) {
        alert(data.message);
        navigate("/login");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert(error.message || "Registration Failed ❌");
    }
  };

  return (
    <div className="auth-container">

      {/* Left Side */}
      <div className="left-panel">

        <img
          src={shoppingImage}
          alt="Shopping"
          className="shopping-image"
        />

        <h1>Cartify</h1>

        <h2>Shop Smart.</h2>

        <h2>Save More.</h2>

        <p>
          Discover amazing products, secure payments,
          and fast delivery with Cartify.
        </p>

      </div>

      {/* Right Side */}
      <div className="right-panel">

        <div className="auth-card">

          <h2>Create Account</h2>

          <p>Create your account to start shopping.</p>

          <form onSubmit={handleRegister}>

            <input
              type="text"
              name="name"
              placeholder="Enter Full Name"
              value={user.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={user.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={user.password}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Register
            </button>

          </form>

          <div className="auth-footer">
            Already have an account?

            <br />

            <Link to="/login">
              Login
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;