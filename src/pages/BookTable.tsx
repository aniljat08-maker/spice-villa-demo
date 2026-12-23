import { FormEvent, useState } from "react";
import { Field, input, Success } from "../components/FormKit";
import { links } from "../data/links";
import { saveRecord, today, validMobile } from "../lib/store";

export default function BookTable() {
  const [f, set] = useState({ name: "", mobile: "", date: today(), time: "20:00", guests: "2", seating: "Indoor", request: "" });
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ ref: string; msg: string }>();
  const bind = (k: keyof typeof f) => ({ value: f[k], className: input, onChange: (e: { target: { value: string } }) => set({ ...f, [k]: e.target.value }) });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const guests = Number(f.guests);
    const problem = !f.name.trim() ? "Naam daalein"
      : !validMobile(f.mobile) ? "Sahi 10 digit mobile number daalein"
      : !f.date || !f.time || new Date(`${f.date}T${f.time}`).getTime() < Date.now() ? "Aage ka date aur time chunein"
      : f.time < "11:00" || f.time > "23:00" ? "Table 11:00 AM se 11:00 PM ke beech book karein"
      : !Number.isInteger(guests) || guests < 1 || guests > 50 ? "Guests 1 se 50 ke beech rakhein" : "";
    setError(problem);
    if (problem) return;
    const ref = saveRecord("TBL", `${f.guests} guests, ${f.date} ${f.time}`);
    const msg = `Table booking ${ref}\nNaam: ${f.name}\nMobile: ${f.mobile}\nDate: ${f.date} ${f.time}\nGuests: ${f.guests}\nSeating: ${f.seating}\nRequest: ${f.request || "-"}`;
    setDone({ ref, msg });
    window.open(links.whatsapp(msg), "_blank", "noopener");
  };
  if (done) return <Success kind="table" done={done} />;
  return (
    <section className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-4xl font-bold">Table book karein</h1>
      <form noValidate onSubmit={submit} className="card mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Naam"><input {...bind("name")} /></Field>
        <Field label="Mobile"><input type="tel" {...bind("mobile")} /></Field>
        <Field label="Date"><input type="date" min={today()} {...bind("date")} /></Field>
        <Field label="Time"><input type="time" {...bind("time")} /></Field>
        <Field label="Guests"><input type="number" min="1" max="50" {...bind("guests")} /></Field>
        <Field label="Seating"><select {...bind("seating")}><option>Indoor</option><option>Outdoor</option><option>Family room</option></select></Field>
        <div className="sm:col-span-2"><Field label="Special request (optional)"><textarea rows={2} {...bind("request")} /></Field></div>
        {error && <p role="alert" className="text-chili sm:col-span-2">{error}</p>}
        <button className="btn-primary sm:col-span-2">WhatsApp par booking bhejein</button>
      </form>
    </section>
  );
}
