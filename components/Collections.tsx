const collections = [
  ["Cadeaux Mariage", "mariage.svg"],
  ["Cadeaux Anniversaire", "anniversaire.svg"],
  ["Cadeaux Naissance", "naissance.svg"],
  ["Saint-Valentin", "valentin.svg"],
  ["Fête des Mères", "meres.svg"],
  ["Cadeaux Personnalisés", "personnalise.svg"],
];

export default function Collections() {
  return (
    <section id="collections" className="py-24 sm:py-28">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Collections</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
            Des attentions pensées pour chaque instant précieux
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map(([title, image]) => (
            <article key={title} className="group luxury-card overflow-hidden">
              <div className="h-72 overflow-hidden">
                <img
                  src={`/images/${image}`}
                  alt={title}
                  className="image-hover h-full w-full object-cover"
                />
              </div>
              <div className="p-7">
                <h3 className="font-serif text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-sable">
                  Une sélection raffinée, emballée avec soin et prête à émouvoir.
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
