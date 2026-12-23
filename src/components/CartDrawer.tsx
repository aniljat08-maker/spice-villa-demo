import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import CartItems from "./CartItems";
import { useCart } from "../lib/store";

export default function CartDrawer() {
  const { open, setOpen, count } = useCart();
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [setOpen]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60]">
      <button className="absolute inset-0 bg-ink/30" aria-label="Cart band karein" onClick={() => setOpen(false)} />
      <aside role="dialog" aria-modal="true" aria-label="Cart" className="absolute inset-y-0 right-0 w-full max-w-sm overflow-y-auto bg-white p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between"><h2 className="text-2xl font-bold">Aapka cart</h2>
          <button autoFocus className="btn-light !px-3" aria-label="Band karein" onClick={() => setOpen(false)}><X /></button></div>
        <CartItems />
        {count > 0 && <Link to="/order" onClick={() => setOpen(false)} className="btn-primary mt-5 w-full">Order on WhatsApp</Link>}
      </aside>
    </div>
  );
}
