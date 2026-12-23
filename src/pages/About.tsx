import { about, site } from "../data/siteConfig";

export default function About() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-4xl font-bold">{site.name} ki kahani</h1>
      <p className="mt-2 text-muted">Pyaar se bana rahe hain, since {about.since}</p>
      <p className="mt-5 max-w-2xl text-lg">{about.story}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="card"><div role="img" aria-label="Chef photo placeholder" className="grid h-40 place-items-center rounded-2xl bg-peach text-6xl">👨‍🍳</div><h2 className="mt-4 text-xl font-bold">Hamare chef</h2><p>{about.chef}</p></div>
        <div className="card"><div role="img" aria-label="Kitchen photo placeholder" className="grid h-40 place-items-center rounded-2xl bg-peach text-6xl">🍳</div><h2 className="mt-4 text-xl font-bold">Hamari kitchen</h2><p>Apni kitchen ki photo yahan lagayein.</p></div>
        <div className="card"><div aria-hidden className="grid h-40 place-items-center rounded-2xl bg-peach text-6xl">🏆</div><h2 className="mt-4 text-xl font-bold">Awards</h2><ul>{about.awards.map((a) => <li key={a}>{a}</li>)}</ul></div>
      </div>
    </section>
  );
}
