import React, { useState } from "react";

export default function ProductCard({ product, onView, onAdd }) {
  // Default variant: use first in array, or fallback to main weight/price
  const defaultVariant =
    product.variants?.[0] || { weight: product.weight, price: product.price };
  const [selectedVariant, setSelectedVariant] = useState(defaultVariant);
  const [qty, setQty] = useState(1);

  const handleVariantChange = (e) => {
    const index = e.target.value;
    setSelectedVariant(product.variants[index]);
  };

  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      {/* Product Image */}
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-40 w-full object-cover rounded mb-3"
      />

      {/* Name */}
      <h3 className="font-semibold text-lg">{product.name}</h3>

      {/* Variant Dropdown */}
      {product.variants?.length > 0 && (
        <select
          onChange={handleVariantChange}
          className="border mt-2 p-2 rounded text-sm"
          value={product.variants.indexOf(selectedVariant)}
        >
          {product.variants.map((v, index) => (
            <option key={index} value={index}>
              {v.weight} - ₹{v.price}
            </option>
          ))}
        </select>
      )}

      {/* Quantity Selector */}
      <input
        type="number"
        min="1"
        value={qty}
        onChange={(e) => setQty(Number(e.target.value))}
        className="border mt-2 p-1 w-20 rounded"
      />
      

      {/* Price */}
      <p className="mt-3 font-bold text-gray-800">₹{selectedVariant.price}</p>

      {/* Buttons */}
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => onView(product)}
          className="text-sm bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
        >
          View Details
        </button>

        <button
          onClick={() => onAdd(product, selectedVariant, qty)}
          className="text-sm bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
