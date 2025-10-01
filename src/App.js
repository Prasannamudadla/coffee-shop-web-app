import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import products from "./data/products";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <Navbar cartCount={cart.length} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
      <div className="p-4">
        <Cart cart={cart} />
        {cart.length > 0 && (
          <button
            className="mt-2 bg-green-500 text-white px-4 py-1 rounded"
            onClick={() => alert("Order Placed!")}
          >
            Checkout
          </button>
        )}
      </div>
    </div>
  );
}

export default App;

