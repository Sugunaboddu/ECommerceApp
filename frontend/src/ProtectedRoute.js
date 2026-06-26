import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, roleRequired }) {

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // ❌ Not logged in
  if (!token) {
     return <Navigate to="/" />;
  }

  // ❌ Not admin
  if (roleRequired && role !== roleRequired) {
    alert("Access Denied ❌");
    return <Navigate to="/" />;
  }

  // ✅ Allowed
  return children;
}

export default ProtectedRoute;