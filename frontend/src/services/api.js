// 🌐 Backend Base URL
const BASE_URL = "http://localhost:8080";

// ============================
// 🔐 LOGIN API
// ============================
export const loginUser = async (email, password) => {
  const response = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login Failed");
  }

  return data;
};

// ============================
// 📝 REGISTER API
// ============================
export const registerUser = async (user) => {
  const response = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration Failed");
  }

  return data;
};

// ============================
// 🛒 ADD TO CART API
// ============================
export const addToCart = async (productId) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${BASE_URL}/api/cart/add?productId=${productId}&quantity=1`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const text = await response.text();

  if (!response.ok) {
    throw new Error(text || "Failed to add product to cart");
  }

  return text;
};

// ============================
// ➕ ADD PRODUCT API (ADMIN)
// ============================
export const addProduct = async (product) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/api/products`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add product");
  }

  return data;
};