export default function CTA() {
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-center text-white shadow-luxe sm:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-champagne">
          Commande simple
        </p>
        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl font-semibold sm:text-6xl">
          Faites plaisir à ceux que vous aimez
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">
          Commandez facilement via WhatsApp et créez des moments inoubliables.
        </p>
        <a href="https://wa.me/212600000000" className="button-primary mt-10 px-10">
          Commander sur WhatsApp
        </a>
      </div>
    </section>
  );
}
