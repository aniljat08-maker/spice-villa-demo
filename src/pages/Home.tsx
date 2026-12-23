import { Link } from "react-router-dom";
import { lazy } from "react";
import HomeSections from "../components/HomeSections";
import DishCard from "../components/DishCard";
import Safe3D from "../components/three/Safe3D";
import { use3D } from "../lib/use3D";
import DemoBadge from "../components/DemoBadge";
import { featured, menu, site } from "../data/siteConfig";

const HeroScene = lazy(() => import("../components/three/HeroScene"));

export default function Home() {
  const show3D = use3D();
  const picks = Object.values(menu).flat().filter((d) => featured.includes(d.name));
  const flat = <div aria-hidden className="mx-auto grid aspect-square h-full place-items-center rounded-full border-[14px] border-white bg-peach text-9xl shadow-warm">🍛</div>;
  return (
    <>
      <DemoBadge />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-32 md:grid-cols-2 md:pt-24">
        <div>
          <h1 className="text-5xl font-bold leading-tight md:text-6xl">{site.headline}</h1>
          <p className="mt-4 text-lg">{site.subheadline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/book-table" className="btn-primary">Book Table</Link>
            <Link to="/menu" className="btn-light">Menu dekhein</Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {["Fresh ingredients", "Hygienic kitchen", "Fast delivery"].map((t) => <li key={t} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm">{t}</li>)}
          </ul>
        </div>
        <div role="img" aria-label="Plate par burger, pizza, biryani aur momos" className="mx-auto h-80 w-full md:h-[28rem]">
          {show3D ? <Safe3D fallback={flat}><HeroScene /></Safe3D> : flat}
        </div>
      </section>
      <section className="bg-peach py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-6 text-3xl font-bold">Featured dishes</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{picks.map((d) => <DishCard key={d.name} dish={d} />)}</div>
        </div>
      </section>
      <HomeSections />
    </>
  );
}
