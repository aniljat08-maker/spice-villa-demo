import { site } from "./siteConfig";
const digits = (s: string) => s.replace(/\D/g, "");

export const links = {
  call: `tel:${digits(site.phone)}`,
  whatsapp: (text = `Namaste ${site.name}, mujhe jaankari chahiye.`, number = site.whatsapp) =>
    `https://wa.me/${digits(number)}?text=${encodeURIComponent(text)}`,
};
export const nav = [
  { to: "/", label: "Home" }, { to: "/menu", label: "Menu" }, { to: "/book-table", label: "Book Table" },
  { to: "/order", label: "Order" }, { to: "/about", label: "About" }, { to: "/contact", label: "Contact" },
];
