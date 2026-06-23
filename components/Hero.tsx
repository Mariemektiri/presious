export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-[92vh] pt-20">
      <div className="absolute inset-0">
        <img
          src="/images/hero-boutique.svg"
          alt="Coffrets cadeaux luxueux avec roses et rubans"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b2220]/60 via-[#2b2220]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-transparent" />
      </div>

      <div className="section-shell relative flex min-h-[calc(92vh-5rem)] items-center pb-16 pt-20">
        <div className="max-w-3xl text-white fade-up">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.42em] text-champagne">
            Boutique cadeau au Maroc
          </p>
          <h1 className="font-serif text-5xl font-semibold leading-[1.04] sm:text-6xl lg:text-7xl">
            Offrez des souvenirs inoubliables
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl">
            Découvrez des cadeaux raffinés pour toutes les occasions :
            anniversaires, mariages, naissances, Saint-Valentin et bien plus.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#collections" className="button-primary">
              Découvrir nos collections
            </a>
            <a href="https://wa.me/212600000000" className="button-secondary">
              Commander via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
