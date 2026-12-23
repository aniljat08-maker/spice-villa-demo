import { gallery, testimonials, whyUs } from "../data/siteConfig";

export default function HomeSections() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-6 text-3xl font-bold">Hume kyun chunein</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w) => <div key={w.title} className="card"><p aria-hidden className="text-4xl">{w.emoji}</p><h3 className="mt-2 text-lg font-bold">{w.title}</h3><p>{w.text}</p></div>)}
        </div>
      </section>
      <section className="bg-peach py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">Sample reviews</h2>
          <p className="mb-5 text-muted">Yeh placeholder text hai, asli reviews nahi.</p>
          <div className="grid gap-5 sm:grid-cols-2">
            {testimonials.map((t) => <figure key={t.text} className="card"><blockquote className="text-lg text-ink">{t.text}</blockquote><figcaption className="mt-3 text-muted">{t.name}</figcaption></figure>)}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <h2 className="mb-6 text-3xl font-bold">Gallery</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((g) => <div key={g.alt} role="img" aria-label={g.alt} className="grid aspect-square place-items-center rounded-3xl bg-gradient-to-br from-peach to-primary/30 text-7xl">{g.emoji}</div>)}
        </div>
      </section>
    </>
  );
}
