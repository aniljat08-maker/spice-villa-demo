import { useCart } from "../lib/store";

export default function CartItems() {
  const { items, total, change } = useCart();
  if (!items.length) return <p>Cart khaali hai. Menu se dish add karein.</p>;
  return (
    <div>
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i.name} className="flex items-center justify-between gap-2">
            <span className="text-ink">{i.name}<br /><span className="text-sm text-muted">₹{i.price * i.qty}</span></span>
            <span className="flex items-center gap-2">
              <button type="button" className="btn-light !px-4" aria-label={`${i.name} kam karein`} onClick={() => change(i.name, -1)}>−</button>
              <span aria-live="polite">{i.qty}</span>
              <button type="button" className="btn-light !px-4" aria-label={`${i.name} badhayein`} onClick={() => change(i.name, 1)}>+</button>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between border-t border-line pt-3 text-lg font-semibold text-ink"><span>Total</span><span>₹{total}</span></p>
    </div>
  );
}
