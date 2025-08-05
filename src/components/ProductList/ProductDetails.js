import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../services/api";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch product details.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>در حال بارگذاری محصولات...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="product-details">
      <Link to="/" className="back-link">
        &larr; بازگشت به لیست محصولات
      </Link>
      <div className="details-card">
        <img src={product.image} alt={product.title} />
        <div className="info">
          <h2>{product.title}</h2>
          <p className="category">Category: {product.category}</p>
          <p className="price">${product.price}</p>
          <p className="description">{product.description}</p>
          <button className="add-to-cart">اضافه کردن به سبد</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;

