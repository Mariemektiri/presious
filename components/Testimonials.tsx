const testimonials = [
  "Magnifique cadeau, livraison rapide ❤️",
  "Service exceptionnel et emballage très élégant ✨",
  "Les produits sont magnifiques et raffinés 💎",
];

export default function Testimonials() {
  return (
    <section id="temoignages" className="py-24 sm:py-28">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Témoignages</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
            Des clientes touchées, des souvenirs qui restent
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((quote) => (
            <figure key={quote} className="luxury-card p-8">
              <div className="text-rosegold">★★★★★</div>
              <blockquote className="mt-6 font-serif text-2xl leading-9">
                “{quote}”
              </blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-sable">
                Cliente Moments Précieux
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
