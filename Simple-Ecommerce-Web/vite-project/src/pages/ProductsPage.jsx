import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api";
import ProductCard from "../components/ProductCart";

export default function ProductsPage({ onAdd }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    fetchProducts()
      .then(res => {
        if (!mounted) return;
        setProducts(res.products || []);
      })
      .catch(err => setError(err.message || "Failed to load"))
      .finally(() => setLoading(false));
    return () => (mounted = false);
  }, []);

  if (loading) return <div className="center">Loading products...</div>;
  if (error) return <div className="center">Error: {error}</div>;

  return (
    <div>
      <h2>Products</h2>
      <div className="grid">
        {products.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
      </div>
    </div>
  );
}
