import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { menu } from "../data/siteConfig";

const read = <T,>(k: string, fallback: T): T => {
  try { return (JSON.parse(localStorage.getItem(k) ?? "null") as T) ?? fallback; } catch { return fallback; }
};
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage band */ } };

export type Rec = { ref: string; info: string; pickup?: boolean; createdAt: number };
export const records = () => read<Rec[]>("sv-records", []);
export function saveRecord(prefix: "TBL" | "ORD", info: string, pickup?: boolean) {
  const ref = `${prefix}-${today().replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0")}`;
  write("sv-records", [{ ref, info, pickup, createdAt: Date.now() }, ...records()].slice(0, 20));
  return ref;
}
export const today = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
};
export const validMobile = (m: string) => /^(\+?91)?[6-9]\d{9}$/.test(m.replace(/[\s-]/g, ""));

type Cart = Record<string, number>;
function useCartState() {
  const [cart, setCart] = useState<Cart>(() => read("sv-cart", {}));
  const [open, setOpen] = useState(false);
  useEffect(() => write("sv-cart", cart), [cart]);
  const items = Object.values(menu).flat().filter((d) => cart[d.name] > 0).map((d) => ({ ...d, qty: cart[d.name] }));
  return {
    items, open, setOpen,
    count: items.reduce((n, i) => n + i.qty, 0),
    total: items.reduce((n, i) => n + i.qty * i.price, 0),
    change: (name: string, by: number) => setCart((c) => ({ ...c, [name]: Math.max(0, Math.min(50, (c[name] ?? 0) + by)) })),
    clear: () => setCart({}),
  };
}
const Ctx = createContext<ReturnType<typeof useCartState> | null>(null);
export const CartProvider = ({ children }: { children: ReactNode }) => <Ctx.Provider value={useCartState()}>{children}</Ctx.Provider>;
export const useCart = () => useContext(Ctx)!;
