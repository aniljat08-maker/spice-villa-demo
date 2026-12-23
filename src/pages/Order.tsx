import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import CartItems from "../components/CartItems";
import { Field, input, Success } from "../components/FormKit";
import { links } from "../data/links";
import { saveRecord, useCart, validMobile } from "../lib/store";

export default function Order() {
  const { items, total, clear } = useCart();
  const [f, set] = useState({ name: "", mobile: "", address: "", type: "Delivery" });
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ ref: string; msg: string }>();
  const bind = (k: keyof typeof f) => ({ value: f[k], className: input, onChange: (e: { target: { value: string } }) => set({ ...f, [k]: e.target.value }) });
  const pickup = f.type === "Pickup";
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const problem = !items.length ? "Pehle cart mein dish add karein" : !f.name.trim() ? "Naam daalein"
      : !validMobile(f.mobile) ? "Sahi 10 digit mobile number daalein" : !pickup && !f.address.trim() ? "Delivery address daalein" : "";
    setError(problem);
    if (problem) return;
    const ref = saveRecord("ORD", `${items.length} dishes, ₹${total}`, pickup);
    const msg = [`Order ${ref} (${f.type})`, `Naam: ${f.name}`, `Mobile: ${f.mobile}`, pickup ? "" : `Address: ${f.address}`,
      ...items.map((i) => `${i.qty} x ${i.name} = ₹${i.qty * i.price}`), `Total: ₹${total}`].filter(Boolean).join("\n");
    setDone({ ref, msg });
    clear();
    window.open(links.whatsapp(msg), "_blank", "noopener");
  };
  if (done) return <Success kind="order" done={done} />;
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-4xl font-bold">Order karein</h1>
      <div className="mt-6 grid items-start gap-6 md:grid-cols-2">
        <div className="card"><CartItems /><Link to="/menu" className="btn-light mt-4">Aur dishes add karein</Link></div>
        <form noValidate onSubmit={submit} className="card space-y-4">
          <Field label="Order type"><select {...bind("type")}><option>Delivery</option><option>Pickup</option></select></Field>
          <Field label="Naam"><input {...bind("name")} /></Field>
          <Field label="Mobile"><input type="tel" {...bind("mobile")} /></Field>
          {!pickup && <Field label="Delivery address"><textarea rows={2} {...bind("address")} /></Field>}
          {error && <p role="alert" className="text-chili">{error}</p>}
          <button className="btn-primary w-full">Order on WhatsApp</button>
        </form>
      </div>
    </section>
  );
}
