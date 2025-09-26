import React from "react";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} style={{ width: "100%", height: "200px", objectFit: "cover" }}/>
      <div className="body">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ fontWeight: 600 }}>{product.name}</div>
          <div className="price">₹{product.price}</div>
        </div>
        <div className="small">{product.description}</div>
        <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between" }}>
          <button className="button" onClick={() => onAdd(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
