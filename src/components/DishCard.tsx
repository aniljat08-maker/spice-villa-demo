import { lazy, useEffect, useRef, useState } from "react";
import { useCart } from "../lib/store";
import Safe3D from "./three/Safe3D";
import { use3D } from "../lib/use3D";
import { Dish, emoji } from "../data/siteConfig";

const FoodScene = lazy(() => import("./three/FoodScene"));

export default function DishCard({ dish }: { dish: Dish }) {
  const show3D = use3D();
  const { change, setOpen } = useCart();
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState(false);
  // Sirf screen par dikh rahe cards ka canvas (browser WebGL limit)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  const flat = <div className="grid h-full place-items-center text-7xl" aria-hidden>{emoji[dish.model]}</div>;
  const colour = dish.veg ? "border-leaf" : "border-chili";
  return (
    <article className="card" onPointerEnter={() => setActive(true)} onPointerLeave={() => setActive(false)}>
      <div ref={box} className="h-44 rounded-2xl bg-cream" role="img" aria-label={dish.name}>
        {show3D && seen ? <Safe3D fallback={flat}><FoodScene model={dish.model} glb={dish.glb} active={active} /></Safe3D> : flat}
      </div>
      <div className="mt-4 flex items-start justify-between gap-2">
        <h3 className="text-xl font-bold">{dish.name}</h3>
        <span role="img" aria-label={dish.veg ? "Veg" : "Non-veg"} className={`grid h-5 w-5 shrink-0 place-items-center border-2 ${colour}`}>
          <span className={`h-2.5 w-2.5 rounded-full ${dish.veg ? "bg-leaf" : "bg-chili"}`} />
        </span>
      </div>
      <p className="text-sm">{dish.description}</p>
      <p className="mt-3 flex justify-between font-semibold text-ink">
        <span>₹{dish.price}</span>
        <span className="text-sm text-muted">{dish.spice ? <>Spice <span aria-label={`${dish.spice} of 3`}>{"🌶️".repeat(dish.spice)}</span></> : "Mild"}</span>
      </p>
      <button type="button" className="btn-primary mt-3 w-full" onClick={() => { change(dish.name, 1); setOpen(true); }}>Add to Cart</button>
    </article>
  );
}
