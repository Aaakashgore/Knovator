import React, { useMemo, useState } from "react";
import CartItem from "../components/CartItem";
import { placeOrder } from "../api";

export default function CartPage({ cart, setCart, onOrderSuccess }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const items = Object.values(cart);

  const total = useMemo(() => {
    return items.reduce((s, it) => s + it.price * it.quantity, 0);
  }, [items]);

  function handleChangeQty(id, qty) {
    if (qty < 1) return;
    setCart(prev => ({ ...prev, [id]: { ...prev[id], quantity: qty } }));
  }

  function handleRemove(id) {
    setCart(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }

  async function handlePlaceOrder() {
    setError("");
    if (!firstName.trim() || !lastName.trim() || !address.trim()) {
      setError("Please fill first name, last name and address.");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        firstName, lastName, address,
        cart: items.map(i => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity })),
        total
      };
      const res = await placeOrder(payload);
      setCart({});
      onOrderSuccess(res);
    } catch (err) {
      setError(err?.errors?.join?.(", ") || err?.message || "Order failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Cart</h2>

      {items.length === 0 ? (
        <div className="center">Your cart is empty.</div>
      ) : (
        <>
          <div className="cart-list">
            {items.map(it => (
              <CartItem key={it.id} item={it} onChangeQty={handleChangeQty} onRemove={handleRemove} />
            ))}
          </div>

          <div className="footer">
            <div>
              <div className="small">Total</div>
              <div style={{ fontWeight: 700, fontSize: 20 }}>₹{total}</div>
            </div>

            <div style={{ maxWidth: 420, width: "100%" }}>
              <div className="form-row">
                <input className="input" placeholder="First name" value={firstName} onChange={e => setFirstName(e.target.value)} />
                <input className="input" placeholder="Last name" value={lastName} onChange={e => setLastName(e.target.value)} />
              </div>
              <div className="form-row">
                <input className="input" placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} />
              </div>

              {error && <div style={{ color: "crimson", marginBottom: 8 }}>{error}</div>}

              <div style={{ display: "flex", gap: 8 }}>
                <button className="button primary" onClick={handlePlaceOrder} disabled={loading}>
                  {loading ? "Placing..." : "Place Order"}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
