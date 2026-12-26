/** Halaman draf hukum: banner + daftar bagian berisi poin singkat. */
export default function Legal({ title, sections }: { title: string; sections: { h: string; points: string[] }[] }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-14">
      <h1 className="text-4xl">{title}</h1>
      <p role="note" className="mt-6 rounded-xl border border-brand/40 bg-brand/10 px-4 py-3 font-semibold">Draf — sedang ditinjau</p>
      {sections.map((s) => (
        <section key={s.h} className="mt-10">
          <h2 className="text-2xl">{s.h}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
            {s.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>
      ))}
    </article>
  );
}
