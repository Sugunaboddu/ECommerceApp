import { useNavigate } from "react-router-dom";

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
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#333",
      color: "white",
      padding: "15px"
    }}>

      {/* 🏷 App Name */}
     <h2
       style={{ cursor: "pointer", fontWeight: "bold" }}
       onClick={() => navigate("/products")}
     >
       🛒 Cartify
     </h2>
      {/* 🔘 Navigation */}
      <div>
        <button onClick={() => navigate("/products")}>Products</button>

        <button style={{ marginLeft: "10px" }} onClick={() => navigate("/cart")}>
          Cart
        </button>

        <button style={{ marginLeft: "10px" }} onClick={() => navigate("/orders")}>
          Orders
        </button>

        {/* 👨‍💼 Admin only */}
        {role === "ROLE_ADMIN" && (
          <>
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => navigate("/admin/products")}
            >
              Admin Products
            </button>

            <button
              style={{ marginLeft: "10px" }}
              onClick={() => navigate("/admin/orders")}
            >
              Admin Orders
            </button>
          </>
        )}

        {/* 🚪 Logout */}
        <button
          style={{ marginLeft: "10px", backgroundColor: "red" }}
          onClick={logout}
        >
          Logout
        </button>
      </div>

    </div>
  );
}

export default Navbar;