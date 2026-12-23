import { FormEvent, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import Icon3D from "../components/Icon3D";
import { input } from "../components/FormKit";
import { links } from "../data/links";
import { records } from "../lib/store";

export default function Track() {
  const [q, setQ] = useSearchParams();
  const ref = (q.get("ref") ?? "").trim().toUpperCase();
  const [text, setText] = useState(ref);
  const rec = records().find((r) => r.ref === ref);
  const table = ref.startsWith("TBL");
  const steps = table ? ["Booking Confirmed", "Table Reserved", "Ready to Welcome"]
    : ["Order Received", "Preparing", rec?.pickup ? "Ready for Pickup" : "Out for Delivery", rec?.pickup ? "Picked Up" : "Delivered"];
  // DEMO: har 2 minute mein agla step
  const stage = rec ? Math.min(steps.length - 1, Math.floor((Date.now() - rec.createdAt) / 120000)) : 0;
  const submit = (e: FormEvent) => { e.preventDefault(); setQ({ ref: text.trim().toUpperCase() }); };
  return (
    <section className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-4xl font-bold">Track karein</h1>
      <form onSubmit={submit} className="mt-6 flex gap-2">
        <input aria-label="Reference number" placeholder="ORD-... ya TBL-..." className={input} value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn-primary">Track</button>
      </form>
      {ref && !rec && <p role="alert" className="mt-4">Yeh reference is device par nahi mila. <a className="underline" href={links.whatsapp(`Status: ${ref}`)}>WhatsApp par poochhein</a></p>}
      {rec && (
        <div className="card mt-6">
          <p className="rounded-xl bg-peach p-3 text-ink">Demo status hai, asli status nahi. Restaurant se confirm karein.</p>
          <Icon3D kind={table ? "table" : "order"} />
          <p className="mb-4 text-center">{rec.info}</p>
          <div className="relative">
            <div aria-hidden className="absolute bottom-5 left-[19px] top-5 w-0.5 bg-line">
              <motion.div className="w-full bg-leaf" animate={{ height: `${(stage / (steps.length - 1)) * 100}%` }} initial={{ height: 0 }} transition={{ duration: 1.2 }} />
            </div>
            <ol className="relative space-y-5">
              {steps.map((s, i) => (
                <li key={s} aria-current={i === stage ? "step" : undefined} className="flex items-center gap-3">
                  <span className={`grid h-10 w-10 place-items-center rounded-full font-semibold ${i <= stage ? "bg-leaf text-white" : "bg-line text-muted"}`}>{i <= stage ? "✓" : ""}</span>
                  <span className={i <= stage ? "text-ink" : "text-muted"}>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}
