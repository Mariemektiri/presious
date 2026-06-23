const navLinks = ["Accueil", "Collections", "Occasions", "Témoignages", "Contact"];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-ivory/80 shadow-sm backdrop-blur-xl">
      <nav className="section-shell flex h-20 items-center justify-between gap-6">
        <a href="#" className="font-serif text-2xl font-semibold tracking-wide text-ink">
          Moments <span className="italic text-rosegold">Précieux</span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace("é", "e")}`}
              className="text-sm font-medium text-sable transition hover:text-rosegold"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="https://wa.me/212600000000"
          className="rounded-full border border-rosegold/20 bg-white px-5 py-3 text-sm font-semibold text-rosegold shadow-sm transition hover:-translate-y-0.5 hover:bg-rosegold hover:text-white"
        >
          WhatsApp
        </a>
      </nav>
    </header>
  );
}
