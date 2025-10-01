import React from "react";

const Navbar = ({ cartCount }) => (
  <nav className="bg-yellow-500 p-4 flex justify-between">
    <h1 className="text-xl font-bold text-white">Coffee Shop</h1>
    <div className="text-white">Cart: {cartCount}</div>
  </nav>
);

export default Navbar;
