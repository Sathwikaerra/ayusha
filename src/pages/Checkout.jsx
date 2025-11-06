import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../store/cartSlice";
import { generateOrderId } from "../utils/orderId";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Checkout() {
  const { items } = useSelector(s => s.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "" });

  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);

  const placeOrder = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      toast.error("Please fill all details");
      return;
    }
    const orderId = generateOrderId();
    // TODO: send order to backend / Firestore
    dispatch(clearCart());
    toast.success(`Order placed: ${orderId}`);
    navigate("/"); // or /orders
  };

  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <form className="bg-white p-6 rounded" onSubmit={placeOrder}>
          <input className="mb-3 w-full border p-2 rounded" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input className="mb-3 w-full border p-2 rounded" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
          <textarea className="mb-3 w-full border p-2 rounded" placeholder="Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
          <button className="bg-green-600 text-white px-4 py-2 rounded">Place Order</button>
        </form>

        <div className="bg-white p-6 rounded">
          <h3 className="font-semibold mb-3">Order Summary</h3>
          {items.map(i => <div key={i.product.id} className="flex justify-between py-1">{i.product.name} x {i.qty} <span>₹{i.product.price * i.qty}</span></div>)}
          <hr className="my-3" />
          <div className="flex justify-between font-bold">Total <span>₹{subtotal}</span></div>
        </div>
      </div>
    </div>
  );
}
