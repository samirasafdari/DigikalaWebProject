import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import styles from './ProductList.module.css';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get("/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch products.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>در حال بارگزاری محصولات</p>;
  if (error) return <p>{error}</p>;
return (
    <div className={styles.container}>
      {products.map(product => (
        <Link
          to={`/product/${product.id}`}
          key={product.id}
          className={styles.cardLink}
        >
          <div className={styles.card}>
            <div className={styles.imageWrapper}>
              <img
                src={product.image}
                alt={product.title}
                className={styles.image}
              />
            </div>
            <h5 className={styles.title}>{product.title}</h5>
            <p className={styles.price}>${product.price}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProductList;
