import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, MessageCircle, Phone, ShoppingBag, UtensilsCrossed, X } from "lucide-react";
import CartDrawer from "./CartDrawer";
import { useCart } from "../lib/store";
import { site } from "../data/siteConfig";
import { links, nav } from "../data/links";

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const cart = useCart();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const items = nav.map((n) => (
    <NavLink key={n.to} to={n.to} end className={({ isActive }) => `py-2 font-medium ${isActive ? "text-ink underline decoration-primary decoration-4 underline-offset-8" : "text-body hover:text-ink"}`}>{n.label}</NavLink>
  ));
  return (
    <>
      <header className={`sticky top-0 z-40 bg-white ${scrolled ? "shadow-md" : ""}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-ink"><UtensilsCrossed className="text-primary" aria-hidden />{site.name}</Link>
          <nav aria-label="Main" className="hidden gap-6 lg:flex">{items}</nav>
          <div className="flex gap-2">
            <button className="btn-light !px-3" onClick={() => cart.setOpen(true)} aria-label={`Cart, ${cart.count} items`}><ShoppingBag size={18} />{cart.count}</button>
            <a href={links.call} className="btn-light !hidden sm:!inline-flex"><Phone size={18} aria-hidden />Call</a>
            <a href={links.whatsapp()} target="_blank" rel="noreferrer" className="btn-primary !hidden sm:!inline-flex">WhatsApp</a>
            <button className="btn-light lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && <nav aria-label="Mobile" className="flex flex-col px-4 pb-4 lg:hidden">{items}</nav>}
      </header>
      <CartDrawer />
      <main><Outlet /></main>
      <footer className="mt-16 bg-peach px-4 pb-28 pt-10 sm:pb-10">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
          <div><p className="font-display text-xl font-bold text-ink">{site.name}</p><p>{site.address}, {site.city}</p><p>FSSAI: {site.fssai}</p></div>
          <nav aria-label="Footer" className="flex flex-col">{items}<Link className="py-2" to="/track">Track</Link></nav>
          <div><p className="font-semibold text-ink">Opening hours</p><p>{site.hours}</p>
            <p className="mt-3 flex gap-4">{site.social.map((s) => s.url ? <a key={s.label} href={s.url}>{s.label}</a> : <span key={s.label}>{s.label}</span>)}</p></div>
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-muted">© {new Date().getFullYear()} {site.name}</p>
      </footer>
      <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-2 gap-3 sm:hidden">
        <a href={links.call} className="btn bg-white text-ink shadow-lg ring-2 ring-primary"><Phone size={18} aria-hidden />Call</a>
        <a href={links.whatsapp()} target="_blank" rel="noreferrer" className="btn bg-leaf text-white shadow-lg ring-4 ring-white"><MessageCircle size={18} aria-hidden />WhatsApp</a>
      </div>
    </>
  );
}
