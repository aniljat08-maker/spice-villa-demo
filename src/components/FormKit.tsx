import { ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon3D from "./Icon3D";
import { links } from "../data/links";

export const input = "mt-1 min-h-11 w-full rounded-xl border border-line bg-white px-3 py-2 text-ink";
export const Field = ({ label, children }: { label: string; children: ReactNode }) => <label className="block font-medium text-ink">{label}{children}</label>;

export function Success({ kind, done }: { kind: "table" | "order"; done: { ref: string; msg: string } }) {
  return (
    <section className="mx-auto max-w-lg px-4 py-14 text-center">
      <div className="card">
        <Icon3D kind={kind} />
        <h1 className="text-2xl font-bold">WhatsApp mein Send dabayein</h1>
        <p className="my-3 font-display text-2xl text-ink">{done.ref}</p>
        <p>Restaurant ke reply ke baad hi {kind === "table" ? "table" : "order"} confirm hoga.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a className="btn-primary" target="_blank" rel="noreferrer" href={links.whatsapp(done.msg)}>WhatsApp kholein</a>
          <Link className="btn-light" to={`/track?ref=${done.ref}`}>Track karein</Link>
        </div>
      </div>
    </section>
  );
}
