import React from "react";

export default function Header({ cartCount, onViewCart }) {
  return (
    <header className="header">
      <div className="brand">Simple Shop</div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <button className="button" onClick={() => window.location.reload()}>Products</button>
        <button className="button primary" onClick={onViewCart}>
          Cart ({cartCount})
        </button>
      </div>
    </header>
  );
}
