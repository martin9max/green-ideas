import { googleReviews } from '../data/content'

function Stars({ className = '' }) {
  return (
    <span className={`inline-flex gap-0.5 text-gold-500 ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" width="18" height="18" fill="currentColor">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  )
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

export default function Reviews() {
  const { rating, count, profileUrl, writeUrl, items } = googleReviews
  return (
    <div id="recenzije" className="max-w-7xl mx-auto px-5 sm:px-8 mt-20 scroll-mt-24">
      <div className="text-center mb-10">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-leaf-500 mb-3">Recenzije</p>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-ink-900 tracking-tight">
          Šta kažu naši klijenti
        </h2>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener"
          className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 shadow-sm ring-1 ring-ink-900/5 hover:ring-ink-900/15 transition"
        >
          <GoogleG />
          <span className="font-display font-bold text-ink-900">{rating}</span>
          <Stars />
          <span className="text-sm text-ink-700">{count} recenzije na Google-u</span>
        </a>
      </div>

      <ul className="grid gap-5 md:grid-cols-3">
        {items.map((r) => (
          <li key={r.name} className="flex flex-col rounded-3xl bg-white p-6 sm:p-7 shadow-sm ring-1 ring-ink-900/5">
            <div className="flex items-center justify-between">
              <Stars />
              <GoogleG />
            </div>
            <blockquote className="mt-4 text-ink-700 leading-relaxed text-[15px] flex-1">„{r.text}"</blockquote>
            <div className="mt-6 flex items-center gap-3">
              <span className="grid place-items-center h-10 w-10 rounded-full bg-forest-900 text-cream-50 font-display font-bold">
                {r.name.charAt(0).toUpperCase()}
              </span>
              <span>
                <span className="block font-semibold text-ink-900">{r.name}</span>
                <span className="block text-xs text-ink-700/70">Google recenzija</span>
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href={writeUrl}
          target="_blank"
          rel="noopener"
          className="rounded-full bg-gold-500 hover:bg-gold-400 text-ink-900 font-semibold px-7 py-3.5 transition-colors"
        >
          Ostavite recenziju
        </a>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener"
          className="rounded-full border border-ink-900/20 hover:border-ink-900/50 text-ink-900 font-semibold px-7 py-3.5 transition-colors"
        >
          Pogledajte profil na Google-u
        </a>
      </div>
    </div>
  )
}
