import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateQty, removeFromCart, clearCart } from "../store/cartSlice";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { items } = useSelector((s) => s.cart); // cart slice
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Subtotal: handle missing variant safely
  const subtotal = items.reduce(
    (sum, it) => sum + (it.variant?.price || 0) * it.qty,
    0
  );

  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          {items.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            items.map((i) => (
              <div
                key={`${i.product._id}-${i.variant?.weight}`}
                className="flex items-center gap-4 bg-white p-4 rounded mb-3 shadow-sm"
              >
                <img
                  src={i.product.imageUrl}
                  alt={i.product.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{i.product.name}</h3>
                  <p className="text-sm text-gray-600">
                    {i.variant?.weight} • ₹{i.variant?.price}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    value={i.qty}
                    onChange={(e) =>
                      dispatch(
                        updateQty({
                          productId: i.product._id,
                          weight: i.variant?.weight,
                          qty: Number(e.target.value),
                        })
                      )
                    }
                    className="w-16 border rounded p-1"
                  />
                  <button
                    onClick={() =>
                      dispatch(
                        removeFromCart({
                          productId: i.product._id,
                          weight: i.variant?.weight,
                        })
                      )
                    }
                    className="text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Order Summary</h3>
          <p className="mt-4">
            Subtotal: <span className="font-bold">₹{subtotal}</span>
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-blue-600 text-white py-2 rounded"
            >
              Proceed to Checkout
            </button>
            <button
              onClick={() => dispatch(clearCart())}
              className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
