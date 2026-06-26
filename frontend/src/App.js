import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import AdminOrders from "./pages/AdminOrders";
import AdminProducts from "./pages/AdminProducts";
import Navbar from "./components/Navbar";
import "./App.css";

// 🔥 Hide Navbar on Login Page
function Layout() {
  const location = useLocation();

  return (
    <>
      {/* Show Navbar only if NOT login page */}
      {location.pathname !== "/" && location.pathname !== "/login" && <Navbar />}

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />

          <Route
            path="/admin/orders"
            element={
              <ProtectedRoute roleRequired="ROLE_ADMIN">
                <AdminOrders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/products"
            element={
              <ProtectedRoute roleRequired="ROLE_ADMIN">
                <AdminProducts />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;