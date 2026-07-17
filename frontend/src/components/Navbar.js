import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    alert("Logged out successfully ✅");
    navigate("/");
  };

  return (
    <div className="navbar">

      <div className="navbar-container">

        {/* Logo */}
        <h2
          className="logo"
          onClick={() => navigate("/products")}
        >
          🛒 Cartify
        </h2>

        {/* Navigation */}
        <div className="nav-links">

          <button
            className="nav-btn"
            onClick={() => navigate("/products")}
          >
            Products
          </button>

          <button
            className="nav-btn"
            onClick={() => navigate("/cart")}
          >
            Cart
          </button>

          <button
            className="nav-btn"
            onClick={() => navigate("/orders")}
          >
            Orders
          </button>

          {role === "ADMIN" && (
            <>
              <button
                className="nav-btn"
                onClick={() => navigate("/admin/products")}
              >
                Admin Products
              </button>

              <button
                className="nav-btn"
                onClick={() => navigate("/admin/orders")}
              >
                Admin Orders
              </button>
            </>
          )}

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Navbar;