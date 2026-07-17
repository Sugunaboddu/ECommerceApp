import { useEffect, useState } from "react";
import { addProduct } from "../services/api";
import "./AdminProducts.css";

function AdminProducts() {

  const token = localStorage.getItem("token");

  const [products, setProducts] = useState([]);

  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });
  const [search, setSearch] = useState("");
const [editingId, setEditingId] = useState(null);
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    alert("Logged out successfully");
    window.location.href = "/";
  };

  // Load Products
 const [dashboard, setDashboard] = useState({
   products: 0,
   orders: 0,
   revenue: 0
 });

 useEffect(() => {
   loadProducts();
   loadDashboard();
 }, []);

 const loadDashboard = () => {
   fetch("http://localhost:8080/api/admin/dashboard", {
     headers: {
       Authorization: "Bearer " + token,
     },
   })
     .then((res) => res.json())
     .then((data) => setDashboard(data));
 };
  const loadProducts = () => {
    fetch("http://localhost:8080/api/products", {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => res.json())
      .then((data) => setProducts(data));
  };

  // Add Product
  // Add Product
  const handleAddProduct = async () => {

    if (
      !newProduct.name ||
      !newProduct.description ||
      !newProduct.price ||
      !newProduct.image
    ) {
      alert("Please fill all fields.");
      return;
    }

    try {

      await addProduct(newProduct);

      alert("Product Added Successfully ✅");

      setNewProduct({
        name: "",
        description: "",
        price: "",
        image: "",
      });

      loadProducts();

    } catch (error) {
      alert(error.message);
    }

  };
  // Delete Product
  const deleteProduct = (id) => {

    if (!window.confirm("Delete this product?")) return;

    fetch(`http://localhost:8080/api/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => res.text())
      .then(() => {
        alert("Product Deleted");
        loadProducts();
      });

  };

  // Update Product
  const updateProduct = (product) => {

    fetch(`http://localhost:8080/api/products/${product.id}`, {
      method: "PUT",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Product Updated");
        loadProducts();
      });

  };

  return (
  <div className="admin-container">

    {/* Header */}
    <div className="admin-header">

      <div>
        <h1>🛍 Product Management</h1>
        <p>Manage your store products efficiently</p>
      </div>

      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        Logout 🚪
      </button>

    </div>

    {/* Statistics */}

    <div className="stats-container">

      <div className="stat-card">
       <h2>{dashboard.products}</h2>
        <p>Total Products</p>
      </div>

      <div className="stat-card">
        <h2>₹ {dashboard.revenue}</h2>
        <p>Total Revenue</p>
      </div>

      <div className="stat-card">
        <h2>{dashboard.orders}</h2>
        <p>Total Orders</p>
      </div>

    </div>

    {/* Add Product */}

    <div className="product-form-card">

      <h3>Add New Product</h3>

      <input
        className="admin-input"
        type="text"
        placeholder="Product Name"
        value={newProduct.name}
        onChange={(e) =>
          setNewProduct({
            ...newProduct,
            name: e.target.value,
          })
        }
      />

      <br /><br />

      <input
        className="admin-input"
        type="text"
        placeholder="Description"
        value={newProduct.description}
        onChange={(e) =>
          setNewProduct({
            ...newProduct,
            description: e.target.value,
          })
        }
      />

      <br /><br />

      <input
        className="admin-input"
        type="number"
        placeholder="Price"
        value={newProduct.price}
        onChange={(e) =>
          setNewProduct({
            ...newProduct,
            price: e.target.value,
          })
        }
      />

      <br /><br />

      <input
        className="admin-input"
        type="text"
        placeholder="Image URL"
        value={newProduct.image}
        onChange={(e) =>
          setNewProduct({
            ...newProduct,
            image: e.target.value,
          })
        }
      />

      <br /><br />

      <button
        className="btn-primary"
        onClick={handleAddProduct}
      >
        + Add Product
      </button>

    </div>
    <div className="search-container">

      <input
        className="search-input"
        type="text"
        placeholder="🔍 Search Product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

    </div>

    {/* Product List */}

    {products
      .filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
      .map((p) => (

      <div
        key={p.id}
        className="product-card"
      >

        {p.image && (
             <>
               <img
                 src={`http://localhost:8080/images/${p.image}`}
                 alt={p.name}
                 className="product-image"
               />

               <br /><br />
             </>
           )}



         {editingId === p.id ? (
          <>

        <input
          className="admin-input"
          value={p.name}
          onChange={(e) => {
            const updated = [...products];
            updated.find((x) => x.id === p.id).name = e.target.value;
            setProducts(updated);
          }}
        />

        <br /><br />

        <input
          className="admin-input"
          value={p.description}
          onChange={(e) => {
            const updated = [...products];
            updated.find((x) => x.id === p.id).description = e.target.value;
            setProducts(updated);
          }}
        />

        <br /><br />

        <input
          className="admin-input"
          type="number"
          value={p.price}
          onChange={(e) => {
            const updated = [...products];
            updated.find((x) => x.id === p.id).price = e.target.value;
            setProducts(updated);
          }}
        />

        <br /><br />

        <input
          className="admin-input"
          value={p.image}
          onChange={(e) => {
            const updated = [...products];
            updated.find((x) => x.id === p.id).image = e.target.value;
            setProducts(updated);
          }}
        />

        <br /><br />

        <button
          className="btn-update"
          onClick={() => {
            updateProduct(p);
            setEditingId(null);
          }}
        >
          ✏ Update
        </button>

        <button
          className="btn-delete"
          onClick={() => setEditingId(null)}
        >
          ❌ Cancel
        </button>
        </>
        ) : (

          <>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <h2>₹ {p.price}</h2>

            <button
              className="btn-update"
              onClick={() => setEditingId(p.id)}
            >
              ✏ Edit
            </button>

            <button
              className="btn-delete"
              onClick={() => deleteProduct(p.id)}
            >
              🗑 Delete
            </button>
          </>

        )}
      </div>

    ))}

  </div>
  );

  }

  export default AdminProducts;