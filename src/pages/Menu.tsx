import { useState } from "react";
import DishCard from "../components/DishCard";
import { menu } from "../data/siteConfig";

export default function MenuPage() {
  const categories = Object.keys(menu);
  const [tab, setTab] = useState(categories[0]);
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const dishes = term ? Object.values(menu).flat().filter((d) => d.name.toLowerCase().includes(term)) : menu[tab];
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-bold">Hamara menu</h1>
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Dish search karein" placeholder="Dish search karein"
        className="mt-5 min-h-11 w-full max-w-md rounded-full border border-line bg-white px-5 text-ink" />
      <div className="my-5 flex gap-2 overflow-x-auto pb-1">
        {categories.map((c) => (
          <button key={c} aria-pressed={!term && c === tab} onClick={() => { setTab(c); setQ(""); }}
            className={`btn shrink-0 ${!term && c === tab ? "bg-primary text-ink" : "border border-line bg-white text-body"}`}>{c}</button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dishes.map((d) => <DishCard key={d.name} dish={d} />)}
      </div>
      {!dishes.length && <p>Koi dish nahi mili. Doosra naam try karein.</p>}
    </section>
  );
}
