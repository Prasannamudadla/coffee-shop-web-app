import React from "react";

const ProductCard = ({ product, addToCart }) => (
  <div className="border p-4 rounded shadow hover:shadow-lg flex flex-col items-center">
    <div className="w-full aspect-square overflow-hidden rounded">
      <img
        src={product.img}
        alt={product.name}
        className="w-full h-full object-cover"
      />
    </div>
    <h2 className="font-bold mt-2 text-center">{product.name}</h2>
    <p className="text-center">₹{product.price}</p>
    <button
      onClick={() => addToCart(product)}
      className="mt-2 bg-yellow-500 text-white px-4 py-1 rounded hover:bg-yellow-600"
    >
      Add to Cart
    </button>
  </div>
);

export default ProductCard;
