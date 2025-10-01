import React from "react";

const Cart = ({ cart }) => (
  <div className="mt-4 border p-4 rounded">
    <h2 className="font-bold mb-2">Cart Items</h2>
    {cart.length === 0 ? (
      <p>Cart is empty</p>
    ) : (
      cart.map((item, idx) => (
        <p key={idx}>
          {item.name} - ₹{item.price}
        </p>
      ))
    )}
    {cart.length > 0 && (
      <p className="font-bold mt-2">
        Total: ₹{cart.reduce((a, b) => a + b.price, 0)}
      </p>
    )}
  </div>
);

export default Cart;
