import { legalPages } from './legal'

export default function LegalPage({ path }) {
  const page = legalPages[path]
  return (
    <section className="bg-cream-50 text-ink-900 py-16 sm:py-24">
      <article className="max-w-3xl mx-auto px-5 sm:px-8">
        <a href="/" className="text-sm font-medium text-leaf-500 hover:text-forest-800">← Nazad na početnu</a>
        <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl tracking-tight">{page.heading}</h1>
        <p className="mt-3 text-sm text-ink-700/70">Poslednja izmena: {page.updated}</p>
        {page.sections.map(([title, paras]) => (
          <div key={title} className="mt-10">
            <h2 className="font-display font-bold text-xl sm:text-2xl">{title}</h2>
            {paras.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed text-ink-700">{p}</p>
            ))}
          </div>
        ))}
      </article>
    </section>
  )
}
