import React, { useEffect, useState } from "react";
import "./ProductGrid.css";
import { useCart } from "../pages/CartContext";
import { fetchProducts } from "../services/productService";

const ProductGrid = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => {
        console.error("Error fetching products:", err);
        setError("Kunde inte hämta produkter.");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Laddar produkter...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <div key={index} className="product-card">
          {product.recommended && <div className="badge">REKOMMENDERAT</div>}
          <img src={product.imageUrl} alt={product.title} className="product-image" />
          <div className="product-info">
            <h4 className="product-name">{product.title}</h4>
            <p className="product-desc">{product.description}</p>
            <p className="product-price">{product.price} kr</p>
            <button className="buy-button" onClick={() => addToCart(product)}>
              LÄGG TILL I VARUKORG
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
