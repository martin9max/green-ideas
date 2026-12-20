export default function Footer() {
  return (
    <footer className="bg-forest-950 border-t border-cream-50/10 py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-6 text-xs text-cream-100/50">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href="https://www.instagram.com/greenideas_belgrade/"
            target="_blank"
            rel="noopener"
            aria-label="Green Ideas na Instagramu"
            className="inline-flex items-center gap-2.5 text-sm font-medium text-cream-100/80 hover:text-gold-400 transition-colors"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
            </svg>
            @greenideas_belgrade
          </a>
          <nav aria-label="Pravne informacije" className="flex items-center gap-5 text-sm">
            <a href="/politika-privatnosti" className="hover:text-gold-400 transition-colors">Politika privatnosti</a>
            <a href="/uslovi-koriscenja" className="hover:text-gold-400 transition-colors">Uslovi korišćenja</a>
          </nav>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-cream-50/10 pt-6 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Green Ideas Solutions & Consulting · Miljan Žikić PR
            inženjerske delatnosti i tehničko savetovanje
          </p>
          <p>MB: 67226259 · PIB: 113971031</p>
        </div>
      </div>
    </footer>
  )
}
