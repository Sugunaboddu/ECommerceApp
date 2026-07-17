import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductDetails.css";
import { addToCart } from "../services/api";

function ProductDetails() {

  const { id } = useParams();
    const navigate = useNavigate();


  const token = localStorage.getItem("token");

  const [product, setProduct] = useState(null);

  useEffect(() => {

    fetch(`http://localhost:8080/api/products`, {
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(data => {

        const selected = data.find(p => p.id === Number(id));

        setProduct(selected);

      });

  }, [id]);
  if (!product) {
    return <h2>Loading...</h2>;
  }
const handleAddToCart = async () => {

  try {

    await addToCart(product.id);

    alert("Product added to cart ✅");

  } catch (error) {

    alert("Failed to add product ❌");

  }

};
  return (

    <div className="product-details">

        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      <h1>{product.name}</h1>

      <img
        src={`http://localhost:8080/images/${product.image}`}
        alt={product.name}
        width="300"
      />

      <h2>₹ {product.price}</h2>

      <p>{product.description}</p>
      <button
        className="add-cart-btn"
        onClick={handleAddToCart}
      >
        🛒 Add to Cart
      </button>

    </div>

  );

}

export default ProductDetails;