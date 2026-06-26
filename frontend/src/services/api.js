// 🌐 Backend URL
const BASE_URL = "http://localhost:8080";


// 🔐 LOGIN API
export const loginUser = async (email, password) => {

  const response = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({ email, password })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
};



// 🛒 ADD TO CART API
export const addToCart = async (productId) => {

  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/api/cart/add?productId=${productId}&quantity=1`, {
    method: "POST",

    headers: {
      "Authorization": "Bearer " + token,
      "Content-Type": "application/json"
    }
  });

   // ✅ IMPORTANT FIX
    const text = await response.text();

    if (!response.ok) {
      throw new Error(text);
    }

    return text;
};