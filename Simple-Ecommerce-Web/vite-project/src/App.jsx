import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage";

function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart") || "{}");
    } catch {
      return {};
    }
  });

  const [view, setView] = useState("products"); // 'products' | 'cart'
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function handleAddToCart(product) {
    setCart(prev => {
      const existing = prev[product.id];
      return {
        ...prev,
        [product.id]: {
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity: existing ? existing.quantity + 1 : 1
        }
      };
    });
  }

  function handleViewCart() {
    setView("cart");
  }

  function handleOrderSuccess(response) {
    setLastOrder(response);
    setView("products");
    alert("Order placed successfully! Order ID: " + (response.orderId || ""));
  }

  const cartCount = Object.values(cart).reduce((s, it) => s + it.quantity, 0);

  return (
    <div className="container">
      <Header cartCount={cartCount} onViewCart={handleViewCart} />
      {view === "products" ? (
        <ProductsPage onAdd={handleAddToCart} />
      ) : (
        <CartPage cart={cart} setCart={setCart} onOrderSuccess={handleOrderSuccess} />
      )}
      <div style={{ marginTop: 24 }} />
      <footer style={{ textAlign: "center", padding: 18, color: "#6b7280" }}>
        &copy; {new Date().getFullYear()} Simple Shop
      </footer>
    </div>
  );
}

export default App;
