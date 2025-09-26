import React from "react";

export default function CartItem({ item, onChangeQty, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} style={{ width: 80, height: 60, objectFit: "cover", borderRadius:6 }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600 }}>{item.name}</div>
        <div className="small">₹{item.price}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <input className="input" type="number" min="1" value={item.quantity} onChange={e => onChangeQty(item.id, Number(e.target.value))} style={{ width: 72 }} />
        <button className="button" onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </div>
  );
}
