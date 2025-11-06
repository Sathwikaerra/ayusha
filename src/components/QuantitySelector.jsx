export default function QuantitySelector({ qty, setQty }) {
  return (
    <div className="flex items-center border rounded">
      <button onClick={() => setQty(Math.max(1, qty-1))} className="px-3">-</button>
      <div className="px-4">{qty}</div>
      <button onClick={() => setQty(qty+1)} className="px-3">+</button>
    </div>
  );
}
