const reasons = [
  "Livraison rapide",
  "Emballage cadeau premium",
  "Personnalisation sur mesure",
  "Service client réactif",
];

export default function WhyUs() {
  return (
    <section id="occasions" className="py-24 sm:py-28">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Pourquoi nous choisir</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
            Un service délicat, du premier message au dernier ruban
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div key={reason} className="luxury-card p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blush text-2xl text-rosegold">
                ✓
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold">{reason}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
