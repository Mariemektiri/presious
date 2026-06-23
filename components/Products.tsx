const products = [
  {
    name: "Coffret Rose Éternelle",
    description: "Rose préservée, douceur satinée et finition personnalisée.",
    price: "399 MAD",
    image: "rose-eternelle.svg",
  },
  {
    name: "Box Chocolat Deluxe",
    description: "Chocolats fins, rubans champagne et carte délicate.",
    price: "289 MAD",
    image: "chocolat-deluxe.svg",
  },
  {
    name: "Bouquet Personnalisé",
    description: "Composition florale romantique avec message sur mesure.",
    price: "349 MAD",
    image: "bouquet-personnalise.svg",
  },
  {
    name: "Coffret Spa Prestige",
    description: "Rituel cocooning premium pour une parenthèse précieuse.",
    price: "459 MAD",
    image: "spa-prestige.svg",
  },
  {
    name: "Box Surprise Élégance",
    description: "Une création chic assemblée selon votre occasion.",
    price: "329 MAD",
    image: "surprise-elegance.svg",
  },
  {
    name: "Bouquet Ferrero",
    description: "Bouquet gourmand doré, spectaculaire et généreux.",
    price: "299 MAD",
    image: "bouquet-ferrero.svg",
  },
];

export default function Products() {
  return (
    <section className="bg-white/48 py-24 sm:py-28">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Produits populaires</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
              Les cadeaux les plus désirés
            </h2>
          </div>
          <a href="https://wa.me/212600000000" className="button-secondary self-start md:self-auto">
            Voir la sélection
          </a>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.name} className="group luxury-card overflow-hidden">
              <div className="h-64 overflow-hidden bg-blush/30">
                <img
                  src={`/images/${product.image}`}
                  alt={product.name}
                  className="image-hover h-full w-full object-cover"
                />
              </div>
              <div className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-2xl font-semibold">{product.name}</h3>
                  <p className="whitespace-nowrap text-sm font-bold text-rosegold">
                    {product.price}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-6 text-sable">{product.description}</p>
                <a href="https://wa.me/212600000000" className="mt-6 flex w-full justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-rosegold">
                  Commander
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
