import React from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { products } from "../data/data";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id, 10));

  if (!product) {
    return (
      <>
        <div>Product not found</div>
        <Link  to="/products">Back to Product List</Link>
      </>
    );
  }

  return (
    <>
      <button onClick={() => navigate("/products")}>Back to Product List</button>
      <div>ProductDetail</div>
      <p>Product ID: {id}</p>
      <div>
        <h3>{product.name}</h3>
        <p>Price: ${product.price.toFixed(2)}</p>
      </div>
    </>
  );
}

export default ProductDetail;