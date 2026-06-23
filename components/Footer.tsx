export default function Footer() {
  return (
    <footer id="contact" className="bg-[#211917] py-14 text-white">
      <div className="section-shell grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <h2 className="font-serif text-3xl font-semibold">
            Moments <span className="italic text-champagne">Précieux</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
            Cadeaux raffinés, coffrets romantiques et créations personnalisées
            pour célébrer les plus belles occasions au Maroc.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-champagne">
            Contact
          </h3>
          <p className="mt-5 text-sm text-white/70">Casablanca, Maroc</p>
          <p className="mt-2 text-sm text-white/70">+212 6 00 00 00 00</p>
          <p className="mt-2 text-sm text-white/70">contact@momentsprecieux.ma</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-champagne">
            Réseaux
          </h3>
          <div className="mt-5 flex gap-3">
            <a className="rounded-full border border-white/15 px-5 py-3 text-sm text-white/75 transition hover:border-champagne hover:text-champagne" href="#">
              Instagram
            </a>
            <a className="rounded-full border border-white/15 px-5 py-3 text-sm text-white/75 transition hover:border-champagne hover:text-champagne" href="https://wa.me/212600000000">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="section-shell mt-12 border-t border-white/10 pt-6 text-sm text-white/40">
        © 2026 Moments Précieux. Tous droits réservés.
      </div>
    </footer>
  );
}
