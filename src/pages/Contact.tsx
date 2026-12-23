import { FormEvent, useState } from "react";
import { Field, input } from "../components/FormKit";
import { mapEmbedUrl, site } from "../data/siteConfig";
import { links } from "../data/links";
import { validMobile } from "../lib/store";

export default function Contact() {
  const [f, set] = useState({ name: "", mobile: "", message: "" });
  const [error, setError] = useState("");
  const msg = `Naam: ${f.name}\nMobile: ${f.mobile}\nMessage: ${f.message}`;
  const bind = (k: keyof typeof f) => ({ value: f[k], className: input, onChange: (e: { target: { value: string } }) => set({ ...f, [k]: e.target.value }) });
  const send = (via: "wa" | "mail") => {
    const ok = f.name.trim() && f.message.trim() && validMobile(f.mobile);
    setError(ok ? "" : "Naam, sahi 10 digit mobile aur message daalein");
    if (!ok) return;
    if (via === "wa") window.open(links.whatsapp(msg), "_blank", "noopener");
    else window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(msg)}`;
  };
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-bold">Contact us</h1>
        <address className="card mt-6 space-y-2 not-italic">
          <p>📍 {site.address}, {site.city}</p>
          <p>📞 <a className="underline" href={links.call}>{site.phone}</a></p>
          <p>💬 <a className="underline" href={links.whatsapp()} target="_blank" rel="noreferrer">WhatsApp karein</a></p>
          <p>✉️ <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p>🕚 {site.hours}</p>
        </address>
        <div className="card mt-6 overflow-hidden !p-0">
          {mapEmbedUrl ? <iframe title={`${site.name} location`} src={mapEmbedUrl} loading="lazy" className="h-72 w-full border-0" /> : <p className="p-10 text-center">Map yahan aayega</p>}
        </div>
      </div>
      <form noValidate className="card space-y-4 self-start" onSubmit={(e: FormEvent) => { e.preventDefault(); send("wa"); }}>
        <h2 className="text-2xl font-bold">Message bhejein</h2>
        <Field label="Naam"><input {...bind("name")} /></Field>
        <Field label="Mobile"><input type="tel" {...bind("mobile")} /></Field>
        <Field label="Message"><textarea rows={4} {...bind("message")} /></Field>
        {error && <p role="alert" className="text-chili">{error}</p>}
        <div className="flex flex-wrap gap-3"><button className="btn-primary">WhatsApp se bhejein</button><button type="button" className="btn-light" onClick={() => send("mail")}>Email se bhejein</button></div>
      </form>
    </section>
  );
}
